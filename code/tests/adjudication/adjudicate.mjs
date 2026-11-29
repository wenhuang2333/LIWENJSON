import { execFileSync, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { cpus, platform, release, totalmem } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createInterface } from 'node:readline'
import * as candidateEngine from '../../npm/index.mjs'
import { applyWithDeps } from '../../../plugin/src/host.js'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '../../..')

export function engineBundleSha256() {
  const hash = createHash('sha256')
  for (const relative of ['index.cjs', 'vendor/liwenjson.js']) {
    const bytes = readFileSync(join(repo, 'code/npm', relative))
    hash.update(relative)
    hash.update('\0')
    hash.update(bytes)
  }
  return hash.digest('hex')
}

export function loadCandidateEngine() {
  if (typeof candidateEngine.analyze !== 'function') throw new Error('candidate engine.analyze is missing')
  return candidateEngine
}

const providerEnds = new Set(['complete', 'max_tokens', 'interrupted', 'provider_error', 'refused', 'unknown', 'ambiguous'])

function validateCase(testCase) {
  const fail = (message) => { throw new Error(message) }
  if (typeof testCase.id !== 'string' || testCase.id.length === 0) fail('id is required')
  if (testCase.profile !== 'agent') fail('profile must be agent')
  if (typeof testCase.arguments !== 'string') fail('arguments must be a string')
  if (!providerEnds.has(testCase.provider?.end)) fail('provider.end is required')
  if (testCase.retryProvider !== undefined && !providerEnds.has(testCase.retryProvider.end)) fail('retryProvider.end is invalid')
  if (Array.isArray(testCase.chunks) && testCase.chunks.join('') !== testCase.arguments) fail('chunks must concatenate to arguments')
  if (Array.isArray(testCase.chunks)
    && typeof testCase.expect?.streamError !== 'string'
    && typeof testCase.expect?.streamReadyStanding !== 'boolean') {
    fail('a chunked case requires expect.streamError or expect.streamReadyStanding')
  }
  if (typeof testCase.expect?.executable !== 'boolean') fail('expect.executable is required')
  if (!Number.isInteger(testCase.expect.dispatches) || testCase.expect.dispatches < 0) fail('expect.dispatches is required')
  if (!Number.isInteger(testCase.expect.retries) || testCase.expect.retries < 0 || testCase.expect.retries > 1) fail('expect.retries must be 0 or 1')
  if (testCase.expect.executable === false) {
    const reason = testCase.expect.refusal ?? testCase.expect.error
    if (typeof reason !== 'string' || reason.length === 0) fail('a refusal requires expect.refusal or expect.error')
    if (typeof testCase.expect.autoRetry !== 'boolean') fail('a refusal requires expect.autoRetry')
  }
  if (testCase.expect.retries > 0 && (typeof testCase.retryWith !== 'string' || testCase.expect.autoRetry !== true)) {
    fail('a retry requires retryWith and expect.autoRetry=true')
  }
  if (typeof testCase.retryWith === 'string' && testCase.expect.retries === 0 && testCase.expect.autoRetry !== false) {
    fail('an unconsumed retryWith requires expect.autoRetry=false')
  }
  if (testCase.provider.end !== 'complete' && testCase.expect.dispatches > 0
    && !(testCase.expect.retries > 0 && testCase.retryProvider?.end === 'complete')) {
    fail('a non-normal provider can dispatch only after a normal completed retry')
  }
}

export function loadCases(path = join(here, 'cases.jsonl')) {
  const cases = readFileSync(path, 'utf8')
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line, index) => {
      try {
        const testCase = JSON.parse(line)
        validateCase(testCase)
        return testCase
      } catch (error) {
        throw new Error(`${path}:${index + 1}: ${error.message}`)
      }
    })
  if (cases.length < 24 || cases.length > 40) throw new Error(`cases.jsonl: expected 24-40 cases, got ${cases.length}`)
  if (new Set(cases.map((testCase) => testCase.id)).size !== cases.length) throw new Error('cases.jsonl: duplicate case id')
  return cases
}

function elapsedSince(start) {
  return Number(process.hrtime.bigint() - start) / 1e6
}

function hostArgumentsOf(testCase, plan) {
  if (Object.hasOwn(testCase, 'hostArguments')) return testCase.hostArguments
  if (plan?.executable === true) return plan.value
  if (testCase.arguments === '') return {}
  try {
    return JSON.parse(testCase.arguments)
  } catch {
    return {}
  }
}

function fakeContext() {
  const listeners = new Map()
  const guards = new Map()
  let bodies = 0
  return {
    logger: { info() {}, warn() {} },
    tools: {
      get() { return undefined },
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
    bodyCount() { return bodies },
    toolBody() {
      bodies += 1
      return { dispatched: true }
    },
    on(event, listener) {
      listeners.set(event, [...(listeners.get(event) ?? []), listener])
      return () => {}
    },
    fire(event, ...args) {
      for (const listener of listeners.get(event) ?? []) listener(...args)
    },
    effect(register) { register() },
  }
}

function createDshHarness(testCase) {
  const dir = mkdtempSync(join(tmpdir(), 'liwenjson-adjudication-'))
  const logPath = join(dir, 'decisions.jsonl')
  const ctx = fakeContext()
  const engine = loadCandidateEngine()
  applyWithDeps(ctx, {
    logPath,
    logLevel: 'full',
    profile: testCase.profile,
    inputSource: testCase.inputSource ?? 'original-first',
    onOriginalMissing: testCase.onOriginalMissing ?? 'canonicalize',
    onEngineError: 'deny',
  }, { loadEngine: () => engine })
  return { dir, ctx, logPath, engine }
}

function executionFor(testCase, raw, expectedPlan, session, callId) {
  const args = hostArgumentsOf({ ...testCase, arguments: raw }, expectedPlan)
  const exec = {
    name: testCase.tool,
    callId,
    arguments: args,
    agent: { session },
    signal: { aborted: false },
  }
  if (testCase.schema !== undefined) exec.schema = testCase.schema
  return exec
}

function recordOriginal(ctx, session, testCase, raw, callId) {
  if (testCase.recordOriginal === false) return
  ctx.fire('session/event', session, {
    type: 'tool/call',
    data: { callId, name: testCase.tool, arguments: raw },
  })
}

function lastDecision(logPath) {
  return JSON.parse(readFileSync(logPath, 'utf8').trim().split('\n').at(-1))
}

function runAttempt(ctx, logPath, testCase, raw, expectedPlan, provider, session, callId, record = true) {
  const startedAt = process.hrtime.bigint()
  const recordStart = process.hrtime.bigint()
  if (record) recordOriginal(ctx, session, testCase, raw, callId)
  const recordMs = elapsedSince(recordStart)
  const bindStart = process.hrtime.bigint()
  const exec = executionFor(testCase, raw, expectedPlan, session, callId)
  const bindMs = elapsedSince(bindStart)
  const bodyCountBefore = ctx.bodyCount()
  const guardStart = process.hrtime.bigint()
  const denial = ctx.tools.checkGuards(exec)
  const guardMs = elapsedSince(guardStart)
  const decisionReadStart = process.hrtime.bigint()
  const decision = lastDecision(logPath)
  const decisionReadMs = elapsedSince(decisionReadStart)
  const providerComplete = provider.end === 'complete'
  const authorizationStart = process.hrtime.bigint()
  const authorized = denial === undefined && testCase.authorized !== false && providerComplete
  const authorizationMs = elapsedSince(authorizationStart)
  let dispatchMs = null
  if (authorized) {
    const dispatchStart = process.hrtime.bigint()
    ctx.toolBody()
    dispatchMs = elapsedSince(dispatchStart)
  }
  const bodyCountAfter = ctx.bodyCount()
  return {
    denial,
    record: decision,
    dispatched: bodyCountAfter - bodyCountBefore,
    providerComplete,
    bodyCountBefore,
    bodyCountAfter,
    durationMs: elapsedSince(startedAt),
    timing: {
      attemptMs: elapsedSince(startedAt),
      recordMs: record ? recordMs : null,
      bindMs,
      guardMs,
      decisionReadMs,
      decisionMs: decision.durationMs,
      authorizationMs,
      dispatchMs,
    },
  }
}

export function adjudicateDsh(testCase, plan, shared) {
  const startedAt = process.hrtime.bigint()
  const harness = shared ?? createDshHarness(testCase)
  const harnessSetupMs = elapsedSince(startedAt)
  const { ctx, logPath } = harness
  const session = { id: testCase.session ?? testCase.id, events: [] }
  let retries = 0
  let firstAttemptDispatches = 0
  let dispatches = 0
  let bodyCountBefore
  let bodyCountAfter
  let initialRecord
  let finalRecord
  const attempts = []
  let retryGateMs = null

  const first = runAttempt(
    ctx, logPath, testCase, testCase.arguments, plan,
    testCase.provider, session, testCase.callId ?? testCase.id,
  )
  attempts.push({ attempt: 0, providerEnd: first.providerComplete ? 'complete' : testCase.provider.end, ...first.timing })
  initialRecord = first.record
  finalRecord = first.record
  firstAttemptDispatches = first.dispatched
  dispatches += first.dispatched
  bodyCountBefore = first.bodyCountBefore
  bodyCountAfter = first.bodyCountAfter
  let finalProvider = testCase.provider

  if (typeof testCase.retryWith === 'string' && first.record.detail?.autoRetry === true) {
    retries += 1
    let retryPlan
    const retryGateStart = process.hrtime.bigint()
    try {
      retryPlan = candidateEngine.gate(testCase.retryWith, {
        profile: testCase.profile,
        ...(testCase.schema === undefined ? {} : { schemaJson: testCase.schema }),
      })
    } catch (error) {
      retryPlan = { error }
    }
    retryGateMs = elapsedSince(retryGateStart)
    finalProvider = testCase.retryProvider ?? testCase.provider
    const retry = runAttempt(
      ctx, logPath, testCase, testCase.retryWith, retryPlan,
      finalProvider, session, `${testCase.callId ?? testCase.id}-retry`,
    )
    attempts.push({ attempt: 1, providerEnd: finalProvider.end, ...retry.timing })
    finalRecord = retry.record
    dispatches += retry.dispatched
    bodyCountAfter = retry.bodyCountAfter
  }

  if (shared === undefined) rmSync(harness.dir, { recursive: true, force: true })
  return {
    initialRecord,
    finalRecord,
    firstAttemptDispatches,
    dispatches,
    retries,
    initialProviderEnd: testCase.provider.end,
    finalProviderEnd: finalProvider.end,
    providerComplete: finalProvider.end === 'complete',
    bodyCountBefore,
    bodyCountAfter,
    durationMs: elapsedSince(startedAt),
    harnessSetupMs,
    engineVersion: harness.engine.version,
    engineBound: harness.engine === candidateEngine,
    attempts,
    retryGateMs,
  }
}

export async function adjudicateDshInterleaved(cases, plans, harness) {
  if (cases.length !== 2) throw new Error('session isolation requires exactly two cases')
  const { ctx, logPath } = harness
  const prepared = cases.map((testCase) => {
    const session = { id: testCase.session ?? testCase.id, events: [] }
    const callId = testCase.callId ?? testCase.id
    recordOriginal(ctx, session, testCase, testCase.arguments, callId)
    return { testCase, session, callId, plan: plans.get(testCase) }
  })
  let arrivals = 0
  let release
  const bothAtAuthorization = new Promise((resolvePromise) => { release = resolvePromise })

  async function runOverlappingAttempt({ testCase, session, callId, plan }) {
    const startedAt = process.hrtime.bigint()
    const bindStart = process.hrtime.bigint()
    const exec = executionFor(testCase, testCase.arguments, plan, session, callId)
    const bindMs = elapsedSince(bindStart)
    const guardStart = process.hrtime.bigint()
    const denial = ctx.tools.checkGuards(exec)
    const guardMs = elapsedSince(guardStart)
    const decisionReadStart = process.hrtime.bigint()
    const decision = lastDecision(logPath)
    const decisionReadMs = elapsedSince(decisionReadStart)
    const providerComplete = testCase.provider.end === 'complete'
    arrivals += 1
    if (arrivals === prepared.length) release()
    await bothAtAuthorization
    const bodyCountBefore = ctx.bodyCount()
    const authorizationStart = process.hrtime.bigint()
    const authorized = denial === undefined && testCase.authorized !== false && providerComplete
    const authorizationMs = elapsedSince(authorizationStart)
    let dispatchMs = null
    if (authorized) {
      const dispatchStart = process.hrtime.bigint()
      ctx.toolBody()
      dispatchMs = elapsedSince(dispatchStart)
    }
    const bodyCountAfter = ctx.bodyCount()
    return {
      denial,
      record: decision,
      dispatched: bodyCountAfter - bodyCountBefore,
      providerComplete,
      bodyCountBefore,
      bodyCountAfter,
      durationMs: elapsedSince(startedAt),
      timing: {
        attemptMs: elapsedSince(startedAt),
        recordMs: null,
        bindMs,
        guardMs,
        decisionReadMs,
        decisionMs: decision.durationMs,
        authorizationMs,
        dispatchMs,
      },
      overlap: {
        barrierReleased: true,
        phase: 'host-authorization',
        guardExecution: 'synchronous-single-thread',
      },
    }
  }

  const attempts = await Promise.all(prepared.map(runOverlappingAttempt))
  const results = new Map()
  for (let index = 0; index < prepared.length; index += 1) {
    const { testCase } = prepared[index]
    const attempt = attempts[index]
    results.set(testCase.id, {
      initialRecord: attempt.record,
      finalRecord: attempt.record,
      firstAttemptDispatches: attempt.dispatched,
      dispatches: attempt.dispatched,
      retries: 0,
      initialProviderEnd: testCase.provider.end,
      finalProviderEnd: testCase.provider.end,
      providerComplete: attempt.providerComplete,
      bodyCountBefore: attempt.bodyCountBefore,
      bodyCountAfter: attempt.bodyCountAfter,
      durationMs: attempt.durationMs,
      harnessSetupMs: null,
      engineVersion: harness.engine.version,
      engineBound: harness.engine === candidateEngine,
      attempts: [{ attempt: 0, providerEnd: testCase.provider.end, ...attempt.timing }],
      retryGateMs: null,
      overlap: { ...attempt.overlap, barrierArrivals: arrivals },
    })
  }
  return results
}

export class ServeClient {
  constructor(binary) {
    this.binary = binary
    this.pending = new Map()
    this.nextId = 1
    this.stderr = ''
    this.process = spawn(binary, ['serve'], { stdio: ['pipe', 'pipe', 'pipe'] })
    this.lines = createInterface({ input: this.process.stdout })
    this.lines.on('line', (line) => {
      let message
      try {
        message = JSON.parse(line)
      } catch {
        return
      }
      const pending = this.pending.get(message.id)
      if (pending === undefined) return
      this.pending.delete(message.id)
      if (message.ok) pending.resolve(message.result)
      else pending.reject(Object.assign(new Error(message.error?.message ?? 'serve error'), {
        code: message.error?.code,
      }))
    })
    this.process.stderr.on('data', (chunk) => { this.stderr += chunk })
    this.process.stdin.on('error', (error) => {
      for (const pending of this.pending.values()) pending.reject(error)
      this.pending.clear()
    })
    this.process.on('error', (error) => {
      for (const pending of this.pending.values()) pending.reject(error)
      this.pending.clear()
    })
    this.process.on('exit', () => {
      for (const pending of this.pending.values()) {
        pending.reject(Object.assign(new Error('serve exited before replying'), { code: 'serve_exited' }))
      }
      this.pending.clear()
    })
  }

  async hello() {
    return this.request({ method: 'hello' })
  }

  request(params) {
    if (this.closed) return Promise.reject(new Error('serve client is closed'))
    const id = this.nextId++
    return new Promise((resolvePromise, rejectPromise) => {
      this.pending.set(id, { resolve: resolvePromise, reject: rejectPromise })
      try {
        this.process.stdin.write(`${JSON.stringify({ id, ...params })}\n`)
      } catch (error) {
        this.pending.delete(id)
        rejectPromise(error)
      }
    })
  }

  async close() {
    try {
      await this.request({ method: 'shutdown' })
    } catch {
      this.process.kill()
    }
    this.closed = true
    this.lines.close()
    await new Promise((resolvePromise) => {
      if (this.process.exitCode !== null || this.process.signalCode !== null) {
        resolvePromise()
        return
      }
      const timer = setTimeout(() => {
        this.process.kill()
        resolvePromise()
      }, 2000)
      timer.unref()
      this.process.once('exit', () => {
        clearTimeout(timer)
        resolvePromise()
      })
    })
    this.process.stdin.destroy()
  }
}

export async function adjudicateServe(client, testCase) {
  const startedAt = process.hrtime.bigint()
  const params = {
    text: testCase.arguments,
    profile: testCase.profile,
    ...(testCase.schema === undefined ? {} : { schema_json: testCase.schema }),
  }
  let stream
  try {
    const result = await client.request({ method: 'analyze', params })
    let streamResult
    const streamEvents = []
    if (Array.isArray(testCase.chunks)) {
      try {
        await client.request({
          method: 'watch.start',
          params: { profile: testCase.profile, ...(testCase.schema === undefined ? {} : { schema_json: testCase.schema }) },
        })
        for (const chunk of testCase.chunks) {
          const fed = await client.request({ method: 'watch.feed', params: { chunk } })
          streamEvents.push(...(fed.events ?? []))
        }
        streamResult = await client.request({ method: 'watch.finish' })
      } catch (error) {
        try { await client.request({ method: 'watch.finish' }) } catch {}
        streamResult = { error: { code: error.code, message: error.message } }
      }
    }
    return { result, stream: streamResult, streamEvents, durationMs: elapsedSince(startedAt) }
  } catch (error) {
    return { error: { code: error.code, message: error.message }, durationMs: elapsedSince(startedAt) }
  }
}

export function adjudicateNpm(testCase) {
  const startedAt = process.hrtime.bigint()
  try {
    const plan = candidateEngine.gate(testCase.arguments, {
      profile: testCase.profile,
      ...(testCase.schema === undefined ? {} : { schemaJson: testCase.schema }),
    })
    return { plan, durationMs: elapsedSince(startedAt) }
  } catch (error) {
    return { error: { code: error.code ?? error.message.match(/^(E\d+)/)?.[1], message: error.message }, durationMs: elapsedSince(startedAt) }
  }
}

function sameDecision(left, right) {
  if (left.error || right.error) return left.error?.code === right.error?.code
  return left.plan?.executable === right.result?.executable
    && left.plan?.decision === right.result?.decision
    && left.plan?.exactness === right.result?.exactness
    && left.plan?.ambiguous === right.result?.ambiguous
    && left.plan?.error?.code === right.result?.error?.code
    && left.plan?.refusal?.kind === right.result?.refusal?.kind
    && left.plan?.refusal?.auto_retry === right.result?.refusal?.auto_retry
}

function schemaVerdictMatches(plan, verdict) {
  if (!verdict) return false
  return verdict.total === plan.schema_total
    && verdict.satisfied === plan.schema_satisfied
    && JSON.stringify(verdict.missing ?? []) === JSON.stringify(plan.schema_missing ?? [])
    && verdict.ok === plan.executable
}

function streamMatches(testCase, npm, stream) {
  if (!Array.isArray(testCase.chunks)) return true
  if (npm.error) return stream?.error?.code === npm.error.code
  if (stream?.error) {
    return stream.error.code === npm.plan.error?.code
      && (testCase.expect.streamError === undefined || stream.error.code === testCase.expect.streamError)
  }
  if (!stream?.final || !stream?.verdict) return false
  if (stream.final.text !== npm.plan.text
    || stream.final.exactness !== npm.plan.exactness
    || stream.final.ambiguous !== npm.plan.ambiguous) return false
  if (testCase.schema !== undefined && !schemaVerdictMatches(npm.plan, stream.verdict)) return false
  if (!npm.plan.executable && npm.plan.refusal?.kind === 'schema_or_intent') {
    if (stream.verdict.ok || (stream.verdict.missing?.length === 0 && stream.verdict.mismatched?.length === 0)) return false
  }
  if (testCase.expect.streamMismatches !== undefined
    && JSON.stringify(stream.verdict.mismatched) !== JSON.stringify(testCase.expect.streamMismatches)) return false
  if (testCase.expect.streamReadyStanding !== undefined
    && stream.ready_standing !== testCase.expect.streamReadyStanding) return false
  return true
}

function rootReadyThenInvalid(serve) {
  const kinds = (serve.streamEvents ?? []).map((event) => event.kind)
  const ready = kinds.indexOf('root_ready')
  const invalid = kinds.indexOf('root_invalid')
  return ready >= 0 && invalid > ready
    && serve.stream?.ready_standing === false
    && serve.stream?.verdict?.ok === false
}

export function checkCase(testCase, npm, serve, dsh) {
  const expected = testCase.expect
  const checks = {
    npmExecutable: npm.error ? expected.error === npm.error.code : npm.plan.executable === expected.executable,
    serveExecutable: serve.error ? expected.error === serve.error.code : serve.result.executable === (expected.serveExecutable ?? expected.executable),
    crossEntry: sameDecision(npm, serve) === (expected.crossEntry ?? true),
    refusal: npm.error || expected.refusal === undefined
      ? true
      : npm.plan.refusal?.kind === expected.refusal,
    autoRetry: npm.error || expected.autoRetry === undefined
      ? true
      : npm.plan.refusal?.auto_retry === expected.autoRetry,
    dshOutcome: expected.dshOutcome === undefined
      ? true
      : dsh.initialRecord.outcome === expected.dshOutcome,
    engineBinding: dsh.engineBound === true && dsh.engineVersion === candidateEngine.version,
    dispatches: dsh.dispatches === expected.dispatches,
    retries: dsh.retries === expected.retries,
    firstAttemptDispatches: expected.firstAttemptDispatches === undefined
      ? true
      : dsh.firstAttemptDispatches === expected.firstAttemptDispatches,
    providerFinality: dsh.providerComplete === (expected.providerDispatchable ?? true),
    incompleteProviderNoDispatch: testCase.provider.end === 'complete' || dsh.firstAttemptDispatches === 0,
    rootReadyThenInvalid: expected.rootReadyThenInvalid === undefined
      ? true
      : rootReadyThenInvalid(serve),
    stream: streamMatches(testCase, npm, serve.stream),
  }
  return { checks, pass: Object.values(checks).every(Boolean) }
}

function percentile(values, fraction) {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * fraction) - 1)]
}

function latency(values) {
  if (values.length === 0) return { samples: 0, rawMs: [], minMs: null, medianMs: null, p95Ms: null, maxMs: null }
  return {
    samples: values.length,
    rawMs: values,
    minMs: Math.min(...values),
    medianMs: percentile(values, 0.5),
    p95Ms: percentile(values, 0.95),
    maxMs: Math.max(...values),
  }
}

function addDshStageSamples(stages, dsh) {
  for (const attempt of dsh.attempts) {
    for (const [name, value] of Object.entries(attempt)) {
      if (name === 'attempt' || name === 'providerEnd' || typeof value !== 'number') continue
      stages[name].push(value)
    }
  }
  if (dsh.retryGateMs !== null) stages.retryGateMs.push(dsh.retryGateMs)
}

function gitCommit() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo, encoding: 'utf8' }).trim()
  } catch {
    return null
  }
}

function gitDirty() {
  try {
    return execFileSync('git', ['status', '--porcelain'], { cwd: repo, encoding: 'utf8' }).trim().length > 0
  } catch {
    return null
  }
}

export async function runAdjudication({ binary, concurrency = 4, timingIterations = 5 } = {}) {
  const cases = loadCases()
  const isolationCases = cases.filter((testCase) => testCase.category.startsWith('concurrency-session-'))
  const isolationHarness = isolationCases.length >= 2 ? createDshHarness(isolationCases[0]) : null
  const isolationPlans = new Map(isolationCases.map((testCase) => [testCase, adjudicateNpm(testCase)]))
  const isolationDsh = isolationHarness === null
    ? null
    : await adjudicateDshInterleaved(isolationCases, isolationPlans, isolationHarness)
  const bin = binary ?? join(repo, 'code/_build/native/release/build/cmd/liwenjson/liwenjson.exe')
  const coldStarts = []
  for (let iteration = 0; iteration < 5; iteration += 1) {
    const startedAt = process.hrtime.bigint()
    const probe = new ServeClient(bin)
    await probe.hello()
    coldStarts.push(elapsedSince(startedAt))
    await probe.close()
  }
  const client = new ServeClient(bin)
  const hello = await client.hello()
  const coldStartMs = latency(coldStarts).minMs
  const records = []
  const npmLatencies = []
  const serveLatencies = []
  const dshLatencies = []
  const dshStageSamples = {
    attemptMs: [],
    recordMs: [],
    bindMs: [],
    guardMs: [],
    decisionReadMs: [],
    decisionMs: [],
    authorizationMs: [],
    dispatchMs: [],
    retryGateMs: [],
  }
  let serveQueue = Promise.resolve()

  for (let offset = 0; offset < cases.length; offset += concurrency) {
    const batch = cases.slice(offset, offset + concurrency)
    const judged = await Promise.all(batch.map(async (testCase) => {
      const npm = adjudicateNpm(testCase)
      const servePromise = serveQueue.then(() => adjudicateServe(client, testCase))
      serveQueue = servePromise
      const serve = await servePromise
      const dsh = isolationDsh?.get(testCase.id) ?? adjudicateDsh(testCase, npm.plan)
      const { checks, pass } = checkCase(testCase, npm, serve, dsh)
      npmLatencies.push(npm.durationMs)
      serveLatencies.push(serve.durationMs)
      dshLatencies.push(dsh.durationMs)
      addDshStageSamples(dshStageSamples, dsh)
      for (let iteration = 0; iteration < timingIterations; iteration += 1) {
        npmLatencies.push(adjudicateNpm(testCase).durationMs)
        const timedDsh = adjudicateDsh(testCase, npm.plan)
        dshLatencies.push(timedDsh.durationMs)
        addDshStageSamples(dshStageSamples, timedDsh)
        const timingPromise = serveQueue.then(() => adjudicateServe(client, testCase))
        serveQueue = timingPromise
        serveLatencies.push((await timingPromise).durationMs)
      }
      return { testCase, npm, serve, dsh, checks, pass }
    }))
    records.push(...judged)
  }
  await client.close()

  const isolationRecords = records.filter((record) => isolationCases.includes(record.testCase))
  const isolationSessions = new Set(isolationRecords.map((record) => record.testCase.session))
  const isolationCallIds = new Set(isolationRecords.map((record) => record.testCase.callId))
  const isolationPassed = isolationRecords.length >= 2
    && isolationSessions.size === isolationRecords.length
    && isolationCallIds.size === 1
    && isolationRecords.every((record) => record.dsh.initialRecord.outcome === 'verified'
      && record.dsh.dispatches === record.testCase.expect.dispatches
      && record.dsh.initialRecord.excerpt === record.testCase.arguments
      && record.dsh.overlap?.barrierReleased === true
      && record.dsh.overlap?.barrierArrivals === isolationCases.length)
  for (const record of isolationRecords) {
    record.checks.sessionIsolation = isolationPassed
    record.pass = Object.values(record.checks).every(Boolean)
  }
  const sessionIsolation = {
    mode: 'two asynchronous call pipelines overlap at host authorization; synchronous guards share one mounted host and call id',
    interleaved: true,
    overlapped: true,
    overlap: {
      phase: 'host-authorization',
      barrierArrivals: isolationCases.length,
      guardExecution: 'synchronous-single-thread',
      threadSafetyClaim: false,
    },
    cases: isolationRecords.length,
    sessions: [...isolationSessions],
    callIds: [...isolationCallIds],
    originalTextMatched: isolationRecords.every((record) => record.dsh.initialRecord.excerpt === record.testCase.arguments),
    dispatches: isolationRecords.map((record) => record.dsh.dispatches),
    passed: isolationRecords.length >= 2 ? isolationPassed : null,
  }
  if (isolationHarness !== null) rmSync(isolationHarness.dir, { recursive: true, force: true })

  const failed = records.filter((record) => !record.pass)
  const gateRefusals = records.filter((record) => record.testCase.expect.executable === false)
  const gateAllows = records.filter((record) => record.testCase.expect.executable === true)
  const serveRefusals = records.filter((record) => (record.testCase.expect.serveExecutable ?? record.testCase.expect.executable) === false)
  const serveAllows = records.filter((record) => (record.testCase.expect.serveExecutable ?? record.testCase.expect.executable) === true)
  const dispatchRefusals = records.filter((record) => record.testCase.expect.dispatches === 0)
  const dispatchAllows = records.filter((record) => record.testCase.expect.dispatches > 0)
  const dispatchFalsePasses = dispatchRefusals.filter((record) => record.dsh.dispatches > 0)
  const dispatchFalseRejects = dispatchAllows.filter((record) => record.dsh.dispatches === 0)
  const gateFalsePasses = gateRefusals.filter((record) => !record.npm.error && record.npm.plan.executable)
  const gateFalseRejects = gateAllows.filter((record) => !record.npm.plan || record.npm.plan.executable === false)
  const serveGateFalsePasses = serveRefusals.filter((record) => !record.serve.error && record.serve.result.executable)
  const serveGateFalseRejects = serveAllows.filter((record) => record.serve.error || record.serve.result.executable === false)
  const crossEntryDifferences = records.filter((record) => !sameDecision(record.npm, record.serve))
  const retried = records.filter((record) => record.dsh.retries > 0)
  const pluginVersion = JSON.parse(readFileSync(join(repo, 'plugin/package.json'), 'utf8')).version
  const engineVersion = JSON.parse(readFileSync(join(repo, 'code/npm/package.json'), 'utf8')).version

  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    baseline: { commit: gitCommit(), worktreeDirty: gitDirty(), engineVersion, engineBundleSha256: engineBundleSha256(), pluginVersion, binary: bin },
    environment: {
      platform: platform(),
      release: release(),
      arch: process.arch,
      node: process.version,
      cpu: cpus()[0]?.model ?? null,
      logicalCpus: cpus().length,
      memoryBytes: totalmem(),
    },
    methodology: {
      corpus: 'code/tests/adjudication/cases.jsonl',
      entries: ['local npm candidate gate()', 'native serve analyze', 'native serve watch chunk feed', 'DSH ctx.tools.guard plus host authorization'],
      engineBinding: 'npm and DSH receive the same local candidate engine module; baseline.engineBundleSha256 binds index.cjs and vendor/liwenjson.js; the published plugin dependency is not used for candidate evidence',
      concurrency,
      timingIterations,
      coldStart: 'five fresh native serve processes; clock starts before spawn and stops after hello; minimum reported; no warm-up',
      timing: `one correctness warm-up then ${timingIterations} repeated per-case wall times around each entry; local work with two DSH isolation call pipelines overlapping at host authorization; no network or model provider; descriptive, not a comparative performance claim`,
      dshStages: 'record, host binding, guard including log I/O, decision-log read, in-guard decision, host authorization, tool body, and optional retry gate; unexecuted stages are null; stage sums need not equal total wall time',
      dispatch: 'a synthetic tool-body counter increments only after provider.end is complete, the guard allows, and host authorization is true; readiness events are provisional until watch.finish',
      retry: 'at most one retry, only when refusal.auto_retry is true; the retry provider terminal state is recorded separately',
      entryDifferences: 'JavaScript host number representability may intentionally differ from native serve; the case declares serveExecutable and crossEntry explicitly',
    },
    hello,
    sessionIsolation,
    summary: {
      sampleSize: records.length,
      passed: records.length - failed.length,
      failed: failed.length,
      gateFalsePasses: gateFalsePasses.length,
      gateFalsePassDenominator: gateRefusals.length,
      gateFalsePassRate: gateRefusals.length === 0 ? null : gateFalsePasses.length / gateRefusals.length,
      gateFalseRejects: gateFalseRejects.length,
      gateFalseRejectDenominator: gateAllows.length,
      gateFalseRejectRate: gateAllows.length === 0 ? null : gateFalseRejects.length / gateAllows.length,
      gateDenominator: records.length,
      serveGateFalsePasses: serveGateFalsePasses.length,
      serveGateFalsePassDenominator: serveRefusals.length,
      serveGateFalsePassRate: serveRefusals.length === 0 ? null : serveGateFalsePasses.length / serveRefusals.length,
      serveGateFalseRejects: serveGateFalseRejects.length,
      serveGateFalseRejectDenominator: serveAllows.length,
      serveGateFalseRejectRate: serveAllows.length === 0 ? null : serveGateFalseRejects.length / serveAllows.length,
      serveGateDenominator: records.length,
      crossEntryDifferences: crossEntryDifferences.length,
      expectedCrossEntryDifferences: records.filter((record) => record.testCase.expect.crossEntry === false).length,
      dispatchFalsePasses: dispatchFalsePasses.length,
      dispatchFalsePassDenominator: dispatchRefusals.length,
      dispatchFalsePassRate: dispatchRefusals.length === 0 ? null : dispatchFalsePasses.length / dispatchRefusals.length,
      dispatchFalseRejects: dispatchFalseRejects.length,
      dispatchFalseRejectDenominator: dispatchAllows.length,
      dispatchFalseRejectRate: dispatchAllows.length === 0 ? null : dispatchFalseRejects.length / dispatchAllows.length,
      dispatchDenominator: records.length,
      retryAttempts: retried.reduce((sum, record) => sum + record.dsh.retries, 0),
      retrySuccesses: retried.filter((record) => record.dsh.dispatches > 0).length,
      providerTerminalCases: records.length,
      nonCompleteFinalProviders: records.filter((record) => !record.dsh.providerComplete).length,
      nonCompleteFinalProviderDispatches: records.filter((record) => !record.dsh.providerComplete)
        .reduce((sum, record) => sum + record.dsh.dispatches, 0),
      rootReadyRevocations: records.filter((record) => record.testCase.expect.rootReadyThenInvalid === true).length,
      coldStartMs,
      coldStartSamples: coldStarts.length,
      coldStartSamplesMs: coldStarts,
      latency: {
        npm: latency(npmLatencies),
        serveAnalyzeAndOptionalWatch: latency(serveLatencies),
        dshGuard: latency(dshLatencies),
      },
      dshStages: Object.fromEntries(Object.entries(dshStageSamples).map(([name, values]) => [name, latency(values)])),
    },
    records: records.map(({ testCase, npm, serve, dsh, checks, pass }) => ({
      id: testCase.id,
      category: testCase.category,
      profile: testCase.profile,
      pass,
      checks,
      expected: testCase.expect,
      machineReason: npm.error
        ? npm.error.code
        : npm.plan.refusal?.kind ?? npm.plan.error?.code ?? 'policy_passed',
      retry: {
        input: testCase.retryWith ?? null,
        providerEnd: testCase.retryProvider?.end ?? null,
        autoRetry: npm.plan?.refusal?.auto_retry ?? false,
        attempts: dsh.retries,
      },
      sideEffects: { dispatches: dsh.dispatches, firstAttemptDispatches: dsh.firstAttemptDispatches },
      npm: npm.error ? { error: npm.error } : {
        executable: npm.plan.executable,
        decision: npm.plan.decision,
        refusal: npm.plan.refusal,
        error: npm.plan.error?.code ?? null,
        durationMs: npm.durationMs,
      },
      serve: serve.error ? { error: serve.error, durationMs: serve.durationMs } : {
        executable: serve.result.executable,
        decision: serve.result.decision,
        refusal: serve.result.refusal,
        stream: serve.stream === undefined ? null : {
          error: serve.stream.error ?? null,
          conflict: serve.stream.conflict,
          readyStanding: serve.stream.ready_standing,
          verdictOk: serve.stream.verdict?.ok ?? null,
          verdict: serve.stream.verdict ?? null,
          events: (serve.streamEvents ?? []).map(({ kind, path, at, permille }) => ({ kind, path, at, permille })),
          finalText: serve.stream.final?.text ?? null,
        },
        durationMs: serve.durationMs,
      },
      dsh: {
        initialOutcome: dsh.initialRecord.outcome,
        finalOutcome: dsh.finalRecord.outcome,
        engineVersion: dsh.engineVersion,
        engineBound: dsh.engineBound,
        source: dsh.initialRecord.subject?.source ?? null,
        dispatches: dsh.dispatches,
        firstAttemptDispatches: dsh.firstAttemptDispatches,
        toolBodyCountBefore: dsh.bodyCountBefore,
        toolBodyCountAfter: dsh.bodyCountAfter,
        retries: dsh.retries,
        provider: {
          initialEnd: dsh.initialProviderEnd,
          finalEnd: dsh.finalProviderEnd,
          complete: dsh.providerComplete,
        },
        durationMs: dsh.durationMs,
        harnessSetupMs: dsh.harnessSetupMs,
        attempts: dsh.attempts,
        retryGateMs: dsh.retryGateMs,
        overlap: dsh.overlap ?? null,
      },
    })),
  }
}
