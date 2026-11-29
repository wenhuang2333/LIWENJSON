#!/usr/bin/env node
import assert from 'node:assert/strict'
import { adjudicateDsh, adjudicateNpm } from './adjudicate.mjs'

const schema = {
  type: 'object',
  properties: { query: { type: 'string' }, limit: { type: 'integer' } },
  required: ['query', 'limit'],
}
const valid = '{"query":"MoonBit","limit":10}'
const scenes = [
  {
    id: 'normal-allow',
    title: 'Normal call: valid JSON and schema, host authorized',
    arguments: valid,
    authorized: true,
    expectedDispatches: 1,
    expectedRetries: 0,
  },
  {
    id: 'syntax-retry',
    title: 'Truncated call: zero bodies, one syntax retry, then one body',
    arguments: '{"query":"MoonBit","limit":10',
    provider: { end: 'max_tokens' },
    retryWith: valid,
    authorized: true,
    expectedDispatches: 1,
    expectedRetries: 1,
  },
  {
    id: 'schema-conflict',
    title: 'Schema conflict: zero bodies and zero automatic retries',
    arguments: '{"query":123,"limit":10}',
    retryWith: valid,
    authorized: true,
    expectedDispatches: 0,
    expectedRetries: 0,
  },
  {
    id: 'host-denial',
    title: 'Valid call, host permission denied: zero bodies',
    arguments: valid,
    authorized: false,
    expectedDispatches: 0,
    expectedRetries: 0,
  },
]

const results = scenes.map((scene) => {
  const testCase = {
    ...scene,
    tool: 'query_demo',
    profile: 'agent',
    provider: scene.provider ?? { end: 'complete' },
    ...(scene.retryWith === undefined ? {} : { retryProvider: { end: 'complete' } }),
    schema,
  }
  const npm = adjudicateNpm(testCase)
  const dsh = adjudicateDsh(testCase, npm.plan)
  assert.equal(dsh.dispatches, scene.expectedDispatches, scene.id)
  assert.equal(dsh.retries, scene.expectedRetries, scene.id)
  if (scene.id === 'syntax-retry') {
    assert.equal(dsh.firstAttemptDispatches, 0)
    assert.equal(dsh.initialProviderEnd, 'max_tokens')
    assert.equal(dsh.finalProviderEnd, 'complete')
  }
  if (scene.id === 'schema-conflict') assert.equal(dsh.initialRecord.detail.autoRetry, false)
  if (scene.id === 'host-denial') assert.equal(dsh.initialRecord.outcome, 'verified')
  return {
    id: scene.id,
    title: scene.title,
    tool: testCase.tool,
    gate: dsh.initialRecord.outcome,
    refusal: dsh.initialRecord.detail?.refusal ?? null,
    autoRetry: dsh.initialRecord.detail?.autoRetry ?? null,
    hostAuthorized: scene.authorized,
    provider: { initialEnd: dsh.initialProviderEnd, finalEnd: dsh.finalProviderEnd },
    firstAttemptToolBodies: dsh.firstAttemptDispatches,
    retries: dsh.retries,
    totalToolBodies: dsh.dispatches,
  }
})

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ sideEffects: 0, scenes: results }, null, 2))
} else {
  console.log('LIWENJSON dispatch demo — synthetic, side-effect-free')
  console.log('A tool body is only a counter; no file, process, network, or model call is made.\n')
  for (const result of results) {
    console.log(result.title)
    console.log(
      `  gate=${result.gate} refusal=${result.refusal ?? '-'} auto_retry=${result.autoRetry ?? '-'}`
      + ` host_authorized=${result.hostAuthorized}`,
    )
    console.log(
      `  first-attempt bodies=${result.firstAttemptToolBodies} retries=${result.retries}`
      + ` total bodies=${result.totalToolBodies}`,
    )
  }
  console.log(`\nall four dispatch-count assertions passed; side effects=0`)
}
