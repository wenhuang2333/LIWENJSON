#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runAdjudication } from './adjudicate.mjs'

function argument(name, fallback) {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : fallback
}

const binary = resolve(argument('--binary', resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../_build/native/release/build/cmd/liwenjson/liwenjson.exe',
)))
const concurrency = Number(argument('--concurrency', '4'))
const timingIterations = Number(argument('--timing-iterations', '5'))
const out = argument('--out', '')
if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 32) {
  console.error('--concurrency must be an integer from 1 to 32')
  process.exit(2)
}
if (!Number.isInteger(timingIterations) || timingIterations < 1 || timingIterations > 20) {
  console.error('--timing-iterations must be an integer from 1 to 20')
  process.exit(2)
}

const report = await runAdjudication({ binary, concurrency, timingIterations })
if (out !== '') {
  mkdirSync(dirname(resolve(out)), { recursive: true })
  writeFileSync(resolve(out), `${JSON.stringify(report, null, 2)}\n`)
}

for (const record of report.records) {
  const failedChecks = Object.entries(record.checks).filter(([, ok]) => !ok).map(([name]) => name)
  console.log(
    `${record.pass ? 'ok  ' : 'FAIL'} ${record.id} ${record.category.padEnd(30)}`
    + ` npm=${record.npm.executable ?? record.npm.error?.code ?? '?'}`
    + ` serve=${record.serve.executable ?? record.serve.error?.code ?? '?'}`
    + ` dsh=${record.dsh.initialOutcome} dispatches=${record.dsh.dispatches} retries=${record.dsh.retries}`
    + (failedChecks.length === 0 ? '' : ` (${failedChecks.join(', ')})`),
  )
}

function ms(value) {
  return value === null ? 'n/a' : value.toFixed(3)
}

const summary = report.summary
console.log()
console.log(
  `${summary.passed}/${summary.sampleSize} cases passed; `
  + `gate false-pass ${summary.gateFalsePasses}/${summary.gateFalsePassDenominator}, `
  + `false-reject ${summary.gateFalseRejects}/${summary.gateFalseRejectDenominator}; `
  + `serve false-pass ${summary.serveGateFalsePasses}/${summary.serveGateFalsePassDenominator}, `
  + `false-reject ${summary.serveGateFalseRejects}/${summary.serveGateFalseRejectDenominator}; `
  + `dispatch false-pass ${summary.dispatchFalsePasses}/${summary.dispatchFalsePassDenominator}, `
  + `false-reject ${summary.dispatchFalseRejects}/${summary.dispatchFalseRejectDenominator}; `
  + `retry ${summary.retrySuccesses}/${summary.retryAttempts}; `
  + `cold start ${summary.coldStartMs.toFixed(1)} ms`,
)
console.log(
  `median ms: npm=${summary.latency.npm.medianMs.toFixed(3)}, `
  + `serve=${summary.latency.serveAnalyzeAndOptionalWatch.medianMs.toFixed(3)}, `
  + `dsh=${summary.latency.dshGuard.medianMs.toFixed(3)}`,
)
console.log(
  `DSH stage medians ms: record=${ms(summary.dshStages.recordMs.medianMs)}, `
  + `bind=${ms(summary.dshStages.bindMs.medianMs)}, `
  + `guard=${ms(summary.dshStages.guardMs.medianMs)}, `
  + `decision=${ms(summary.dshStages.decisionMs.medianMs)}, `
  + `auth=${ms(summary.dshStages.authorizationMs.medianMs)}, `
  + `dispatch=${ms(summary.dshStages.dispatchMs.medianMs)}, `
  + `retryGate=${ms(summary.dshStages.retryGateMs.medianMs)}`,
)
if (out !== '') console.log(`machine-readable result: ${resolve(out)}`)
process.exit(summary.failed === 0 ? 0 : 1)
