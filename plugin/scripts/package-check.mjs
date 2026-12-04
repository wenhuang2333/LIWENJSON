#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'

const args = process.argv.slice(2)
const requirePublished = args.includes('--published')
const argument = args.find((arg) => !arg.startsWith('--'))
if (argument === undefined) throw new Error('usage: node scripts/package-check.mjs [--published] <unpacked-package-dir>')
const root = resolve(argument)

const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
if (manifest.name !== 'liwenjson-dsh') {
  throw new Error(`package identity must be liwenjson-dsh, got ${manifest.name}`)
}
const markdown = []
collectMarkdown(root, markdown)

for (const file of markdown) {
  const text = readFileSync(file, 'utf8')
  for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim().replace(/^<|>$/g, '').split('#')[0]
    if (target === '' || /^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith('/')) continue
    if (!existsSync(resolve(dirname(file), target))) {
      throw new Error(`broken packaged link: ${file.slice(root.length + 1)} -> ${target}`)
    }
  }
}

const iconExport = manifest.exports !== null && typeof manifest.exports === 'object'
  ? manifest.exports['./icon']
  : undefined
const declaredIcon = typeof iconExport === 'string'
  ? iconExport
  : typeof manifest.icon === 'string' ? manifest.icon : undefined
if (declaredIcon !== undefined) {
  const iconPath = resolve(root, declaredIcon)
  if (!existsSync(iconPath)) throw new Error(`icon is missing: ${declaredIcon}`)
  if (!['.svg', '.png', '.jpg', '.jpeg', '.webp'].includes(extname(iconPath).toLowerCase())) {
    throw new Error(`icon must be SVG, PNG, JPEG, or WebP: ${declaredIcon}`)
  }
  const bytes = statSync(iconPath).size
  if (bytes > 256 * 1024) throw new Error(`icon exceeds 256 KiB: ${declaredIcon} (${bytes} bytes)`)
}

const release = readFileSync(join(root, 'docs/RELEASE.md'), 'utf8')
if (!release.includes(`liwenjson-dsh@${manifest.version}`)) {
  throw new Error('docs/RELEASE.md does not name the packaged version')
}
if (requirePublished && /未发布候选|unpublished candidate|candidate, not published/i.test(release)) {
  throw new Error('published package still labels its current version as an unpublished candidate')
}

for (const [file, phrase] of [['README.md', 'source checkout'], ['README.zh.md', '源码 checkout']]) {
  if (!readFileSync(join(root, file), 'utf8').includes(phrase)) {
    throw new Error(`${file} does not mark verification commands as source-checkout only`)
  }
}

const en = JSON.parse(readFileSync(join(root, 'locale/en.json'), 'utf8')).meta.description
const zh = JSON.parse(readFileSync(join(root, 'locale/zh.json'), 'utf8')).meta.description
if (!en.includes('shared tool pipeline') || /every tool call/i.test(en)) {
  throw new Error('English locale overstates shared-pipeline coverage')
}
if (!zh.includes('共享工具 pipeline')) throw new Error('Chinese locale omits shared-pipeline coverage')
if (/每一次工具调用|所有工具调用|每个工具调用/.test(zh)) {
  throw new Error('Chinese locale overstates shared-pipeline coverage')
}

const evidencePath = join(root, 'docs/EVAL_REAL_HARNESS.json')
if (existsSync(evidencePath)) {
  const evidence = JSON.parse(readFileSync(evidencePath, 'utf8'))
  if (evidence.assertionsPassed !== true
    || evidence.plugin !== manifest.name
    || evidence.deniedWriteAttempts < 1
    || evidence.deniedWriteDispatches !== 0
    || evidence.deniedFileCreated !== false
    || evidence.allowedWriteDispatches < 1
    || evidence.resumedWriteDispatches < 1) {
    throw new Error('docs/EVAL_REAL_HARNESS.json does not prove the claimed dispatch counts')
  }
}

console.log(`packaged content checks passed (${manifest.name}@${manifest.version}, ${markdown.length} Markdown files)`)

function collectMarkdown(directory, output) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) collectMarkdown(path, output)
    else if (entry.name.endsWith('.md')) output.push(path)
  }
}
