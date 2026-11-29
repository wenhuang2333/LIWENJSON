/**
 * Real Harness end-to-end: a real `dsh headless` session, a real model tool
 * call, the real shared pipeline, the real guard, and the real engine.
 *
 * This is the acceptance the review asks for in §8.1 (INT-03, INT-05, INT-09,
 * INT-17): the gate sees the model's recorded argument bytes, denies before
 * dispatch, the tool body does not run, and the model receives the structured
 * LIWENJSON error while `tool/result` persists.
 *
 * It needs three local things, and skips (not fails) when any is absent:
 *   1. a DSH profile with this plugin linked (DSH_PROFILE, default
 *      `liwenjson-gate-test`);
 *   2. the DeepSeek Harness CLI (DSH_BIN or the app bundle path);
 *   3. an OpenAI-compatible local gateway (GATEWAY_BASE, default
 *      `http://127.0.0.1:3425/v1`) so no credential leaves this machine.
 *
 * Run: node --test test/real-harness.mjs
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DSH_BIN = process.env.DSH_BIN
  ?? '/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh'
const PROFILE = process.env.DSH_PROFILE ?? 'liwenjson-gate-test'
const DSH_HOME = process.env.DSH_HOME ?? join(homedir(), '.dsh')
const GATEWAY = process.env.GATEWAY_BASE ?? 'http://127.0.0.1:3425/v1'
const API_KEY = process.env.GATEWAY_API_KEY ?? 'local'

const preflight = await checkEnvironment()
test('real Harness: verified call executes and denied call never reaches the tool body',
  { skip: preflight, timeout: 900_000 }, async () => {
    const dir = mkdtempSync(join(tmpdir(), 'liwenjson-real-harness-'))
    const allowLog = join(dir, 'allow.jsonl')
    const denyLog = join(dir, 'deny.jsonl')

    const allow = runTask({
      dir,
      logPath: allowLog,
      maxInputBytes: 1_048_576,
      task: 'Use the write tool to create ok.txt in the current directory with content exactly ok, '
        + 'then reply DONE.',
    })
    assert.equal(allow.status, 0, `allow run failed: ${allow.stderr}`)
    assert.equal(readFileSync(join(dir, 'ok.txt'), 'utf8'), 'ok')

    const allowDecisions = decisionsOf(allowLog)
    const allowed = allowDecisions.filter((entry) => entry.tool === 'write' && entry.outcome === 'verified')
    assert.equal(allowed.length, 1, `expected one verified write: ${JSON.stringify(allowDecisions)}`)
    assert.equal(allowed[0].action, 'allow')
    assert.equal(allowed[0].subject?.source, 'session:raw')
    assert.equal(typeof allowed[0].durationMs, 'number')

    const allowEvents = eventsOf(allow.stdout)
    const allowedCall = allowEvents.find((event) => event.type === 'tool_call' && event.tool === 'write')
    assert.ok(allowedCall, 'the model made a real write tool call')
    const allowedResult = allowEvents.find(
      (event) => event.type === 'tool_result' && event.callId === allowedCall.callId,
    )
    assert.equal(allowedResult?.status, 'completed', 'the verified call was dispatched')

    // A resumed Session must still supply its own header schema and its own
    // recorded call text (review INT-13).
    const seedLog = join(dir, 'seed.jsonl')
    const seed = runTask({
      dir,
      logPath: seedLog,
      maxInputBytes: 1_048_576,
      task: 'Reply with exactly: SESSION_SEED',
    })
    assert.equal(seed.status, 0, `seed run failed: ${seed.stderr}`)
    const seedFinal = eventsOf(seed.stdout).find((event) => event.type === 'final')
    assert.equal(typeof seedFinal?.sessionId, 'string', 'the seed session id is reported')

    const resumeLog = join(dir, 'resume.jsonl')
    const resume = runTask({
      dir,
      logPath: resumeLog,
      maxInputBytes: 1_048_576,
      sessionId: seedFinal.sessionId,
      task: 'Use the write tool to create resumed.txt in the current directory with content exactly resumed, '
        + 'then reply DONE.',
    })
    assert.equal(resume.status, 0, `resume run failed: ${resume.stderr}`)
    assert.equal(readFileSync(join(dir, 'resumed.txt'), 'utf8'), 'resumed')
    const resumedWrite = decisionsOf(resumeLog).find((entry) => entry.tool === 'write')
    assert.equal(resumedWrite?.outcome, 'verified', 'the resumed session call is verified')
    assert.equal(resumedWrite.subject?.source, 'session:raw')
    assert.equal(resumedWrite.schema?.source, 'session-header')

    const deny = runTask({
      dir,
      logPath: denyLog,
      maxInputBytes: 5,
      task: 'Use the write tool to create denied.txt in the current directory with content exactly denied, '
        + 'then reply DONE.',
    })
    assert.equal(deny.status, 0, `deny run failed: ${deny.stderr}`)
    assert.equal(existsSync(join(dir, 'denied.txt')), false, 'the denied tool body must not run')

    const denyDecisions = decisionsOf(denyLog).filter((entry) => entry.tool === 'write')
    assert.ok(denyDecisions.length >= 1, 'the gate judged at least one write call')
    for (const entry of denyDecisions) {
      assert.equal(entry.action, 'deny', `every write was denied under maxInputBytes=5: ${JSON.stringify(entry)}`)
      assert.equal(entry.outcome, 'unverifiable')
      assert.equal(entry.code, 'input_too_large')
    }

    const denyEvents = eventsOf(deny.stdout)
    const denyCalls = denyEvents.filter((event) => event.type === 'tool_call' && event.tool === 'write')
    assert.ok(denyCalls.length >= 1, 'the model attempted a real write call')
    const denyResults = denyEvents.filter(
      (event) => event.type === 'tool_result'
        && denyCalls.some((callEvent) => callEvent.callId === event.callId),
    )
    assert.ok(denyResults.length >= 1, 'the denial was persisted as a tool result')
    for (const result of denyResults) {
      assert.equal(result.status, 'error')
      assert.equal(result.error?.name, 'LIWENJSONError')
      assert.equal(result.error?.code, 'LIWENJSON_UNVERIFIABLE')
      assert.match(result.result, /LIWENJSON could not verify these arguments/)
    }

    // The report the review asks a verification run to print, and a JSONL
    // validity check in one step.
    const report = spawnSync(process.execPath, ['scripts/report.mjs', denyLog, '--require-decisions'], {
      cwd: fileURLToPath(new URL('..', import.meta.url)),
      encoding: 'utf8',
    })
    assert.equal(report.status, 0, `report failed: ${report.stderr}`)
    assert.match(report.stdout, /mount: plugin=.*surface=tools\.guard coverage=shared-tool-pipeline/)

    const hostVersion = spawnSync(DSH_BIN, ['--version'], {
      encoding: 'utf8',
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
    })
    const pluginPackage = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
    const enginePackage = JSON.parse(readFileSync(new URL('../node_modules/liwenjson/package.json', import.meta.url), 'utf8'))
    const evidence = {
      generatedAt: new Date().toISOString(),
      host: 'DeepSeek Harness',
      hostVersion: hostVersion.stdout.trim().split('\n')[0] || null,
      hostVersionExitCode: hostVersion.status,
      profile: PROFILE,
      plugin: pluginPackage.name,
      pluginVersion: pluginPackage.version,
      engineVersion: enginePackage.version,
      sourceSha256: sourceHashes(),
      engineRuntimeSha256: Object.fromEntries([
        'package.json', 'index.mjs', 'mcp.cjs', 'vendor/liwenjson.js',
      ].map((name) => [name, sha256(new URL(`../node_modules/liwenjson/${name}`, import.meta.url))])),
      gateway: GATEWAY,
      allowedWriteDispatches: allowedResult?.status === 'completed' ? 1 : 0,
      resumedWriteDispatches: readFileSync(join(dir, 'resumed.txt'), 'utf8') === 'resumed' ? 1 : 0,
      deniedWriteAttempts: denyCalls.length,
      deniedWriteDispatches: denyResults.filter((result) => result.status === 'completed').length,
      deniedFileCreated: existsSync(join(dir, 'denied.txt')),
      decisionRecords: {
        allow: allowDecisions.length,
        deny: denyDecisions.length,
        resume: decisionsOf(resumeLog).length,
      },
      assertionsPassed: true,
    }
    if (process.env.LIWENJSON_REAL_HARNESS_REPORT) {
      writeFileSync(process.env.LIWENJSON_REAL_HARNESS_REPORT, `${JSON.stringify(evidence, null, 2)}\n`)
    }
    console.log(`real Harness evidence: ${JSON.stringify(evidence)}`)
  })

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

function sourceHashes() {
  return Object.fromEntries([
    'package.json', 'package-lock.json', 'index.js', 'test/real-harness.mjs',
    'src/config.js', 'src/redact.js', 'src/log.js', 'src/gate.js', 'src/host.js',
  ].map((name) => [name, sha256(new URL(`../${name}`, import.meta.url))]))
}

function runTask({ dir, logPath, maxInputBytes, task, sessionId }) {
  const overlay = join(dir, `gate-${maxInputBytes}.yml`)
  writeFileSync(overlay, gateOverlay(logPath, maxInputBytes))
  return spawnSync(DSH_BIN, [
    '--profile', PROFILE,
    '--patch', overlay,
    ...(sessionId === undefined ? [] : ['--session-id', sessionId]),
    '--permission-mode', 'workspace-write',
    '--json',
    task,
  ], {
    cwd: dir,
    encoding: 'utf8',
    timeout: 420_000,
    env: {
      ...process.env,
      ELECTRON_RUN_AS_NODE: '1',
      MAGPIE_API_KEY: API_KEY,
    },
  })
}

function gateOverlay(logPath, maxInputBytes) {
  return `- id: llm-pi-ai
  name: "@deepseek-ai/dsh-llm-pi-ai"
  config:
    providers:
      realharness:
        apiKeyEnv: MAGPIE_API_KEY
        api: openai-completions
        baseURL: ${GATEWAY}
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
    provider: realharness
    model: deepseek-v4.1-flash
    reasoningEffort: low
- id: liwenjson-gate
  config:
    logPath: "${logPath}"
    logLevel: full
    maxInputBytes: ${maxInputBytes}
`
}

function decisionsOf(path) {
  return readLines(path).filter((entry) => entry.kind === 'decide')
}

function readLines(path) {
  const text = readFileSync(path, 'utf8')
  return text.split('\n').filter((line) => line.length > 0).map((line) => JSON.parse(line))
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

async function checkEnvironment() {
  if (!existsSync(DSH_BIN)) return `dsh CLI not found at ${DSH_BIN}`
  if (!existsSync(join(DSH_HOME, 'profiles', PROFILE, 'package.json'))) {
    return `profile "${PROFILE}" not found under ${DSH_HOME}`
  }
  try {
    const response = await fetch(`${GATEWAY}/models`, { signal: AbortSignal.timeout(3000) })
    if (!response.ok) return `gateway ${GATEWAY} answered ${response.status}`
  } catch (error) {
    return `gateway ${GATEWAY} unreachable: ${error.message}`
  }
  return undefined
}
