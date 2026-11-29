/**
 * The declared schema subset, tested rather than assumed (review P2-6).
 *
 * LIWENJSON supports exactly these JSON-Schema keywords: type, properties,
 * required, items, enum, const, minimum, maximum, exclusiveMinimum,
 * exclusiveMaximum, minLength, maxLength, pattern (anchored), and
 * additionalProperties. Anything else is a schema error, not a silent pass.
 *
 * The gate must never turn an unsupported declaration into `verified`: the
 * engine throws, `judge()` classifies E070 as `schema_unsupported`, and enforce
 * denies even when `onEngineError: allow` is configured. It is a maintainer or
 * host declaration failure, never a model retry instruction.
 *
 * Run: node --test test/schema-matrix.mjs
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import engine from 'liwenjson'
import { apply } from '../index.js'

const object = (property, extra = {}) => ({
  type: 'object',
  properties: { a: property },
  required: ['a'],
  ...extra,
})

const cases = [
  ['type: wrong primitive', object({ type: 'integer' }), { a: 'x' }, false],
  ['type: right primitive', object({ type: 'integer' }), { a: 1 }, true],
  ['required: nested missing', {
    type: 'object',
    properties: {
      a: {
        type: 'object',
        properties: { b: { type: 'integer' } },
        required: ['b'],
      },
    },
    required: ['a'],
  }, { a: {} }, false],
  ['items: wrong element', object({ type: 'array', items: { type: 'integer' } }), { a: [1, 'x'] }, false],
  ['items: right elements', object({ type: 'array', items: { type: 'integer' } }), { a: [1, 2] }, true],
  ['enum: outside', object({ enum: ['x', 'y'] }), { a: 'z' }, false],
  ['enum: inside', object({ enum: ['x', 'y'] }), { a: 'x' }, true],
  ['const: mismatch', object({ const: 'x' }), { a: 'y' }, false],
  ['const: match', object({ const: 'x' }), { a: 'x' }, true],
  ['minimum: below', object({ type: 'integer', minimum: 10 }), { a: 1 }, false],
  ['minimum: at bound', object({ type: 'integer', minimum: 10 }), { a: 10 }, true],
  ['maximum: above', object({ type: 'integer', maximum: 10 }), { a: 11 }, false],
  ['exclusiveMinimum: at bound', object({ type: 'integer', exclusiveMinimum: 10 }), { a: 10 }, false],
  ['exclusiveMaximum: at bound', object({ type: 'integer', exclusiveMaximum: 10 }), { a: 10 }, false],
  ['minLength: empty', object({ type: 'string', minLength: 1 }), { a: '' }, false],
  ['maxLength: long', object({ type: 'string', maxLength: 2 }), { a: 'long' }, false],
  ['pattern: anchored mismatch', object({ type: 'string', pattern: '^[a-z]*$' }), { a: 'Y' }, false],
  ['pattern: anchored match', object({ type: 'string', pattern: '^[a-z]*$' }), { a: 'y' }, true],
  ['additionalProperties: extra key', object({ type: 'integer' }, { additionalProperties: false }), { a: 1, b: 2 }, false],
  ['additionalProperties: declared only', object({ type: 'integer' }, { additionalProperties: false }), { a: 1 }, true],
]

test('the documented schema keywords are enforced in the plan', () => {
  for (const [name, schemaJson, value, executable] of cases) {
    const plan = engine.analyze(JSON.stringify(value), { profile: 'agent', schemaJson })
    assert.equal(plan.executable, executable,
      `${name}: expected executable=${executable}, got ${JSON.stringify({
        decision: plan.decision, code: plan.error?.code, total: plan.schema_total, satisfied: plan.schema_satisfied,
      })}`)
  }
})

test('unsupported declarations throw instead of passing', () => {
  for (const [name, schemaJson] of [
    ['oneOf', { oneOf: [{ type: 'object' }, { type: 'object' }] }],
    ['format', { type: 'object', properties: { a: { type: 'string', format: 'email' } } }],
    ['unanchored pattern', { type: 'object', properties: { a: { type: 'string', pattern: '[a-z]' } } }],
  ]) {
    assert.throws(
      () => engine.analyze('{"a":1}', { profile: 'agent', schemaJson }),
      /E070 SchemaError/,
      `${name} must be a schema error`,
    )
  }
  assert.match(
    (() => {
      try {
        engine.analyze('{}', { schemaJson: { oneOf: [{}] } })
      } catch (error) {
        return error.message
      }
      return ''
    })(),
    /supported: type, properties, required, items, enum, const, minimum, maximum, exclusiveMinimum, exclusiveMaximum, minLength, maxLength, pattern, additionalProperties/,
  )
})

test('an unsupported declaration is a distinct host failure and is refused', () => {
  const dir = mkdtempSync(join(tmpdir(), 'liwenjson-schema-matrix-'))
  const logPath = join(dir, 'decisions.jsonl')
  const listeners = new Map()
  const guards = new Map()
  const ctx = {
    logger: { info() {}, warn() {} },
    tools: {
      get: (toolName) => ({ name: toolName, parameters: { type: 'object' } }),
      guard(fn) {
        const id = Symbol('guard')
        guards.set(id, fn)
        return () => guards.delete(id)
      },
    },
    on(event, listener) {
      listeners.set(event, [...(listeners.get(event) ?? []), listener])
      return () => {}
    },
    effect(register) {
      register()
    },
  }
  apply(ctx, { logPath, logLevel: 'full', onEngineError: 'allow' })

  const session = { id: 'schema-session', events: [] }
  const schema = { oneOf: [{ type: 'object' }, { type: 'object' }] }
  for (const listener of listeners.get('session/event') ?? []) {
    listener(session, {
      type: 'request/header',
      data: { header: { tools: [{ name: 'write_file', parameters: schema }] } },
    })
    listener(session, {
      type: 'tool/call',
      data: { callId: 'schema-call', name: 'write_file', arguments: '{"a":1}' },
    })
  }

  let denial
  for (const fn of guards.values()) denial = fn({
    name: 'write_file',
    callId: 'schema-call',
    arguments: { a: 1 },
    agent: { session },
    signal: { aborted: false },
  }) ?? denial

  assert.ok(denial, 'an unsupported declaration must not be verified')
  assert.equal(denial.info?.code, 'LIWENJSON_SCHEMA_UNSUPPORTED')
  const record = JSON.parse(readFileSync(logPath, 'utf8').trim().split('\n').pop())
  assert.equal(record.outcome, 'schema_unsupported')
  assert.equal(record.action, 'deny')
  assert.match(record.error, /E070/)
  assert.match(record.reason, /do not retry the arguments/)
})
