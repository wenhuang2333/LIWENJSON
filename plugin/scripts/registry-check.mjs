#!/usr/bin/env node
/**
 * Post-publish gate: verify what a published version actually contains.
 *
 * The 2026-11-26 review found that 0.2.0 shipped release notes claiming the
 * package was unpublished, and that the registry `gitHead` pointed at a commit
 * without the plugin source. This script checks both facts against the
 * registry instead of against the local tree.
 *
 * Usage: node scripts/registry-check.mjs [version] [--require-git-head]
 * Exit codes: 0 ok, 1 the published artifact is wrong, 2 usage.
 */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PACKAGE = 'liwenjson-dsh'
const REGISTRY = process.env.NPM_REGISTRY ?? 'https://registry.npmjs.org'
const args = process.argv.slice(2)
const version = args.find((arg) => !arg.startsWith('--'))
const requireGitHead = args.includes('--require-git-head')
const here = fileURLToPath(new URL('..', import.meta.url))

if (version === undefined) {
  console.error('usage: node scripts/registry-check.mjs <version> [--require-git-head]')
  process.exit(2)
}

const failures = []

function check(name, condition, detail = '') {
  if (condition) {
    console.log(`ok   ${name}`)
  } else {
    console.log(`FAIL ${name}${detail === '' ? '' : `: ${detail}`}`)
    failures.push(name)
  }
}

const metadata = await fetchJson(`${REGISTRY}/${PACKAGE}/${version}`)
check(`registry has ${PACKAGE}@${version}`, metadata !== null)

if (metadata === null) process.exit(1)

const dist = metadata.dist ?? {}
const tarball = await download(dist.tarball)
check('the published tarball downloads', tarball !== null)
if (tarball === null) process.exit(1)

const sha1 = createHash('sha1').update(tarball).digest('hex')
const sha512 = createHash('sha512').update(tarball).digest('base64')
check('the tarball SHA-1 matches the registry metadata', sha1 === dist.shasum,
  `${sha1} != ${dist.shasum}`)
check('the tarball SHA-512 matches the registry integrity', `sha512-${sha512}` === dist.integrity,
  `sha512-${sha512} != ${dist.integrity}`)

const dir = mkdtempSync(join(tmpdir(), 'liwenjson-registry-check-'))
const tgz = join(dir, `${PACKAGE}-${version}.tgz`)
writeFileSync(tgz, tarball)
const files = execFileSync('tar', ['-tzf', tgz], { encoding: 'utf8' }).split('\n').filter(Boolean)
const leaked = files.filter((entry) => /^package\/(test|scripts|node_modules)\//.test(entry)
  || entry === 'package/PRODUCT.md' || entry.includes('publishToken'))
check('the published tarball leaks no tests, scripts, or credentials', leaked.length === 0,
  leaked.join(' '))
const expectedFiles = version === '0.2.0' ? 18 : version === '0.2.1' ? 20 : 21
check(`the published tarball has ${expectedFiles} files`,
  files.filter((entry) => entry.startsWith('package/')).length === expectedFiles)

execFileSync('tar', ['-xzf', tgz, '-C', dir])
try {
  const output = execFileSync(process.execPath, [
    join(here, 'scripts/package-check.mjs'), '--published', join(dir, 'package'),
  ], { encoding: 'utf8', stdio: 'pipe' })
  console.log(`ok   packaged content checks: ${output.trim()}`)
} catch (error) {
  const detail = lastLine(error.stderr ?? '') || String(error.message)
  console.log(`FAIL packaged content checks: ${detail}`)
  failures.push('packaged content checks')
}

const gitHead = typeof metadata.gitHead === 'string' ? metadata.gitHead : null
check('the registry records a gitHead', gitHead !== null)
if (gitHead !== null && requireGitHead) {
  const reachable = hasCommit(gitHead)
  check(`gitHead ${gitHead} contains the plugin source`, reachable)
}

console.log()
if (failures.length > 0) {
  console.log(`${failures.length} check(s) failed for ${PACKAGE}@${version}`)
  process.exit(1)
}
console.log(`registry checks passed (${PACKAGE}@${version})`)

async function fetchJson(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) })
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.log(`note registry request to ${url} failed: ${error.message}`)
    return null
  }
}

async function download(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(60000) })
    if (!response.ok) return null
    return Buffer.from(await response.arrayBuffer())
  } catch {
    return null
  }
}

function lastLine(text) {
  const lines = String(text).split('\n').map((line) => line.trim()).filter((line) => line.length > 0)
  return lines.find((line) => line.startsWith('Error:')) ?? lines.at(-1) ?? ''
}

function hasCommit(commit) {
  try {
    execFileSync('git', ['cat-file', '-e', `${commit}^{commit}`], { stdio: 'pipe' })
    execFileSync('git', ['cat-file', '-e', `${commit}:plugin/package.json`], { stdio: 'pipe' })
    return true
  } catch {
    return false
  }
}
