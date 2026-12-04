# Changelog

## 0.3.2 — 2026-12-04

Packaging and documentation fix. DSH reads plugin metadata icons with a 256 KiB
limit; 0.3.1 shipped a 316,746-byte 512×512 PNG, so the plugin manager reported
`icon exceeds 256 KiB` after install or update. The icon is now a 512×512
8-bit indexed PNG (250 colors, Riemersma dithering, 108,147 bytes) carrying the
same artwork. `README.md` gains a Chinese introduction after the English one.
The package gate now rejects a declared icon that is missing, has an
unsupported type, or exceeds 256 KiB. Runtime behavior is unchanged.

### Tests

- `test/package-check.mjs`: four icon cases (within limit, oversized, missing,
  unsupported type); the unit total is 93/93.

## 0.3.1 — 2026-12-03

Packaging fix. 0.3.0 shipped the loop guard, but its packaged release notes
quoted the old unpublished-candidate label as a historical example, and the
post-publish content gate correctly read that as the current version's status.
The phrase is gone; runtime behavior is unchanged. 0.3.1 supersedes 0.3.0.

## 0.3.0 — 2026-12-03

Adds a model-loop guard above the argument gate. The gate still judges each
call; the loop guard decides whether the run may send another model request at
all.

### Added

- **Settled-attempt tracking.** One sample is one request, its assistant reply,
  and every tool result belonging to that reply. Parallel batches settle once.
  Progress is a non-error tool result or a normal completion. A changed
  normalized user message starts a new intent series; a host re-sending the
  same question stays in it.
- **Rules.** `SAME_FAILURE_NO_PROGRESS` (stable tool + error identity),
  `SAME_WIRE_NO_PROGRESS` (same route/intent/context/claimed input),
  `SHORT_EQUAL_TOKENS` (equal `usage.outputTokens` below `loopShortTokens`),
  `SAME_FIRST_CHAR_NO_PROGRESS` (same first visible code point in a short
  reply), and `ALTERNATING_FAILURE_NO_PROGRESS` (A/B pattern, shadow by
  default). Four consecutive no-progress samples trigger a pause.
- **Pause protocol.** `agent/pre-step` rejects the next step before the model
  request. A `userQuestions.ask()` card offers `Continue once`,
  `Edit and continue`, or `Stop this run`. Continue grants one atomic permit
  bound to the wire hash, consumed before the send; a probe with no progress
  pauses again (`CONTINUE_ONCE_NO_PROGRESS`). Edit queues a new request series.
  Stop keeps the run stopped until a new user intent.
- **Fail-closed edges.** No answerer, no answer, or an unknown answer rejects
  and keeps the pause recorded. `agent/request-error` suppresses automatic
  retries while paused. `llm/stream` throws `LIWENJSON_LOOP_PAUSED` before the
  adapter if a request slips past pre-step.
- **Configuration.** `loopGuard` (`inherit` · `enforce` · `shadow` · `off`),
  `loopConsecutive`, `loopWindowMs`, `loopShortTokens`, `loopShortReplyBytes`,
  `loopShortEqual`, `loopFirstChar`, `loopAlternating`. `inherit` follows
  `enforcement`; `off` removes all loop hooks.
- **Logging.** `kind: "loop"` records (`paused`, `would_pause`, `resolved`,
  `unanswered`, `stopped`, `blocked_retry`, `blocked_send`, `gate_error`) carry
  digests, the rule, the attempt count, and the pause identity — never raw
  prompts.

### Tests

- `test/loop.mjs`: 18 tests for rule selection, intent series, window expiry,
  permit atomics, probe re-pause, stop, the answer card, and host wiring in
  enforce/shadow/off modes.
- `test/real-harness-loop.mjs`: a real `dsh headless` session against an
  in-process fake OpenAI-compatible provider. The gate denies every `write`
  call; the provider must see exactly four conversation requests, the fifth
  pre-step must end the turn as `blocked`, the log must carry
  `SAME_FAILURE_NO_PROGRESS` with four attempts, and `x.txt` must not exist.
- The unit total is now 89/89 (56 gate, 18 loop, 10 package, 5 registry).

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
