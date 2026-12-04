# LIWENJSON execution gate

Judges each call that goes through DeepSeek Harness's shared
`ToolExecutionPipeline`, before the tool body runs, and refuses the ones that are
not exactly one executable reading. The refusal is returned to the model, not to
the user.

- **Seat.** `ctx.tools.guard()`: a monotonic denial after the extensible
  `tools/pre-execute` waterfall and after approval. Guards have no allow result,
  so no later listener can re-allow a denial. A denial reaches the model as
  `Error: <reason>` with `info: { name: "LIWENJSONError", code }`.
- **Evidence.** By default the unparsed `arguments` string from the session's
  `tool/call`, keyed by session and call id. Missing original text follows
  `onOriginalMissing`; a canonicalized fallback is logged as
  `arguments:canonicalized`. Declarations come from `exec.schema` for PTC
  sub-calls, the session's `toolHistory()` for root calls, then the scoped
  registry.
- **Policy axes.** `profile` selects the engine preset. `enforcement` decides
  whether a refusal is acted on (`enforce`) or only recorded (`shadow`). Schema
  availability (`schemaPolicy` / `onMissingSchema`), missing/oversized evidence
  (`onUnverifiable`), and gate failures (`onEngineError`) have separate policies.
  For missing original text, `onOriginalMissing: deny` or `allow-unverified`
  takes precedence over `onUnverifiable` in enforce mode. None is an implicit skip.
- **Outcomes.** `verified` · `denied` · `would_deny` · `unverifiable` ·
  `schema_unsupported` · `skipped` · `gate_error`, plus the actual `action`.
  `verified` is never a claim about paths, permissions, or user intent; when a
  schema was unavailable it means JSON/executability only (`schema.checked: false`).
- **Lifecycle.** `ctx.on()` listeners are owned by Cordis. The guard is registered
  with an explicit disposer; the plugin's `ctx.effect()` body only returns that
  cleanup. Calling a listener disposer inside the effect body would unregister it
  immediately.
- **Logging.** `logLevel: off` disables both sinks. `summary` keeps a first-line
  reason and no excerpt; `full` adds a redacted, bounded excerpt. Every line is
  valid JSON; oversized records become a fixed envelope.

## Model-loop guard

`src/loop.js` is a pure `SpinTracker`; `src/host.js` only feeds it
`session/event` records and asks it before every `agent/pre-step`. One sample is
one settled attempt: request, assistant reply, and every tool result for that
reply. Parallel batches settle as one attempt. A normalized user message change
starts a new series; a host re-sending the same question stays in the series.

Progress is a non-error tool result or a normal completion. A failure key is
`tool + error.name + error.code`; a wire key is route + normalized intent +
context digest + claimed input. Four consecutive samples with no progress
(default) trigger the strongest available rule. `SHORT_EQUAL_TOKENS` (equal
`usage.outputTokens` below `loopShortTokens`) and
`SAME_FIRST_CHAR_NO_PROGRESS` (same first visible code point in a short reply)
are attached as evidence and may pause on their own when configured to `pause`.
`ALTERNATING_FAILURE_NO_PROGRESS` is shadow by default.

In enforce mode the pre-step is rejected before the model request. The
`userQuestions.ask()` card offers `Continue once`, `Edit and continue`, and
`Stop this run`. Continue once issues one atomic permit bound to the exact wire
hash, consumed before the send and probed for progress; a probe that makes no
progress pauses again. Edit queues a new request series and rejects the current
step. Stop keeps the session stopped until a new user intent. A missing
answerer (headless) or an unanswered card rejects and keeps the pause recorded.
`agent/request-error` suppresses automatic retries while paused, and
`llm/stream` throws `LIWENJSON_LOOP_PAUSED` before the adapter if a request
slipped through. Auxiliary `purpose` requests are excluded. Logs carry digests
and pause identities, never raw prompts.

## Schema subset

The declaration is LIWENJSON's JSON-Schema subset, not full JSON Schema. The
engine supports exactly: `type`, `properties`, `required`, `items`, `enum`,
`const`, `minimum`, `maximum`, `exclusiveMinimum`, `exclusiveMaximum`,
`minLength`, `maxLength`, `pattern` (anchored character classes only), and
`additionalProperties`. Anything else (`oneOf`, `anyOf`, `allOf`, `format`,
unanchored regex, …) throws `E070 SchemaError`.

The gate does not turn that throw into a pass. `judge()` classifies it as the
distinct `schema_unsupported` outcome. Enforce mode refuses it with
`LIWENJSON_SCHEMA_UNSUPPORTED` even when `onEngineError: allow`; shadow mode
records it without reporting `verified`. The model-visible reason says this is
a maintainer/host declaration failure and not to retry the arguments.
`test/schema-matrix.mjs` asserts both the enforced keywords and the refused
unsupported ones.

Set all options in the profile's `cordis.patch.yml`, in the `liwenjson-gate` row's
`config`. `enabled: false` removes the guard and the evidence listener entirely.
Unknown keys fail at activation. The 0.1.x → 0.2.0 mapping is in
[`MIGRATION.md`](MIGRATION.md); 0.2.1 tightened the missing-original precedence
described above; 0.3.1 added the loop keys, and 0.3.2 changes packaging only.
