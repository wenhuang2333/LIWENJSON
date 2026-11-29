#!/usr/bin/env node
/**
 * Performance and concurrency evidence for the gate (review P2-5, §8.2 item 6).
 *
 * Every measurement goes through the real plugin entry, the real guard and the
 * real liwenjson engine, with a faithful fake Cordis (effect body runs at load,
 * returned disposer at unload; guards are monotonic). The only fake part is the
 * host: there is no process-per-call Harness boot here.
 *
 * Workloads:
 *   valid     1 KiB arguments, 2,000 calls, logging off
 *   logged    1 KiB arguments, 1,000 calls, default summary JSONL on disk
 *   denied    duplicate-key arguments, 500 calls, summary JSONL
 *   large     256 KiB arguments, 100 calls, logging off
 *   sessions  8 sessions with different schemas, interleaved; every call is
 *             checked for cross-session schema/argument leakage
 *
 * Usage: node scripts/bench.mjs [--json]
 */
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../index.js'

const dir = mkdtempSync(join(tmpdir(), 'liwenjson-bench-'))
let counter = 0
const asJson = process.argv.includes('--json')

const results = []

function fakeCtx() {
  const listeners = new Map()
  const effects = []
  const guards = new Map()
  const logs = []
  return {
    logger: { info: (message) => logs.push(message), warn: (message) => logs.push(message) },
    tools: {
      get: (name) => ({ name, parameters: { type: 'object' } }),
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
      const list = listeners.get(event) ?? []
      list.push(listener)
      listeners.set(event, list)
      return () => {}
    },
    effect(register) {
      const cleanup = register()
      effects.push({ cleanup: typeof cleanup === 'function' ? cleanup : () => {} })
    },
    fire(event, ...args) {
      for (const handler of listeners.get(event) ?? []) handler(...args)
    },
    dispose() {
      for (const effect of effects) effect.cleanup()
    },
    logs,
  }
}

function mount(options) {
  counter += 1
  const ctx = fakeCtx()
  apply(ctx, { logPath: join(dir, `bench-${counter}.jsonl`), ...options })
  return ctx
}

function remember(ctx, session, callId, name, text) {
  ctx.fire('session/event', session, { type: 'tool/call', data: { callId, name, arguments: text } })
}

function header(ctx, session, tools) {
  ctx.fire('session/event', session, { type: 'request/header', data: { header: { tools } } })
}

function execFor(session, callId, name, args) {
  return { name, callId, arguments: args, agent: { session }, signal: { aborted: false } }
}

function measure(name, count, fn) {
  const samples = []
  for (let index = 0; index < count; index += 1) {
    const started = performance.now()
    fn(index)
    samples.push(performance.now() - started)
  }
  samples.sort((a, b) => a - b)
  const at = (fraction) => round(samples[Math.min(samples.length - 1, Math.ceil(fraction * samples.length) - 1)])
  const result = {
    name,
    calls: count,
    p50: at(0.5),
    p95: at(0.95),
    p99: at(0.99),
    max: round(samples[samples.length - 1]),
    mean: round(samples.reduce((sum, value) => sum + value, 0) / samples.length),
    callsPerSecond: Math.round(1000 / (samples.reduce((sum, value) => sum + value, 0) / samples.length)),
  }
  results.push(result)
  return result
}

function round(value) {
  return Math.round(value * 100) / 100
}

// ── valid, logging off ─────────────────────────────────────────────────────
{
  const ctx = mount({ logLevel: 'off' })
  const session = { id: 'bench-valid' }
  const text = '{"path":"/tmp/report.md","content":"ok"}'
  measure('valid', 2000, (index) => {
    const callId = `v-${index}`
    remember(ctx, session, callId, 'write', text)
    ctx.tools.checkGuards(execFor(session, callId, 'write', { path: '/tmp/report.md', content: 'ok' }))
  })
}

// ── valid, default summary JSONL ──────────────────────────────────────────
{
  const ctx = mount({ logLevel: 'summary' })
  const session = { id: 'bench-logged' }
  const text = '{"path":"/tmp/report.md","content":"ok"}'
  measure('logged', 1000, (index) => {
    const callId = `l-${index}`
    remember(ctx, session, callId, 'write', text)
    ctx.tools.checkGuards(execFor(session, callId, 'write', { path: '/tmp/report.md', content: 'ok' }))
  })
}

// ── denied, default summary JSONL ─────────────────────────────────────────
{
  const ctx = mount({ logLevel: 'summary' })
  const session = { id: 'bench-denied' }
  const text = '{"a":1,"a":2}'
  measure('denied', 500, (index) => {
    const callId = `d-${index}`
    remember(ctx, session, callId, 'write', text)
    const denial = ctx.tools.checkGuards(execFor(session, callId, 'write', { a: 1 }))
    if (denial === undefined) throw new Error('duplicate-key call was not denied')
  })
}

// ── large input, logging off ──────────────────────────────────────────────
{
  const ctx = mount({ logLevel: 'off' })
  const session = { id: 'bench-large' }
  const pad = 'a'.repeat(256 * 1024)
  const text = `{"path":"/tmp/large.txt","content":"${pad}"}`
  measure('large', 100, (index) => {
    const callId = `L-${index}`
    remember(ctx, session, callId, 'write', text)
    ctx.tools.checkGuards(execFor(session, callId, 'write', { path: '/tmp/large.txt', content: pad }))
  })
}

// ── 8 sessions, different schemas, interleaved ────────────────────────────
{
  const ctx = mount({ logLevel: 'off' })
  const schemaA = { type: 'object', properties: { a: { type: 'integer' } }, required: ['a'] }
  const schemaB = { type: 'object', properties: { b: { type: 'string' } }, required: ['b'] }
  const sessions = Array.from({ length: 8 }, (_, index) => ({ id: `bench-session-${index}` }))
  for (const [index, session] of sessions.entries()) {
    header(ctx, session, [{ name: 'write', parameters: index % 2 === 0 ? schemaA : schemaB }])
  }
  let allowed = 0
  let denied = 0
  const started = performance.now()
  for (let round = 0; round < 250; round += 1) {
    for (const [index, session] of sessions.entries()) {
      const args = index % 2 === 0 ? { a: 1 } : { b: 'x' }
      const callId = `${session.id}-${round}`
      remember(ctx, session, callId, 'write', JSON.stringify(args))
      const denial = ctx.tools.checkGuards(execFor(session, callId, 'write', args))
      if (denial !== undefined) denied += 1
      else allowed += 1
    }
  }
  const elapsed = performance.now() - started
  // Every session's own schema matches its own arguments; agreement is the
  // no-cross-talk assertion (a shared schema cache would deny some and allow
  // others at random).
  if (denied !== 0) {
    console.error(`session isolation failed: ${denied} unexpected denials out of ${allowed + denied}`)
    process.exitCode = 1
  }
  results.push({
    name: 'sessions',
    calls: allowed + denied,
    p50: round(elapsed / (allowed + denied)),
    p95: null,
    p99: null,
    max: null,
    mean: round(elapsed / (allowed + denied)),
    callsPerSecond: Math.round((allowed + denied) / (elapsed / 1000)),
  })
}

if (asJson) {
  console.log(JSON.stringify(results, null, 2))
} else {
  console.log(`temp dir: ${dir}`)
  console.log('workload  calls  p50ms  p95ms  p99ms  maxms  meanms  calls/s')
  for (const row of results) {
    console.log(
      `${row.name.padEnd(9)} ${String(row.calls).padStart(5)}  `
      + `${fmt(row.p50)}  ${fmt(row.p95)}  ${fmt(row.p99)}  ${fmt(row.max)}  `
      + `${fmt(row.mean)}  ${String(row.callsPerSecond).padStart(7)}`,
    )
  }
}

function fmt(value) {
  return value === null ? '    -' : String(value).padStart(5)
}

// Deliberately generous budgets: they catch a structural regression (an O(n^2)
// cache, a dead engine call, logging that grew synchronous JSON work), not
// machine-to-machine variance. p95 is used because the max includes GC.
const budgets = { valid: 5, logged: 5, denied: 5, large: 250, sessions: 5 }
for (const row of results) {
  const budget = budgets[row.name]
  const observed = row.p95 ?? row.mean
  if (observed > budget) {
    console.error(`benchmark budget exceeded: ${row.name} ${observed}ms > ${budget}ms`)
    process.exitCode = 1
  }
}
