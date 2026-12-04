# LIWENJSON execution gate

Judges calls that pass through DeepSeek Harness's **shared ToolExecutionPipeline**
*before the tool body runs*, and refuses the ones that are not exactly one
executable reading.

An execution gate is only useful where it is unavoidable. A tool the model may
choose to call is a suggestion; the harness's own pre-execution policy is not.
This plugin sits on `ctx.tools.guard()`, the monotonic stage after the extensible
`tools/pre-execute` waterfall and after approval. A guard has no allow result, so
a later listener cannot turn its denial back into permission.

It does **not** replace permission approval, filesystem protection, command
sandboxing, or user-intent confirmation.

## 中文简介

在 DeepSeek Harness 里，于**工具函数体真正运行之前**，判定每一次经过**共享
ToolExecutionPipeline** 的调用；不是"恰好一种可执行读法"的，就拒绝。

执行门只有躲不开才有意义。模型可以自己决定调不调用的工具只是建议；Harness 自己的
执行前策略不是。本插件坐在 `ctx.tools.guard()` 上——它位于可扩展的
`tools/pre-execute` waterfall 与审批之后，是单调拒绝点：guard 没有 allow 返回值，
后续 listener 无法把已经拒绝的调用重新放行。

它**不代替**权限审批、文件系统保护、命令沙箱或用户意图确认。

完整中文说明见 [README.zh.md](README.zh.md)。

> **Release status.** The public npm package is `liwenjson-dsh@0.3.2`
> (published 2026-12-04). This checkout is `liwenjson-dsh@0.3.2`, pinned to
> exact `liwenjson@1.5.4`.

| | |
| --- | --- |
| Published npm package | `liwenjson-dsh@0.3.2` |
| Working tree | `liwenjson-dsh@0.3.2` |
| Harness | DeepSeek Harness `>=0.2.2-rc.2 <0.3.0` (Cordis bundle) |
| Engine | [`liwenjson`](https://www.npmjs.com/package/liwenjson) **exact `1.5.4`** (no caret range) |
| Plugin identity | `liwenjson-dsh` (the Cordis module/row identity, not the public npm package name) |
| Enforcement point | `ctx.tools.guard()`; `tools/pre-execute` only as a shadow fallback |
| Loop pause point | `agent/pre-step` (before the model request); `llm/stream` blocks a slipped adapter send |
| Default | `agent` profile, `enforce`, original-first, required schema, fail-closed |

## Install

Install the published package, pinning the public version:

```sh
dsh plugin --profile <name> add liwenjson-dsh@0.3.2
dsh --profile <name> --dump-config | grep -A4 'id: liwenjson-gate'
```

To test this checkout instead, link it:

```sh
dsh plugin --profile <name> add link:/absolute/path/to/plugin
```

The bundle declares exact `liwenjson@1.5.4`; do not replace it with a caret
range. Then edit that profile's `cordis.patch.yml`. A new session picks the
change up; a replaced package needs a restart.

## Turn it off

```yaml
- id: liwenjson-gate
  name: liwenjson-dsh
  config:
    enabled: false
```

`enabled: false` registers no listener and no guard: no policy, no log, no
overhead. To remove the published package entirely, use
`dsh plugin --profile <name> remove liwenjson-dsh`; for this linked
checkout, the manifest name is `liwenjson-dsh`.

To watch before enforcing, use **shadow mode** — the guard stage is installed but
never denies:

```yaml
config:
  enforcement: shadow
  logPath: ~/.dsh/liwenjson-gate.jsonl
```

## Configuration

| Key | Default | Meaning |
| --- | --- | --- |
| `enabled` | `true` | Master switch; `false` mounts nothing |
| `profile` | `agent` | Engine preset: `permissive` · `interactive` · `execution` · `agent` · `strict` |
| `enforcement` | `enforce` | `shadow` records; `enforce` really denies |
| `inputSource` | `original-first` | Use the model's recorded `tool/call` text, then `onOriginalMissing`; `original-only` never falls back; `arguments` judges the parsed arguments |
| `onOriginalMissing` | `canonicalize` | `canonicalize` falls back to parsed arguments; `deny` and `allow-unverified` take precedence over `onUnverifiable` in enforce mode |
| `schemaPolicy` | `required` | `required` · `when-available` · `disabled` |
| `onMissingSchema` | `deny` | `deny` · `allow-with-warning` (only when `schemaPolicy: when-available`) |
| `onUnverifiable` | `deny` | `deny` · `allow-with-warning` for missing/oversized/unavailable evidence; dispatch binding failures always deny in enforce mode |
| `onEngineError` | `deny` | `deny` · `allow` for generic gate/engine failures; does not apply to `schema_unsupported` |
| `skipTools` | `[]` | Explicit bypass list. No built-in tool names are guessed |
| `logPath` | `""` | Empty: `ctx.logger` only. A path: JSONL decisions; leading `~` is expanded |
| `logLevel` | `summary` | `off` · `summary` (first reason line, no excerpt) · `full` (adds a redacted excerpt) |
| `logMaxBytes` | `1048576` | Rotate once to `<path>.1` past this size |
| `maxInputBytes` | `1048576` | Larger arguments are `unverifiable`, never silently allowed |
| `loopGuard` | `inherit` | Model-loop pause: `inherit` follows `enforcement` (enforce pauses, shadow records); `enforce`; `shadow`; `off` removes all loop hooks |
| `loopConsecutive` | `4` | Consecutive settled no-progress attempts before a pause; integer 2–16 |
| `loopWindowMs` | `600000` | Evidence window, newest settled attempt included |
| `loopShortTokens` | `10` | Equal output token counts below this limit are `SHORT_EQUAL_TOKENS` evidence |
| `loopShortReplyBytes` | `256` | Replies at or below this many visible bytes are "short" for the first-character clue |
| `loopShortEqual` | `pause` | `SHORT_EQUAL_TOKENS` can `pause` by itself or stay `evidence` |
| `loopFirstChar` | `pause` | `SAME_FIRST_CHAR_NO_PROGRESS` can `pause` by itself or stay `evidence` |
| `loopAlternating` | `shadow` | `ALTERNATING_FAILURE_NO_PROGRESS` records `would_pause` by default; `pause` asks the user |

Unknown keys, including the removed 0.1.x names, fail at activation with a
migration hint. See [`docs/MIGRATION.md`](docs/MIGRATION.md).

`schema_unsupported` is deliberately outside `onEngineError`: an E070 declaration
failure is denied in enforce mode even with `onEngineError: allow`. Shadow mode
records it and allows the call, but never reports `verified`.

## Profiles

Under `enforcement: enforce`, the guard's outcome per profile is:

| Profile | A trailing comma | Markdown fence | Prose before JSON | Conflicting duplicate key (`a:1`, then `a:2`) |
| --- | --- | --- | --- | --- |
| `permissive` | verified | verified | denied | denied |
| `interactive` / `execution` | verified | verified | denied | denied |
| `agent` (default) | verified | verified | verified (prose skipped) | denied |
| `strict` | denied | denied | denied | denied |

The duplicate-key column covers **conflicting values**, not every repeated key.
R018 `MergeDuplicateKey` is recorded for every duplicate. With the pinned
engine's current `KeepLast` behavior, structurally equal duplicate values are
cosmetic and remain executable under `permissive`, `interactive`, `execution`,
and `agent`; `strict` refuses every repair, including equal duplicates.
Different values lose information and are denied in every row above.
`KeepLast` is current compatibility behavior, not a permanent plugin promise.
A strict JSON tool channel can select the engine's `duplicate_keys: AsError` to
reject every duplicate; this plugin's profile-only configuration does not expose
that option.

`profile: permissive` is an engine preset, **not** shadow mode. Shadow mode is
`enforcement: shadow`: every `denied` cell becomes `would_deny` and the call runs.
The table is re-derived from the real gate mapping by
`node test/profile-matrix.mjs --check`.

"Denied" is a guard denial: the pipeline hands the model `Error: <reason>` and
nothing is dispatched. The structured identity is
`{ name: "LIWENJSONError", code: "LIWENJSON_ARGUMENT_REFUSED" | "LIWENJSON_UNVERIFIABLE" | "LIWENJSON_GATE_ERROR" | "LIWENJSON_SCHEMA_UNSUPPORTED" }`.

## Model-loop pause

A model can spin without making progress because the host keeps re-sending the
same question or keeps rejecting the same tool call. The plugin counts **settled
attempts**: one request, its assistant reply, and every tool result belonging to
that reply. Parallel tool batches settle as one attempt. A different normalized
user message starts a new intent series; the same question re-sent by the host
stays in the current series.

Four consecutive settled attempts (configurable) with no confirmed progress
trigger one of these rules:

| Rule | Evidence |
| --- | --- |
| `SAME_FAILURE_NO_PROGRESS` | stable failure key: tool + `error.name`/`error.code` |
| `SAME_WIRE_NO_PROGRESS` | the same semantic request: route + normalized intent + context digest + claimed input |
| `SHORT_EQUAL_TOKENS` | identical `usage.outputTokens` below `loopShortTokens` |
| `SAME_FIRST_CHAR_NO_PROGRESS` | identical first visible code point, short reply |
| `ALTERNATING_FAILURE_NO_PROGRESS` | A B A B A B failure/reply pattern (shadow by default) |

Progress means the host accepted the reply: a non-error tool result or a normal
completion. A rejected or repeated call is not progress. A tool result carrying
`error.name` / `error.code` is treated as a host rejection. The token and
first-character clues are diagnostic: they are attached as `evidence` and can
pause on their own only when `loopShortEqual` / `loopFirstChar` is `pause` (the
default).

`inherit` follows `enforcement`. In enforce mode the paused request is blocked
**before** the model call at `agent/pre-step`; `agent/request-error` refuses an
automatic retry, and `llm/stream` throws `LIWENJSON_LOOP_PAUSED` if a request
somehow reaches the adapter. Shadow mode records `would_pause` and lets the
request through.

With a user-questions service the host shows one card with three options:

- **Continue once** — one atomic permit, consumed before the next send. If that
  authorized attempt still makes no progress, the next pre-step pauses again
  (`CONTINUE_ONCE_NO_PROGRESS`).
- **Edit and continue** — the original user instruction plus the edit is queued
  as a new request series, and the current step is rejected.
- **Stop this run** — the turn is rejected as `blocked` and stays stopped until
  a new user intent message arrives.

No answer, an unknown answer, or a missing answerer (headless) rejects the step
and keeps the pause recorded; nothing is auto-allowed. Every decision is one
JSONL record with `kind: "loop"`, digests instead of raw prompts, the rule, the
attempt count, and the pause identity. Auxiliary requests (`purpose` set, such
as title generation) are outside the conversation attempt count.

## Outcomes

| `outcome` | Evidence | `action` |
| --- | --- | --- |
| `verified` | engine says the input is executable, schema-checked when required/available, and bound to the dispatch value | `allow` |
| `denied` | engine refuses; enforce | `deny` |
| `would_deny` | engine refuses; shadow | `allow` |
| `unverifiable` | missing original/schema, oversized input, missing dispatch arguments, or dispatch mismatch | missing original follows `onOriginalMissing`; other configurable evidence follows `onUnverifiable`; dispatch binding failures always deny in enforce (shadow: allow) |
| `schema_unsupported` | E070: the host's schema declaration is unsupported | enforce: `deny` regardless of `onEngineError`; shadow: `allow`; never `verified`, never an argument retry |
| `skipped` | explicit `skipTools` entry, no tool name, or cancellation | `allow` |
| `gate_error` | the gate or engine threw, or shadow mounted without the engine | per `onEngineError` (shadow: allow) |

**`executable: true` is not host business authorization.** `verified` / `allow`
only means this gate did not deny; permission approval, filesystem protection,
sandboxing, and user-intent confirmation still apply. With
`schemaPolicy: when-available` + `onMissingSchema: allow-with-warning`, a
`verified` outcome means **JSON/executability only**; the record's
`schema.checked` is `false`.

## Evidence sources

- **Original arguments:** the `tool/call` event's unparsed `arguments` string,
  keyed by session and call id. The live cache is capped per session and the raw
  text is dropped on `tool/result`. A resumed session is read back from
  `session.events`.
- **Declarations:** `exec.schema` for PTC sub-calls, the session's
  `toolHistory()` (the model-visible request-header snapshot) for root calls,
  then the live scoped registry (`ctx.tools.get(name, agent, toolSet)`). There is
  no global tool-name → schema table.
- **Missing original:** `onOriginalMissing` decides. `canonicalize` is logged as
  `arguments:canonicalized`; it is never presented as the original model text.
  In enforce mode, `deny` and `allow-unverified` override `onUnverifiable` for
  this failure; shadow mode still allows every call.
- **Empty text and no-argument calls:** DSH maps an empty argument string to
  `{}` before dispatch. In `original-first`, the gate judges that `{}` and
  records `arguments:canonicalized`; in `original-only`, the empty text is judged
  as-is and is invalid JSON. `null` is judged as a JSON value. Missing
  `exec.arguments` is `unverifiable`, not a skip; `{}` is never globally skipped.
- **Exact dispatch binding:** before returning `verified`, the engine's checked
  `plan.value` must be deeply strictly equal to the actual `exec.arguments` the
  host will dispatch (a string is JSON-parsed first). Missing or changed values
  become `dispatch_missing` / `dispatch_mismatch` and deny in enforce mode even
  when `onUnverifiable: allow-with-warning`. This prevents check-one-value,
  dispatch-another.
- **Large integers:** JavaScript host parsing can round integers outside the safe
  range. For example, `9007199254740993` can become `9007199254740992`. The
  pinned engine refuses such host-declaration loss (`auto_retry: false`) rather
  than verifying the rounded value; dispatch binding is a second check.
- **Canonicalization is a rewrite:** `inputSource: arguments` and the
  `canonicalize` fallback judge parsed/re-serialized host values. A trailing
  comma already repaired by the host is no longer visible, and the log says
  `arguments:canonicalized`; this is not evidence that the original model bytes
  were executable.

## One decision

```json
{"at":"2026-11-25T01:46:31.347Z","plugin":"liwenjson-dsh","profile":"agent",
 "enforcement":"enforce","kind":"decide","tool":"write_file","callId":"call-7",
 "outcome":"denied","action":"deny","subject":{"source":"session:raw"},
 "schema":{"source":"session-header","checked":true},
 "detail":{"decision":"lossy_repair","exactness":"lossy","code":"E010",
           "repairs":[{"rule":"R018","name":"MergeDuplicateKey","action":"merge"}]},
 "reason":"LIWENJSON refused the arguments: E010 R018 MergeDuplicateKey at line 1 column 18 …"}
```

`kind` is `mount` once at activation, then `decide` per call. `plugin` is always
`liwenjson-dsh`; the mount record carries the package version separately as
`pluginVersion`. `ctx.logger` receives decision labels; the optional JSONL file
carries the record. Every JSONL line is valid JSON. Records over the cap are
shrunk field-by-field; if still too large, a fixed envelope with
`"truncated":true` and `originalBytes` is written.

Model-visible reasons are bounded to 2,000 characters and passed through
best-effort secret redaction, including engine retry prompts and error causes.
The default `summary` log keeps only the first reason line (at most 256
characters) and omits argument excerpts. `full` is an explicit opt-in: it keeps
the redacted reason and a bounded, redacted argument excerpt (512 characters).
Serialized string fields are redacted and truncated best-effort; this is not a
DLP guarantee. Log files are created `0600` under a `0700` directory.

`logLevel: off` disables both sinks, including the mount record.

## Limits worth knowing

- **Coverage is the shared pipeline.** Calls that go through
  `ToolExecutionPipeline` are guarded. A custom `ToolExecutor` that implements its
  own dispatch can bypass both `tools/pre-execute` and `ctx.tools.guard()`; this
  plugin cannot see those calls.
- **Custom executors and cancellation.** The gate is synchronous CPU work; it
  checks `exec.signal.aborted` before analyzing and treats cancellation as a
  skip, not an argument refusal. A very large input can still consume CPU up to
  `maxInputBytes`.
- **PTC sub-calls** use the per-call `exec.schema`. Their raw model text is not
  in the outer `tool/call`, so the default `onOriginalMissing: canonicalize`
  judges the parsed arguments and records that fact.
- **Schema support is LIWENJSON's subset**, not every JSON Schema keyword. An
  unsupported declaration throws E070 and becomes `schema_unsupported` with
  `LIWENJSON_SCHEMA_UNSUPPORTED`. Enforce mode always denies, even with
  `onEngineError: allow`; shadow mode records and allows. The model-visible
  reason identifies a maintainer/host declaration failure and says not to retry
  the arguments. It is never `verified` and is excluded from repeated
  argument-refusal counting.
- **Fail-closed is the default.** Enforce mode refuses to mount if the engine or
  `ctx.tools.guard()` is unavailable. `onUnverifiable` and generic
  `onEngineError` default to `deny`; `schema_unsupported` denies independently of
  `onEngineError`. If a gate failure can end a turn, that is the intended policy;
  set the generic policies to `allow-with-warning` / `allow` only when you have
  decided a refusal is more expensive than an unverified execution.
- **No UI.** Decisions go to `ctx.logger` and, optionally, a JSONL file.
- **The real model loop is optional evidence, not a quality claim.**
  `test/real-harness.mjs` runs a real `dsh headless` session against a local
  OpenAI-compatible gateway when one is available, and skips otherwise. It
  proves the host loop (tool call → denial → persisted error → model retry), not
  model behavior.

## Verify

These commands and the npm scripts in `package.json` are for a **source checkout**.
The npm tarball intentionally excludes `test/` and `scripts/`.

Current evidence against exact `liwenjson@1.5.4`: **93/93 unit tests, Schema
3/3, simulated E2E 5 calls / 2 denied, profile matrix 5/5, the tarball real-host
check passed, and the real-Harness loop test blocked the fifth conversation
request after exactly four settled failures**. The older `0.2.1` / `1.5.3`
records are kept separately in [`docs/RELEASE.md`](docs/RELEASE.md).

```sh
npm test                          # 93/93 gate, loop, package, registry tests
node --test test/run.mjs          # gate unit + fake Cordis semantics
node --test test/loop.mjs         # SpinTracker rules + pause protocol
node test/e2e-simulated.mjs       # index.js -> apply -> guard -> engine -> log
node test/profile-matrix.mjs --check
node --test test/schema-matrix.mjs # supported keywords enforced; E070 refused
CORDIS_PATH=/path/to/@deepseek-ai/cordis/lib/index.js node --test test/cordis-lifecycle.mjs
node --test test/real-harness.mjs # real headless model loop (local gateway; skips if absent)
node --test test/real-harness-loop.mjs # fake provider; fifth conversation request blocked
bash scripts/tarball-check.sh     # npm tarball + isolated DSH_HOME install
bash scripts/engine-compat.sh     # exact installed liwenjson API
node scripts/bench.mjs            # latency budgets + session isolation
node scripts/report.mjs <log>     # outcome/source/latency report for a JSONL log
bash scripts/verify.sh <profile>  # installed profile, real mount, all local gates
REAL_HARNESS=1 TARBALL=1 bash scripts/verify.sh <profile>  # full release gate
REQUIRE_TRACKED=1 TARBALL=1 bash scripts/verify.sh <profile>  # + committed-source gate
```

Verify the released artifact against the registry itself:

```sh
node scripts/registry-check.mjs 0.3.2 --require-git-head
```

Apache-2.0. See `LICENSE` and `NOTICE`.
