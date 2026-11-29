# Dispatch Adjudication

This is the contract for the deterministic 24–40-case JSONL corpus in
[`tests/adjudication/cases.jsonl`](../tests/adjudication/cases.jsonl). It compares four local
entry points: npm `gate()`, native `serve analyze`, native `serve watch` when `chunks` is
present, and the DSH guard with independent host authorization and synthetic dispatch
counters. After dependency setup, the adjudication itself uses no network or model provider.

## Current evidence

[`EVAL_ADJUDICATION.json`](EVAL_ADJUDICATION.json) records `39/39` passing cases with engine
`1.5.4` and unpublished plugin candidate `0.2.1`. npm gate false-pass/false-reject are `0/23` and `0/16`;
native serve is `0/22` and `0/17`; dispatch is `0/26` and `0/13`.
Each denominator counts the cases expected to refuse or allow, respectively. One cross-entry
difference is expected; retry is `1/1`. All 39 cases declare a provider terminal state.
Candidate evidence injects the same local candidate engine module into npm and DSH; `baseline.engineBundleSha256` binds `code/npm/index.cjs` and `code/npm/vendor/liwenjson.js`.
It does not silently use the plugin's published `liwenjson@1.5.4` dependency.
A31–A32 run two asynchronous call pipelines on one mounted DSH host and reuse one call ID. A barrier holds both after their synchronous guards and decision-log reads, then releases both into host authorization and dispatch. Each original excerpt matches its own input and each dispatches once. This proves overlapping call orchestration and session-local evidence on one JavaScript event loop; it is not a thread-safety or multi-process concurrency proof.
A37 exercises `max_tokens` with zero tool-body executions. A38 records `field_ready → root_ready → root_invalid`, a final Schema refusal with `limit` expected `integer` but got `string`, `ready_standing: false`, and zero dispatches.
A39 exercises provider `refused` with zero tool-body executions. It is synthetic orchestration evidence: the DSH guard does not receive provider state. The production stream-to-view path is covered separately by `TC-END-02`, `TC-END-03`, and `TC-RESP-02`, which assert `ToolCallView::is_executable() == false` after real provider-event parsing; `TC-RESP-01` asserts the normal exact path remains executable.
The report names baseline commit `92f057d976dd58ba45dcbec4b8ba364e18d04526` and was generated
from a clean worktree at that commit, so it is **increment-commit evidence**, not a public `v1.5.4` tag result.

`summary.dshStages` records raw samples and min/median/p95/max for host record capture, host-value binding, guard execution (including log I/O), decision-log reading, the in-guard decision, host authorization, tool-body dispatch, and optional retry gating. Unexecuted record/dispatch/retry stages are `null` on the case record and absent from that stage's aggregate samples. The five cold-start samples start before spawning each native `serve` process and stop after `hello`; no warm-up is performed. Stage durations are local descriptive measurements, do not sum to end-to-end wall time, and are not a cross-platform performance or SLA claim.

## JSONL schema

One UTF-8 JSON object per line; 24–40 non-empty lines. IDs are stable and unique.

| Field | Requirement | Meaning |
| --- | --- | --- |
| `id` | required | Stable `A01`-style identifier; append new IDs rather than renumbering old ones. |
| `category` | required | Short deterministic coverage label. |
| `tool` | required | Synthetic tool name; never a real side-effecting command. |
| `profile` | required | `agent`; fixed so every entry uses the same repair policy. |
| `arguments` | required | Original model argument text passed to npm and serve. |
| `provider` | required | `{ "end": "complete" }` or an explicit non-normal terminal state. |
| `schema` | normally required | Trusted host schema passed to all entries. |
| `expect` | required | Oracle described below. |
| `retryWith` | optional | Replacement text for at most one retry, used only when the first refusal has `auto_retry: true`. |
| `retryProvider` | optional | Terminal state of the replacement; defaults to the initial provider state. |
| `chunks` | optional | Stream chunks whose concatenation equals `arguments`; enables `watch` checks. |
| `hostArguments` | optional | Host-decoded arguments used to test provenance or checked-to-dispatched binding. |
| `authorized` | optional | Defaults to `true`; `false` tests host permission denial independently of the gate. |
| `recordOriginal` | optional | Defaults to `true`; `false` simulates missing raw session evidence. |
| `inputSource` | optional | `original-first` (default) or `original-only`. |
| `onOriginalMissing` | optional | Defaults to `canonicalize`; use only to test a documented host policy. |
| `session`, `callId` | optional | Session-isolation fixtures. |

`expect` requires `executable`, `dispatches`, and `retries`. Every refusal also requires a
stable machine reason (`refusal` or `error`) and the boolean `autoRetry`. Optional fields are
`firstAttemptDispatches`, `dshOutcome`, `serveExecutable`, `providerDispatchable`,
`rootReadyThenInvalid`, and `crossEntry`. A chunked case must also declare `streamError` or
`streamReadyStanding`; `streamMismatches` fixes the final Schema mismatch records.

## Contribution rules

- Keep inputs small, local, deterministic, and free of credentials or personal data.
- Add a positive/negative pair when behavior changes; keep IDs stable and explain the
  intended contract in `category` and the review, not by weakening the oracle.
- Do not edit expectations merely to match current output. First decide whether the
  engine, host, or test is wrong.
- A retry is legal only after an automatic syntax refusal. Schema/intent conflicts and
  host-declaration errors use `autoRetry: false`, `retries: 0`; a supplied `retryWith`
  must not be consumed.
- A dispatch requires a normal provider end (`complete`), a guard-verified, bound value,
  **and** host authorization. A raw refusal or an incomplete provider stream must not
  dispatch. The explicit no-argument exception is A14: the host canonicalizes `{}`, the guard
  verifies that bound value, and one body is expected. Missing original evidence, binding
  mismatch, or permission denial must produce zero tool bodies.
- `root_ready` is provisional. A38 requires the later `root_invalid`, a final failing Schema
  verdict, `ready_standing: false`, and zero dispatch; the harness accumulates `watch.feed`
  events because `watch.finish.events` is empty for this revocation.
- `chunks` must represent the same input as `arguments`. Compare final text, exactness,
  ambiguity, the complete Schema verdict (total, satisfied, missing, mismatched and `ok`),
  or the same error code as applicable. A Schema refusal must contain a missing or
  mismatched declaration, not merely a false `ok`.

### `serveExecutable` and `crossEntry`

`expect.executable` is the npm/DSH oracle. Native serve uses
`expect.serveExecutable ?? expect.executable`. Set `serveExecutable` only for a documented
entry-specific semantic difference, and pair it with `crossEntry: false` when the decisions
intentionally differ. `crossEntry` defaults to `true`; `false` is not a wildcard for an
unexplained failure.

Canonical case A17 uses `9007199254740993`: JavaScript cannot represent the integer exactly,
so npm refuses with a host-declaration error while native serve accepts it. Cross-entry
comparison uses the error code when either entry errors; otherwise it compares executable,
decision, exactness, ambiguity, error code, refusal kind, and auto-retry. Any new intentional
difference must be equally explicit and justified.

## Coverage matrix

| Area | Cases | Required evidence |
| --- | --- | --- |
| Exact, cosmetic repair, prose | A01–A03 | Executable value and one dispatch. |
| Truncation and ambiguity | A04–A05 | Correct refusal/retry policy and zero first-attempt bodies. |
| Duplicate keys, nested and streamed | A06–A11 | Equal duplicates may pass; conflicts refuse; stream agrees. |
| Schema/intent conflicts | A12–A13, A22, A28–A30, A33–A34, A36, A38 | `schema_or_intent`, no automatic retry, zero dispatch. |
| Empty/no arguments | A14–A15, A35 | Canonicalized fallback or original-only denial is explicit. |
| Number representability | A16–A17, A30 | Safe integer passes; intentional JS/native difference is declared. |
| Host authorization | A18 | Gate may verify while host denial keeps dispatch at zero. |
| Provider finality | A04, A37, A39 | A truncated first provider and valid-but-`max_tokens` or `refused` calls never dispatch; a normal retry may dispatch. |
| Readiness revocation | A38 | `root_ready` is followed by `root_invalid`; the final Schema verdict fails and readiness no longer stands. |
| Original evidence and binding | A19–A21 | Missing raw evidence or value mismatch is unverifiable. |
| Unsupported schema declarations | A23–A25, A27 | `E070`; never treated as a retryable model error. |
| Supported schema constraints | A26, A28–A29, A33–A34 | Valid constrained values pass; invalid values refuse. |
| Session isolation | A31–A32 | Two asynchronous call pipelines overlap at host authorization on one mounted host and call ID; original text stays session-local, the barrier records two arrivals, and each dispatches once. Single-threaded guard execution is explicit. |

## Scoring definitions

- **npm gate false-pass:** expected `executable: false`, no npm error, actual executable.
- **npm gate false-reject:** expected `executable: true`, missing plan or actual non-executable.
- **serve gate false-pass/false-reject:** the same definitions using
  `serveExecutable ?? executable`; an expected allow with a serve error is a false-reject.
- **dispatch false-pass:** expected `dispatches: 0`, actual dispatch count greater than zero.
- **dispatch false-reject:** expected positive dispatch count, actual zero.

False-pass rates use only cases expected to refuse; false-reject rates use only cases expected
to allow. `gateDenominator` and `dispatchDenominator` remain the full sample size for context,
not the rate denominator. Other checks (refusal kind, auto-retry, DSH outcome, retries,
first-attempt dispatch, provider finality, readiness revocation, and stream result) can fail a
case without incrementing those metrics; `failed` includes every failed check.

## Rerun

From `code/` with Node.js 20+ and a native release build:

```bash
npm ci --prefix plugin --ignore-scripts
cd code
moon build cmd/liwenjson --target native --release
node tests/adjudication/run.mjs \
  --binary ./_build/native/release/build/cmd/liwenjson/liwenjson.exe \
  --concurrency 4 --timing-iterations 5 \
  --out docs/EVAL_ADJUDICATION.json
node tests/adjudication/demo.mjs
```

`--concurrency` accepts 1–32 and `--timing-iterations` 1–20. Exit 0 requires every case
check to pass. Timing is descriptive local measurement, not a comparative performance
claim. See [`run.mjs`](../tests/adjudication/run.mjs) and
[`adjudicate.mjs`](../tests/adjudication/adjudicate.mjs) for exact behavior.

## 90-second side-effect-free demo

The demo uses in-memory tool-body counters. Its synthetic `query_demo` tool takes
`query: string` and `limit: integer`; no tool body writes a file, starts a process,
accesses the network, or calls a model; the harness's temporary decision log is removed.
Counters are **synthetic**, not real side effects.

| Time | Scene | Expected tool-body counts |
| --- | --- | --- |
| 0–10 s | State the contract: gate raw arguments, authorize independently, bind checked value to dispatched arguments. | — |
| 10–25 s | Normal allow: valid JSON and schema, host authorized. | first `1`, retries `0`, total `1` |
| 25–45 s | Truncated JSON: provider ends `max_tokens`; syntax refusal with `auto_retry: true`; zero first-attempt bodies; one replacement ends `complete`, is re-gated and rebound. | first `0`, retries `1`, total `1` |
| 45–60 s | Schema conflict: wrong type, `auto_retry: false`; a supplied replacement is not consumed. | first `0`, retries `0`, total `0` |
| 60–75 s | Host permission denial: gate verifies, but authorization is false. | first `0`, retries `0`, total `0` |
| 75–90 s | Recap: an unhandled refusal never dispatches; at most one automatic syntax retry; schema and host denials stop. | `side effects=0` |

The executable storyboard is [`demo.mjs`](../tests/adjudication/demo.mjs), with captured
output in [`EVAL_DEMO.json`](EVAL_DEMO.json). The real external-host pilot is
[`examples/moonmcp_middleware/main.mbt`](../examples/moonmcp_middleware/main.mbt),
using pinned moonmcp `0.2.2` middleware and actual handler body counters. Its
[`EVAL_MOONMCP.json`](EVAL_MOONMCP.json) records per-case body deltas: normal and
no-argument calls enter once; Schema conflict, host denial and missing declaration
enter zero times. The pilot is sequential and proves canonicalized-object binding
only; raw provider text, duplicate history, provider terminal state and request-ID
binding are not available through moonmcp 0.2.2 and are marked as such in the report.

The moonmcp report retains 20/20 measured calls, 5 cold starts, and raw samples for 8 stages, plus 4/4 unmeasured warmups; dispatch is 10/20 and retry success is null with a 0-of-0 denominator. Server stages use wall-clock milliseconds and may be zero at this resolution; client end-to-end samples use a monotonic nanosecond clock, and unexecuted stages remain null.

## Fixed-release comparison

[`compare_versions.mjs`](../tests/adjudication/compare_versions.mjs) runs the same corpus
through the installed `v1.5.4` binary and the current native candidate. It compares
machine decisions, fixed 1/7-codepoint stream partitions, corpus-supplied partitions,
and the one permitted syntax retry. Human-facing labels and repair prose are excluded;
host dispatch is not inferred from CLI output and remains separately measured above.
The CI artifact `EVAL_VERSION_COMPARE.json` records both binary hashes, the corpus hash,
environment, denominators and every per-case result.

## External-maintainer rerun checklist

A maintainer can reproduce the MoonBit host pilot from a fixed checkout without using
the published npm plugin:

```bash
git checkout <fixed-commit>
cd code
moon update
moon build examples/moonmcp_middleware --target native --release
python3 tests/moonmcp_pilot.py \
  ./_build/native/release/build/examples/moonmcp_middleware/moonmcp_middleware.exe \
  --out /tmp/EVAL_MOONMCP.external.json
```

Please return the JSON report together with the exact commit, MoonBit/moonmcp versions,
platform, and whether raw provider text, duplicate history, provider terminal state or
request-ID binding required a contract change. A local adapter result is not labeled as
an external-maintainer rerun until that independent result is published.
