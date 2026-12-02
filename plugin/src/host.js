/**
 * Host entry for `liwenjson-dsh`.
 *
 * Enforcement is a `ctx.tools.guard()`: the monotonic stage after the
 * extensible `tools/pre-execute` waterfall and after approval, immediately
 * before dispatch. A guard cannot be re-allowed by a later listener, which is
 * what makes the refusal final. The `session/event` listener only maintains the
 * evidence caches (raw model arguments and the request header's declarations);
 * it never decides anything.
 *
 * Lifecycle: `ctx.on()` listeners are owned by Cordis and unbound when the
 * plugin unloads. The one disposer we must return explicitly is the guard's.
 * The effect body below registers only that cleanup; calling a listener disposer
 * inside an effect body would unregister the listener immediately.
 */
import { createRequire } from 'node:module'
import { resolveConfig, loopModeOf, PROFILE_NOTES } from './config.js'
import {
  engineOptions, dispatchBindingOf, enforcementOf, inScope, MAX_REASON_CHARS, pickSubject, verdictOf,
} from './gate.js'
import { createLogger, excerptOf } from './log.js'
import {
  CHOICE_LABELS, LOOP_CHOICES, LOOP_RULES, SpinTracker, editResumeMessage, pauseQuestion, textOfMessage,
} from './loop.js'

export const name = 'liwenjson-dsh'
export const inject = ['tools']

/** How many recently seen session argument strings to keep per session. */
const RECENT_PER_SESSION = 256
/** How many live sessions to cache evidence for. */
const MAX_SESSIONS = 64
/** How many declarations to keep for one header snapshot. */
const MAX_HEADER_TOOLS = 256
/** How many distinct refusal signatures to count per session. */
const MAX_REPEATS = 64
/** When an identical refusal starts carrying a loop warning. */
const REPEAT_WARN_AFTER = 3

const PLUGIN_VERSION = readPackageVersion('../package.json')
const DSH_VERSION = readPackageVersion('@deepseek-ai/dsh/package.json')

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {object} raw - the row config from `cordis.patch.yml`.
 */
export function apply(ctx, raw) {
  return applyWithDeps(ctx, raw, {
    loadEngine: defaultLoadEngine,
    pluginVersion: PLUGIN_VERSION,
    // The plugin's own resolver cannot see the app-boot package tree; the
    // runtime's `pluginPackages` service can. Keep `null` when neither works.
    dshVersion: DSH_VERSION ?? contextPackageVersion(ctx, '@deepseek-ai/dsh'),
  })
}

/**
 * Testable form of {@link apply}. The only injected dependency is the engine
 * loader, so a suite can exercise activation failures without touching the
 * installed `liwenjson` package.
 */
export function applyWithDeps(ctx, raw, deps = {}) {
  const config = resolveConfig(raw ?? {})
  if (!config.enabled) return

  const logger = createLogger({ config, logger: ctx.logger })
  const engine = (deps.loadEngine ?? defaultLoadEngine)(ctx, config)
  if (engine === null && config.enforcement === 'enforce') {
    throw new Error(
      'liwenjson-dsh: engine "liwenjson" is unavailable and enforcement is "enforce". '
      + 'Install liwenjson in the profile, or set enforcement: shadow to mount degraded.',
    )
  }

  const canGuard = typeof ctx.tools?.guard === 'function'
  if (!canGuard && config.enforcement === 'enforce') {
    throw new Error(
      'liwenjson-dsh: enforcement "enforce" requires ctx.tools.guard() from DeepSeek Harness '
      + '>= 0.2.2. This host exposes only tools/pre-execute; set enforcement: shadow or upgrade.',
    )
  }

  /** session id -> Map(callId -> {text, name}) */
  const recent = new Map()
  /** session id -> Map(tool name -> declared parameters) */
  const headers = new Map()
  /** session id -> Map(refusal signature -> identical count) */
  const repeats = new Map()
  const loopMode = loopModeOf(config)
  const loop = loopMode === 'off' ? null : new SpinTracker({ config })

  // ── evidence listeners (Cordis owns their lifetime) ───────────────────────

  ctx.on('session/event', (session, event) => {
    const key = sessionKey(session)
    if (loop !== null) {
      try {
        loop.observe(key, event)
      } catch (error) {
        logger.record({
          kind: 'loop',
          outcome: 'gate_error',
          action: 'allow',
          error: errorMessage(error),
        })
      }
    }
    if (event?.type === 'tool/call') {
      const callId = event.data?.callId
      if (typeof callId === 'string') {
        const text = typeof event.data?.arguments === 'string' ? event.data.arguments : ''
        putRecent(key, callId, { text, name: event.data?.name })
      }
      return
    }
    if (event?.type === 'tool/result') {
      const callId = event.data?.message?.callId
      if (typeof callId === 'string') recent.get(key)?.delete(callId)
      return
    }
    if (event?.type === 'request/header') {
      const tools = event.data?.header?.tools
      if (!Array.isArray(tools)) return
      const map = sessionMap(headers, key)
      map.clear()
      for (const tool of tools) {
        if (typeof tool?.name === 'string' && isSchemaObject(tool.parameters)) {
          map.set(tool.name, tool.parameters)
        }
      }
      while (map.size > MAX_HEADER_TOOLS) map.delete(map.keys().next().value)
    }
  })

  // ── enforcement ───────────────────────────────────────────────────────────

  function gate(exec) {
    const startedAt = clock()
    if (exec?.signal?.aborted === true) {
      // Cancellation wins over policy. The pipeline aborts before dispatch; a
      // refusal here would misattribute cancellation to the arguments.
      logger.record(record(exec, {
        outcome: 'skipped',
        action: 'allow',
        why: 'call cancelled before the gate',
      }))
      return undefined
    }

    let outcome
    try {
      outcome = judge(exec)
    } catch (error) {
      outcome = { kind: 'gate_error', error: errorMessage(error) }
    }
    const action = enforcementOf(outcome, config)
    const repeat = countRepeat(exec, outcome)
    if (repeat >= REPEAT_WARN_AFTER && action.action === 'deny') {
      action.reason = bounded(
        `[identical refusal #${repeat} in this session] ${action.reason}`,
      )
    }
    const entry = record(exec, {
      outcome: action.outcome,
      action: action.action,
      reason: action.reason,
      subject: subjectMeta(outcome.subject),
      schema: outcome.schema,
      detail: outcome.detail,
      why: outcome.why,
      code: outcome.code,
      error: outcome.error,
      excerptText: outcome.subject?.text,
      durationMs: Math.round((clock() - startedAt) * 10) / 10,
      repeat: repeat > 1 ? repeat : undefined,
    })
    logger.record(entry)
    return action.action === 'deny' ? { reason: action.reason, info: action.info } : undefined
  }

  let disposeGuard = null
  if (canGuard) {
    disposeGuard = ctx.tools.guard(gate)
  } else {
    // Shadow only (enforce threw above). Observe calls at the waterfall.
    ctx.on('tools/pre-execute', (exec, next) => {
      try {
        gate(exec)
      } catch (error) {
        logger.record({
          kind: 'decide',
          outcome: 'gate_error',
          action: 'allow',
          error: errorMessage(error),
        })
      }
      return next()
    })
  }

  // ── loop guard: model idling, pause, and user decision ────────────────────
  //
  // `agent/pre-step` is awaited before the loop opens a step, so a pause here
  // blocks the model request itself. The user-questions service is optional;
  // when it is absent (headless), the step is rejected and the pause stays
  // recorded. `llm/stream` is a *synchronous* waterfall, so its listener must
  // never return a Promise: it throws before `next()` to stop an adapter call
  // that slipped past pre-step.
  if (loop !== null) {
    ctx.on('agent/pre-step', async (payload, next) => {
      try {
        if (payload?.signal?.aborted === true) return next()
        const key = sessionKey(payload?.agent?.session)
        const candidate = loop.beginStep(key, payload)
        const decision = loop.evaluate(candidate)
        if (decision.action !== 'pause') return next()

        if (loopMode === 'shadow') {
          logger.record({
            kind: 'loop',
            outcome: 'would_pause',
            action: 'allow',
            rule: decision.rule,
            attempts: decision.attempts,
            evidence: decision.evidence,
            pauseId: decision.pause?.pauseId,
          })
          return next()
        }

        if (decision.rule === LOOP_RULES.STOPPED) {
          logger.record({ kind: 'loop', outcome: 'stopped', action: 'deny', rule: decision.rule })
          return { kind: 'reject' }
        }

        const pause = decision.pause
        logger.record({
          kind: 'loop',
          outcome: 'paused',
          action: 'deny',
          rule: decision.rule,
          attempts: decision.attempts,
          evidence: decision.evidence,
          pauseId: pause?.pauseId,
          revision: pause?.revision,
        })
        const answer = await askLoopDecision(payload, pause, decision)
        return await applyLoopDecision(payload, candidate, pause, answer, next)
      } catch (error) {
        logger.record({
          kind: 'loop',
          outcome: 'gate_error',
          action: 'allow',
          error: errorMessage(error),
        })
        return next()
      }
    })

    ctx.on('agent/request-error', (payload, next) => {
      try {
        if (loopMode === 'enforce'
          && loop.shouldBlockSend(sessionKey(payload?.agent?.session))) {
          logger.record({
            kind: 'loop',
            outcome: 'blocked_retry',
            action: 'deny',
            reason: 'a loop pause is active; an automatic model retry is not allowed',
          })
          return undefined
        }
      } catch (error) {
        logger.record({ kind: 'loop', outcome: 'gate_error', action: 'allow', error: errorMessage(error) })
      }
      return next()
    })

    ctx.on('llm/stream', (options, next) => {
      try {
        const purpose = options?.purpose
        if (purpose !== undefined) return next()
        const key = options?.sessionId === undefined ? null : String(options.sessionId)
        if (key === null) return next()
        loop.recordRequest(key, options)
        if (loopMode === 'enforce' && loop.shouldBlockSend(key)) {
          logger.record({
            kind: 'loop',
            outcome: 'blocked_send',
            action: 'deny',
            reason: 'LIWENJSON_LOOP_PAUSED: the model request was blocked at the adapter boundary',
          })
          const error = new Error(
            'LIWENJSON_LOOP_PAUSED: the run is paused by the LIWENJSON loop guard; '
            + 'the next model request was not sent',
          )
          error.code = 'LIWENJSON_LOOP_PAUSED'
          throw error
        }
      } catch (error) {
        if (error?.code === 'LIWENJSON_LOOP_PAUSED') throw error
        logger.record({ kind: 'loop', outcome: 'gate_error', action: 'allow', error: errorMessage(error) })
      }
      return next()
    })
  }

  /**
   * Ask the host's user-questions service. The service is optional; an absent
   * answerer is not permission to continue.
   */
  async function askLoopDecision(payload, pause, decision) {
    const service = typeof ctx.get === 'function'
      ? ctx.get('userQuestions')
      : ctx.userQuestions
    if (service === null || typeof service?.ask !== 'function') {
      return { action: 'unavailable', reason: 'no user-questions answerer is available' }
    }
    try {
      const answer = await service.ask({
        agent: payload?.agent,
        signal: payload?.signal,
        questions: [pauseQuestion(pause, decision.evidence)],
      })
      return parseLoopAnswer(answer)
    } catch (error) {
      return { action: 'unavailable', reason: errorMessage(error) }
    }
  }

  /** Map the answer card to one of the three protocol choices. */
  function parseLoopAnswer(answer) {
    const item = Array.isArray(answer?.answers)
      ? answer.answers.find((entry) => entry?.id === 'liwenjson-loop')
      : undefined
    const selected = Array.isArray(item?.selected) ? item.selected : []
    if (selected.includes(CHOICE_LABELS.continue)) return { action: LOOP_CHOICES.CONTINUE_ONCE }
    if (selected.includes(CHOICE_LABELS.stop)) return { action: LOOP_CHOICES.STOP }
    if (selected.includes(CHOICE_LABELS.edit)) {
      return { action: LOOP_CHOICES.EDIT_RESUME, text: item?.custom ?? '' }
    }
    if (typeof item?.custom === 'string' && item.custom.trim().length > 0) {
      return { action: LOOP_CHOICES.EDIT_RESUME, text: item.custom.trim() }
    }
    return { action: 'unknown' }
  }

  /** Apply the user's choice without ever widening it into a blanket allow. */
  async function applyLoopDecision(payload, candidate, pause, answer, next) {
    switch (answer.action) {
      case LOOP_CHOICES.CONTINUE_ONCE: {
        loop.grantPermit(pause, candidate)
        if (!loop.consumePermit(candidate)) {
          logger.record({
            kind: 'loop',
            outcome: 'resume_request_changed',
            action: 'deny',
            pauseId: pause?.pauseId,
            reason: 'the request changed after the decision; the pause stays closed',
          })
          return { kind: 'reject' }
        }
        logger.record({
          kind: 'loop',
          outcome: 'resolved',
          action: 'allow',
          choice: LOOP_CHOICES.CONTINUE_ONCE,
          pauseId: pause?.pauseId,
        })
        return next()
      }
      case LOOP_CHOICES.EDIT_RESUME: {
        const text = typeof answer.text === 'string' ? answer.text.trim() : ''
        if (text.length === 0) {
          logger.record({
            kind: 'loop',
            outcome: 'unanswered',
            action: 'deny',
            choice: LOOP_CHOICES.EDIT_RESUME,
            reason: 'no edited instruction was supplied; the pause stays closed',
          })
          return { kind: 'reject' }
        }
        const original = (Array.isArray(payload?.messages) ? payload.messages : [])
          .filter((message) => message?.source?.kind === 'user')
          .map((message) => textOfMessage(message))
          .join('\n')
        loop.resolveEdit(candidate)
        const message = editResumeMessage(original, text)
        if (typeof payload?.agent?.followup === 'function') {
          try {
            payload.agent.followup(message)
            logger.record({
              kind: 'loop',
              outcome: 'resolved',
              action: 'deny',
              choice: LOOP_CHOICES.EDIT_RESUME,
              pauseId: pause?.pauseId,
              reason: 'the edited instruction was queued as a new request series',
            })
          } catch (error) {
            logger.record({
              kind: 'loop',
              outcome: 'resolved',
              action: 'deny',
              choice: LOOP_CHOICES.EDIT_RESUME,
              pauseId: pause?.pauseId,
              error: errorMessage(error),
              reason: 'the edited instruction could not be queued; send it as the next user message',
            })
          }
        } else {
          logger.record({
            kind: 'loop',
            outcome: 'resolved',
            action: 'deny',
            choice: LOOP_CHOICES.EDIT_RESUME,
            pauseId: pause?.pauseId,
            reason: 'this host cannot queue a follow-up; send the edit as the next user message',
          })
        }
        return { kind: 'reject' }
      }
      case LOOP_CHOICES.STOP:
        loop.resolveStop(candidate)
        logger.record({
          kind: 'loop',
          outcome: 'resolved',
          action: 'deny',
          choice: LOOP_CHOICES.STOP,
          pauseId: pause?.pauseId,
        })
        return { kind: 'reject' }
      default:
        logger.record({
          kind: 'loop',
          outcome: 'unanswered',
          action: 'deny',
          pauseId: pause?.pauseId,
          reason: answer.reason ?? 'no valid choice was returned; the pause stays closed',
        })
        return { kind: 'reject' }
    }
  }

  // The effect body runs immediately; the returned disposer runs on unload.
  ctx.effect(() => () => {
    disposeGuard?.()
    recent.clear()
    headers.clear()
    repeats.clear()
    loop?.clear()
  }, 'liwenjson-dsh state')

  logger.record({
    kind: 'mount',
    outcome: engine === null ? 'degraded' : 'active',
    profile: config.profile,
    profileNote: PROFILE_NOTES[config.profile],
    enforcement: config.enforcement,
    inputSource: config.inputSource,
    onOriginalMissing: config.onOriginalMissing,
    schemaPolicy: config.schemaPolicy,
    onMissingSchema: config.onMissingSchema,
    onUnverifiable: config.onUnverifiable,
    onEngineError: config.onEngineError,
    loopGuard: loopMode,
    loopConsecutive: config.loopConsecutive,
    loopShortTokens: config.loopShortTokens,
    surface: canGuard ? 'tools.guard' : 'tools/pre-execute',
    coverage: canGuard ? 'shared-tool-pipeline' : 'shadow-only',
    skipTools: [...config.skipTools],
    plugin: name,
    pluginVersion: deps.pluginVersion ?? PLUGIN_VERSION,
    dsh: deps.dshVersion ?? DSH_VERSION ?? contextPackageVersion(ctx, '@deepseek-ai/dsh'),
    engine: engine?.version ?? null,
    logPath: logger.path || null,
  })
  if (config.logLevel !== 'off') {
    ctx.logger?.info?.(
      `liwenjson-dsh: ${engine === null ? 'degraded' : 'mounted'} via `
      + `${canGuard ? 'tools.guard' : 'tools/pre-execute'}; enforcement=${config.enforcement}; `
      + `engine=${engine?.version ?? 'unavailable'}; plugin=${deps.pluginVersion ?? PLUGIN_VERSION ?? '?'}`,
    )
  }

  // ── decision ─────────────────────────────────────────────────────────────

  /**
   * Count identical refusals per session, keyed by tool + code + argument
   * digest. A model that re-emits the same bytes after the same refusal is
   * looping; after REPEAT_WARN_AFTER the reason says so. Never changes action.
   */
  function countRepeat(exec, outcome) {
    const name = exec?.name
    if (typeof name !== 'string' || name.length === 0) return 1
    if (outcome?.kind === 'verified' || outcome?.kind === 'skipped' || outcome?.kind === 'schema_unsupported') return 1
    const map = sessionMap(repeats, sessionKey(exec?.agent?.session))
    const signature = `${name}|${outcome?.code ?? outcome?.kind ?? 'unknown'}|${digestOf(outcome?.subject?.text)}`
    const count = (map.get(signature) ?? 0) + 1
    map.delete(signature)
    map.set(signature, count)
    while (map.size > MAX_REPEATS) map.delete(map.keys().next().value)
    return count
  }

  /** Judge one call. Never denies; enforcementOf owns the policy. */
  function judge(exec) {
    const session = exec?.agent?.session
    const key = sessionKey(session)
    const sessionText = recordedArguments(exec, key, session)
    const subject = pickSubject(exec, sessionText, config)
    const scope = inScope(exec, subject, config)

    if (scope.scope === 'skip') return { kind: 'skipped', why: scope.why, subject }
    if (scope.scope === 'unverifiable') {
      return {
        kind: 'unverifiable',
        code: scope.code,
        why: scope.why,
        policy: subject.policy,
        subject,
      }
    }

    const schema = schemaFor(exec, key)
    if (schema.parameters === undefined && config.schemaPolicy !== 'disabled') {
      if (config.schemaPolicy === 'required' || config.onMissingSchema === 'deny') {
        return {
          kind: 'unverifiable',
          code: 'schema_missing',
          why: `no declaration for tool "${exec.name}"`,
          subject,
          schema: { source: schema.source, checked: false },
        }
      }
      // when-available + allow-with-warning: continue without a schema and say
      // so in the log. `verified` then means JSON/executability only.
    }

    if (engine === null) {
      return {
        kind: 'gate_error',
        error: 'engine unavailable; plugin mounted in shadow mode without liwenjson',
        subject,
        schema: { source: schema.source, checked: schema.parameters !== undefined },
      }
    }

    let plan
    try {
      plan = engine.analyze(subject.text, engineOptions(config, schema.parameters))
    } catch (error) {
      const message = errorMessage(error)
      if (/^E070\b/.test(message)) {
        return {
          kind: 'schema_unsupported',
          error: message,
          subject,
          schema: { source: schema.source, checked: true },
        }
      }
      throw error
    }
    const verdict = verdictOf(plan)
    if (verdict.kind === 'verified') {
      const binding = dispatchBindingOf(plan, exec)
      if (!binding.bound) {
        return {
          kind: 'unverifiable',
          code: binding.code,
          why: binding.why,
          policy: 'deny',
          subject,
          schema: { source: schema.source, checked: schema.parameters !== undefined },
        }
      }
    }
    return {
      ...verdict,
      subject,
      schema: {
        source: schema.source,
        checked: schema.parameters !== undefined,
        ...(schema.parameters === undefined ? { warning: 'schema unavailable; JSON-only judgement' } : {}),
      },
    }
  }

  /**
   * The tool's declared parameters, from the strongest available source:
   * PTC per-call schema, the model-visible session header snapshot, then the
   * live scoped registry. Never a global tool-name -> schema table.
   */
  function schemaFor(exec, key) {
    if (isSchemaObject(exec?.schema)) {
      return { parameters: exec.schema, source: 'exec.schema' }
    }
    if (exec?.parent === undefined) {
      const fromHeader = headerParameters(exec, key)
      if (fromHeader !== undefined) return { parameters: fromHeader, source: 'session-header' }
    }
    try {
      const definition = ctx.tools.get(exec.name, exec.agent, exec.toolSet)
      if (isSchemaObject(definition?.parameters)) {
        return { parameters: definition.parameters, source: 'registry' }
      }
    } catch {
      // A registry lookup failure falls through to "no declaration".
    }
    return { parameters: undefined, source: 'missing' }
  }

  /** Latest request-header declaration for this session and tool. */
  function headerParameters(exec, key) {
    const cached = headers.get(key)
    if (cached?.has(exec.name)) return cached.get(exec.name)

    const session = exec?.agent?.session
    try {
      const history = session?.toolHistory?.()
      const tool = history?.tools?.find((entry) => entry?.name === exec.name)
      if (isSchemaObject(tool?.parameters)) {
        const map = sessionMap(headers, key)
        map.set(exec.name, tool.parameters)
        return tool.parameters
      }
    } catch {
      // Fall through to the raw event log.
    }

    const events = session?.events
    if (!Array.isArray(events)) return undefined
    for (let index = events.length - 1; index >= 0; index -= 1) {
      const event = events[index]
      if (event?.type !== 'request/header') continue
      const tools = event.data?.header?.tools
      if (!Array.isArray(tools)) return undefined
      const tool = tools.find((entry) => entry?.name === exec.name)
      if (!isSchemaObject(tool?.parameters)) return undefined
      const map = sessionMap(headers, key)
      map.set(exec.name, tool.parameters)
      return tool.parameters
    }
    return undefined
  }

  /** The model's own argument string: live cache first, durable log second. */
  function recordedArguments(exec, key, session) {
    const cached = recent.get(key)?.get(exec.callId)
    if (cached !== undefined) {
      if (cached.name === undefined || cached.name === exec.name) return cached.text
    }
    const events = session?.events
    if (!Array.isArray(events)) return null
    for (let index = events.length - 1; index >= 0; index -= 1) {
      const event = events[index]
      if (event?.type !== 'tool/call') continue
      if (event.data?.callId !== exec.callId) continue
      if (typeof event.data?.name === 'string' && event.data.name !== exec.name) continue
      const text = typeof event.data?.arguments === 'string' ? event.data.arguments : null
      if (text !== null) putRecent(key, exec.callId, { text, name: exec.name })
      return text
    }
    return null
  }

  function putRecent(key, callId, value) {
    const map = sessionMap(recent, key)
    map.set(callId, value)
    while (map.size > RECENT_PER_SESSION) map.delete(map.keys().next().value)
  }

  /** One decision record, with log-only fields and a bounded excerpt. */
  function record(exec, fields) {
    const entry = {
      kind: 'decide',
      tool: typeof exec?.name === 'string' ? exec.name : null,
      callId: typeof exec?.callId === 'string' ? exec.callId : null,
    }
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) entry[key] = value
    }
    if (config.logLevel !== 'full' && typeof entry.reason === 'string') {
      // Keep summary logs short even when an older engine returns a multi-line
      // prompt. Current model-facing prompts omit raw argument context.
      const firstLine = entry.reason.split('\n')[0]
      entry.reason = firstLine.length <= 256 ? firstLine : `${firstLine.slice(0, 256)}…`
    }
    if (config.logLevel === 'full' && typeof fields.excerptText === 'string') {
      entry.excerpt = excerptOf(fields.excerptText)
    }
    delete entry.excerptText
    return entry
  }
}

/** Stable session key; `(global)` only for test doubles without an id. */
function sessionKey(session) {
  const id = session?.id
  if (typeof id === 'string' && id.length > 0) return id
  if (typeof id === 'number') return String(id)
  return '(global)'
}

/** LRU map of session -> Map; caps the number of live sessions. */
function sessionMap(store, key) {
  let map = store.get(key)
  if (map === undefined) {
    map = new Map()
  } else {
    store.delete(key)
  }
  store.set(key, map)
  while (store.size > MAX_SESSIONS) store.delete(store.keys().next().value)
  return map
}

function digestOf(text) {
  if (typeof text !== 'string') return 'none'
  let hash = 2166136261
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

function bounded(text) {
  return text.length <= MAX_REASON_CHARS ? text : `${text.slice(0, MAX_REASON_CHARS)}… [truncated by liwenjson-dsh]`
}

function subjectMeta(subject) {
  if (subject === null || typeof subject !== 'object') return undefined
  const meta = { source: subject.source }
  if (typeof subject.note === 'string') meta.note = subject.note
  if (typeof subject.policy === 'string') meta.policy = subject.policy
  return meta
}

function isSchemaObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

/** Monotonic milliseconds when available; wall clock otherwise. */
function clock() {
  return globalThis.performance?.now?.() ?? Date.now()
}

function readPackageVersion(specifier) {
  try {
    const require = createRequire(import.meta.url)
    const value = require(specifier)
    return typeof value?.version === 'string' ? value.version : null
  } catch {
    return null
  }
}

/** Ask the Harness runtime's package service; absent outside a real DSH boot. */
function contextPackageVersion(ctx, specifier) {
  try {
    const packages = ctx?.get?.('pluginPackages')
    const value = packages?.packageOf?.(specifier, import.meta.url)
    return typeof value?.version === 'string' ? value.version : null
  } catch {
    return null
  }
}

/**
 * Load the engine from the public npm package.
 *
 * A missing engine is returned as `null`; the caller decides whether that is an
 * activation failure (`enforce`) or a degraded shadow mount.
 */
function defaultLoadEngine(ctx) {
  try {
    const require = createRequire(import.meta.url)
    const engine = require('liwenjson')
    if (typeof engine?.analyze !== 'function') throw new Error('liwenjson.analyze is missing')
    return engine
  } catch (error) {
    ctx.logger?.warn?.(
      `liwenjson-dsh: engine unavailable (${errorMessage(error)}); `
      + 'install "liwenjson" in the profile (dsh plugin --profile <name> add liwenjson)',
    )
    return null
  }
}
