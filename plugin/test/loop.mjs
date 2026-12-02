/**
 * Loop-guard tests: the pure detector plus the real host hooks through a fake
 * Cordis context, including the user-questions decision card.
 *
 * The detector tests build settled attempts directly (assistant/message +
 * tool/result), so the rules are exercised without a model or a Harness
 * process. The host tests use the real `applyWithDeps`, the real engine, and a
 * fake `agent/pre-step` waterfall with a fake `userQuestions.ask()`.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { applyWithDeps } from '../src/host.js'
import { resolveConfig } from '../src/config.js'
import {
  CHOICE_LABELS,
  LOOP_RULES,
  SpinTracker,
  editResumeMessage,
  pauseQuestion,
} from '../src/loop.js'
import * as candidateEngine from '../../code/npm/index.mjs'

// ── fake context ───────────────────────────────────────────────────────────

/**
 * `on()` stores every listener. `waterfall()` runs them in registration order;
 * the terminal decision is the one the real host would return. `get()` exposes
 * only the services a test provides, so the plugin's optional
 * `userQuestions` lookup is exercised exactly as in a headless profile.
 */
function fakeCtx({ services = {}, guard = true } = {}) {
  const listeners = new Map()
  const guards = new Map()
  const log = []
  const ctx = {
    logger: {
      info(message) { log.push(['info', message]) },
      warn(message) { log.push(['warn', message]) },
    },
    tools: {
      get() { return { parameters: { type: 'object' } } },
      ...(guard ? {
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
    effect(register) {
      register()
    },
    get(name) {
      return services[name]
    },
    emit(event, ...args) {
      for (const listener of listeners.get(event) ?? []) listener(...args)
    },
    waterfall(event, payload, terminal) {
      const list = listeners.get(event) ?? []
      let index = 0
      const next = () => {
        if (index >= list.length) return terminal()
        const listener = list[index]
        index += 1
        return listener(payload, next)
      }
      return next()
    },
    get listenerCount() {
      return [...listeners.values()].reduce((count, list) => count + list.length, 0)
    },
    get guardCount() { return guards.size },
    logs: log,
  }
  return ctx
}

function userMessage(text) {
  return { id: 'u-1', role: 'user', content: [{ type: 'text', text }], source: { kind: 'user' } }
}

let callCounter = 0

/**
 * One settled model attempt. `text` is the claimed user batch; pass the same
 * text for a host re-sending the same question. `errorCode` varies to create
 * distinct failures; `success` makes a progressing sample.
 */
function attempt(tracker, key, {
  text = 'fix the same line',
  turn = 1,
  step,
  tokens = 5,
  args = '{"line":0}',
  errorName = 'LIWENJSONError',
  errorCode = 'LIWENJSON_ARGUMENT_REFUSED',
  success = false,
  withTool = true,
  interrupted = false,
  clock,
} = {}) {
  const resolvedStep = step ?? (callCounter + 1)
  const messages = text === null ? [] : [userMessage(text)]
  const candidate = tracker.beginStep(key, {
    messages,
    modelSelection: { provider: 'test', model: 'fake' },
    turn,
    step: resolvedStep,
  })
  callCounter += 1
  const callId = `call-${callCounter}`
  const content = withTool
    ? [{ type: 'tool-call', id: callId, name: 'write', arguments: args }]
    : [{ type: 'text', text: 'finished' }]
  tracker.observe(key, {
    type: 'assistant/message',
    data: {
      turn,
      step: resolvedStep,
      ...(interrupted ? { interrupted: true } : {}),
      message: { source: { provider: 'test', model: 'fake' }, content },
      ...(tokens === null ? {} : { usage: { outputTokens: tokens } }),
    },
  })
  if (withTool && !interrupted) {
    tracker.observe(key, {
      type: 'tool/result',
      data: {
        turn,
        step: resolvedStep,
        message: {
          toolCallId: callId,
          isError: !success,
          content: [{ type: 'text', text: success ? 'ok' : 'refused' }],
        },
        ...(success ? {} : { error: { name: errorName, code: errorCode } }),
      },
    })
  }
  // The next candidate is what the host would propose after this attempt.
  return { candidate, next: tracker.beginStep(key, {
    messages: [],
    modelSelection: { provider: 'test', model: 'fake' },
    turn,
    step: resolvedStep + 1,
  }) }
}

function trackerWith(overrides = {}) {
  const clock = { now: 1000 }
  const config = resolveConfig({ logPath: '/tmp/liwenjson-loop-test.jsonl', ...overrides })
  const tracker = new SpinTracker({ config, now: () => clock.now })
  return { tracker, clock }
}

const KEY = 'session-loop'

// ── config ─────────────────────────────────────────────────────────────────

test('loop defaults block, and invalid loop knobs fail at activation', () => {
  const config = resolveConfig()
  assert.equal(config.loopGuard, 'inherit')
  assert.equal(config.loopConsecutive, 4)
  assert.equal(config.loopWindowMs, 600000)
  assert.equal(config.loopShortTokens, 10)
  assert.equal(config.loopShortReplyBytes, 256)
  assert.equal(config.loopShortEqual, 'pause')
  assert.equal(config.loopFirstChar, 'pause')
  assert.equal(config.loopAlternating, 'shadow')
  assert.throws(() => resolveConfig({ loopGuard: 'block' }), /config "loopGuard"/)
  assert.throws(() => resolveConfig({ loopConsecutive: 1 }), /config "loopConsecutive"/)
  assert.throws(() => resolveConfig({ loopShortEqual: 'shadow' }), /config "loopShortEqual"/)
  assert.throws(() => resolveConfig({ loopWindowMs: 0 }), /config "loopWindowMs"/)
})

// ── detector rules ─────────────────────────────────────────────────────────

test('four equal short token replies with distinct failures pause SHORT_EQUAL_TOKENS', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, {
      step: index + 1,
      tokens: 5,
      args: `{"line":${index}}`,
      errorCode: `E${index}`,
    })
  }
  const decision = tracker.evaluate(last.next)
  assert.equal(decision.action, 'pause')
  assert.equal(decision.rule, LOOP_RULES.SHORT_EQUAL)
  assert.equal(decision.attempts, 4)
  assert.ok(decision.evidence.includes(LOOP_RULES.SHORT_EQUAL))
  assert.equal(tracker.snapshot(KEY).pause.rule, LOOP_RULES.SHORT_EQUAL)
})

test('progress breaks the chain: a later success allows the next request', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, {
      step: index + 1,
      tokens: 5,
      args: `{"line":${index}}`,
      errorCode: `E${index}`,
      success: index === 2,
    })
  }
  const decision = tracker.evaluate(last.next)
  assert.equal(decision.action, 'allow')
  assert.equal(tracker.snapshot(KEY).samples, 4)
})

test('a stable failure key pauses SAME_FAILURE_NO_PROGRESS even when tokens differ', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, {
      step: index + 1,
      tokens: 5 + index,
      args: `{"line":${index}}`,
      errorCode: 'LIWENJSON_ARGUMENT_REFUSED',
    })
  }
  const decision = tracker.evaluate(last.next)
  assert.equal(decision.action, 'pause')
  assert.equal(decision.rule, LOOP_RULES.SAME_FAILURE)
  assert.equal(decision.attempts, 4)
})

test('the same short first character pauses SAME_FIRST_CHAR_NO_PROGRESS', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, {
      step: index + 1,
      tokens: 5 + index,
      args: `{"line":${index}}`,
      errorCode: `E${index}`,
    })
  }
  const decision = tracker.evaluate(last.next)
  assert.equal(decision.action, 'pause')
  assert.equal(decision.rule, LOOP_RULES.SAME_FIRST_CHAR)
  assert.ok(decision.evidence.includes(LOOP_RULES.SAME_FIRST_CHAR))
})

test('alternating A/B failures stay shadowed by default and pause when configured', () => {
  for (const [policy, action] of [['shadow', 'allow'], ['pause', 'pause']]) {
    const { tracker } = trackerWith({ loopAlternating: policy, loopShortEqual: 'evidence', loopFirstChar: 'evidence' })
    let last
    for (let index = 0; index < 6; index += 1) {
      const left = index % 2 === 0
      last = attempt(tracker, KEY, {
        step: index + 1,
        tokens: 20,
        args: left ? '{"a":1}' : '[1]',
        errorCode: left ? 'A' : 'B',
      })
    }
    const decision = tracker.evaluate(last.next)
    assert.equal(decision.action, action)
    if (action === 'allow') {
      assert.ok(decision.evidence.includes(LOOP_RULES.ALTERNATING))
    } else {
      assert.equal(decision.rule, LOOP_RULES.ALTERNATING)
    }
  }
})

test('the evidence window expires and the next request is allowed', () => {
  const { tracker, clock } = trackerWith({ loopWindowMs: 1000 })
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, {
      step: index + 1,
      tokens: 5,
      args: `{"line":${index}}`,
      errorCode: `E${index}`,
    })
  }
  clock.now += 2000
  const late = tracker.beginStep(KEY, { messages: [], modelSelection: { provider: 'test', model: 'fake' }, turn: 1, step: 9 })
  const decision = tracker.evaluate(late)
  assert.equal(decision.action, 'allow')
})

test('a new user intent resets the series; a re-sent identical question does not', () => {
  const { tracker } = trackerWith()
  attempt(tracker, KEY, { step: 1, errorCode: 'E1' })
  attempt(tracker, KEY, { step: 2, errorCode: 'E2' })
  // Same normalized text (whitespace changes do not matter).
  attempt(tracker, KEY, { step: 3, text: '  fix   the same line ', errorCode: 'E3' })
  const snapshot = tracker.snapshot(KEY)
  assert.equal(snapshot.seriesId, 1, 'the re-sent question stays in the same series')
  assert.equal(snapshot.samples, 3)

  // A genuinely different instruction starts a new series and clears the chain.
  tracker.beginStep(KEY, {
    messages: [userMessage('do something else')],
    modelSelection: { provider: 'test', model: 'fake' },
    turn: 2,
    step: 1,
  })
  assert.equal(tracker.snapshot(KEY).seriesId, 2)
  assert.equal(tracker.snapshot(KEY).samples, 0)
})

// ── pause, permit, stop ────────────────────────────────────────────────────

test('continue once consumes one permit and re-pauses when the probe makes no progress', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, { step: index + 1, tokens: 5, args: `{"line":${index}}`, errorCode: `E${index}` })
  }
  const decision = tracker.evaluate(last.next)
  assert.equal(decision.action, 'pause')
  tracker.grantPermit(decision.pause, last.next)
  assert.equal(tracker.consumePermit(last.next), true)
  assert.equal(tracker.snapshot(KEY).pause, null)
  assert.equal(tracker.shouldBlockSend(KEY), false, 'the permit is consumed before the send')

  // The authorized attempt fails exactly like the previous ones.
  const probeAttempt = attempt(tracker, KEY, { step: 5, tokens: 5, args: '{"line":4}', errorCode: 'E4' })
  const again = tracker.evaluate(probeAttempt.next)
  assert.equal(again.action, 'pause')
  assert.equal(again.rule, LOOP_RULES.CONTINUE_ONCE)
})

test('continue once followed by progress clears the probe and allows', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, { step: index + 1, tokens: 5, args: `{"line":${index}}`, errorCode: `E${index}` })
  }
  const decision = tracker.evaluate(last.next)
  tracker.grantPermit(decision.pause, last.next)
  tracker.consumePermit(last.next)
  const probeAttempt = attempt(tracker, KEY, {
    step: 5,
    tokens: 30,
    args: '{"line":"new"}',
    success: true,
  })
  const after = tracker.evaluate(probeAttempt.next)
  assert.equal(after.action, 'allow')
})

test('stop rejects until a new user intent; a new intent unlocks', () => {
  const { tracker } = trackerWith()
  let last
  for (let index = 0; index < 4; index += 1) {
    last = attempt(tracker, KEY, { step: index + 1, tokens: 5, errorCode: `E${index}` })
  }
  const decision = tracker.evaluate(last.next)
  tracker.grantPermit(decision.pause, last.next)
  tracker.resolveStop(last.next)
  assert.equal(tracker.evaluate(last.next).rule, LOOP_RULES.STOPPED)
  assert.equal(tracker.shouldBlockSend(KEY), true)

  const newIntent = tracker.beginStep(KEY, {
    messages: [userMessage('a different task')],
    modelSelection: { provider: 'test', model: 'fake' },
    turn: 2,
    step: 1,
  })
  assert.equal(tracker.evaluate(newIntent).action, 'allow')
  assert.equal(tracker.shouldBlockSend(KEY), false)
})

test('the pause card names all three choices and never embeds raw content', () => {
  const card = pauseQuestion(
    { rule: LOOP_RULES.SAME_FAILURE, attempts: 4 },
    [LOOP_RULES.SHORT_EQUAL],
  )
  assert.deepEqual(card.options.map((option) => option.label), [
    CHOICE_LABELS.continue, CHOICE_LABELS.edit, CHOICE_LABELS.stop,
  ])
  assert.match(card.question, /paused this run/)
  assert.match(card.detail, /same stable failure/)
  assert.doesNotMatch(card.detail, /{"line"/)
  const edit = editResumeMessage('original prompt', '  use line 3  ')
  assert.equal(edit.role, 'user')
  assert.equal(edit.source.kind, 'user')
  assert.equal(edit.content[0].text, 'original prompt\n\nuse line 3')
})

// ── host integration ───────────────────────────────────────────────────────

function harness({ answer, extra = {}, services } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'liwenjson-loop-host-'))
  const logPath = join(dir, 'loop.jsonl')
  const userQuestions = answer === undefined ? undefined : {
    asked: [],
    async ask(request) {
      this.asked.push(request)
      return { answers: [{ id: 'liwenjson-loop', selected: [answer] }] }
    },
  }
  const ctx = fakeCtx({ services: services ?? (userQuestions === undefined ? {} : { userQuestions }) })
  applyWithDeps(ctx, {
    logPath,
    logLevel: 'full',
    loopGuard: 'enforce',
    ...extra,
  }, { loadEngine: () => candidateEngine })
  const session = { id: 'session-host', events: [] }
  const agent = {
    id: 'agent-host',
    session,
    followups: [],
    followup(message) { this.followups.push(message) },
  }
  const lines = () => readFileSync(logPath, 'utf8').trim().split('\n').map((line) => JSON.parse(line))
  const waterfall = (event, payload) => ctx.waterfall(event, payload, defaultTerminal(event, payload))
  return { ctx, session, agent, userQuestions, logPath, lines, waterfall }
}

function defaultTerminal(event, payload) {
  if (event === 'agent/pre-step') return () => ({ kind: 'enter', messages: payload.messages })
  if (event === 'agent/request-error') return () => undefined
  if (event === 'llm/stream') return () => []
  return () => undefined
}

async function hostAttempt(h, step, {
  tokens = 5, args = '{"line":0}', errorCode = 'E', preStep = true,
} = {}) {
  // The real loop asks pre-step before every model request; the candidate this
  // builds is what the following reply is attributed to.
  if (preStep) {
    const decision = await h.waterfall('agent/pre-step', preStepPayload(h, step))
    assert.equal(decision.kind, 'enter', `attempt ${step} must enter`)
  }
  const callId = `host-${step}`
  h.ctx.emit('session/event', h.session, {
    type: 'user/message',
    data: { ...userMessage('fix the same line') },
  })
  h.ctx.emit('session/event', h.session, {
    type: 'request/header',
    data: { header: { config: { provider: 'test', model: 'fake' }, tools: [{ name: 'write' }] } },
  })
  h.ctx.emit('session/event', h.session, {
    type: 'assistant/message',
    data: {
      turn: 1,
      step,
      message: {
        source: { provider: 'test', model: 'fake' },
        content: [{ type: 'tool-call', id: callId, name: 'write', arguments: args }],
      },
      usage: { outputTokens: tokens },
    },
  })
  h.ctx.emit('session/event', h.session, {
    type: 'tool/result',
    data: {
      turn: 1,
      step,
      message: {
        toolCallId: callId,
        isError: true,
        content: [{ type: 'text', text: 'refused' }],
      },
      error: { name: 'LIWENJSONError', code: errorCode },
    },
  })
}

function preStepPayload(h, step) {
  return {
    agent: h.agent,
    messages: [userMessage('fix the same line')],
    turn: 1,
    step,
    signal: { aborted: false },
    modelSelection: { provider: 'test', model: 'fake' },
  }
}

test('host: four failed attempts make the fifth pre-step ask and block', async () => {
  const h = harness({ answer: undefined }) // no user-questions service (headless)
  for (let step = 1; step <= 4; step += 1) {
    await hostAttempt(h, step, { tokens: 5, args: `{"line":${step}}`, errorCode: `E${step}` })
  }
  const decision = await h.waterfall('agent/pre-step', preStepPayload(h, 5))
  assert.equal(decision.kind, 'reject')
  const record = h.lines().find((line) => line.kind === 'loop' && line.outcome === 'paused')
  assert.equal(record.rule, LOOP_RULES.SHORT_EQUAL)
  assert.equal(record.action, 'deny')
  assert.equal(record.attempts, 4)
})

test('host: "Continue once" enters exactly one step and a repeat pauses again', async () => {
  const h = harness({ answer: CHOICE_LABELS.continue })
  for (let step = 1; step <= 4; step += 1) {
    await hostAttempt(h, step, { tokens: 5, args: `{"line":${step}}`, errorCode: `E${step}` })
  }
  const first = await h.waterfall('agent/pre-step', preStepPayload(h, 5))
  assert.equal(first.kind, 'enter', 'the user authorized this one request')
  assert.equal(h.userQuestions.asked.length, 1)
  assert.equal(h.userQuestions.asked[0].questions[0].options.length, 3)
  const resolved = h.lines().find((line) => line.kind === 'loop' && line.outcome === 'resolved')
  assert.equal(resolved.choice, 'continue_once')

  // The authorized request failed identically: the next pre-step pauses again.
  await hostAttempt(h, 5, { tokens: 5, args: '{"line":4}', errorCode: 'E4', preStep: false })
  const second = await h.waterfall('agent/pre-step', preStepPayload(h, 6))
  assert.equal(second.kind, 'enter', 'the second Continue once authorizes step 6')
  assert.equal(h.userQuestions.asked.length, 2)
  const paused = h.lines().filter((line) => line.kind === 'loop' && line.outcome === 'paused').at(-1)
  assert.equal(paused.rule, LOOP_RULES.CONTINUE_ONCE)
})

test('host: "Stop this run" rejects and the adapter send gate stays closed', async () => {
  const h = harness({ answer: CHOICE_LABELS.stop })
  for (let step = 1; step <= 4; step += 1) {
    await hostAttempt(h, step, { tokens: 5, args: `{"line":${step}}`, errorCode: `E${step}` })
  }
  const decision = await h.waterfall('agent/pre-step', preStepPayload(h, 5))
  assert.equal(decision.kind, 'reject')
  assert.equal(h.lines().find((line) => line.outcome === 'resolved').choice, 'stop')

  assert.throws(
    () => h.waterfall('llm/stream', { sessionId: h.session.id, provider: 'test', model: 'fake' }),
    (error) => error.code === 'LIWENJSON_LOOP_PAUSED',
  )
  assert.equal(await h.waterfall('agent/request-error', { agent: h.agent }), undefined)
  assert.equal(h.lines().some((line) => line.outcome === 'blocked_send'), true)
})

test('host: "Edit and continue" queues the edited instruction and rejects the turn', async () => {
  // A custom free-text answer is treated as the edit text.
  const h2 = harness({ answer: CHOICE_LABELS.edit, services: { userQuestions: {
    async ask() {
      return { answers: [{ id: 'liwenjson-loop', selected: [CHOICE_LABELS.edit], custom: 'use line 3' }] }
    },
  } } })
  for (let step = 1; step <= 4; step += 1) {
    await hostAttempt(h2, step, { tokens: 5, args: `{"line":${step}}`, errorCode: `E${step}` })
  }
  const decision = await h2.waterfall('agent/pre-step', preStepPayload(h2, 5))
  assert.equal(decision.kind, 'reject')
  assert.equal(h2.agent.followups.length, 1)
  assert.match(h2.agent.followups[0].content[0].text, /use line 3/)
  assert.equal(h2.lines().find((line) => line.outcome === 'resolved').choice, 'edit_resume')
})

test('host: shadow mode records would_pause and allows the request', async () => {
  const h = harness({ answer: undefined, extra: { loopGuard: 'shadow' } })
  for (let step = 1; step <= 4; step += 1) {
    await hostAttempt(h, step, { tokens: 5, args: `{"line":${step}}`, errorCode: `E${step}` })
  }
  const decision = await h.waterfall('agent/pre-step', preStepPayload(h, 5))
  assert.equal(decision.kind, 'enter')
  const record = h.lines().find((line) => line.kind === 'loop')
  assert.equal(record.outcome, 'would_pause')
  assert.equal(record.action, 'allow')
})

test('host: loopGuard off registers no loop hook', () => {
  const h = harness({ answer: undefined, extra: { loopGuard: 'off' } })
  assert.equal(h.ctx.listenerCount, 1, 'only the evidence listener remains')
})
