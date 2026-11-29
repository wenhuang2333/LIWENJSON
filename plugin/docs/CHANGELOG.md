# Changelog

## 0.2.1 — 2026-11-26

Fixes the eight findings in the 2026-11-26 review without changing the default
enforcement point or the fail-closed default.

### Fixed

- **Missing-original policy.** `onOriginalMissing: deny` now denies even when
  `onUnverifiable` allows, and `allow-unverified` now allows even when
  `onUnverifiable` denies. `canonicalize` still judges parsed arguments; shadow
  mode still allows every call.
- **Audit identity.** Mount records keep `plugin: "liwenjson-dsh"` and expose the
  package version as `pluginVersion`. The report command prints both fields.
- **Failure wording.** Reasons say the tool was not run only when the final action
  is `deny`; allowed `unverifiable` and `gate_error` records describe the actual
  unverified execution.
- **Disabled silence.** `enabled: false` no longer emits a logger message.

### Packaging and documentation

- Release notes no longer claim a stale publish state or link to an unpackaged
  file. The tarball gate checks packaged Markdown links, version references,
  locale coverage wording, and source-checkout instructions.
- English and Chinese locale descriptions explicitly limit coverage to the
  shared tool pipeline.
- README files state that test commands and npm development scripts require a
  source checkout because the npm tarball excludes tests and scripts.
- The release checklist requires a committed, clean source tree before publishing
  and a post-publish `gitHead` check. Published 0.2.0 metadata is not rewritten.
- A post-publish gate (`scripts/registry-check.mjs`) downloads the released
  tarball and verifies its checksums, file count, absence of test files and
  credentials, packaged content, and — with `--require-git-head` — that the
  registry `gitHead` contains `plugin/package.json`.

### Tests

- Unit coverage now includes every `onOriginalMissing × onUnverifiable`
  combination, original-only overrides, mount/decide identity consistency, and
  allow/deny/shadow reason wording.
- The post-publish gate is tested against a local stub registry: one healthy
  package that passes and four damaged ones that must be rejected.

## 0.2.0 — 2026-11-25

Behavioral release. Existing profiles must be migrated; see
[`MIGRATION.md`](MIGRATION.md).

### Fixed

- **Lifecycle (P0).** `ctx.effect()` runs its body at load. The 0.1.x code called
  both listener disposers inside that body, removing the listeners immediately.
  The `session/event` listener is now registered directly and owned by Cordis;
  the effect body returns only the guard disposer and cache cleanup.
- **Schema source (P0).** `request/header` declarations are read from
  `data.header.tools`, the 0.2.2 contract. The session's `toolHistory()` is the
  root-call fallback; `exec.schema` is used for PTC sub-calls. There is no global
  tool-name → schema map.
- **Denial identity (P0).** Guard denials now carry
  `info: { name: "LIWENJSONError", code: "LIWENJSON_ARGUMENT_REFUSED" |
  "LIWENJSON_UNVERIFIABLE" | "LIWENJSON_GATE_ERROR" }`.
- **Default coverage (P0).** Default `inputSource` is `original-first`, so
  ordinary root tool calls are judged instead of silently skipped.
- **Bypasses (P1).** Oversized input, missing original text, empty `{}`, missing
  schema, engine errors, and engine load failure now have explicit outcomes and
  policies. None is an implicit allow in enforce mode.
- **Shadow semantics (P1).** `enforcement` is a separate axis from `profile`.
  `profile: permissive` no longer doubles as shadow mode.
- **Schema requirement (P1).** `schemaPolicy: required` denies a call with no
  declaration; `{}` is judged so required fields are enforced.
- **Config typos (P2).** Unknown keys fail at activation; removed 0.1.x keys name
  their replacement.
- **Logging (P2).** JSONL records are always valid JSON; size checks use UTF-8
  bytes; oversized records are shrunk then replaced by a valid envelope. Summary
  logs keep only the first reason line; `full` excerpts are redacted. `~/` is
  expanded; new files are `0600` under a `0700` directory.
- **Cancellation.** An aborted call is `skipped`, not reported as an argument
  refusal.
- **Retry loops (P1-14).** The three refusal classes carry different wording;
  a denying `gate_error` says the tool was not run. Identical refusals in one session are
  counted by tool + code + argument digest; from the third one the model sees a
  `[identical refusal #N in this session]` prefix and the log records `repeat`.
  The action is unchanged, and reasons stay bounded at 2,000 characters.
- **Engine load failure.** `enforce` fails activation; `shadow` mounts degraded
  and records `gate_error`.

### Changed

- New config model: `enforcement`, `inputSource`, `onOriginalMissing`,
  `schemaPolicy`, `onMissingSchema`, `onUnverifiable`, `onEngineError`.
- Default `skipTools` is `[]`; `ask_user`, `web_search`, and `todo_write` are no
  longer guessed.
- Enforcement moved to `ctx.tools.guard()`.
- `engines.dsh` declares `>=0.2.2-rc.2 <0.3.0`.

### Tests

- 47 unit tests with Cordis-faithful effect semantics.
- Real-Cordis lifecycle test (`test/cordis-lifecycle.mjs`).
- Profile matrix derived from the real gate mapping, not `executable` alone.
- Simulated end-to-end: `index.js → apply → guard → engine → log`.
- Real Harness end-to-end (`test/real-harness.mjs`): a real `dsh headless`
  session through a local OpenAI-compatible gateway proves a verified call
  executes and a denied call never reaches the tool body, with the denial
  persisted as `tool/result` (`LIWENJSONError` / `LIWENJSON_UNVERIFIABLE`).
  It also resumes a seed session with `--session-id` and verifies the gate still
  reads that session's own call text and header schema. Skips when the CLI,
  profile, or gateway is absent.
- Packaging gate (`scripts/tarball-check.sh`): the real npm tarball's 18-file
  whitelist, install into an isolated `DSH_HOME`, and composition next to the
  headless app.
- Engine compatibility matrix (`scripts/engine-compat.sh`): the declared
  minimum and the current latest `liwenjson`, checked for every plan field the
  gate reads.
- Benchmark (`scripts/bench.mjs`): p50/p95/p99 latencies and interleaved
  multi-session schema isolation.
- Verification report (`scripts/report.mjs`): mount surface, outcome/source/
  schema counts, latency percentiles, and JSONL validity.

## 0.1.1 — 2026-11-24

Published initial bundle. Known issues fixed in 0.2.0: listeners disposed at load,
`literal + session` zero-coverage default, shadow table mismatch, silent config
typos, `requireSchema` allowing missing declarations, invalid JSONL truncation.
