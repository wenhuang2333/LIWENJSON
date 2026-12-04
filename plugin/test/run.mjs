/**
 * Gate tests: a fake Cordis context with faithful effect semantics, the real
 * `liwenjson` engine.
 *
 * Run with `node --test plugin/test/` or `npm test` inside `plugin/`.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, inject, name } from '../index.js'
import { applyWithDeps } from '../src/host.js'
import { resolveConfig, DEFAULTS } from '../src/config.js'
import {
  ERROR_CODES,
  dispatchBindingOf,
  enforcementOf,
  inScope,
  pickSubject,
  verdictOf,
} from '../src/gate.js'
import { createLogger, excerptOf, expandHome, redactSecrets } from '../src/log.js'
import * as candidateEngine from '../../code/npm/index.mjs'

// ── harness ────────────────────────────────────────────────────────────────

let logCounter = 0
const dir = mkdtempSync(join(tmpdir(), 'liwenjson-gate-'))
function logPath(name = 'decisions') {
  logCounter += 1
  return join(dir, `${logCounter}-${name}.jsonl`)
}

/**
 * Minimal Cordis surface. `effect()` runs its body immediately, exactly like
 * Cordis: the body's returned disposer runs at `dispose()`, never at load.
 * `ctx.on()` listeners are removed by `dispose()`, matching Cordis ownership.
 */
function fakeCtx({ schema = { type: 'object' }, tools = new Map(), guardAvailable = true, get } = {}) {
  const listeners = new Map()
  const effects = []
  const guards = new Map()
  const logs = []
  let disposed = false
  const defaultGet = (toolName) => {
    const entry = tools.get(toolName)
    if (entry !== undefined) return entry
    return schema === null ? undefined : { name: toolName, parameters: schema }
  }
  const ctx = {
    logger: {
      info: (message) => logs.push(['info', message]),
      warn: (message) => logs.push(['warn', message]),
    },
    tools: {
      get: get ?? ((toolName) => defaultGet(toolName)),
      ...(guardAvailable ? {
        guard(fn) {
          const id = Symbol('guard')
          guards.set(id, fn)
          return () => guards.delete(id)
        },
      } : {}),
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
      return () => {
        const index = list.indexOf(listener)
        if (index >= 0) list.splice(index, 1)
      }
    },
    effect(register, label) {
      // Cordis: execute immediately; collect the returned disposer.
      const cleanup = register()
      effects.push({
        label,
        cleanup: typeof cleanup === 'function' ? cleanup : () => {},
      })
    },
    fire(event, ...args) {
      if (disposed) throw new Error(`no listener for ${event} (ctx disposed)`)
      const handlers = listeners.get(event) ?? []
      if (event === 'tools/pre-execute') {
        const next = args[1] ?? (() => Promise.resolve({ kind: 'allow' }))
        if (handlers.length === 0) return next()
        return handlers[0](args[0], next)
      }
      for (const handler of handlers) handler(...args)
      return undefined
    },
    dispose() {
      disposed = true
      for (const effect of effects) effect.cleanup()
      listeners.clear()
    },
    get listenerCount() {
      return [...listeners.values()].reduce((count, list) => count + list.length, 0)
    },
    get guardCount() { return guards.size },
    logs,
  }
  return ctx
}

function call(toolName, args, { callId = 'call-1', session, schema } = {}) {
  const exec = {
    name: toolName,
    arguments: args,
    callId,
    agent: { session: session ?? { events: [] } },
    signal: { aborted: false },
  }
  if (schema !== undefined) exec.schema = schema
  return exec
}

function remember(ctx, session, callId, toolName, text) {
  ctx.fire('session/event', session, {
    type: 'tool/call',
    data: { callId, name: toolName, arguments: text },
  })
}

function decide(ctx, exec) {
  return ctx.tools.checkGuards(exec)
}

function lastLine(path) {
  return JSON.parse(readFileSync(path, 'utf8').trim().split('\n').pop())
}

function gate(config = {}, ctxOptions) {
  const path = config.logPath ?? logPath()
  const ctx = fakeCtx(ctxOptions)
  applyWithDeps(ctx, { ...config, logPath: path }, { loadEngine: () => candidateEngine })
  return { ctx, path }
}

// ── config ─────────────────────────────────────────────────────────────────

test('defaults: enforce, original-first, required schema, fail-closed', () => {
  const config = resolveConfig()
  assert.equal(config.profile, 'agent')
  assert.equal(config.enforcement, 'enforce')
  assert.equal(config.inputSource, 'original-first')
  assert.equal(config.onOriginalMissing, 'canonicalize')
  assert.equal(config.schemaPolicy, 'required')
  assert.equal(config.onUnverifiable, 'deny')
  assert.equal(config.onEngineError, 'deny')
  assert.equal(config.skipTools.length, 0)
  assert.equal(config.logLevel, 'summary')
  assert.ok(Object.isFrozen(config))
  assert.ok(Object.isFrozen(config.skipTools))
})

test('unknown keys fail at activation, with 0.1.x migration hints', () => {
  assert.throws(() => resolveConfig({ failopen: false }), /unknown config key.*failopen.*onEngineError/)
  assert.throws(() => resolveConfig({ mode: 'parse' }), /unknown config key.*inputSource/)
  assert.throws(() => resolveConfig({ source: 'session' }), /unknown config key.*inputSource/)
  assert.throws(() => resolveConfig({ requireSchema: true }), /unknown config key.*schemaPolicy/)
})

test('config rejects invalid values at activation', () => {
  assert.throws(() => resolveConfig({ profile: 'yolo' }), /config "profile"/)
  assert.throws(() => resolveConfig({ enforcement: 'observe' }), /config "enforcement"/)
  assert.throws(() => resolveConfig({ inputSource: 'remote' }), /config "inputSource"/)
  assert.throws(() => resolveConfig({ schemaPolicy: 'sometimes' }), /config "schemaPolicy"/)
  assert.throws(() => resolveConfig({ logLevel: 'verbose' }), /config "logLevel"/)
  assert.throws(() => resolveConfig({ logMaxBytes: 0 }), /config "logMaxBytes"/)
  assert.throws(() => resolveConfig({ skipTools: 'bash' }), /config "skipTools"/)
})

test('disabled: no listener, no guard, no log record, no logger message', () => {
  const path = logPath('disabled')
  const ctx = fakeCtx()
  apply(ctx, { enabled: false, logLevel: 'off', logPath: path })
  assert.equal(ctx.listenerCount, 0)
  assert.equal(ctx.guardCount, 0)
  assert.equal(existsSync(path), false)
  assert.deepEqual(ctx.logs, [])
})

// ── lifecycle ──────────────────────────────────────────────────────────────

test('apply leaves the evidence listener and guard registered; dispose removes them', () => {
  const { ctx, path } = gate()
  // The mount record proves activation; listener/guard counts prove it still works.
  assert.equal(ctx.listenerCount, 4, 'session/event plus the three loop hooks are registered')
  assert.equal(ctx.guardCount, 1, 'tools.guard is still registered')
  assert.equal(lastLine(path).kind, 'mount')
  assert.equal(lastLine(path).outcome, 'active')

  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  const exec = call('write_file', { a: 1 })
  assert.equal(decide(ctx, exec), undefined)
  assert.equal(lastLine(path).outcome, 'verified')

  ctx.dispose()
  assert.equal(ctx.listenerCount, 0)
  assert.equal(ctx.guardCount, 0)
  assert.throws(() => ctx.fire('session/event', {}, { type: 'tool/call', data: {} }), /ctx disposed/)
})

test('effect body runs at load, but its cleanup runs only at unload', () => {
  const { ctx } = gate()
  // One effect registered by the plugin; body must not have disposed the guard.
  assert.equal(ctx.guardCount, 1)
  assert.equal(ctx.listenerCount, 4)
  ctx.dispose()
  assert.equal(ctx.guardCount, 0)
})

// ── input source ───────────────────────────────────────────────────────────

test('original-first judges the recorded session text', () => {
  const config = resolveConfig({ logPath: logPath('source') })
  const subject = pickSubject(call('write_file', { a: 1 }), '{"a":1}', config)
  assert.equal(subject.source, 'session:raw')
  const { ctx, path } = gate()
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  assert.equal(decide(ctx, call('write_file', { a: 2 })).info.code, ERROR_CODES.ARGUMENT_REFUSED)
  assert.equal(lastLine(path).subject.source, 'session:raw')
})

test('original-only refuses to fall back; original-first obeys onOriginalMissing', () => {
  const originalOnly = resolveConfig({ inputSource: 'original-only' })
  const subject = pickSubject(call('write_file', { a: 1 }), null, originalOnly)
  assert.equal(subject.code, 'original_missing')

  const deny = resolveConfig({ onOriginalMissing: 'deny' })
  assert.equal(pickSubject(call('write_file', { a: 1 }), null, deny).code, 'original_missing')

  const canonicalize = resolveConfig({ onOriginalMissing: 'canonicalize' })
  const fallback = pickSubject(call('write_file', { a: 1 }), null, canonicalize)
  assert.equal(fallback.source, 'arguments:canonicalized')
  assert.equal(fallback.text, '{"a":1}')
})

test('original-only missing text is unverifiable, not skipped', () => {
  const { ctx, path } = gate({ inputSource: 'original-only' })
  const denial = decide(ctx, call('write_file', { a: 1 }))
  assert.equal(denial.info.code, ERROR_CODES.UNVERIFIABLE)
  const record = lastLine(path)
  assert.equal(record.outcome, 'unverifiable')
  assert.equal(record.action, 'deny')
  assert.equal(record.code, 'original_missing')
})

test('onOriginalMissing takes precedence over onUnverifiable in every combination', () => {
  for (const onOriginalMissing of ['canonicalize', 'deny', 'allow-unverified']) {
    for (const onUnverifiable of ['deny', 'allow-with-warning']) {
      const { ctx, path } = gate({ onOriginalMissing, onUnverifiable })
      const denial = decide(ctx, call('write_file', { a: 1 }))
      const record = lastLine(path)
      if (onOriginalMissing === 'canonicalize') {
        assert.equal(denial, undefined)
        assert.equal(record.outcome, 'verified')
        assert.equal(record.action, 'allow')
        assert.equal(record.subject.source, 'arguments:canonicalized')
      } else if (onOriginalMissing === 'deny') {
        assert.equal(denial?.info?.code, ERROR_CODES.UNVERIFIABLE)
        assert.equal(record.outcome, 'unverifiable')
        assert.equal(record.action, 'deny')
        assert.match(record.reason, /the tool was not run/)
      } else {
        assert.equal(denial, undefined)
        assert.equal(record.outcome, 'unverifiable')
        assert.equal(record.action, 'allow')
        assert.match(record.reason, /allowed without verification/)
        assert.doesNotMatch(record.reason, /the tool was not run/)
      }
    }
  }
})

test('original-only honors explicit missing-original deny and allow-unverified policies', () => {
  for (const [onOriginalMissing, action] of [['deny', 'deny'], ['allow-unverified', 'allow']]) {
    const { ctx, path } = gate({ inputSource: 'original-only', onOriginalMissing })
    const denial = decide(ctx, call('write_file', { a: 1 }))
    assert.equal(denial === undefined, action === 'allow')
    assert.equal(lastLine(path).code, 'original_missing')
    assert.equal(lastLine(path).action, action)
  }
})

test('arguments source judges the parsed object even when session text exists', () => {
  const { ctx, path } = gate({ inputSource: 'arguments' })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1,}')
  // The parsed object has already erased the trailing comma, so this passes.
  assert.equal(decide(ctx, call('write_file', { a: 1 })), undefined)
  assert.equal(lastLine(path).subject.source, 'arguments:canonicalized')
})

test('null and {} are judged, not globally skipped', () => {
  const config = resolveConfig({ inputSource: 'arguments' })
  assert.equal(pickSubject(call('x', null), null, config).text, 'null')
  assert.equal(pickSubject(call('x', {}), null, config).text, '{}')
})

test('an empty recorded string falls back to the host\'s {} in original-first', () => {
  const config = resolveConfig({ inputSource: 'original-first' })
  const subject = pickSubject(call('noop', {}), '', config)
  assert.equal(subject.text, '{}')
  assert.equal(subject.source, 'arguments:canonicalized')
  assert.match(subject.note, /host mapped it to \{\}/)
  const originalOnly = resolveConfig({ inputSource: 'original-only' })
  assert.equal(pickSubject(call('noop', {}), '', originalOnly).source, 'session:raw')
})

// ── schema ─────────────────────────────────────────────────────────────────

test('{} with a required path is denied, never skipped', () => {
  const schema = { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] }
  const { ctx, path } = gate({}, { schema })
  remember(ctx, {}, 'call-1', 'write_file', '{}')
  const denial = decide(ctx, call('write_file', {}))
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
  const record = lastLine(path)
  assert.equal(record.outcome, 'denied')
  assert.deepEqual(record.detail.schemaMissed, ['path'])
})

test('a missing declaration is unverifiable under schemaPolicy required', () => {
  const { ctx, path } = gate({}, { schema: null })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(ctx, call('write_file', { a: 1 }))
  assert.equal(denial.info.code, ERROR_CODES.UNVERIFIABLE)
  assert.equal(lastLine(path).code, 'schema_missing')
})

test('when-available + allow-with-warning proceeds without a schema, and says so', () => {
  const { ctx, path } = gate({
    schemaPolicy: 'when-available',
    onMissingSchema: 'allow-with-warning',
  }, { schema: null })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  assert.equal(decide(ctx, call('write_file', { a: 1 })), undefined)
  const record = lastLine(path)
  assert.equal(record.outcome, 'verified')
  assert.equal(record.schema.checked, false)
  assert.match(record.schema.warning, /JSON-only/)
})

test('request/header declarations are read from data.header.tools', () => {
  const schema = { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] }
  const { ctx, path } = gate({}, { schema: null })
  const session = {}
  ctx.fire('session/event', session, {
    type: 'request/header',
    data: { header: { tools: [{ name: 'write_file', parameters: schema }] } },
  })
  remember(ctx, session, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(ctx, call('write_file', { a: 1 }, { session }))
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
  assert.equal(lastLine(path).schema.source, 'session-header')
})

test('the legacy toolHistory.tools path is not read', () => {
  const { ctx, path } = gate({}, { schema: null })
  const session = {}
  ctx.fire('session/event', session, {
    type: 'request/header',
    data: { toolHistory: { tools: [{ name: 'write_file', parameters: { type: 'object' } }] } },
  })
  remember(ctx, session, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(ctx, call('write_file', { a: 1 }, { session }))
  assert.equal(denial.info.code, ERROR_CODES.UNVERIFIABLE)
  assert.equal(lastLine(path).code, 'schema_missing')
})

test('session.toolHistory() is used for resumed sessions', () => {
  const schema = { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] }
  const session = {
    events: [],
    toolHistory() { return { tools: [{ name: 'write_file', parameters: schema }] } },
  }
  const { ctx, path } = gate({}, { schema: null })
  remember(ctx, session, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(ctx, call('write_file', { a: 1 }, { session }))
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
  assert.equal(lastLine(path).schema.source, 'session-header')
})

test('PTC per-call schema is preferred and recorded as exec.schema', () => {
  const schema = { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] }
  const { ctx, path } = gate({}, { schema: null })
  const exec = call('write_file', { a: 1 }, { schema })
  assert.equal(denialCode(decide(ctx, exec)), ERROR_CODES.ARGUMENT_REFUSED)
  assert.equal(lastLine(path).schema.source, 'exec.schema')
})

function denialCode(denial) {
  return denial?.info?.code ?? null
}

// ── verdicts and enforcement ───────────────────────────────────────────────

test('valid JSON is verified', () => {
  const { ctx, path } = gate()
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  assert.equal(decide(ctx, call('write_file', { a: 1 })), undefined)
  const record = lastLine(path)
  assert.equal(record.outcome, 'verified')
  assert.equal(record.action, 'allow')
  assert.equal(record.detail.decision, 'safe')
})

test('the checked value must equal the host dispatch arguments', () => {
  const { ctx, path } = gate({ onUnverifiable: 'allow-with-warning' })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(ctx, call('write_file', { a: 2 }))
  assert.equal(denial.info.code, ERROR_CODES.UNVERIFIABLE)
  const record = lastLine(path)
  assert.equal(record.code, 'dispatch_mismatch')
  assert.equal(record.action, 'deny')
  assert.equal(record.subject.source, 'session:raw')
})

test('no-argument calls are bound to {} rather than skipped', () => {
  const { ctx, path } = gate({}, { schema: { type: 'object' } })
  remember(ctx, {}, 'call-1', 'noop', '')
  assert.equal(decide(ctx, call('noop', {})), undefined)
  assert.equal(lastLine(path).outcome, 'verified')
  assert.equal(lastLine(path).subject.source, 'arguments:canonicalized')
})

test('large integers cannot pass after the host rounded them', () => {
  const raw = '{"amount":9007199254740993}'
  const { ctx, path } = gate()
  remember(ctx, {}, 'call-1', 'pay', raw)
  const denial = decide(ctx, call('pay', { amount: JSON.parse(raw).amount }))
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
  const record = lastLine(path)
  assert.equal(record.detail.refusal, 'host_declaration')
  assert.equal(record.detail.autoRetry, false)
})

test('an unsupported declaration is a host failure and never a model retry', () => {
  const { ctx, path } = gate({ onEngineError: 'allow' }, {
    schema: { oneOf: [{ type: 'object' }, { type: 'object' }] },
  })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(ctx, call('write_file', { a: 1 }))
  assert.equal(denial.info.code, ERROR_CODES.SCHEMA_UNSUPPORTED)
  const record = lastLine(path)
  assert.equal(record.outcome, 'schema_unsupported')
  assert.equal(record.action, 'deny')
  assert.match(record.reason, /maintainer or host declaration failure/)
  assert.match(record.reason, /do not retry the arguments/)
})

test('a truncated argument string is denied with the engine retry prompt and structured info', () => {
  const { ctx, path } = gate()
  remember(ctx, {}, 'call-1', 'write_file', '{"path":"/tmp/x')
  const denial = decide(ctx, call('write_file', {}))
  assert.equal(denial.info.name, 'LIWENJSONError')
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
  assert.match(denial.reason, /LIWENJSON refused the arguments/)
  assert.match(denial.reason, /Re-emit the arguments/)
  assert.deepEqual(Object.keys(denial), ['reason', 'info'])
  const record = lastLine(path)
  assert.equal(record.outcome, 'denied')
  assert.equal(record.detail.exactness, 'lossy')
})

test('a duplicate key is denied under enforce even with profile permissive', () => {
  const { ctx } = gate({ profile: 'permissive' })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  const denial = decide(ctx, call('write_file', {}))
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
})

test('shadow mode allows and records would_deny', () => {
  const { ctx, path } = gate({ enforcement: 'shadow' })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  assert.equal(decide(ctx, call('write_file', {})), undefined)
  const record = lastLine(path)
  assert.equal(record.outcome, 'would_deny')
  assert.equal(record.action, 'allow')
  assert.equal(record.detail.executable, false)
})

test('the refusal prompt alone is a readable model instruction', () => {
  const verdict = verdictOf({
    decision: 'lossy_repair',
    executable: false,
    exactness: 'lossy',
    retry: { prompt: 'LIWENJSON refused the arguments: E010 …' },
    error: { code: 'E010' },
  })
  assert.equal(verdict.kind, 'rejected')
  assert.equal(verdict.reason, 'LIWENJSON refused the arguments: E010 …')
})

test('model-facing refusal reasons redact secrets even if an older engine quotes context', () => {
  const verdict = verdictOf({
    decision: 'lossy_repair',
    executable: false,
    retry: { prompt: 'Context: {"token":"top-secret"}\nRe-emit the arguments.' },
  })
  assert.equal(verdict.kind, 'rejected')
  assert.doesNotMatch(verdict.reason, /top-secret/)
  assert.match(verdict.reason, /\[REDACTED\]/)
})

test('a plan without a retry prompt still yields a refusal reason', () => {
  const verdict = verdictOf({ decision: 'invalid', executable: false })
  assert.equal(verdict.kind, 'rejected')
  assert.match(verdict.reason, /re-emit them as valid JSON/)
})

// ── scope and limits ───────────────────────────────────────────────────────

test('only explicit skipTools entries are skipped; ask_user is judged by default', () => {
  const { ctx, path } = gate({ skipTools: ['ask_user'] })
  remember(ctx, {}, 'call-1', 'ask_user', 'How should I name this?')
  assert.equal(decide(ctx, call('ask_user', 'How should I name this?')), undefined)
  assert.equal(lastLine(path).outcome, 'skipped')
  assert.match(lastLine(path).why, /skipTools/)

  const other = gate()
  remember(other.ctx, {}, 'call-1', 'ask_user', 'How should I name this?')
  assert.equal(denialCode(decide(other.ctx, call('ask_user', 'How should I name this?'))),
    ERROR_CODES.ARGUMENT_REFUSED)
})

test('oversized inputs are unverifiable; enforce denies, shadow records', () => {
  const enforce = gate({ maxInputBytes: 8 })
  remember(enforce.ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  const denial = decide(enforce.ctx, call('write_file', {}))
  assert.equal(denial.info.code, ERROR_CODES.UNVERIFIABLE)
  assert.equal(lastLine(enforce.path).code, 'input_too_large')

  const shadow = gate({ maxInputBytes: 8, enforcement: 'shadow' })
  remember(shadow.ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  assert.equal(decide(shadow.ctx, call('write_file', {})), undefined)
  assert.equal(lastLine(shadow.path).outcome, 'unverifiable')
  assert.equal(lastLine(shadow.path).action, 'allow')
})

test('onUnverifiable allow-with-warning lets an oversized call run', () => {
  const { ctx, path } = gate({ maxInputBytes: 8, onUnverifiable: 'allow-with-warning' })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  assert.equal(decide(ctx, call('write_file', {})), undefined)
  assert.equal(lastLine(path).outcome, 'unverifiable')
  assert.equal(lastLine(path).action, 'allow')
})

test('a cancelled call is not reported as an argument refusal', () => {
  const { ctx, path } = gate()
  const exec = call('write_file', {})
  exec.signal.aborted = true
  assert.equal(decide(ctx, exec), undefined)
  const record = lastLine(path)
  assert.equal(record.outcome, 'skipped')
  assert.equal(record.why, 'call cancelled before the gate')
})

// ── failure behaviour ──────────────────────────────────────────────────────

test('enforce refuses to mount without the engine', () => {
  const ctx = fakeCtx()
  assert.throws(
    () => applyWithDeps(ctx, {}, { loadEngine: () => null }),
    /engine "liwenjson" is unavailable/,
  )
  assert.equal(ctx.guardCount, 0)
})

test('shadow mounts degraded without the engine and records gate_error', () => {
  const path = logPath('degraded')
  const ctx = fakeCtx()
  applyWithDeps(ctx, { enforcement: 'shadow', logPath: path }, { loadEngine: () => null })
  assert.equal(lastLine(path).kind, 'mount')
  assert.equal(lastLine(path).outcome, 'degraded')
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  assert.equal(decide(ctx, call('write_file', { a: 1 })), undefined)
  assert.equal(lastLine(path).outcome, 'gate_error')
  assert.match(lastLine(path).error, /engine unavailable/)
})

test('an engine throw is a gate_error: default deny, onEngineError allow', () => {
  const broken = { version: 'broken', analyze() { throw new Error('boom') } }
  const enforce = fakeCtx()
  const enforcePath = logPath('gate-error-deny')
  applyWithDeps(enforce, { logPath: enforcePath }, { loadEngine: () => broken })
  remember(enforce, {}, 'call-1', 'write_file', '{"a":1}')
  const denial = decide(enforce, call('write_file', { a: 1 }))
  assert.equal(denial.info.code, ERROR_CODES.GATE_ERROR)
  assert.equal(lastLine(enforcePath).outcome, 'gate_error')
  assert.equal(lastLine(enforcePath).action, 'deny')
  assert.match(lastLine(enforcePath).reason, /the tool was not run/)

  const allow = fakeCtx()
  const allowPath = logPath('gate-error-allow')
  applyWithDeps(allow, { logPath: allowPath, onEngineError: 'allow' }, { loadEngine: () => broken })
  remember(allow, {}, 'call-1', 'write_file', '{"a":1}')
  assert.equal(decide(allow, call('write_file', { a: 1 })), undefined)
  assert.equal(lastLine(allowPath).outcome, 'gate_error')
  assert.equal(lastLine(allowPath).action, 'allow')
  assert.match(lastLine(allowPath).reason, /allowed despite the gate failure/)
  assert.doesNotMatch(lastLine(allowPath).reason, /the tool was not run/)
})

test('enforce refuses to mount without ctx.tools.guard()', () => {
  const ctx = fakeCtx({ guardAvailable: false })
  assert.throws(() => apply(ctx, {}), /requires ctx\.tools\.guard/)
  assert.equal(ctx.listenerCount, 0)
})

test('shadow falls back to tools/pre-execute when guard is unavailable', async () => {
  const path = logPath('no-guard')
  const ctx = fakeCtx({ guardAvailable: false })
  apply(ctx, { enforcement: 'shadow', logPath: path })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  const decision = await ctx.fire('tools/pre-execute', call('write_file', {}), () => Promise.resolve({ kind: 'allow' }))
  assert.equal(decision.kind, 'allow')
  assert.equal(lastLine(path).outcome, 'would_deny')
})

// ── sessions and caches ────────────────────────────────────────────────────

test('two sessions with the same callId do not share raw arguments', () => {
  const { ctx, path } = gate()
  const first = { id: 'session-a' }
  const second = { id: 'session-b' }
  remember(ctx, first, 'call-1', 'write_file', '{"a":1}')
  remember(ctx, second, 'call-1', 'write_file', '{"a":1,"a":2}')
  assert.equal(decide(ctx, call('write_file', { a: 1 }, { session: first })), undefined)
  assert.equal(lastLine(path).outcome, 'verified')
  const denial = decide(ctx, call('write_file', { a: 1 }, { session: second }))
  assert.equal(denial.info.code, ERROR_CODES.ARGUMENT_REFUSED)
  assert.equal(lastLine(path).outcome, 'denied')
})

test('tool/result removes the raw arguments from the live cache', () => {
  const { ctx, path } = gate({ inputSource: 'original-only' })
  const session = { id: 'session-c' }
  remember(ctx, session, 'call-1', 'write_file', '{"a":1}')
  ctx.fire('session/event', session, {
    type: 'tool/result',
    data: { message: { callId: 'call-1' } },
  })
  const denial = decide(ctx, call('write_file', { a: 1 }, { session }))
  assert.equal(denial.info.code, ERROR_CODES.UNVERIFIABLE)
  assert.equal(lastLine(path).code, 'original_missing')
})

test('identical refusals are counted; the third warning is visible and logged', () => {
  const { ctx, path } = gate({ logLevel: 'full' })
  const text = '{"a":1,"a":2}'
  for (let index = 1; index <= 3; index += 1) {
    remember(ctx, {}, `call-${index}`, 'write_file', text)
    const denial = decide(ctx, call('write_file', {}, { callId: `call-${index}` }))
    assert.ok(denial, `call ${index} must be denied`)
    if (index < 3) {
      assert.doesNotMatch(denial.reason, /identical refusal/)
    } else {
      assert.match(denial.reason, /\[identical refusal #3 in this session\]/)
    }
  }
  const records = readFileSync(path, 'utf8').trim().split('\n')
    .map((line) => JSON.parse(line))
    .filter((entry) => entry.kind === 'decide')
  assert.equal(records[1].repeat, 2)
  assert.equal(records[2].repeat, 3)
  assert.match(records[2].reason, /identical refusal #3/)
})

// ── logging ────────────────────────────────────────────────────────────────

test('every decision record carries a non-negative durationMs', () => {
  const { ctx, path } = gate({ logLevel: 'full' })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  assert.equal(decide(ctx, call('write_file', { a: 1 })), undefined)
  const line = lastLine(path)
  assert.equal(line.kind, 'decide')
  assert.equal(typeof line.durationMs, 'number')
  assert.ok(Number.isFinite(line.durationMs) && line.durationMs >= 0)
})

test('mount and decision records use the same plugin identity; report exposes its version', () => {
  const { ctx, path } = gate()
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const mount = lastLine(path)
  assert.equal(mount.plugin, 'liwenjson-dsh')
  assert.equal(mount.pluginVersion, manifest.version)
  assert.equal(mount.engine, candidateEngine.version)
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  decide(ctx, call('write_file', { a: 1 }))
  assert.equal(lastLine(path).plugin, mount.plugin)

  const report = JSON.parse(execFileSync(process.execPath, [
    fileURLToPath(new URL('../scripts/report.mjs', import.meta.url)),
    path,
    '--json',
  ], { encoding: 'utf8' }))
  assert.equal(report.mount.plugin, 'liwenjson-dsh')
  assert.equal(report.mount.pluginVersion, manifest.version)
})

test('logLevel off writes nothing to the logger or the file', () => {
  const path = logPath('off')
  const { ctx } = gate({ logLevel: 'off', logPath: path })
  remember(ctx, {}, 'call-1', 'write_file', '{"a":1}')
  decide(ctx, call('write_file', { a: 1 }))
  assert.equal(existsSync(path), false)
  assert.equal(ctx.logs.length, 0)
})

test('summary and full reasons omit raw context; full excerpts remain redacted', () => {
  const summary = gate({ logLevel: 'summary' })
  remember(summary.ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  summary.ctx.tools.checkGuards(call('write_file', {}))
  assert.doesNotMatch(lastLine(summary.path).reason, /Context:/)

  const full = gate({ logLevel: 'full' })
  remember(full.ctx, {}, 'call-1', 'write_file', '{"a":1,"a":2}')
  full.ctx.tools.checkGuards(call('write_file', {}))
  assert.doesNotMatch(lastLine(full.path).reason, /Context:/)
  assert.equal(lastLine(full.path).excerpt, '{"a":1,"a":2}')
  assert.equal(lastLine(full.path).engine, undefined)
})

test('summary omits excerpts; full includes a redacted one', () => {
  const summary = gate({ logLevel: 'summary' })
  remember(summary.ctx, {}, 'call-1', 'write_file', '{"token":"secret-value"}')
  summary.ctx.tools.checkGuards(call('write_file', {}))
  assert.equal(lastLine(summary.path).excerpt, undefined)

  const full = gate({ logLevel: 'full' })
  remember(full.ctx, {}, 'call-1', 'write_file', '{"token":"secret-value"}')
  full.ctx.tools.checkGuards(call('write_file', {}))
  assert.match(lastLine(full.path).excerpt, /\[REDACTED\]/)
})

test('a 70 KiB detail is still one parseable JSON line, within the cap', () => {
  const path = logPath('big')
  const logger = createLogger({ config: resolveConfig({ logPath: path, logLevel: 'full' }), logger: {} })
  logger.record({ kind: 'decide', tool: 'x', outcome: 'denied', detail: { big: 'x'.repeat(70 * 1024) } })
  const line = readFileSync(path, 'utf8').trim()
  const parsed = JSON.parse(line)
  assert.ok(Buffer.byteLength(line, 'utf8') <= 64 * 1024)
  assert.equal(parsed.detail.big.length, 2049)
})

test('a hostile getter falls back to a valid envelope instead of breaking the gate', () => {
  const path = logPath('hostile')
  const logger = createLogger({ config: resolveConfig({ logPath: path, logLevel: 'full' }), logger: {} })
  const hostile = {}
  Object.defineProperty(hostile, 'boom', { enumerable: true, get() { throw new Error('nope') } })
  logger.record({ kind: 'decide', tool: 'x', outcome: 'denied', detail: hostile })
  const line = readFileSync(path, 'utf8').trim()
  assert.doesNotThrow(() => JSON.parse(line))
})

test('the log rotates once when it exceeds logMaxBytes', () => {
  const path = logPath('rotate')
  writeFileSync(path, `${'x'.repeat(128)}\n`)
  const logger = createLogger({
    config: resolveConfig({ logPath: path, logMaxBytes: 120 }),
    logger: {},
  })
  logger.record({ kind: 'decide', tool: 'x', outcome: 'allowed' })
  assert.equal(existsSync(`${path}.1`), true)
  assert.equal(JSON.parse(readFileSync(path, 'utf8').trim()).outcome, 'allowed')
})

test('redaction masks secret-looking fields and expandHome expands ~', () => {
  assert.match(redactSecrets('{"apiKey":"abc"}'), /"apiKey":"\[REDACTED\]"/)
  assert.match(redactSecrets('Authorization: Bearer abc.def'), /Bearer \[REDACTED\]/)
  assert.equal(expandHome('~/dsh/log.jsonl', '/home/u'), '/home/u/dsh/log.jsonl')
  assert.equal(expandHome('/var/log/x.jsonl', '/home/u'), '/var/log/x.jsonl')
  assert.equal(excerptOf('a\n b'), 'a b')
})

test('the entry exports the form the loader expects', () => {
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.equal(name, manifest.name)
  assert.deepEqual(inject, ['tools'])
  assert.equal(typeof apply, 'function')
  assert.equal(manifest.version, '0.3.2')
  assert.equal(manifest.dsh?.bundle?.patch, './cordis.patch.yml')
  assert.equal(manifest.engines?.dsh, '>=0.2.2-rc.2 <0.3.0')
  assert.notEqual(manifest.private, true, 'a published bundle must not be private')
})

// ── pure mapping ───────────────────────────────────────────────────────────

test('enforcementOf maps evidence to action consistently', () => {
  const verified = { kind: 'verified', detail: {} }
  assert.deepEqual(enforcementOf(verified, resolveConfig({ enforcement: 'shadow' })),
    { action: 'allow', outcome: 'verified' })
  const rejected = { kind: 'rejected', reason: 'nope', detail: {} }
  assert.equal(enforcementOf(rejected, resolveConfig()).action, 'deny')
  assert.equal(enforcementOf(rejected, resolveConfig({ enforcement: 'shadow' })).outcome, 'would_deny')
  const unverifiable = { kind: 'unverifiable', code: 'input_too_large', why: 'x' }
  assert.equal(enforcementOf(unverifiable, resolveConfig()).action, 'deny')
  assert.equal(
    enforcementOf(unverifiable, resolveConfig({ onUnverifiable: 'allow-with-warning' })).action,
    'allow',
  )
  assert.equal(enforcementOf({ kind: 'skipped', why: 'x' }, resolveConfig()).action, 'allow')
  const gateError = { kind: 'gate_error', error: 'boom' }
  assert.equal(enforcementOf(gateError, resolveConfig()).action, 'deny')
  assert.equal(enforcementOf(gateError, resolveConfig({ onEngineError: 'allow' })).action, 'allow')
  const unsupported = { kind: 'schema_unsupported', error: 'E070 SchemaError' }
  assert.equal(enforcementOf(unsupported, resolveConfig({ onEngineError: 'allow' })).action, 'deny')
  assert.equal(enforcementOf(unsupported, resolveConfig({ enforcement: 'shadow' })).action, 'allow')
  assert.equal(dispatchBindingOf({ executable: true, value: { a: 1 } }, call('x', { a: 1 })).bound, true)
  assert.equal(dispatchBindingOf({ executable: true, value: { a: 1 } }, call('x', { a: 2 })).code, 'dispatch_mismatch')
})

test('failure reasons match the final action in enforce and shadow modes', () => {
  const cases = [
    {
      outcome: { kind: 'unverifiable', code: 'input_too_large', why: 'x' },
      policyKey: 'onUnverifiable',
      denyPolicy: 'deny',
      allowPolicy: 'allow-with-warning',
      denyReason: 'the tool was not run',
      allowReason: 'allowed without verification',
    },
    {
      outcome: { kind: 'gate_error', error: 'boom' },
      policyKey: 'onEngineError',
      denyPolicy: 'deny',
      allowPolicy: 'allow',
      denyReason: 'the tool was not run',
      allowReason: 'allowed despite the gate failure',
    },
  ]
  for (const enforcement of ['enforce', 'shadow']) {
    for (const item of cases) {
      for (const [policy, allowed] of [[item.denyPolicy, false], [item.allowPolicy, true]]) {
        const config = resolveConfig({ enforcement, [item.policyKey]: policy })
        const result = enforcementOf(item.outcome, config)
        const expectedAllow = enforcement === 'shadow' || allowed
        assert.equal(result.action, expectedAllow ? 'allow' : 'deny')
        assert.match(result.reason, new RegExp(expectedAllow ? item.allowReason : item.denyReason))
        if (expectedAllow) assert.doesNotMatch(result.reason, /the tool was not run/)
      }
    }
  }
})
