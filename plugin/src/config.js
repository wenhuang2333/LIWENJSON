/**
 * Configuration defaults and validation for the LIWENJSON DSH gate.
 *
 * Every knob lives here so `cordis.patch.yml` is the only place a user edits.
 * Unknown keys throw at activation: a gate that silently runs with the wrong
 * policy is worse than one that refuses to mount. Keys removed in 0.2.0 are
 * named in the error with their replacement, so a 0.1.x profile cannot silently
 * keep the old defaults.
 */

export const DEFAULTS = Object.freeze({
  enabled: true,
  // Engine decision preset. It never controls whether a denial is enforced.
  profile: 'agent',
  // shadow: record what would happen, allow every call.
  // enforce: deny according to the policies below.
  enforcement: 'enforce',
  // original-first: use the model's recorded tool/call text when available,
  //   then apply onOriginalMissing.
  // original-only: never fall back to parsed arguments.
  // arguments: always judge the parsed/re-serialized arguments.
  inputSource: 'original-first',
  // canonicalize | deny | allow-unverified
  onOriginalMissing: 'canonicalize',
  // required | when-available | disabled
  schemaPolicy: 'required',
  // deny | allow-with-warning (only consulted when schemaPolicy is when-available)
  onMissingSchema: 'deny',
  // deny | allow-with-warning
  onUnverifiable: 'deny',
  // deny | allow
  onEngineError: 'deny',
  // Explicit bypass list. Empty by default: built-in tool names are not guessed.
  skipTools: Object.freeze([]),
  logPath: '',
  logLevel: 'summary',
  logMaxBytes: 1048576,
  maxInputBytes: 1048576,
})

export const PROFILES = Object.freeze(['permissive', 'interactive', 'execution', 'agent', 'strict'])
export const ENFORCEMENTS = Object.freeze(['shadow', 'enforce'])
export const INPUT_SOURCES = Object.freeze(['original-first', 'original-only', 'arguments'])
export const ON_ORIGINAL_MISSING = Object.freeze(['canonicalize', 'deny', 'allow-unverified'])
export const SCHEMA_POLICIES = Object.freeze(['required', 'when-available', 'disabled'])
export const MISSING_SCHEMA_ACTIONS = Object.freeze(['deny', 'allow-with-warning'])
export const UNVERIFIABLE_ACTIONS = Object.freeze(['deny', 'allow-with-warning'])
export const ENGINE_ERROR_ACTIONS = Object.freeze(['deny', 'allow'])
export const LOG_LEVELS = Object.freeze(['off', 'summary', 'full'])

/** What each engine profile means; enforcement is a separate axis. */
export const PROFILE_NOTES = Object.freeze({
  permissive: 'the engine repairs liberally, but a lossy repair is still not executable',
  interactive: 'read-only intent; a call the engine cannot execute is refused',
  execution: 'a lossy or ambiguous repair is not executable',
  agent: 'the default: prose before the arguments is skipped, loss and ambiguity are refused',
  strict: 'any repair at all is refused, including a trailing comma',
})

/** 0.1.x keys and the 0.2.0 replacement, quoted in the unknown-key error. */
const REMOVED_KEYS = Object.freeze({
  mode: 'use inputSource: "arguments" for literal, "original-first" for parse',
  source: 'use inputSource: "original-first" for session, "arguments" for parsed arguments',
  requireSchema: 'use schemaPolicy: "required" for true, "when-available" for false',
  failOpen: 'use onEngineError: "allow" for true, "deny" for false',
})

function fail(key, expected, got) {
  throw new Error(
    `liwenjson-dsh: config "${key}" must be ${expected}, got ${JSON.stringify(got)}`,
  )
}

/**
 * Resolve user config against the defaults.
 *
 * @param {object} raw - the row's `config` from `cordis.patch.yml`.
 * @returns {object} frozen, fully defaulted configuration.
 */
export function resolveConfig(raw = {}) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) fail('config', 'an object', raw)
  const unknown = Object.keys(raw).filter((key) => !Object.hasOwn(DEFAULTS, key))
  if (unknown.length > 0) {
    const removed = new Map(
      Object.entries(REMOVED_KEYS).map(([key, hint]) => [key.toLowerCase(), hint]),
    )
    const hints = unknown
      .map((key) => {
        const hint = removed.get(key.toLowerCase())
        return hint === undefined ? null : `${key}: ${hint}`
      })
      .filter((hint) => hint !== null)
    const suffix = hints.length > 0 ? `; ${hints.join('; ')}` : ''
    throw new Error(
      `liwenjson-dsh: unknown config key${unknown.length > 1 ? 's' : ''} `
      + `${unknown.map((key) => `"${key}"`).join(', ')}${suffix}`,
    )
  }
  const config = { ...DEFAULTS, ...raw }

  if (typeof config.enabled !== 'boolean') fail('enabled', 'a boolean', config.enabled)
  if (!PROFILES.includes(config.profile)) fail('profile', `one of ${PROFILES.join(' | ')}`, config.profile)
  if (!ENFORCEMENTS.includes(config.enforcement)) {
    fail('enforcement', `one of ${ENFORCEMENTS.join(' | ')}`, config.enforcement)
  }
  if (!INPUT_SOURCES.includes(config.inputSource)) {
    fail('inputSource', `one of ${INPUT_SOURCES.join(' | ')}`, config.inputSource)
  }
  if (!ON_ORIGINAL_MISSING.includes(config.onOriginalMissing)) {
    fail('onOriginalMissing', `one of ${ON_ORIGINAL_MISSING.join(' | ')}`, config.onOriginalMissing)
  }
  if (!SCHEMA_POLICIES.includes(config.schemaPolicy)) {
    fail('schemaPolicy', `one of ${SCHEMA_POLICIES.join(' | ')}`, config.schemaPolicy)
  }
  if (!MISSING_SCHEMA_ACTIONS.includes(config.onMissingSchema)) {
    fail('onMissingSchema', `one of ${MISSING_SCHEMA_ACTIONS.join(' | ')}`, config.onMissingSchema)
  }
  if (!UNVERIFIABLE_ACTIONS.includes(config.onUnverifiable)) {
    fail('onUnverifiable', `one of ${UNVERIFIABLE_ACTIONS.join(' | ')}`, config.onUnverifiable)
  }
  if (!ENGINE_ERROR_ACTIONS.includes(config.onEngineError)) {
    fail('onEngineError', `one of ${ENGINE_ERROR_ACTIONS.join(' | ')}`, config.onEngineError)
  }
  if (!LOG_LEVELS.includes(config.logLevel)) fail('logLevel', `one of ${LOG_LEVELS.join(' | ')}`, config.logLevel)
  if (!Array.isArray(config.skipTools) || config.skipTools.some((name) => typeof name !== 'string')) {
    fail('skipTools', 'an array of strings', config.skipTools)
  }
  for (const key of ['logMaxBytes', 'maxInputBytes']) {
    if (!Number.isInteger(config[key]) || config[key] < 1) fail(key, 'a positive integer', config[key])
  }
  if (typeof config.logPath !== 'string') fail('logPath', 'a string', config.logPath)

  return Object.freeze({ ...config, skipTools: Object.freeze([...config.skipTools]) })
}
