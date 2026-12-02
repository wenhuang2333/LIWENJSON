/**
 * Real-Harness loop acceptance: a fake OpenAI-compatible provider always
 * returns the same failing tool call. The LIWENJSON gate rejects every call
 * (arguments exceed `maxInputBytes`), and the loop guard must block the fifth
 * conversation request before the adapter sees it.
 *
 * The fake provider is in-process, so this test needs no external model or
 * credential. It skips (not fails) when the Harness CLI or profile is absent.
 *
 * Assertions:
 *   - exactly four conversation requests reached the provider;
 *   - the fifth pre-step ended the turn as `blocked` (headless has no answerer);
 *   - the decision log carries `SAME_FAILURE_NO_PROGRESS` with 4 attempts;
 *   - the tool body never ran (x.txt does not exist);
 *   - an auxiliary title request is not counted as a conversation request.
 *
 * Run: node --test test/real-harness-loop.mjs
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'

const DSH_BIN = process.env.DSH_BIN
  ?? '/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh'
const PROFILE = process.env.DSH_PROFILE ?? 'liwenjson-gate-test'
const DSH_HOME = process.env.DSH_HOME ?? join(homedir(), '.dsh')

const preflight = checkEnvironment()
test('real Harness: the loop guard blocks the fifth conversation request',
  { skip: preflight, timeout: 900_000 }, async () => {
    const dir = mkdtempSync(join(tmpdir(), 'liwenjson-loop-harness-'))
    const logPath = join(dir, 'loop.jsonl')
    const provider = await startFakeProvider()
    try {
      const patch = join(dir, 'loop-patch.yml')
      writeFileSync(patch, loopPatch(provider.url, logPath))
      const run = await runDsh([
        '--profile', PROFILE,
        '--patch', patch,
        '--permission-mode', 'workspace-write',
        '--json',
        'Write x.txt with content ok',
      ], {
        cwd: dir,
        timeout: 420_000,
        env: {
          ...process.env,
          ELECTRON_RUN_AS_NODE: '1',
          LIWENJSON_FAKE_KEY: 'local',
        },
      })
      // The headless runner exits 1 for any non-completed turn (`blocked`
      // included); the JSON events below are the authoritative evidence.
      assert.equal(run.status, 1, `dsh exited ${run.status}: ${run.stderr}\n${run.stdout}`)

      const events = eventsOf(run.stdout)
      const turnEnd = events.find((event) => event.type === 'status' && event.phase === 'turn_end')
      assert.equal(turnEnd?.reason?.kind, 'blocked', 'the turn ended blocked, not completed')
      const final = events.find((event) => event.type === 'final')
      assert.equal(final?.reason?.kind, 'blocked')

      assert.equal(provider.conversationRequests, 4,
        `the provider must see exactly four conversation requests: ${provider.summary()}`)
      assert.equal(provider.titleRequests >= 0, true)
      assert.equal(existsSync(join(dir, 'x.txt')), false, 'the denied tool body must not run')

      const lines = readFileSync(logPath, 'utf8').trim().split('\n').map((line) => JSON.parse(line))
      const paused = lines.find((line) => line.kind === 'loop' && line.outcome === 'paused')
      assert.ok(paused, `a loop pause record was written: ${JSON.stringify(lines)}`)
      assert.equal(paused.rule, 'SAME_FAILURE_NO_PROGRESS')
      assert.equal(paused.attempts, 4)
      assert.equal(paused.action, 'deny')
      const unanswered = lines.find((line) => line.kind === 'loop' && line.outcome === 'unanswered')
      assert.ok(unanswered, 'headless records the unanswered card instead of allowing')
      assert.match(unanswered.reason, /no user-questions answerer/)

      // A title request is auxiliary and must not be counted as a conversation
      // request. It is allowed because it is not the paused run's model request.
      assert.ok(provider.titleRequests >= 1, 'the host issued an auxiliary title request')
    } finally {
      await provider.close()
    }
  })

/**
 * Spawn asynchronously: the fake provider runs in this process, so a blocking
 * `spawnSync` would deadlock the server it is calling.
 */
function runDsh(args, { cwd, env, timeout }) {
  return new Promise((resolve) => {
    const child = spawn(DSH_BIN, args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = ''
    let stderr = ''
    const timer = setTimeout(() => child.kill('SIGKILL'), timeout)
    child.stdout.on('data', (chunk) => { stdout += chunk })
    child.stderr.on('data', (chunk) => { stderr += chunk })
    child.on('close', (code, signal) => {
      clearTimeout(timer)
      resolve({ status: code ?? (signal === null ? 0 : 1), stdout, stderr, signal })
    })
  })
}

function loopPatch(baseURL, logPath) {
  return `- id: llm-pi-ai
  name: "@deepseek-ai/dsh-llm-pi-ai"
  config:
    providers:
      loopfake:
        apiKeyEnv: LIWENJSON_FAKE_KEY
        api: openai-completions
        baseURL: ${baseURL}
        models:
          - id: deepseek-v4.1-flash
            name: deepseek-v4.1-flash
            contextWindow: 1000000
            maxTokens: 131072
            input: [text]
            reasoningEfforts: {off: null, low: low, medium: medium, high: high, xhigh: xhigh, max: max}
- id: agent-default-model
  name: "@deepseek-ai/dsh-agent-default-model"
  config:
    provider: loopfake
    model: deepseek-v4.1-flash
    reasoningEffort: low
- id: liwenjson-gate
  config:
    logPath: "${logPath}"
    logLevel: full
    maxInputBytes: 5
`
}

function startFakeProvider() {
  return new Promise((resolve, reject) => {
    let conversationRequests = 0
    let titleRequests = 0
    const toolArguments = '{"path":"x.txt","content":"ok"}'
    const server = createServer(async (request, response) => {
      if (request.method === 'GET' && request.url === '/v1/models') {
        response.writeHead(200, { 'content-type': 'application/json' })
        response.end(JSON.stringify({
          object: 'list',
          data: [{ id: 'deepseek-v4.1-flash', object: 'model' }],
        }))
        return
      }
      if (request.method !== 'POST' || !request.url?.endsWith('/chat/completions')) {
        response.writeHead(404, { 'content-type': 'application/json' })
        response.end(JSON.stringify({ error: 'not found' }))
        return
      }
      let body
      try {
        const chunks = []
        for await (const chunk of request) chunks.push(chunk)
        body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
      } catch {
        response.writeHead(400, { 'content-type': 'application/json' })
        response.end(JSON.stringify({ error: 'bad request body' }))
        return
      }
      const conversation = Array.isArray(body.tools) && body.tools.length > 0
      if (conversation) conversationRequests += 1
      else titleRequests += 1
      response.writeHead(200, {
        'content-type': 'text/event-stream',
        'cache-control': 'no-cache',
        connection: 'keep-alive',
      })
      const send = (value) => response.write(`data: ${JSON.stringify(value)}\n\n`)
      const id = `chatcmpl-fake-${conversationRequests + titleRequests}`
      if (conversation) {
        send({
          id,
          object: 'chat.completion.chunk',
          created: 0,
          model: 'deepseek-v4.1-flash',
          choices: [{
            index: 0,
            delta: {
              role: 'assistant',
              tool_calls: [{
                index: 0,
                id: `call_${conversationRequests}`,
                type: 'function',
                function: { name: 'write', arguments: toolArguments },
              }],
            },
            finish_reason: null,
          }],
        })
        send({
          id,
          object: 'chat.completion.chunk',
          created: 0,
          model: 'deepseek-v4.1-flash',
          choices: [{ index: 0, delta: {}, finish_reason: 'tool_calls' }],
          usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
        })
      } else {
        send({
          id,
          object: 'chat.completion.chunk',
          created: 0,
          model: 'deepseek-v4.1-flash',
          choices: [{ index: 0, delta: { role: 'assistant', content: 'Loop test' }, finish_reason: null }],
        })
        send({
          id,
          object: 'chat.completion.chunk',
          created: 0,
          model: 'deepseek-v4.1-flash',
          choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
          usage: { prompt_tokens: 10, completion_tokens: 2, total_tokens: 12 },
        })
      }
      response.write('data: [DONE]\n\n')
      response.end()
    })
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port
      resolve({
        url: `http://127.0.0.1:${port}/v1`,
        get conversationRequests() { return conversationRequests },
        get titleRequests() { return titleRequests },
        summary() {
          return `${conversationRequests} conversation / ${titleRequests} title requests`
        },
        close() {
          return new Promise((done) => server.close(done))
        },
      })
    })
  })
}

function eventsOf(stdout) {
  return stdout.split('\n').filter((line) => line.startsWith('{')).map((line) => {
    try {
      return JSON.parse(line)
    } catch {
      return { type: 'unparseable' }
    }
  })
}

function checkEnvironment() {
  if (!existsSync(DSH_BIN)) return `dsh CLI not found at ${DSH_BIN}`
  if (!existsSync(join(DSH_HOME, 'profiles', PROFILE, 'package.json'))) {
    return `profile "${PROFILE}" not found under ${DSH_HOME}`
  }
  return undefined
}
