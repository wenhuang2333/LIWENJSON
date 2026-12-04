/**
 * Negative tests for `scripts/package-check.mjs`.
 *
 * The packaging gate is only useful if it can fail, so every rule it enforces
 * is broken on purpose in a synthetic package and the gate must reject it.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CHECK = fileURLToPath(new URL('../scripts/package-check.mjs', import.meta.url))
const VERSION = '0.3.2'

function packageDir(mutate = () => {}) {
  const root = join(mkdtempSync(join(tmpdir(), 'liwenjson-package-check-')), 'package')
  mkdirSync(join(root, 'docs'), { recursive: true })
  mkdirSync(join(root, 'locale'), { recursive: true })
  const files = {
    'package.json': JSON.stringify({ name: 'liwenjson-dsh', version: VERSION }, null, 2),
    'README.md': 'source checkout only\n',
    'README.zh.md': '源码 checkout only\n',
    'docs/RELEASE.md': `# 发布与追溯清单 — liwenjson-dsh@${VERSION}\n\n适用版本；历史版本 \`liwenjson-dsh@0.2.0\`。\n`,
    'locale/en.json': JSON.stringify({
      meta: { description: 'Judges every call through the shared tool pipeline before the tool body runs.' },
    }),
    'locale/zh.json': JSON.stringify({
      meta: { description: '在经共享工具 pipeline 的调用真正执行之前判定参数。' },
    }),
  }
  mutate(files)
  for (const [path, content] of Object.entries(files)) {
    writeFileSync(join(root, path), content)
  }
  return root
}

function check(root, ...args) {
  return execFileSync(process.execPath, [CHECK, ...args, root], { encoding: 'utf8', stdio: 'pipe' })
}

test('a sound package passes the gate', () => {
  assert.match(check(packageDir()), /packaged content checks passed/)
})

test('historical versions do not fail the current-version check', () => {
  assert.match(check(packageDir()), /packaged content checks passed/)
})

test('an unpublished marker is allowed for a candidate but rejected for a published artifact', () => {
  const root = packageDir((files) => {
    files['docs/RELEASE.md'] = `liwenjson-dsh@${VERSION} — unpublished candidate\n`
  })
  assert.match(check(root), /packaged content checks passed/)
  assert.throws(() => check(root, '--published'), /unpublished candidate/)
})

test('a declared icon within the DSH metadata limit passes', () => {
  const root = packageDir((files) => {
    files['package.json'] = JSON.stringify({
      name: 'liwenjson-dsh', version: VERSION, exports: { './icon': './icon.png' },
    })
    files['icon.png'] = 'x'.repeat(1024)
  })
  assert.match(check(root), /packaged content checks passed/)
})

test('the gate rejects an oversized plugin icon', () => {
  const root = packageDir((files) => {
    files['package.json'] = JSON.stringify({
      name: 'liwenjson-dsh', version: VERSION, exports: { './icon': './icon.png' },
    })
    files['icon.png'] = 'x'.repeat(256 * 1024 + 1)
  })
  assert.throws(() => check(root), /icon exceeds 256 KiB/)
})

test('the gate rejects a declared icon that is missing', () => {
  const root = packageDir((files) => {
    files['package.json'] = JSON.stringify({
      name: 'liwenjson-dsh', version: VERSION, exports: { './icon': './icon.png' },
    })
  })
  assert.throws(() => check(root), /icon is missing/)
})

test('the gate rejects an unsupported icon type', () => {
  const root = packageDir((files) => {
    files['package.json'] = JSON.stringify({
      name: 'liwenjson-dsh', version: VERSION, exports: { './icon': './icon.bmp' },
    })
    files['icon.bmp'] = 'x'
  })
  assert.throws(() => check(root), /icon must be SVG, PNG, JPEG, or WebP/)
})

test('the gate rejects invalid real-host dispatch evidence', () => {
  const root = packageDir((files) => {
    files['docs/EVAL_REAL_HARNESS.json'] = JSON.stringify({
      assertionsPassed: true,
      plugin: 'liwenjson-dsh',
      deniedWriteAttempts: 1,
      deniedWriteDispatches: 1,
      deniedFileCreated: true,
      allowedWriteDispatches: 1,
      resumedWriteDispatches: 1,
    })
  })
  assert.throws(() => check(root), /dispatch counts/)
})

const rejections = [
  ['a broken relative link', (files) => {
    files['README.md'] = 'source checkout only\n[missing](docs/NOPE.md)\n'
  }],
  ['a missing current version in the release notes', (files) => {
    files['docs/RELEASE.md'] = '历史版本 `liwenjson-dsh@0.2.0`。\n'
  }],
  ['a package identity that does not match the registry target', (files) => {
    files['package.json'] = JSON.stringify({ name: 'liwenjson-dsh-plugin', version: VERSION })
  }],
  ['an overstated English locale', (files) => {
    files['locale/en.json'] = JSON.stringify({
      meta: { description: 'Judges every tool call before it runs.' },
    })
  }],
  ['an overstated Chinese locale', (files) => {
    files['locale/zh.json'] = JSON.stringify({
      meta: { description: '判定每一次工具调用。共享工具 pipeline 之外不在范围。' },
    })
  }],
  ['a missing source-checkout note', (files) => {
    files['README.zh.md'] = '没有 checkout 提示\n'
  }],
]

for (const [name, mutate] of rejections) {
  test(`the gate rejects ${name}`, () => {
    const root = packageDir(mutate)
    assert.throws(() => check(root), (error) => {
      assert.equal(error.status, 1)
      assert.match(error.stderr, /Error/)
      return true
    })
  })
}
