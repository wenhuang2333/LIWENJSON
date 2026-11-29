#!/usr/bin/env node
/**
 * Exercise the exact liwenjson API surface the gate depends on, against the
 * engine installed here or a specific copy named by ENGINE_DIR.
 *
 * The gate reads `plan.executable`, `plan.decision`, `plan.exactness`,
 * `plan.valid_json`, `plan.refusal`, `plan.retry.prompt`, `plan.error.code` and
 * the schema counters. If any of those change shape, this fails before a
 * Harness process finds out.
 *
 * Usage: node scripts/engine-compat.mjs [--json]
 * Env: ENGINE_DIR=<a node_modules directory>
 */
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const engineDir = process.env.ENGINE_DIR
const requireEngine = engineDir
  ? createRequire(join(engineDir, 'engine-anchor.js'))
  : createRequire(import.meta.url)
const engine = requireEngine('liwenjson')
const packagePath = engineDir
  ? join(engineDir, 'liwenjson', 'package.json')
  : fileURLToPath(new URL('../node_modules/liwenjson/package.json', import.meta.url))
const installed = JSON.parse(readFileSync(packagePath, 'utf8')).version

const failures = []
function check(name, condition, detail) {
  if (condition) {
    console.log(`ok   ${name}`)
  } else {
    failures.push(`${name}: ${JSON.stringify(detail)}`)
    console.log(`FAIL ${name}`)
  }
}

check('exports analyze()', typeof engine.analyze === 'function', typeof engine.analyze)
check('exports version', typeof engine.version === 'string' && engine.version.length > 0, engine.version)
check('version matches package.json', engine.version === installed, { exported: engine.version, installed })

const schemaJson = {
  type: 'object',
  properties: { a: { type: 'integer' } },
  required: ['a'],
}

const valid = engine.analyze('{"a":1}', { profile: 'agent', schemaJson })
check('valid input is executable', valid.executable === true && valid.valid_json === true, valid)
check('valid input reports the schema', valid.schema_total === 1 && valid.schema_satisfied === 1, valid)
check('valid input carries every gate field', ['decision', 'exactness', 'ambiguity', 'repairs', 'value']
  .every((key) => key in valid), Object.keys(valid))

const duplicate = engine.analyze('{"a":1,"a":2}', { profile: 'agent' })
check('duplicate keys are refused', duplicate.executable === false && duplicate.decision === 'lossy_repair', duplicate)
check('duplicate keys keep a retry prompt', typeof duplicate.retry?.prompt === 'string'
  && duplicate.retry.prompt.includes(duplicate.error?.code ?? 'E010'), duplicate.retry)

const empty = engine.analyze('', { profile: 'agent' })
check('empty input is not valid JSON and not executable',
  empty.valid_json === false && empty.executable === false && empty.refusal?.kind === 'syntax', empty)

const proseAgent = engine.analyze('Here you go: {"a":1}', { profile: 'agent' })
check('agent profile skips leading prose', proseAgent.executable === true, proseAgent)
const proseStrict = engine.analyze('Here you go: {"a":1}', { profile: 'strict' })
check('strict profile refuses the same prose', proseStrict.executable === false, proseStrict)

const schemaMiss = engine.analyze('{"a":"x"}', { profile: 'agent', schemaJson })
check('schema conflict is refused without auto-retry',
  schemaMiss.executable === false
    && schemaMiss.valid_json === true
    && schemaMiss.refusal?.kind === 'schema_or_intent'
    && schemaMiss.refusal?.auto_retry === false
    && schemaMiss.schema_total === 1 && schemaMiss.schema_satisfied === 0, schemaMiss)

check('the engine never throws on arbitrary bytes', (() => {
  for (const text of ['{', 'null', 'NaN', '\u0000', '['.repeat(300)]) {
    try {
      engine.analyze(text, { profile: 'agent' })
    } catch {
      return false
    }
  }
  return true
})(), 'probe')

if (failures.length > 0) {
  console.error(`engine compatibility failed for liwenjson@${installed}:\n${failures.join('\n')}`)
  process.exit(1)
}
console.log(`engine compatibility passed for liwenjson@${installed}`)
