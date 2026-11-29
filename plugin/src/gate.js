/**
 * The decision core: one tool call in, one gate outcome out, plus the mapping
 * from that outcome to the host's allow/deny decision.
 *
 * Deliberately free of Cordis, fs, and the clock, so `test/run.mjs` exercises
 * every branch without a Harness process. The caller injects the engine.
 */

import { isDeepStrictEqual } from 'node:util'
import { redactSecrets } from './redact.js'

/** Stable structured error identity attached to every denial. */
export const ERROR_INFO_NAME = 'LIWENJSONError'
export const ERROR_CODES = Object.freeze({
  ARGUMENT_REFUSED: 'LIWENJSON_ARGUMENT_REFUSED',
  UNVERIFIABLE: 'LIWENJSON_UNVERIFIABLE',
  GATE_ERROR: 'LIWENJSON_GATE_ERROR',
  SCHEMA_UNSUPPORTED: 'LIWENJSON_SCHEMA_UNSUPPORTED',
})

/** Model-visible reasons are actionable and bounded; logs keep the same text. */
export const MAX_REASON_CHARS = 2000

const UNVERIFIABLE_HINTS = Object.freeze({
  input_too_large: 'Reduce the argument size below maxInputBytes or raise the configured limit.',
  original_missing: 'The gate could not find the model\'s original arguments for this call. '
    + 'Set onOriginalMissing to "canonicalize", or adjust inputSource.',
  arguments_missing: 'The host passed no arguments and the gate has no recorded text.',
  arguments_unserializable: 'The parsed arguments are not losslessly JSON-serializable.',
  schema_missing: 'The tool has no declared parameters. Register the tool, or set '
    + 'schemaPolicy to "when-available" and choose an onMissingSchema action.',
  schema_unsupported: 'The declared parameter schema is not usable by the engine.',
  dispatch_mismatch: 'The host arguments differ from the value that passed the gate. '
    + 'Do not dispatch; preserve the original JSON bytes or fix the host conversion.',
  dispatch_missing: 'The host did not provide dispatch arguments that can be bound to the checked value.',
  empty_input: 'The model emitted an empty argument string, which is not valid JSON.',
  no_input: 'The gate has no judgeable argument bytes for this call.',
})

/**
 * Map a LIWENJSON plan to a gate outcome.
 *
 * `executable: true` is the only pass. Everything else is a rejection: the
 * engine's `retry.prompt` already says what was wrong and what to re-emit.
 *
 * @param {object} plan - a result from `liwenjson.analyze`.
 * @returns {{kind: 'verified'|'rejected', reason?: string, detail: object}}
 */
export function verdictOf(plan) {
  const detail = summarize(plan)
  if (plan !== null && typeof plan === 'object' && plan.executable === true) {
    return { kind: 'verified', detail }
  }
  const prompt = plan?.retry?.prompt
  const reason = typeof prompt === 'string' && prompt.length > 0
    ? redactSecrets(prompt)
    : `LIWENJSON refused the arguments (${detail.decision}); re-emit them as valid JSON with exactly one reading.`
  return { kind: 'rejected', reason: boundedReason(reason), detail }
}

/**
 * Apply the enforcement/policy axes to an evidence outcome.
 *
 * The returned `outcome` is the log label; `action` is what the host does.
 * `shadow` never denies. `enforce` denies rejections, and consults
 * onUnverifiable / onEngineError for the two non-argument failure classes.
 *
 * @param {object} outcome - verified | rejected | unverifiable | skipped | gate_error.
 * @param {object} config - resolved configuration.
 * @returns {{action: 'allow'|'deny', outcome: string, reason?: string, info?: object}}
 */
export function enforcementOf(outcome, config) {
  switch (outcome.kind) {
    case 'verified':
      return { action: 'allow', outcome: 'verified' }
    case 'rejected':
      return config.enforcement === 'shadow'
        ? { action: 'allow', outcome: 'would_deny', reason: outcome.reason }
        : {
          action: 'deny',
          outcome: 'denied',
          reason: outcome.reason,
          info: { name: ERROR_INFO_NAME, code: ERROR_CODES.ARGUMENT_REFUSED },
        }
    case 'unverifiable': {
      if (config.enforcement === 'shadow' || outcome.policy === 'allow-unverified') {
        return {
          action: 'allow',
          outcome: 'unverifiable',
          reason: unverifiableReason(outcome, 'allow'),
        }
      }
      if (outcome.policy === 'deny' || config.onUnverifiable === 'deny') {
        return {
          action: 'deny',
          outcome: 'unverifiable',
          reason: unverifiableReason(outcome, 'deny'),
          info: { name: ERROR_INFO_NAME, code: ERROR_CODES.UNVERIFIABLE },
        }
      }
      return {
        action: 'allow',
        outcome: 'unverifiable',
        reason: unverifiableReason(outcome, 'allow'),
      }
    }
    case 'skipped':
      return { action: 'allow', outcome: 'skipped', reason: outcome.why }
    case 'gate_error': {
      const action = config.enforcement === 'shadow' || config.onEngineError === 'allow'
        ? 'allow'
        : 'deny'
      const disposition = action === 'deny'
        ? 'the tool was not run'
        : 'the tool is allowed despite the gate failure'
      const reason = boundedReason(
        redactSecrets(
          `LIWENJSON could not evaluate these arguments (gate_error); ${disposition}. `
          + 'This is a plugin or host failure, not an argument error. '
          + `Cause: ${outcome.error}`,
        ),
      )
      if (action === 'allow') return { action, outcome: 'gate_error', reason }
      return {
        action,
        outcome: 'gate_error',
        reason,
        info: { name: ERROR_INFO_NAME, code: ERROR_CODES.GATE_ERROR },
      }
    }
    case 'schema_unsupported': {
      const action = config.enforcement === 'shadow' ? 'allow' : 'deny'
      const reason = boundedReason(
        redactSecrets(
          `LIWENJSON could not enforce the declared schema; ${action === 'deny' ? 'the tool was not run' : 'shadow mode allows the call'}. `
          + 'This is a maintainer or host declaration failure, not a model argument error. '
          + 'Fix the tool declaration; do not retry the arguments. '
          + `Cause: ${outcome.error}`,
        ),
      )
      if (action === 'allow') return { action, outcome: 'schema_unsupported', reason }
      return {
        action,
        outcome: 'schema_unsupported',
        reason,
        info: { name: ERROR_INFO_NAME, code: ERROR_CODES.SCHEMA_UNSUPPORTED },
      }
    }
    default:
      return enforcementOf({ kind: 'gate_error', error: `unknown outcome kind ${outcome.kind}` }, config)
  }
}

function unverifiableReason(outcome, action) {
  const hint = outcome.code === 'original_missing' && outcome.policy === 'allow-unverified'
    ? 'The parsed arguments are allowed without checking the model\'s original text.'
    : UNVERIFIABLE_HINTS[outcome.code] ?? UNVERIFIABLE_HINTS.no_input
  const detail = outcome.why ? ` (${outcome.why})` : ''
  const disposition = action === 'deny'
    ? 'the tool was not run'
    : 'the tool is allowed without verification'
  return boundedReason(
    redactSecrets(
      `LIWENJSON could not verify these arguments (${outcome.code}${detail}); `
      + `${disposition}. ${hint}`,
    ),
  )
}

function boundedReason(text) {
  if (typeof text !== 'string') return String(text)
  return text.length <= MAX_REASON_CHARS ? text : `${text.slice(0, MAX_REASON_CHARS)}… [truncated by liwenjson-dsh]`
}

/** The structured part of a plan: what the host shows and the log keeps. */
export function summarize(plan) {
  if (plan === null || typeof plan !== 'object') return { decision: 'unknown' }
  return {
    decision: plan.decision ?? 'unknown',
    exactness: plan.exactness ?? 'unknown',
    ambiguity: plan.ambiguity ?? 'none',
    validJson: plan.valid_json === true,
    executable: plan.executable === true,
    code: plan.error?.code ?? null,
    refusal: plan.refusal?.kind ?? null,
    autoRetry: plan.refusal?.auto_retry ?? null,
    repairs: Array.isArray(plan.repairs) ? plan.repairs.slice(0, 8) : [],
    schemaTotal: Number.isInteger(plan.schema_total) ? plan.schema_total : null,
    schemaSatisfied: Number.isInteger(plan.schema_satisfied) ? plan.schema_satisfied : null,
    schemaMissed: Array.isArray(plan.schema_missing) ? plan.schema_missing.slice(0, 16) : [],
  }
}

/** Bind the checked host value to the exact arguments the host will dispatch. */
export function dispatchBindingOf(plan, exec) {
  if (!plan || typeof plan !== 'object' || plan.executable !== true) {
    return { bound: false, code: 'dispatch_missing', why: 'no executable checked value' }
  }
  if (exec?.arguments === undefined) {
    return { bound: false, code: 'dispatch_missing', why: 'host dispatch arguments are missing' }
  }
  try {
    const dispatched = typeof exec.arguments === 'string'
      ? JSON.parse(exec.arguments)
      : exec.arguments
    return isDeepStrictEqual(plan.value, dispatched)
      ? { bound: true }
      : { bound: false, code: 'dispatch_mismatch', why: 'host arguments differ from the checked value' }
  } catch {
    return { bound: false, code: 'dispatch_mismatch', why: 'host arguments are not losslessly JSON-readable' }
  }
}

/**
 * Pick the bytes the gate should judge.
 *
 * `original-first` is the honest default: DSH records the model's own argument
 * string on `tool/call`, while `exec.arguments` has already been parsed and
 * frozen by the pipeline before policy runs. Judging the session text judges
 * what the model emitted, not a host re-serialization of it. Falling back to
 * canonicalized arguments is explicit and logged, never silently presented as
 * the original.
 *
 * @param {object} exec - the tool execution.
 * @param {string|null} sessionText - the recorded `tool/call` arguments.
 * @param {object} config - resolved configuration.
 * @returns {{text: string|null, source: string, code?: string, note?: string}}
 */
export function pickSubject(exec, sessionText, config) {
  const limit = config.maxInputBytes
  if (config.inputSource !== 'arguments' && typeof sessionText === 'string') {
    if (sessionText.trim() === '' && config.inputSource !== 'original-only') {
      const args = exec?.arguments
      if (args !== null && typeof args === 'object' && !Array.isArray(args) && Object.keys(args).length === 0) {
        // DSH's loop maps an empty model argument string to `{}` before dispatch.
        // Judging the host's `{}` keeps a no-argument call honest while a
        // required-schema check still rejects it; the fallback is logged.
        return clamp({
          text: '{}',
          source: 'arguments:canonicalized',
          note: 'the recorded argument string is empty; the host mapped it to {}',
        }, limit)
      }
    }
    return clamp({ text: sessionText, source: 'session:raw' }, limit)
  }
  if (config.inputSource === 'original-only') {
    return {
      text: null,
      source: 'session:missing',
      code: 'original_missing',
      policy: config.onOriginalMissing,
      note: 'the session log has no recorded arguments for this call id',
    }
  }
  if (config.inputSource === 'original-first' && config.onOriginalMissing !== 'canonicalize') {
    return {
      text: null,
      source: 'session:missing',
      code: 'original_missing',
      policy: config.onOriginalMissing,
      note: 'the session log has no recorded arguments for this call id',
    }
  }

  const args = exec?.arguments
  if (typeof args === 'string') return clamp({ text: args, source: 'arguments:raw' }, limit)
  if (args === undefined) {
    return {
      text: null,
      source: 'arguments:missing',
      code: 'arguments_missing',
      note: config.inputSource === 'original-first'
        ? 'the session log has no recorded arguments and the host passed no arguments'
        : 'the host passed no arguments',
    }
  }
  try {
    // `null` is a JSON value, not "missing"; `{}` is exactly the input a
    // required-schema check must see. Neither is a global skip.
    return clamp({ text: JSON.stringify(args), source: 'arguments:canonicalized' }, limit)
  } catch {
    return {
      text: null,
      source: 'arguments:unserializable',
      code: 'arguments_unserializable',
      note: 'arguments are not JSON-serializable',
    }
  }
}

function clamp(subject, limit) {
  if (typeof subject.text === 'string' && Buffer.byteLength(subject.text, 'utf8') > limit) {
    return {
      ...subject,
      text: null,
      code: 'input_too_large',
      note: `arguments exceed maxInputBytes (${limit})`,
    }
  }
  return subject
}

/**
 * Whether this call is in scope at all.
 *
 * Only an explicit `skipTools` entry skips a call. Empty arguments are not a
 * skip: `{}` is judged (and schema-checked) like any other input. A subject
 * that could not be obtained is `unverifiable`, not silently allowed.
 */
export function inScope(exec, subject, config) {
  const name = exec?.name
  if (typeof name !== 'string' || name.length === 0) {
    return { scope: 'skip', why: 'no tool name' }
  }
  if (config.skipTools.includes(name)) {
    return { scope: 'skip', why: `tool "${name}" is skipped by skipTools` }
  }
  if (typeof subject.text !== 'string') {
    return {
      scope: 'unverifiable',
      code: subject.code ?? 'no_input',
      why: subject.note ?? 'no judgeable text',
    }
  }
  if (subject.text.length === 0) {
    // The engine would call this invalid anyway; naming it prevents a generic
    // "invalid" reason for the common empty-string case.
    return { scope: 'judge', empty: true }
  }
  return { scope: 'judge' }
}

/** The engine options for this profile. */
export function engineOptions(config, schemaJson) {
  const options = { profile: config.profile }
  if (schemaJson !== undefined) options.schemaJson = schemaJson
  return options
}
