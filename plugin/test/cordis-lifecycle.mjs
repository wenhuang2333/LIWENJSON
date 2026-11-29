/**
 * Real-Cordis lifecycle check. Optional: set `CORDIS_PATH` to the package's
 * `lib/index.js` (for a DSH install, extract it from `app.asar` or use a
 * checkout's build). `npm test` skips it when the env var is absent.
 *
 * What it proves:
 *  - after `apply()`, the `session/event` listener is still registered (the
 *    raw `tool/call` text is what makes the duplicate-key refusal possible);
 *  - the guard is registered and final;
 *  - after the plugin fiber is disposed, the guard is gone.
 *
 * A plugin that calls a listener disposer inside an effect body fails here:
 * with `inputSource: original-only` the call becomes `unverifiable` instead of
 * `denied`.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { apply } from '../index.js'

const CORDIS_PATH = process.env.CORDIS_PATH

test('real Cordis: listeners and guard survive apply and disappear on dispose', {
  skip: CORDIS_PATH === undefined ? 'set CORDIS_PATH to @deepseek-ai/cordis/lib/index.js' : false,
}, async () => {
  const { Context, Service } = await import(pathToFileURL(CORDIS_PATH).href)

  class Tools extends Service {
    constructor(ctx) {
      super(ctx, 'tools')
      this.guards = new Map()
    }

    guard(fn) {
      const id = Symbol('guard')
      this.guards.set(id, fn)
      return () => this.guards.delete(id)
    }

    get() {
      return { parameters: { type: 'object' } }
    }

    check(exec) {
      for (const fn of this.guards.values()) {
        const denial = fn(exec)
        if (denial !== undefined) return denial
      }
      return undefined
    }
  }

  const logPath = join(mkdtempSync(join(tmpdir(), 'liwenjson-cordis-')), 'decisions.jsonl')
  const root = new Context()
  await root.plugin(Tools)
  const fiber = await root.plugin(
    { name: 'liwenjson-dsh', inject: ['tools'], apply },
    { logPath, inputSource: 'original-only' },
  )

  assert.equal(root.tools.guards.size, 1, 'guard registered after apply')
  root.emit('session/event', {}, {
    type: 'tool/call',
    data: { callId: 'c1', name: 'write_file', arguments: '{"a":1,"a":2}' },
  })
  const denial = root.tools.check({
    name: 'write_file',
    callId: 'c1',
    arguments: {},
    agent: { session: { events: [] } },
    signal: { aborted: false },
  })
  assert.equal(denial?.info?.code, 'LIWENJSON_ARGUMENT_REFUSED')
  const lines = readFileSync(logPath, 'utf8').trim().split('\n').map((line) => JSON.parse(line))
  assert.equal(lines.at(-1).outcome, 'denied')
  assert.equal(lines.at(-1).subject.source, 'session:raw')

  await fiber.dispose()
  assert.equal(root.tools.guards.size, 0, 'guard removed on dispose')

  const before = lines.length
  root.emit('session/event', {}, {
    type: 'tool/call',
    data: { callId: 'c2', name: 'write_file', arguments: '{"a":1}' },
  })
  const after = readFileSync(logPath, 'utf8').trim().split('\n').length
  assert.equal(after, before, 'no listener or guard ran after dispose')
})
