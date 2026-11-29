#!/usr/bin/env node
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cpus, platform, release, totalmem } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { adjudicateServe, loadCases, ServeClient } from './adjudicate.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '../../..')

function argument(name, fallback) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : fallback
}

function required(name) {
  const value = argument(name, '')
  if (value === '') throw new Error(`${name} is required`)
  return resolve(value)
}

function git(...args) {
  return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' }).trim()
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

function version(binary) {
  const result = spawnSync(binary, ['--version'], { encoding: 'utf8' })
  if (result.error) throw new Error(`version probe failed for ${binary}: ${result.error.code}`)
  if (result.status !== 0) throw new Error(`version probe failed for ${binary}: exit ${result.status}: ${result.stderr.trim()}`)
  return result.stdout.trim()
}

function decision(result) {
  if (!result) return null
  return {
    decision: result.decision ?? null,
    exactness: result.exactness ?? null,
    ambiguous: result.ambiguous ?? null,
    validJson: result.valid_json ?? null,
    normalized: result.normalized ?? null,
    execution: result.execution ?? null,
    executable: result.executable ?? null,
    businessAuthorized: result.business_authorized ?? null,
    schemaTotal: result.schema_total ?? null,
    schemaSatisfied: result.schema_satisfied ?? null,
    schemaMissing: result.schema_missing ?? null,
    errorCode: result.error?.code ?? null,
    refusalKind: result.refusal?.kind ?? null,
    autoRetry: result.refusal?.auto_retry ?? null,
  }
}

function streamDecision(result) {
  if (!result?.final) return null
  return {
    text: result.final.text,
    exactness: result.final.exactness,
    ambiguous: result.final.ambiguous,
    completeness: result.final.completeness,
    conflict: result.conflict,
    readyStanding: result.ready_standing,
    verdict: result.verdict,
  }
}

function chunksFor(testCase) {
  const strategies = [
    ['whole', null],
    ['chars-1', Array.from(testCase.arguments)],
    ['chars-7', Array.from({ length: Math.ceil(Array.from(testCase.arguments).length / 7) }, (_, index) => Array.from(testCase.arguments).slice(index * 7, index * 7 + 7).join(''))],
  ]
  if (Array.isArray(testCase.chunks)) strategies.push(['corpus', testCase.chunks])
  return strategies.filter((strategy, index) => index === 0
    || JSON.stringify(strategy[1]) !== JSON.stringify(strategies[index - 1]?.[1]))
}

async function runBinary(binary, cases) {
  const client = new ServeClient(binary)
  const hello = await client.hello()
  const records = []
  try {
    for (const testCase of cases) {
      const whole = await adjudicateServe(client, testCase)
      const strategies = []
      for (const [name, chunks] of chunksFor(testCase)) {
        const observed = name === 'whole' ? whole : await adjudicateServe(client, { ...testCase, chunks })
        strategies.push({
          name,
          decision: decision(observed.result),
          stream: streamDecision(observed.stream),
          error: observed.error ?? observed.stream?.error ?? null,
        })
      }
      let retry = null
      if (testCase.expect.autoRetry === true && typeof testCase.retryWith === 'string') {
        const observed = await adjudicateServe(client, { ...testCase, arguments: testCase.retryWith, chunks: undefined })
        retry = { decision: decision(observed.result), error: observed.error ?? null }
      }
      records.push({ id: testCase.id, category: testCase.category, strategies, retry })
    }
  } finally {
    await client.close()
  }
  return { hello, records }
}

function equal(left, right) {
  return JSON.stringify(left) === JSON.stringify(right)
}

function summarize(run, cases) {
  const refusals = cases.filter((testCase) => (testCase.expect.serveExecutable ?? testCase.expect.executable) === false)
  const allows = cases.filter((testCase) => (testCase.expect.serveExecutable ?? testCase.expect.executable) === true)
  const decisions = new Map(run.records.map((record) => [record.id, record.strategies[0].decision]))
  const retries = run.records.filter((record) => record.retry !== null)
  return {
    sampleSize: cases.length,
    falsePasses: refusals.filter((testCase) => decisions.get(testCase.id)?.executable === true).length,
    falsePassDenominator: refusals.length,
    falseRejects: allows.filter((testCase) => decisions.get(testCase.id)?.executable !== true).length,
    falseRejectDenominator: allows.length,
    retryAttempts: retries.length,
    retrySuccesses: retries.filter((record) => record.retry.decision?.executable === true).length,
    strategyCounts: Object.fromEntries(['whole', 'chars-1', 'chars-7', 'corpus'].map((name) => [
      name,
      run.records.filter((record) => record.strategies.some((strategy) => strategy.name === name)).length,
    ])),
  }
}

const baselineBinary = required('--baseline')
const candidateBinary = required('--candidate')
const baselineTag = argument('--baseline-tag', 'v1.5.4')
const corpusPath = resolve(argument('--corpus', join(here, 'cases.jsonl')))
const out = argument('--out', '')
const cases = loadCases(corpusPath)
const baselineVersion = version(baselineBinary)
const candidateVersion = version(candidateBinary)
if (baselineVersion !== `liwenjson ${baselineTag.slice(1)}`) {
  throw new Error(`baseline version mismatch: expected ${baselineTag}, got ${baselineVersion}`)
}

const baseline = await runBinary(baselineBinary, cases)
const candidate = await runBinary(candidateBinary, cases)
const records = cases.map((testCase) => {
  const left = baseline.records.find((record) => record.id === testCase.id)
  const right = candidate.records.find((record) => record.id === testCase.id)
  const expected = testCase.expect.serveExecutable ?? testCase.expect.executable
  const baselineDecision = left.strategies[0].decision
  const candidateDecision = right.strategies[0].decision
  const baselineError = left.strategies[0].error
  const candidateError = right.strategies[0].error
  const matches = (observed, error) => expected
    ? observed?.executable === true
    : observed?.executable === false || (testCase.expect.error !== undefined && error?.code === testCase.expect.error)
  const baselineStrategies = new Map(left.strategies.map((strategy) => [strategy.name, strategy]))
  const candidateStrategies = new Map(right.strategies.map((strategy) => [strategy.name, strategy]))
  const strategyDifferences = []
  const streamDifferences = []
  for (const [name, strategy] of baselineStrategies) {
    const other = candidateStrategies.get(name)
    if (!equal(strategy.stream, other?.stream)) streamDifferences.push(name)
  }
  const baselineChunked = left.strategies.filter((strategy) => strategy.name !== 'whole')
  const candidateChunked = right.strategies.filter((strategy) => strategy.name !== 'whole')
  const decisionChanged = !equal(baselineDecision, candidateDecision) || !equal(baselineError, candidateError)
  for (const [runName, strategies] of [['baseline', baselineChunked], ['candidate', candidateChunked]]) {
    const reference = strategies[0]?.stream
    for (const strategy of strategies) {
      if (!equal(strategy.stream, reference)) strategyDifferences.push(`${runName}:${strategy.name}`)
    }
  }
  return {
    id: testCase.id,
    category: testCase.category,
    expectedExecutable: expected,
    baselineDecision,
    candidateDecision,
    baselineError,
    candidateError,
    decisionChanged,
    baselineMatchesExpectation: matches(baselineDecision, baselineError),
    candidateMatchesExpectation: matches(candidateDecision, candidateError),
    strategyDifferences,
    streamDifferences,
    retryChanged: !equal(left.retry, right.retry),
    pass: matches(baselineDecision, baselineError)
      && matches(candidateDecision, candidateError)
      && !decisionChanged
      && strategyDifferences.length === 0
      && streamDifferences.length === 0
      && equal(left.retry, right.retry),
  }
})

const report = {
  schemaVersion: 1,
  corpus: { path: 'code/tests/adjudication/cases.jsonl', sha256: sha256(corpusPath), sampleSize: cases.length },
  baseline: {
    tag: baselineTag,
    commit: git('rev-parse', `${baselineTag}^{commit}`),
    version: baselineVersion,
    binary: baselineBinary,
    sha256: sha256(baselineBinary),
    hello: baseline.hello,
  },
  candidate: {
    commit: git('rev-parse', 'HEAD'),
    worktreeDirty: git('status', '--porcelain') !== '',
    version: candidateVersion,
    binary: candidateBinary,
    sha256: sha256(candidateBinary),
    hello: candidate.hello,
  },
  environment: { node: process.version, platform: platform(), osRelease: release(), logicalCpus: cpus().length, memoryBytes: totalmem() },
  methodology: {
    compared: ['analyze machine decision', 'fixed 1/7-codepoint watch partitions', 'corpus partitions when present', 'one permitted syntax retry'],
    excluded: ['human-facing labels and repair prose', 'host dispatch counts; those are measured separately in EVAL_ADJUDICATION.json'],
    falsePassDenominator: 'cases whose expected serve decision is refusal',
    falseRejectDenominator: 'cases whose expected serve decision is allow',
  },
  summary: {
    baseline: summarize(baseline, cases),
    candidate: summarize(candidate, cases),
    passed: records.filter((record) => record.pass).length,
    failed: records.filter((record) => !record.pass).length,
    decisionChanges: records.filter((record) => record.decisionChanged).length,
    streamDifferences: records.filter((record) => record.streamDifferences.length > 0).length,
    retryChanges: records.filter((record) => record.retryChanged).length,
  },
  records,
}

if (out !== '') {
  mkdirSync(dirname(resolve(out)), { recursive: true })
  writeFileSync(resolve(out), `${JSON.stringify(report, null, 2)}\n`)
}
console.log(JSON.stringify(report.summary, null, 2))
for (const record of records.filter((item) => !item.pass)) {
  console.log(`FAIL ${record.id} decisionChanged=${record.decisionChanged} streams=${record.streamDifferences.join(',')} strategies=${record.strategyDifferences.join(',')} retryChanged=${record.retryChanged}`)
}
process.exit(report.summary.failed === 0 ? 0 : 1)
