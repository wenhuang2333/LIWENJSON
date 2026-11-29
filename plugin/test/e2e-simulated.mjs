/**
 * End-to-end check against the real bundle entry, the real guard, and the real
 * engine.
 *
 * `test/run.mjs` is the unit suite. This file proves the same path a Harness
 * process takes — `index.js` -> `apply` -> `ctx.tools.guard` -> engine -> log —
 * and prints the decision lines, so the result is inspectable rather than
 * asserted away.
 */
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../index.js'

const dir = mkdtempSync(join(tmpdir(), 'liwenjson-gate-e2e-'))
const logPath = join(dir, 'decisions.jsonl')

const listeners = new Map()
const guards = new Map()
const ctx = {
  logger: { info() {}, warn(message) { console.error(`[warn] ${message}`) } },
  tools: {
    get(name) {
      if (name === 'ask_user') return undefined
      return { name, parameters: { type: 'object' } }
    },
    guard(fn) {
      const id = Symbol('guard')
      guards.set(id, fn)
      return () => guards.delete(id)
    },
    checkGuards(exec) {
      for (const fn of guards.values()) {
        const denial = fn(exec)
        if (denial !== undefined) return denial
      }
      return undefined
    },
  },
  on(event, listener) {
    listeners.set(event, [...(listeners.get(event) ?? []), listener])
    return () => {}
  },
  effect(register) {
    // Cordis runs the body at load and the returned disposer at unload. This
    // simulated process never unloads, so keep the disposer untouched.
    register()
  },
}

apply(ctx, {
  logPath,
  logLevel: 'full',
  skipTools: ['ask_user'],
  schemaPolicy: 'required',
})

/** Simulate the loop: record the call, then run the monotonic guard stage. */
function callOnce(name, callId, rawArguments) {
  for (const listener of listeners.get('session/event') ?? []) {
    listener({}, { type: 'tool/call', data: { callId, name, arguments: rawArguments } })
  }
  let parsed
  try {
    parsed = rawArguments === '' ? {} : JSON.parse(rawArguments)
  } catch {
    parsed = {}
  }
  const exec = {
    name,
    callId,
    arguments: parsed,
    agent: { session: { events: [] } },
    signal: { aborted: false },
  }
  return ctx.tools.checkGuards(exec) ?? { reason: undefined }
}

const cases = [
  ['write_file', 'c1', '{"path":"/tmp/report.md","content":"ok"}'],
  ['write_file', 'c2', '{"path":"/tmp/report.md","content":"ok"'],
  ['write_file', 'c3', '{"path":"/tmp/a","path":"/tmp/b"}'],
  ['bash', 'c4', '{"command":"ls -la","description":"List files"}'],
  ['ask_user', 'c5', 'How should I name this?'],
]

let denied = 0
let records = 0
for (const [name, callId, raw] of cases) {
  const decision = callOnce(name, callId, raw)
  const lines = readFileSync(logPath, 'utf8').trim().split('\n')
  const line = lines.length - 1 > records ? JSON.parse(lines.at(-1)) : null
  records = lines.length - 1
  if (decision.reason !== undefined) denied += 1
  if (line === null) {
    console.log(`${name.padEnd(11)} ${callId}  allow   (no record)`)
    continue
  }
  console.log(
    `${name.padEnd(11)} ${callId}  ${String(line.action).padEnd(6)}`
    + `  ${String(line.outcome).padEnd(10)} ${String(line.detail?.decision ?? '-').padEnd(15)}`
    + ` ${String(line.subject?.source ?? '-').padEnd(20)}`
    + ` ${(decision.reason ?? line.why ?? '').split('\n')[0]}`,
  )
}

console.log(`\n${cases.length} calls, ${denied} denied, log at ${logPath}`)
if (denied !== 2) {
  console.error('expected exactly 2 denials (truncated, duplicate key)')
  process.exit(1)
}
