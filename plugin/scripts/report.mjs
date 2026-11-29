#!/usr/bin/env node
/**
 * Summarize a plugin JSONL log the way review §8.3 asks a verification run to
 * report: environment, mount surface, outcome/source/schema distributions and
 * latency percentiles. Also proves every line is valid JSON.
 *
 * Usage: node scripts/report.mjs <log.jsonl> [--require-decisions] [--json]
 * Exit codes: 0 ok, 1 the log is unreadable/empty/invalid, 2 usage.
 */
import { readFileSync } from 'node:fs'

const args = process.argv.slice(2)
const path = args.find((arg) => !arg.startsWith('--'))
const requireDecisions = args.includes('--require-decisions')
const asJson = args.includes('--json')

if (path === undefined) {
  console.error('usage: node scripts/report.mjs <log.jsonl> [--require-decisions] [--json]')
  process.exit(2)
}

let text
try {
  text = readFileSync(path, 'utf8')
} catch (error) {
  console.error(`cannot read ${path}: ${error.message}`)
  process.exit(1)
}

const lines = text.split('\n').filter((line) => line.length > 0)
const records = []
let invalid = 0
for (const line of lines) {
  try {
    records.push(JSON.parse(line))
  } catch {
    invalid += 1
  }
}

const decisions = records.filter((record) => record?.kind === 'decide')
const mount = records.findLast((record) => record?.kind === 'mount') ?? null
const latencies = decisions
  .map((record) => record.durationMs)
  .filter((value) => typeof value === 'number' && Number.isFinite(value))
  .sort((a, b) => a - b)

function percentiles(values) {
  if (values.length === 0) return { count: 0, p50: null, p95: null, p99: null, max: null }
  const at = (fraction) => values[Math.min(values.length - 1, Math.ceil(fraction * values.length) - 1)]
  return {
    count: values.length,
    p50: round(at(0.5)),
    p95: round(at(0.95)),
    p99: round(at(0.99)),
    max: round(values[values.length - 1]),
  }
}

function countBy(items, pick) {
  const counts = {}
  for (const item of items) {
    const key = pick(item)
    if (key === undefined || key === null) continue
    counts[key] = (counts[key] ?? 0) + 1
  }
  return counts
}

function round(value) {
  return Math.round(value * 10) / 10
}

const report = {
  log: path,
  lines: lines.length,
  valid: records.length,
  invalid,
  mount: mount === null ? null : {
    plugin: mount.plugin ?? null,
    pluginVersion: mount.pluginVersion ?? null,
    dsh: mount.dsh ?? null,
    engine: mount.engine ?? null,
    surface: mount.surface ?? null,
    coverage: mount.coverage ?? null,
    profile: mount.profile ?? null,
    enforcement: mount.enforcement ?? null,
    inputSource: mount.inputSource ?? null,
    schemaPolicy: mount.schemaPolicy ?? null,
  },
  decisions: decisions.length,
  outcomes: countBy(decisions, (record) => record.outcome),
  actions: countBy(decisions, (record) => record.action),
  subjects: countBy(decisions, (record) => record.subject?.source),
  schemas: countBy(decisions, (record) => record.schema?.source),
  codes: countBy(decisions, (record) => record.code),
  latencyMs: percentiles(latencies),
}

if (asJson) {
  console.log(JSON.stringify(report, null, 2))
} else {
  const mountLine = report.mount === null
    ? 'mount: (none)'
    : `mount: plugin=${report.mount.plugin} version=${report.mount.pluginVersion} `
      + `dsh=${report.mount.dsh} engine=${report.mount.engine} `
      + `surface=${report.mount.surface} coverage=${report.mount.coverage}`
  console.log(`log: ${report.log}`)
  console.log(`lines: ${report.lines} valid=${report.valid} invalid=${report.invalid}`)
  console.log(mountLine)
  console.log(`decisions: ${report.decisions}`)
  console.log(`  outcome: ${format(report.outcomes)}`)
  console.log(`  action: ${format(report.actions)}`)
  console.log(`  subject: ${format(report.subjects)}`)
  console.log(`  schema: ${format(report.schemas)}`)
  console.log(`  code: ${format(report.codes)}`)
  const latency = report.latencyMs
  console.log(
    `latencyMs: count=${latency.count} p50=${latency.p50} p95=${latency.p95} `
    + `p99=${latency.p99} max=${latency.max}`,
  )
}

function format(counts) {
  const entries = Object.entries(counts).sort(([a], [b]) => a.localeCompare(b))
  return entries.length === 0 ? '(none)' : entries.map(([key, value]) => `${key}=${value}`).join(' ')
}

if (invalid > 0) {
  console.error(`report: ${invalid} line(s) are not valid JSON`)
  process.exit(1)
}
if (records.length === 0) {
  console.error('report: the log is empty')
  process.exit(1)
}
if (requireDecisions && decisions.length === 0) {
  console.error('report: no decision records in the log')
  process.exit(1)
}
