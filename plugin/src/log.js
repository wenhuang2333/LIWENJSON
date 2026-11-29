/**
 * JSONL decision log.
 *
 * Two sinks, one record shape: `ctx.logger` and an optional JSONL file with a
 * single rotation. `logLevel: off` disables both, including the mount record.
 * Writes are synchronous appends: a decision that happened but was queued behind
 * a flush is a decision nobody can audit.
 *
 * Every emitted line is valid JSON. Oversized records are shrunk field-by-field
 * before serialization and, if still over the limit, replaced by a fixed valid
 * envelope carrying `truncated: true` and the original byte count.
 */
import { appendFileSync, mkdirSync, statSync, renameSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { redactSecrets } from './redact.js'

export { redactSecrets } from './redact.js'

const MAX_RECORD_BYTES = 64 * 1024
const MAX_FIELD_TEXT = 2048
const MAX_EXCERPT_TEXT = 512

/**
 * @param {object} options
 * @param {object} options.config - resolved configuration.
 * @param {{info: Function, warn: Function}} [options.logger] - `ctx.logger`.
 * @param {() => Date} [options.now] - injectable clock for tests.
 * @param {string} [options.home] - injectable home directory for `~` expansion.
 */
export function createLogger({ config, logger, now = () => new Date(), home = homedir() }) {
  const enabled = config.logLevel !== 'off'
  let path = expandHome(config.logPath, home)
  let writeFailed = false

  function rotate() {
    if (!path) return
    try {
      if (statSync(path).size < config.logMaxBytes) return
    } catch {
      return
    }
    try {
      renameSync(path, `${path}.1`)
    } catch (error) {
      warnOnce(`rotation failed: ${errorMessage(error)}`)
    }
  }

  function warnOnce(message) {
    if (writeFailed) return
    writeFailed = true
    logger?.warn?.(`liwenjson-dsh: log write failed: ${message}`)
  }

  /** One decision record. Logging must never change the decision. */
  function record(entry) {
    if (!enabled) return
    try {
      emit(entry)
    } catch (error) {
      try {
        warnOnce(errorMessage(error))
      } catch {
        // A hostile logger must not break the gate either.
      }
    }
  }

  /** `full` adds a bounded, redacted argument excerpt. */
  function emit(entry) {
    const line = {
      at: now().toISOString(),
      plugin: 'liwenjson-dsh',
      profile: config.profile,
      enforcement: config.enforcement,
      ...entry,
    }
    if (config.logLevel === 'summary') delete line.excerpt
    if (typeof line.excerpt === 'string') line.excerpt = redactSecrets(line.excerpt).slice(0, MAX_EXCERPT_TEXT)
    if (typeof line.reason === 'string') line.reason = redactSecrets(line.reason)
    if (typeof line.error === 'string') line.error = redactSecrets(line.error)

    const label = `${entry.kind} ${entry.tool ?? '?'} ${entry.outcome ?? ''}`.trim()
    if (entry.outcome === 'denied' || entry.outcome === 'gate_error' || entry.action === 'deny') {
      logger?.warn?.(`liwenjson-dsh: ${label}`)
    } else {
      logger?.info?.(`liwenjson-dsh: ${label}`)
    }

    if (!path) return
    let text
    try {
      text = JSON.stringify(shrinkRecord(line))
    } catch {
      text = JSON.stringify({ ...fallbackEnvelope(line), detail: { unserializable: true } })
    }
    const bytes = Buffer.byteLength(text, 'utf8')
    if (bytes > MAX_RECORD_BYTES) {
      text = JSON.stringify(fallbackEnvelope(line, bytes))
    }
    try {
      mkdirSync(dirname(path), { recursive: true, mode: 0o700 })
      rotate()
      appendFileSync(path, `${text}\n`, { encoding: 'utf8', mode: 0o600 })
    } catch (error) {
      warnOnce(errorMessage(error))
    }
  }

  return { record, get path() { return path } }
}

/** Expand a leading `~` or `~/`; Node's fs/path APIs never do. */
export function expandHome(path, home = homedir()) {
  if (typeof path !== 'string' || path.length === 0) return path
  if (path === '~') return home
  if (path.startsWith('~/')) return join(home, path.slice(2))
  return path
}

/**
 * Bound every string/array/object in a record before serialization. This keeps
 * the normal line structurally useful even when a field is enormous.
 */
export function shrinkRecord(record) {
  return shrinkValue(record, 0)
}

function shrinkValue(value, depth) {
  if (typeof value === 'string') {
    const redacted = redactSecrets(value)
    return redacted.length <= MAX_FIELD_TEXT ? redacted : `${redacted.slice(0, MAX_FIELD_TEXT)}…`
  }
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return value
  if (value === undefined) return null
  if (depth >= 6) return '[depth limit]'
  if (Array.isArray(value)) return value.slice(0, 32).map((item) => shrinkValue(item, depth + 1))
  if (typeof value === 'object') {
    const output = {}
    const keys = Object.keys(value).slice(0, 64)
    for (const key of keys) output[key] = shrinkValue(value[key], depth + 1)
    return output
  }
  return String(value)
}

/** The always-valid record written when a shrunk line still exceeds the cap. */
function fallbackEnvelope(line, originalBytes = 0) {
  return {
    at: typeof line.at === 'string' ? line.at.slice(0, 64) : null,
    plugin: 'liwenjson-dsh',
    profile: line.profile ?? null,
    enforcement: line.enforcement ?? null,
    kind: typeof line.kind === 'string' ? line.kind.slice(0, 64) : null,
    tool: typeof line.tool === 'string' ? line.tool.slice(0, 128) : null,
    callId: typeof line.callId === 'string' ? line.callId.slice(0, 128) : null,
    outcome: typeof line.outcome === 'string' ? line.outcome.slice(0, 64) : null,
    action: typeof line.action === 'string' ? line.action.slice(0, 64) : null,
    truncated: true,
    originalBytes,
  }
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error)
}

/** A bounded, redacted, single-line excerpt for `logLevel: full`; never the whole document. */
export function excerptOf(text, limit = MAX_EXCERPT_TEXT) {
  if (typeof text !== 'string') return null
  const flat = redactSecrets(text).replace(/\s+/g, ' ').trim()
  return flat.length <= limit ? flat : `${flat.slice(0, limit)}…`
}
