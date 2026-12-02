/**
 * Loop (model idling) detection and pause state.
 *
 * One sample is one *settled* logical model attempt on one session branch:
 * request → assistant reply → host disposition (tool results) → next request.
 * A sample is only formed after the reply and all of its tool results have been
 * observed, so parallel tool batches settle as one attempt.
 *
 * The detector is deliberately pure state + rules: no Cordis, no fs, no clock.
 * `src/host.js` feeds it `session/event` records and asks it before every
 * `agent/pre-step`. The design document is
 * `Doc/06-我的建议/dsh-liwen更新设计-模型空转检测与人工确认.md`.
 *
 * Rules (all require the configured number of consecutive settled samples,
 * default 4, within one window, with no confirmed progress):
 *   SAME_FAILURE_NO_PROGRESS   stable host failure key (tool + error identity)
 *   SAME_WIRE_NO_PROGRESS      the same semantic request (route + claimed input)
 *   SHORT_EQUAL_TOKENS         identical output token counts below the limit
 *   SAME_FIRST_CHAR_NO_PROGRESS identical first visible code point, short replies
 *   ALTERNATING_FAILURE_NO_PROGRESS  A B A B A B failure/reply pattern (shadow)
 *
 * `SHORT_EQUAL_TOKENS` and `SAME_FIRST_CHAR_NO_PROGRESS` are attached as
 * evidence to the stronger rules and can also pause on their own when their
 * policy is `pause` (the default, because the product asks the user).
 */

import { createHash, randomUUID } from 'node:crypto'

export const LOOP_RULES = Object.freeze({
  SAME_FAILURE: 'SAME_FAILURE_NO_PROGRESS',
  SAME_WIRE: 'SAME_WIRE_NO_PROGRESS',
  SHORT_EQUAL: 'SHORT_EQUAL_TOKENS',
  SAME_FIRST_CHAR: 'SAME_FIRST_CHAR_NO_PROGRESS',
  ALTERNATING: 'ALTERNATING_FAILURE_NO_PROGRESS',
  CONTINUE_ONCE: 'CONTINUE_ONCE_NO_PROGRESS',
  STOPPED: 'STOPPED',
})

export const LOOP_CHOICES = Object.freeze({
  CONTINUE_ONCE: 'continue_once',
  EDIT_RESUME: 'edit_resume',
  STOP: 'stop',
})

/** Labels are answer values; changing them is a protocol change. */
export const CHOICE_LABELS = Object.freeze({
  continue: 'Continue once',
  edit: 'Edit and continue',
  stop: 'Stop this run',
})

const MAX_SAMPLES = 32
const MAX_PENDING = 32
const MAX_TEXT = 2048

/** A stable, bounded digest. Logs carry digests, never full prompts or files. */
export function digest(text) {
  return createHash('sha256').update(String(text)).digest('hex').slice(0, 16)
}

/** Collapse whitespace so a tool that re-sends "the same question" is one intent. */
export function normalizeText(text) {
  return String(text ?? '').replace(/\s+/g, ' ').trim()
}

/** The first non-whitespace Unicode code point, or null for empty text. */
export function firstVisibleChar(text) {
  if (typeof text !== 'string') return null
  for (const char of text) {
    if (!/\s/.test(char)) return char
  }
  return null
}

/** Concatenate the text blocks of one message. */
export function textOfMessage(message) {
  if (message === null || typeof message !== 'object') return ''
  const content = Array.isArray(message.content) ? message.content : []
  return content
    .filter((block) => block?.type === 'text' && typeof block.text === 'string')
    .map((block) => block.text)
    .join('\n')
}

/** Reject a user-supplied value that is not a positive integer. */
function positiveInteger(value, fallback) {
  return Number.isInteger(value) && value > 0 ? value : fallback
}

/**
 * Per-session loop state and rule evaluator.
 *
 * @param {object} options
 * @param {object} options.config - resolved plugin configuration.
 * @param {() => number} [options.now] - injectable clock (milliseconds).
 */
export class SpinTracker {
  constructor({ config, now = () => Date.now() }) {
    this.config = config
    this.now = now
    this.sessions = new Map()
    this.pauseCounter = 0
  }

  /** The state bucket for one session; LRU-capped like the gate's caches. */
  session(key) {
    let state = this.sessions.get(key)
    if (state === undefined) {
      state = newSession()
      this.sessions.set(key, state)
    } else {
      this.sessions.delete(key)
      this.sessions.set(key, state)
    }
    while (this.sessions.size > 64) this.sessions.delete(this.sessions.keys().next().value)
    return state
  }

  /**
   * Observe one durable `session/event`. Only settled evidence is stored;
   * `tool/call` is not needed because the assistant reply already names it.
   *
   * @param {string} key - session key.
   * @param {object} event - the durable event record.
   */
  observe(key, event) {
    if (event === null || typeof event !== 'object') return
    const state = this.session(key)
    switch (event.type) {
      case 'request/header':
        this.observeHeader(state, event.data)
        break
      case 'user/message':
        this.observeUserMessage(state, event.data)
        break
      case 'assistant/message':
        this.observeAssistantMessage(state, event.data)
        break
      case 'tool/result':
        this.observeToolResult(state, event.data)
        break
      default:
        break
    }
  }

  /** A route/tool/header change cuts the evidence window, never a pause. */
  observeHeader(state, data) {
    const header = data?.header
    if (header === null || typeof header !== 'object') return
    const configuration = header.config ?? {}
    const toolNames = Array.isArray(header.tools)
      ? header.tools.map((tool) => (typeof tool?.name === 'string' ? tool.name : '?')).sort()
      : []
    const nextDigest = digest(JSON.stringify({
      provider: configuration.provider ?? null,
      model: configuration.model ?? null,
      reasoningEffort: configuration.reasoningEffort ?? null,
      tools: toolNames,
    }))
    if (nextDigest === state.headerDigest) return
    state.headerDigest = nextDigest
    // The host declared a substantive route change: later samples must not be
    // compared with the old ones. A persisted pause stays closed.
    state.samples = []
    state.pending.clear()
    state.callMap.clear()
    state.lastReplyHash = ''
    state.lastResultDigest = ''
    state.contextDigest = ''
    state.seriesId += 1
    state.permit = null
    // The header event is logged by the same step that is about to dispatch.
    // Re-attribute that candidate to the new series instead of losing its
    // sample to a series mismatch.
    if (state.currentCandidate !== null) refreshCandidate(state, state.currentCandidate)
    if (state.pause !== null && state.pause.state === 'CONTINUE_ONCE') {
      state.pause.state = 'PAUSED'
    }
  }

  /**
   * A real user message is a new intent (new series) unless it is the same
   * normalized text as the previous one: that is the coding host re-sending the
   * same question, which must remain in the same evidence series.
   */
  observeUserMessage(state, data) {
    if (data?.source?.kind !== 'user') return
    const text = normalizeText(textOfMessage(data))
    if (text.length === 0) return
    const nextDigest = digest(text)
    if (state.intentDigest === '') {
      state.intentDigest = nextDigest
      state.userRepeats = 1
      return
    }
    if (state.intentDigest !== nextDigest) {
      this.resetSeries(state)
      state.intentDigest = nextDigest
      state.userRepeats = 1
      return
    }
    state.userRepeats += 1
  }

  /** Capture one assistant reply as a draft; finalize when its batch settles. */
  observeAssistantMessage(state, data) {
    const message = data?.message
    if (message === null || typeof message !== 'object') return
    const turn = data.turn
    const step = data.step
    if (!Number.isInteger(turn) || !Number.isInteger(step)) return
    const key = `${turn}:${step}`
    const content = Array.isArray(message.content) ? message.content : []
    const text = textOfMessage(message)
    const toolCalls = content
      .filter((block) => block?.type === 'tool-call' && typeof block.name === 'string')
      .map((block) => ({
        id: typeof block.id === 'string' ? block.id : '',
        name: block.name,
        arguments: typeof block.arguments === 'string' ? block.arguments : '',
      }))
    const visible = text.length > 0 ? text : toolCalls.map((call) => call.arguments).join('\n')
    const firstChar = firstVisibleChar(toolCalls[0]?.arguments ?? visible)
    const usage = data.usage
    const outputTokens = Number.isInteger(usage?.outputTokens) ? usage.outputTokens : null
    const provider = message.source?.provider
    const model = message.source?.model
    const tokenSource = typeof provider === 'string' && typeof model === 'string'
      ? `${provider}/${model}`
      : null
    const draft = {
      key,
      turn,
      step,
      candidate: state.currentCandidate ?? null,
      content,
      text,
      toolCalls,
      replyHash: digest(content.map(blockSignature).join('\n')),
      firstChar,
      replyBytes: Buffer.byteLength(visible, 'utf8'),
      outputTokens,
      tokenSource,
      expected: new Set(toolCalls.map((call) => call.id).filter((id) => id.length > 0)),
      results: new Map(),
      interrupted: data.interrupted === true,
      settled: false,
      settledAt: null,
      disposition: 'unknown',
      failureKey: null,
      progress: false,
      resultDigest: '',
    }
    const previous = state.pending.get(key)
    if (previous !== undefined) {
      for (const callId of previous.expected) state.callMap.delete(callId)
    }
    state.pending.set(key, draft)
    while (state.pending.size > MAX_PENDING) {
      const oldest = state.pending.keys().next().value
      for (const callId of state.pending.get(oldest).expected) state.callMap.delete(callId)
      state.pending.delete(oldest)
    }
    for (const callId of draft.expected) state.callMap.set(callId, key)

    if (draft.interrupted) {
      this.finalize(state, draft)
    } else if (toolCalls.length === 0) {
      this.finalize(state, draft)
    }
  }

  /** Add one tool result and finalize the attempt when the batch is complete. */
  observeToolResult(state, data) {
    const message = data?.message
    const callId = message?.toolCallId ?? message?.source?.callId
    if (typeof callId !== 'string') return
    const key = state.callMap.get(callId)
    if (key === undefined) return
    const draft = state.pending.get(key)
    if (draft === undefined || draft.settled) return
    const text = textOfMessage(message)
    const isError = message?.isError === true
    const error = data.error ?? null
    draft.results.set(callId, {
      callId,
      isError,
      errorName: typeof error?.name === 'string' ? error.name : null,
      errorCode: typeof error?.code === 'string' ? error.code : null,
      text: text.length <= MAX_TEXT ? text : text.slice(0, MAX_TEXT),
      digest: digest(`${isError ? 'e' : 'o'}|${error?.name ?? ''}|${error?.code ?? ''}|${text}`),
    })
    if (draft.results.size >= draft.expected.size) this.finalize(state, draft)
  }

  /**
   * Finalize one attempt and append it to the settled samples. Progress breaks
   * the chain; failure/repeat/empty/discarded samples extend it.
   */
  finalize(state, draft) {
    if (draft.settled) return
    draft.settled = true
    draft.settledAt = this.now()
    const results = [...draft.results.values()]
    const resultDigest = digest(results.map((result) => result.digest).sort().join('|'))
    draft.resultDigest = resultDigest

    if (draft.interrupted) {
      draft.disposition = 'discarded'
      draft.failureKey = 'discarded'
    } else if (draft.toolCalls.length === 0) {
      if (draft.text.trim().length === 0) {
        draft.disposition = 'empty'
        draft.failureKey = 'empty'
      } else {
        draft.disposition = 'completed'
      }
    } else if (results.some((result) => result.isError)) {
      draft.disposition = 'rejected'
      draft.failureKey = `reject|${results
        .filter((result) => result.isError)
        .map((result) => `${result.errorName ?? 'error'}:${result.errorCode ?? ''}`)
        .sort()
        .join(',')}`
    } else if (
      state.lastReplyHash !== ''
      && state.lastReplyHash === draft.replyHash
      && state.lastResultDigest !== ''
      && state.lastResultDigest === resultDigest
    ) {
      draft.disposition = 'repeat'
      draft.failureKey = `repeat|${draft.toolCalls.map((call) => call.name).sort().join(',')}`
    } else {
      draft.disposition = 'advanced'
    }
    draft.progress = draft.disposition === 'completed' || draft.disposition === 'advanced'
    draft.wireHash = draft.candidate?.wireHash ?? ''
    draft.intentHash = draft.candidate?.intentHash ?? state.currentCandidate?.intentHash ?? ''
    draft.seriesId = draft.candidate?.seriesId ?? state.seriesId
    draft.probeId = draft.candidate?.probeId ?? null

    state.samples.push(draft)
    while (state.samples.length > MAX_SAMPLES) state.samples.shift()
    state.pending.delete(draft.key)
    for (const callId of draft.expected) state.callMap.delete(callId)
    state.lastReplyHash = draft.replyHash
    state.lastResultDigest = resultDigest
    // The request history grows by this attempt, so the next wire is a new
    // wire. `intentHash` stays stable; this is the full-request analogue.
    state.contextDigest = digest(`${state.contextDigest}|${draft.replyHash}|${resultDigest}`)
    state.counters.attemptsDetected += 1

    if (draft.progress) {
      state.probe = null
    } else if (draft.probeId !== null && state.probe?.id === draft.probeId) {
      state.probe.settled = true
      state.probe.progress = false
    }
  }

  /**
   * Build the candidate for the request the host is about to send.
   * The claimed user batch is the intent anchor: the same normalized text is
   * the same question even when the coding host re-sends it as a new turn.
   */
  beginStep(key, payload = {}) {
    const state = this.session(key)
    const now = this.now()
    const messages = Array.isArray(payload.messages) ? payload.messages : []
    const human = messages.filter((message) => message?.source?.kind === 'user')
    const text = normalizeText(human.map((message) => textOfMessage(message)).join('\n'))
    if (text.length > 0) {
      const intentDigest = digest(text)
      if (state.intentDigest === '') {
        state.intentDigest = intentDigest
        state.lastUserAt = now
        state.userRepeats = 1
      } else if (state.intentDigest !== intentDigest) {
        this.resetSeries(state)
        state.intentDigest = intentDigest
        state.lastUserAt = now
        state.userRepeats = 1
      } else {
        state.lastUserAt = now
        state.userRepeats += 1
      }
    }
    const selection = payload.modelSelection ?? {}
    const route = `${selection.provider ?? ''}/${selection.model ?? ''}/${selection.reasoningEffort ?? ''}`
    const candidate = {
      sessionKey: key,
      seriesId: state.seriesId,
      intentHash: '',
      wireHash: '',
      now,
      turn: payload.turn,
      step: payload.step,
      requestKey: `${payload.turn ?? '?'}:${payload.step ?? '?'}`,
      text,
      route,
      probeId: state.probe?.id ?? null,
    }
    refreshCandidate(state, candidate)
    state.currentCandidate = candidate
    return candidate
  }

  /**
   * Decide whether this candidate request may be sent.
   *
   * @returns {{action: 'allow'|'pause', rule?: string, evidence?: string[],
   *   attempts?: number, pause?: object}}
   */
  evaluate(candidate) {
    const state = this.session(candidate.sessionKey)
    if (state.stopped) {
      return { action: 'pause', rule: LOOP_RULES.STOPPED, evidence: [], attempts: 0, pause: state.pause }
    }
    if (state.pause !== null && state.pause.state === 'PAUSED') {
      return {
        action: 'pause',
        rule: state.pause.rule,
        evidence: state.pause.evidence,
        attempts: state.pause.attempts,
        pause: state.pause,
      }
    }
    if (state.probe?.settled === true && state.probe.progress === false) {
      const pause = this.pause(state, candidate, LOOP_RULES.CONTINUE_ONCE, [], 4)
      return { action: 'pause', rule: pause.rule, evidence: pause.evidence, attempts: pause.attempts, pause }
    }

    const rows = this.trailingSamples(state, candidate)
    const recent = rows.slice(0, this.config.loopConsecutive)
    if (recent.length < this.config.loopConsecutive) {
      return { action: 'allow', evidence: [] }
    }

    const evidence = []
    const token = recent[0].outputTokens
    const shortEqual = Number.isInteger(token)
      && token >= 0
      && token < this.config.loopShortTokens
      && recent.every((row) =>
        row.tokenSource === recent[0].tokenSource
        && row.outputTokens === token)
    if (shortEqual) evidence.push(LOOP_RULES.SHORT_EQUAL)

    const firstChar = recent[0].firstChar
    const sameFirstChar = typeof firstChar === 'string'
      && firstChar.length > 0
      && recent.every((row) =>
        row.firstChar === firstChar
        && row.replyBytes <= this.config.loopShortReplyBytes)
    if (sameFirstChar) evidence.push(LOOP_RULES.SAME_FIRST_CHAR)

    const failureKey = recent[0].failureKey
    const sameFailure = typeof failureKey === 'string'
      && failureKey.length > 0
      && recent.every((row) => row.failureKey === failureKey)
    if (sameFailure) {
      const pause = this.pause(state, candidate, LOOP_RULES.SAME_FAILURE, evidence, recent.length)
      return { action: 'pause', rule: pause.rule, evidence: pause.evidence, attempts: pause.attempts, pause }
    }

    const sameWire = candidate.wireHash
      && recent.every((row) => row.wireHash === candidate.wireHash)
    if (sameWire) {
      const pause = this.pause(state, candidate, LOOP_RULES.SAME_WIRE, evidence, recent.length)
      return { action: 'pause', rule: pause.rule, evidence: pause.evidence, attempts: pause.attempts, pause }
    }

    if (shortEqual && this.config.loopShortEqual === 'pause') {
      const pause = this.pause(state, candidate, LOOP_RULES.SHORT_EQUAL, evidence, recent.length)
      return { action: 'pause', rule: pause.rule, evidence: pause.evidence, attempts: pause.attempts, pause }
    }

    if (sameFirstChar && this.config.loopFirstChar === 'pause') {
      const pause = this.pause(state, candidate, LOOP_RULES.SAME_FIRST_CHAR, evidence, recent.length)
      return { action: 'pause', rule: pause.rule, evidence: pause.evidence, attempts: pause.attempts, pause }
    }

    const alternating = this.alternatingPattern(rows)
    if (alternating !== null) {
      evidence.push(LOOP_RULES.ALTERNATING)
      if (this.config.loopAlternating === 'pause') {
        const pause = this.pause(state, candidate, LOOP_RULES.ALTERNATING, evidence, alternating)
        return { action: 'pause', rule: pause.rule, evidence: pause.evidence, attempts: pause.attempts, pause }
      }
      return { action: 'allow', evidence }
    }
    return { action: 'allow', evidence }
  }

  /** Settled, same-series, same-intent, no-progress rows, newest first. */
  trailingSamples(state, candidate) {
    const rows = []
    const windowMs = positiveInteger(this.config.loopWindowMs, 600_000)
    for (let index = state.samples.length - 1; index >= 0; index -= 1) {
      const row = state.samples[index]
      if (row.settled !== true) break
      if (row.seriesId !== candidate.seriesId) break
      if (row.intentHash !== candidate.intentHash) break
      if (row.progress) break
      if (row.settledAt > candidate.now) break
      if (candidate.now - row.settledAt > windowMs) break
      rows.push(row)
      if (rows.length >= 8) break
    }
    return rows
  }

  /** A B A B A B over failureKey+replyHash, or null. */
  alternatingPattern(rows) {
    const length = Math.max(6, this.config.loopConsecutive + 2)
    const pattern = rows.slice(0, length).map((row) =>
      row.failureKey !== null && row.replyHash !== ''
        ? JSON.stringify([row.failureKey, row.replyHash])
        : null)
    if (pattern.length < length) return null
    const [a, b] = pattern
    if (!a || !b || a === b) return null
    const matches = pattern.every((value, index) => value === (index % 2 === 0 ? a : b))
    return matches ? length : null
  }

  /** Record one pause episode. Reuses an active pause instead of stacking. */
  pause(state, candidate, rule, evidence, attempts) {
    if (state.pause !== null && state.pause.rule === rule) {
      state.pause.evidence = evidence
      state.pause.attempts = attempts
      return state.pause
    }
    this.pauseCounter += 1
    state.revision += 1
    const pause = {
      pauseId: `pause-${this.pauseCounter}`,
      revision: state.revision,
      rule,
      evidence: [...evidence],
      attempts: Number.isInteger(attempts) ? attempts : 0,
      candidate: { wireHash: candidate.wireHash, intentHash: candidate.intentHash },
      createdAt: candidate.now,
      state: 'PAUSED',
    }
    state.pause = pause
    state.counters.episodesPaused += 1
    return pause
  }

  /** Authorize one attempt for this exact candidate. */
  grantPermit(pause, candidate) {
    const state = this.session(candidate.sessionKey)
    state.permit = {
      pauseId: pause.pauseId,
      revision: pause.revision,
      wireHash: candidate.wireHash,
      requestKey: candidate.requestKey,
    }
    pause.state = LOOP_CHOICES.CONTINUE_ONCE
    return state.permit
  }

  /** Consume the permit before the send. A changed request consumes nothing. */
  consumePermit(candidate) {
    const state = this.session(candidate.sessionKey)
    if (state.permit === null) return false
    if (state.permit.wireHash !== candidate.wireHash) return false
    const pauseId = state.permit.pauseId
    state.permit = null
    state.pause = null
    state.probeCounter += 1
    state.probe = {
      id: `probe-${state.probeCounter}`,
      pauseId,
      wireHash: candidate.wireHash,
      settled: false,
      progress: null,
    }
    candidate.probeId = state.probe.id
    state.counters.continueOnce += 1
    return true
  }

  /** The user chose to edit: the host follows up with the edited message. */
  resolveEdit(candidate) {
    const state = this.session(candidate.sessionKey)
    state.pause = null
    state.permit = null
    state.probe = null
    state.stopped = false
    state.counters.editResume += 1
  }

  /** The user stopped this run: keep rejecting until a new user intent. */
  resolveStop(candidate) {
    const state = this.session(candidate.sessionKey)
    state.pause = null
    state.permit = null
    state.probe = null
    state.stopped = true
    state.stoppedSeries = state.seriesId
    state.counters.stop += 1
  }

  /**
   * The final send gate. A live pause, a pending permit, or a stopped run
   * must not reach the adapter. This is consulted synchronously by
   * `llm/stream` before the adapter is invoked.
   */
  shouldBlockSend(key) {
    const state = this.sessions.get(key)
    if (state === undefined) return false
    if (state.stopped) return true
    if (state.permit !== null) return true
    return state.pause !== null
  }

  /** Observational only: count actual adapter requests for the report. */
  recordRequest(key, options) {
    const state = this.session(key)
    state.lastRequestAt = this.now()
    state.counters.requestsSent += 1
    const tools = Array.isArray(options?.tools)
      ? options.tools.map((tool) => tool?.name ?? '?').sort()
      : []
    state.lastRequestDigest = digest(`${options?.provider ?? ''}/${options?.model ?? ''}|${tools.join(',')}`)
  }

  /** Reset evidence when a genuinely new intent or route arrives. */
  resetSeries(state) {
    state.seriesId += 1
    state.samples = []
    state.pending.clear()
    state.callMap.clear()
    state.lastReplyHash = ''
    state.lastResultDigest = ''
    state.contextDigest = ''
    state.pause = null
    state.permit = null
    state.probe = null
    state.stopped = false
    state.revision += 1
  }

  /** Structured counters for the report and for one test assertion. */
  snapshot(key) {
    const state = this.session(key)
    return {
      seriesId: state.seriesId,
      samples: state.samples.length,
      pause: state.pause === null ? null : {
        pauseId: state.pause.pauseId,
        revision: state.pause.revision,
        rule: state.pause.rule,
        attempts: state.pause.attempts,
        state: state.pause.state,
      },
      stopped: state.stopped,
      counters: { ...state.counters },
    }
  }

  /** Drop one session (plugin unload cleanup). */
  clear() {
    this.sessions.clear()
  }
}

/** Recompute the two request fingerprints after a header/series change. */
function refreshCandidate(state, candidate) {
  const route = candidate.route ?? ''
  candidate.seriesId = state.seriesId
  candidate.intentHash = digest(`intent|${state.headerDigest}|${state.intentDigest}|${route}`)
  candidate.wireHash = digest(
    `wire|${state.headerDigest}|${state.intentDigest}|${route}|${state.contextDigest}|${candidate.text ?? ''}`,
  )
}

function newSession() {
  return {
    seriesId: 1,
    headerDigest: '',
    intentDigest: '',
    lastUserAt: 0,
    userRepeats: 0,
    samples: [],
    pending: new Map(),
    callMap: new Map(),
    pause: null,
    permit: null,
    probe: null,
    probeCounter: 0,
    stopped: false,
    stoppedSeries: 0,
    revision: 0,
    currentCandidate: null,
    lastReplyHash: '',
    lastResultDigest: '',
    contextDigest: '',
    lastRequestAt: 0,
    lastRequestDigest: '',
    counters: {
      attemptsDetected: 0,
      episodesPaused: 0,
      requestsBlocked: 0,
      requestsSent: 0,
      continueOnce: 0,
      editResume: 0,
      stop: 0,
    },
  }
}

/** One content block's stable identity for the reply fingerprint. */
function blockSignature(block) {
  if (block === null || typeof block !== 'object') return '?'
  switch (block.type) {
    case 'text':
      return `t:${block.text ?? ''}`
    case 'tool-call':
      return `c:${block.name ?? ''}:${block.arguments ?? ''}`
    case 'reasoning':
      return `r:${block.text ?? ''}`
    default:
      return `${block.type ?? '?'}`
  }
}

/**
 * Build the plugin-facing pause card. The question text is derived from
 * structured evidence only; raw prompts, file contents and secrets never
 * appear here.
 */
export function pauseQuestion(pause, evidence = {}) {
  const rule = pause?.rule ?? 'LOOP'
  const attempts = pause?.attempts ?? 4
  const because = ruleSentence(rule, evidence)
  return {
    id: 'liwenjson-loop',
    header: 'LIWENJSON',
    question: `LIWENJSON paused this run: the model repeated the same step ${attempts} times without progress (${rule}). The next model request is blocked until you choose.`,
    detail: because,
    options: [
      { label: CHOICE_LABELS.continue, description: 'Allow exactly the next model request, then ask again if it still makes no progress.' },
      { label: CHOICE_LABELS.edit, description: 'Stop this turn and queue your edited instruction as a new request series.' },
      { label: CHOICE_LABELS.stop, description: 'End this run and keep the tool results already recorded.' },
    ],
    multiSelect: false,
  }
}

function ruleSentence(rule, evidence) {
  const extra = Array.isArray(evidence) && evidence.length > 0 ? ` Evidence: ${evidence.join(', ')}.` : ''
  switch (rule) {
    case LOOP_RULES.SAME_FAILURE:
      return `The host returned the same stable failure for every attempt.${extra}`
    case LOOP_RULES.SAME_WIRE:
      return `The host re-sent the same semantic request without progress.${extra}`
    case LOOP_RULES.SHORT_EQUAL:
      return `Consecutive replies had the same short output-token count.${extra}`
    case LOOP_RULES.SAME_FIRST_CHAR:
      return `Consecutive short replies began with the same character.${extra}`
    case LOOP_RULES.ALTERNATING:
      return `The run alternated between two failure forms without progress.${extra}`
    case LOOP_RULES.CONTINUE_ONCE:
      return `The attempt you authorized still made no progress.${extra}`
    case LOOP_RULES.STOPPED:
      return 'You stopped this run; a new user instruction starts a new series.'
    default:
      return `The loop guard detected no progress.${extra}`
  }
}

/** Build the single user message used by `edit_resume`. */
export function editResumeMessage(originalText, editText) {
  const original = typeof originalText === 'string' ? originalText.trim() : ''
  const edit = typeof editText === 'string' ? editText.trim() : ''
  const content = [original, edit].filter((part) => part.length > 0).join('\n\n')
  return {
    id: randomUUID(),
    role: 'user',
    content: [{ type: 'text', text: content }],
    source: { kind: 'user' },
  }
}
