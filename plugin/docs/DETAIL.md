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
[`MIGRATION.md`](MIGRATION.md); 0.2.1 only tightens the missing-original
precedence described above.
