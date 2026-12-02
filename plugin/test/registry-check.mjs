/**
 * Tests for `scripts/registry-check.mjs`, the post-publish gate.
 *
 * The gate is only useful if it can fail, so it is pointed at a local stub
 * registry: one healthy package that must pass, and damaged ones that must be
 * rejected. No network access and no credential is involved.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFile, execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createServer } from 'node:http'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const CHECK = fileURLToPath(new URL('../scripts/registry-check.mjs', import.meta.url))
const VERSION = '0.3.0'

/** A synthetic package whose contents satisfy `scripts/package-check.mjs`. */
function packageFiles(extra = {}) {
  return {
    'package.json': JSON.stringify({ name: 'liwenjson-dsh', version: VERSION }, null, 2),
    'README.md': 'source checkout only\n',
    'README.zh.md': '源码 checkout only\n',
    'cordis.patch.yml': '- id: liwenjson-gate\n',
    'index.js': 'export const apply = () => {}\n',
    'LICENSE': 'Apache-2.0\n',
    'NOTICE': 'liwenjson-dsh\n',
    'icon.png': 'not-a-real-png\n',
    'docs/RELEASE.md': `# 发布与追溯清单 — liwenjson-dsh@${VERSION}\n\n已发布。\n`,
    'docs/EVAL_REAL_HARNESS.json': JSON.stringify({
      assertionsPassed: true,
      plugin: 'liwenjson-dsh',
      deniedWriteAttempts: 2,
      deniedWriteDispatches: 0,
      deniedFileCreated: false,
      allowedWriteDispatches: 1,
      resumedWriteDispatches: 1,
    }),
    'docs/CHANGELOG.md': '# 变更\n',
    'docs/DETAIL.md': '# 细节\n',
    'docs/MIGRATION.md': '# 迁移\n',
    'locale/en.json': JSON.stringify({
      meta: { description: 'Judges every call through the shared tool pipeline before the tool body runs.' },
    }),
    'locale/zh.json': JSON.stringify({
      meta: { description: '在经共享工具 pipeline 的调用真正执行之前判定参数。' },
    }),
    'src/gate.js': 'export const gate = () => {}\n',
    'src/host.js': 'export const host = () => {}\n',
    'src/loop.js': 'export const loop = () => {}\n',
    'src/config.js': 'export const DEFAULTS = {}\n',
    'src/engine.js': 'export const engine = () => {}\n',
    'src/redact.js': 'export const redactSecrets = (text) => text\n',
    ...extra,
  }
}

function tarballOf(files) {
  const parent = mkdtempSync(join(tmpdir(), 'liwenjson-registry-tar-'))
  const root = join(parent, 'package')
  for (const [path, content] of Object.entries(files)) {
    const target = join(root, path)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
  const tgz = join(parent, 'package.tgz')
  execFileSync('tar', ['-czf', tgz, '-C', parent, ...Object.keys(files).map((path) => `package/${path}`)])
  return readFileSync(tgz)
}

async function withStubRegistry(tarball, { shasum, integrity } = {}, run) {
  const server = createServer((request, response) => {
    if (request.url?.endsWith('.tgz')) {
      response.writeHead(200, { 'content-type': 'application/octet-stream' })
      response.end(tarball)
      return
    }
    if (request.url !== `/liwenjson-dsh/${VERSION}`) {
      response.writeHead(404, { 'content-type': 'application/json' })
      response.end(JSON.stringify({ error: 'Not found' }))
      return
    }
    const port = server.address().port
    response.writeHead(200, { 'content-type': 'application/json' })
    response.end(JSON.stringify({
      name: 'liwenjson-dsh',
      version: VERSION,
      gitHead: '0'.repeat(40),
      dist: {
        shasum: shasum ?? createHash('sha1').update(tarball).digest('hex'),
        integrity: integrity ?? `sha512-${createHash('sha512').update(tarball).digest('base64')}`,
        tarball: `http://127.0.0.1:${port}/liwenjson-dsh/-/liwenjson-dsh-${VERSION}.tgz`,
      },
    }))
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const port = server.address().port
  try {
    return await run(`http://127.0.0.1:${port}`)
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
}

async function check(registry, version = VERSION) {
  try {
    const { stdout } = await execFileAsync(process.execPath, [CHECK, version], {
      encoding: 'utf8',
      env: { ...process.env, NPM_REGISTRY: registry },
    })
    return { status: 0, stdout }
  } catch (error) {
    return { status: error.code ?? 1, stdout: error.stdout ?? '', stderr: error.stderr ?? '' }
  }
}

test('a healthy published package passes the post-publish gate', async () => {
  const tarball = tarballOf(packageFiles())
  await withStubRegistry(tarball, {}, async (registry) => {
    const result = await check(registry)
    assert.equal(result.status, 0, result.stdout + result.stderr)
    assert.match(result.stdout, /registry checks passed/)
    assert.doesNotMatch(result.stdout, /^FAIL/m)
  })
})

test('the gate rejects a tarball that does not match the registry checksum', async () => {
  const tarball = tarballOf(packageFiles())
  await withStubRegistry(tarball, { shasum: '0'.repeat(40) }, async (registry) => {
    const result = await check(registry)
    assert.equal(result.status, 1)
    assert.match(result.stdout, /FAIL the tarball SHA-1 matches the registry metadata/)
  })
})

test('the gate rejects a tarball that leaks test files', async () => {
  const tarball = tarballOf(packageFiles({ 'test/run.mjs': '// leaked\n' }))
  await withStubRegistry(tarball, {}, async (registry) => {
    const result = await check(registry)
    assert.equal(result.status, 1)
    assert.match(result.stdout, /FAIL the published tarball leaks no tests, scripts, or credentials/)
  })
})

test('the gate rejects a published tarball that still labels its current version as unpublished', async () => {
  const tarball = tarballOf(packageFiles({
    'docs/RELEASE.md': `liwenjson-dsh@${VERSION} — unpublished candidate\n`,
  }))
  await withStubRegistry(tarball, {}, async (registry) => {
    const result = await check(registry)
    assert.equal(result.status, 1)
    assert.match(result.stdout, /FAIL packaged content checks/)
  })
})

test('the gate rejects a version the registry does not have', async () => {
  const tarball = tarballOf(packageFiles())
  await withStubRegistry(tarball, {}, async (registry) => {
    const result = await check(registry, '9.9.9')
    assert.equal(result.status, 1)
    assert.match(result.stdout, /FAIL registry has liwenjson-dsh@9\.9\.9/)
  })
})
