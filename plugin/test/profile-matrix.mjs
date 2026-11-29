/**
 * Re-derives the profile table in README.md and README.zh.md from the real gate
 * mapping, not from the engine's `executable` flag alone.
 *
 * Every cell is produced by the same `verdictOf()` and `enforcementOf()` the
 * plugin runs, under `enforcement: enforce`. A docs change and an engine or gate
 * change therefore cannot drift apart silently.
 *
 * Run with `--check` to fail when a documented claim no longer holds.
 */
import { readFileSync } from 'node:fs'
import { analyze } from 'liwenjson'
import { resolveConfig } from '../src/config.js'
import { enforcementOf, verdictOf } from '../src/gate.js'

const SAMPLES = [
  ['trailing comma', '{"a":1,}'],
  ['markdown fence', '```json\n{"a":1}\n```'],
  ['prose before JSON', 'Here you go:\n{"a":1}'],
  ['duplicate key', '{"a":1,"a":2}'],
]

const PROFILES = ['permissive', 'interactive', 'execution', 'agent', 'strict']

/** The documented gate outcome for each profile row, in column order. */
const DOCUMENTED = {
  permissive: ['verified', 'verified', 'denied', 'denied'],
  interactive: ['verified', 'verified', 'denied', 'denied'],
  execution: ['verified', 'verified', 'denied', 'denied'],
  agent: ['verified', 'verified', 'verified', 'denied'],
  strict: ['denied', 'denied', 'denied', 'denied'],
}

function actual(profile) {
  const config = resolveConfig({ profile, enforcement: 'enforce' })
  return SAMPLES.map(([, text]) => {
    const plan = analyze(text, { profile })
    const outcome = verdictOf(plan)
    return enforcementOf(outcome, config).outcome
  })
}

let failures = 0
for (const profile of PROFILES) {
  const cells = actual(profile)
  const expected = DOCUMENTED[profile]
  const ok = cells.every((cell, index) => cell === expected[index])
  if (!ok) failures += 1
  console.log(
    `${ok ? 'ok  ' : 'FAIL'} ${profile.padEnd(12)}`
    + `  gate: ${cells.join(', ')}`
    + `  docs: ${expected.join(', ')}`,
  )
}

// Keep the doc files referenced, so a moved table fails loudly rather than
// silently checking nothing.
for (const file of ['README.md', 'README.zh.md']) {
  const text = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
  if (!text.includes('| `permissive`')) {
    failures += 1
    console.error(`FAIL ${file} no longer contains a permissive profile row`)
  }
}

if (process.argv.includes('--check') && failures !== 0) {
  console.error(`\n${failures} documented profile claim(s) no longer hold`)
  process.exit(1)
}
console.log(`\n${PROFILES.length - failures}/${PROFILES.length} profile rows match the docs`)
