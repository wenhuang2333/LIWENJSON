# Migrating 0.1.x → 0.2.0

0.2.0 is a behavioral release: the default is now enforcing, unknown config keys
fail at activation, and the shadow/parse axes were split. Read the table before
upgrading an existing profile.

0.2.1 is a patch on 0.2.0 and needs no migration. It changes one precedence
rule: in enforce mode, `onOriginalMissing: deny` now denies on its own and
`allow-unverified` now allows on its own, instead of both deferring to
`onUnverifiable`. The default `canonicalize` and every shadow-mode outcome are
unchanged.

0.3.1 adds the model-loop guard and needs no migration. `loopGuard: inherit`
follows the existing `enforcement` axis: enforce pushes, shadow records. Every
other loop key has a default. To disable the new hooks entirely without
changing the argument gate, set `loopGuard: off`.

0.3.2 is a packaging-only release: the plugin icon is re-encoded below DSH's
256 KiB metadata limit and `README.md` gains a Chinese introduction. Runtime
behavior and configuration are unchanged; no migration is needed.

## Why the version moved

- The 0.1.x bundle called `disposeSession()` / `disposeGate()` **inside** a
  `ctx.effect()` body. Cordis runs that body at load, so the two listeners were
  removed immediately; only the `mount` log remained. 0.2.0 registers the
  `session/event` listener directly (Cordis owns it) and returns only the guard
  disposer from the effect body.
- Enforcement moved from `tools/pre-execute` to `ctx.tools.guard()`, the
  monotonic stage that a later listener cannot re-allow.
- `request/header` declarations are read from `data.header.tools` (0.2.2
  contract), not the assumed `data.toolHistory.tools`.
- A plugin that cannot obtain enough evidence no longer silently allows. The
  default policies deny.

## Configuration mapping

| 0.1.x | 0.2.0 |
| --- | --- |
| `mode: literal` | `inputSource: arguments` |
| `mode: parse` | `inputSource: original-first` |
| `source: session` | `inputSource: original-first` |
| `source: arguments` | `inputSource: arguments` |
| `requireSchema: true` | `schemaPolicy: required`, `onMissingSchema: deny` |
| `requireSchema: false` | `schemaPolicy: when-available` (or `disabled`) |
| `failOpen: true` | `onEngineError: allow` |
| `failOpen: false` | `onEngineError: deny` |
| `profile: permissive` as shadow | `profile: <engine preset>` + `enforcement: shadow` |

Removed keys are rejected at activation with a message naming the replacement;
they are never silently accepted.

## What changes by default

| Axis | 0.1.1 | 0.2.0 |
| --- | --- | --- |
| Judged input | `mode: literal` + `source: session` → ordinary calls skipped | `original-first` judges the recorded model text |
| Enforcement | waterfall listener, fail-open | monotonic guard, `enforce` |
| Missing evidence | skip/allow | `unverifiable` → deny |
| Missing schema | `unverified` + allow | `schema_missing` → deny |
| Missing engine | warning, no gate | activation failure in `enforce`; degraded shadow otherwise |
| Default skip list | `ask_user`, `web_search`, `todo_write` | `[]` (explicit `skipTools` only) |
| Empty `{}` | globally skipped | judged, schema-checked |
| Oversized input | skipped + allowed | `unverifiable` + policy |
| Log truncation | invalid JSON tail | shrink + valid envelope |
| Summary reason | full engine prompt (may quote arguments) | first line only |

## Safe rollout

1. Install the public release, or link this checkout after reviewing it.
2. Set `enforcement: shadow` and `logPath: ~/.dsh/liwenjson-gate.jsonl`.
3. Run normal sessions; inspect `outcome` / `action` / `schema.source`.
4. Resolve `unverifiable` causes (schema source, missing originals, oversized
   inputs) before flipping to `enforce`.
5. Switch to `enforcement: enforce`. If a refusal is too expensive for a specific
   deployment, relax `onUnverifiable` / `onEngineError` deliberately — do not
   re-add a global skip for a tool that has a real JSON schema.

## Compatibility

- Harness: `>=0.2.2-rc.2 <0.3.0` (`engines.dsh`).
- Node: `>=20` for the package itself; the Harness requires its own newer Node.
- Engine: the public `0.2.0` declares `liwenjson ^1.5.3`; `0.3.2` pins exact
  `liwenjson@1.5.4`.

## Rolling back

`dsh plugin --profile <name> add liwenjson-dsh@0.1.1` restores the old package,
but its lifecycle bug means the old version may mount without a working listener.
Prefer 0.2.0 with `enforcement: shadow` over rolling back.
