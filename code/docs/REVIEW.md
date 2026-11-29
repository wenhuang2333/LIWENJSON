# Monthly Competition Review — November 2026

## Public baseline

- **Tag:** [`v1.5.4`](https://github.com/wenhuang2333/LIWENJSON/releases/tag/v1.5.4), released 2026-11-27 with 8 assets.
- **Competition rules:** [official 2026 page](https://moonbitlang.github.io/Hackathon2026/) — the current November season belongs to the November 2026–January 2027 quarter; registration review is rolling and deadlines follow the official notice. Existing projects must show substantive new work and continuous public commits, Issues and PRs. The competition-group nickname must be the GitHub ID.
- **Eligibility:** individuals or teams of up to three; the captain or designated representative submits one registration form ([charter](https://bxup9uklfcb.feishu.cn/wiki/Dx4Bwd6D1i3GfHkajQCcF7SznEd)).
- **Official entry points:** [Feishu registration form](https://bxup9uklfcb.feishu.cn/share/base/form/shrcnWUMlgpbwHaXgzV7HmNhNhg) · [competition charter](https://bxup9uklfcb.feishu.cn/wiki/Dx4Bwd6D1i3GfHkajQCcF7SznEd) · [competition group](https://work.weixin.qq.com/gm/5b6b92c8677d0555f3fb6a3f1a081399). Joining the group and changing the nickname are required; no submission or membership change has been made here.
- **Fixed-tag evidence:** [Release run 45977994500](https://github.com/wenhuang2333/LIWENJSON/actions/runs/45977994500), [main CI 46115645881](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46115645881), and the installed-binary [Windows/Ubuntu platform run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022) succeeded.
- **Increment evidence:** [main CI 46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371) passed all three jobs, including fixed-release parity, the official Schema subset, cross-entry dispatch adjudication, and the DSH candidate contracts.
- **Install path:**

  ```bash
  LIWENJSON_VERSION=v1.5.4 sh code/install.sh  # verifies the asset against SHA256SUMS
  ```

  The installer downloads the matching asset and `SHA256SUMS`, verifies the digest, then installs the binary.
- **Verified locally:** official macOS arm64 binary, SHA256 `ebf31436d2f6edb005e6ccd44e79896f36c8d05be8ad00e1bc0ea73e71001c07`; conformance `19/19`; strict MCP contract `13/13`. Both a dirty working-tree check ([report](EVAL_PLATFORM_MACOS.json)) and an isolated clean `v1.5.4` checkout ([report](EVAL_PLATFORM_MACOS_CLEAN.json), `evidenceType: local-clean-harness`) passed; release commit [`cb36f74`](https://github.com/wenhuang2333/LIWENJSON/commit/cb36f74f7251a00f202fbcc9de003e2da6ac3797). Reproduce from the tag or a clean checkout at that commit, not from a dirty tree.
- **Platform boundary:** [release-platform run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022) installed `v1.5.4` on clean Windows and Ubuntu runners and passed the fixed-tag conformance/MCP harness; its artifacts are `release-platform-ubuntu-latest` and `release-platform-windows-latest`. [Nightly 46202504314](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46202504314) failed in native long-run; the same lone-surrogate abort was reproduced locally, and the fixed worktree passes `387/387` under the nightly environment (`LIWENJSON_LONGRUN=1000000 LIWENJSON_FUZZ=100000 moon test --target native`, 68.06 s). The public workflow still needs a rerun.

### Four scoring criteria

| Official criterion | Evidence to review | Boundary or remaining proof |
| --- | --- | --- |
| Engineering depth and implementation strength | Fixed [`v1.5.4`](https://github.com/wenhuang2333/LIWENJSON/releases/tag/v1.5.4) tag and [release commit](https://github.com/wenhuang2333/LIWENJSON/commit/cb36f74f7251a00f202fbcc9de003e2da6ac3797), checksummed installer, clean macOS [acceptance](ACCEPTANCE.md), clean [Windows/Ubuntu release verification](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022), real [DSH host](../../plugin/test/real-harness.mjs) and [moonmcp handler](../examples/moonmcp_middleware/main.mbt) body counts. | DSH is unpublished candidate `0.2.1`; moonmcp is local, sequential, canonicalized-object evidence. An external-maintainer rerun remains open. |
| Technical contribution and problem solving | [A06–A11](../tests/adjudication/cases.jsonl) cover equal/conflicting and nested/chunked duplicate keys; [A16–A17](../tests/adjudication/cases.jsonl) cover exact `9007199254740993` versus JavaScript rounding; [A38](../tests/adjudication/cases.jsonl) records `root_ready → root_invalid`. See [method](ADJUDICATION.md) and [SR-40/SR-41](SPEC.md). | Equal duplicates remain policy-dependent; the large-integer JS/native difference is declared, not hidden. Readiness is provisional; only a normal provider end, final gate and host authorization permit dispatch. |
| Ecosystem increment | [Mooncakes `zhanshishan/liwenjson` 0.16.0](https://mooncakes.io/docs/zhanshishan/liwenjson), the independently sourced [318-case JSONTestSuite evaluation](EVAL_INDEPENDENT.md), the fixed-revision [40-case official Schema subset](EVAL_SCHEMA_SUITE.json) with MIT provenance, the unpublished [39-case corpus](../tests/adjudication/cases.jsonl) and [report](EVAL_ADJUDICATION.json), and the [moonmcp pilot](../examples/moonmcp_middleware/main.mbt). | A local external-host adapter is not an external-maintainer rerun. External-maintainer reproduction and its machine-readable result remain open. |
| Development and verification | [Commit history](https://github.com/wenhuang2333/LIWENJSON/commits/main), [main CI 46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371), [reproduction](REPRODUCE.md), [AI task/participation/verification record](AI_USAGE.md), the [machine-readable adjudication report](EVAL_ADJUDICATION.json), and the [official Schema subset report](EVAL_SCHEMA_SUITE.json). | `n=39`, Apple M5/10 logical CPUs/24 GiB, baseline `92f057d` clean; gate `0/23` and `0/16`, native gate `0/22` and `0/17`, dispatch `0/26` and `0/13`, retry `1/1`; five cold processes and stage timings are descriptive, not an SLA or cross-platform comparison. |

### Platform evidence matrix

| Platform | Public artifact | Clean verification | Status |
| --- | --- | --- | --- |
| macOS arm64 | `liwenjson-macos-arm64` | [local clean harness](EVAL_PLATFORM_MACOS_CLEAN.json) | Passed locally; not a GitHub-hosted clean-run artifact. |
| Linux x86_64 | `liwenjson-linux-x86_64` | [platform run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022), `release-platform-ubuntu-latest` | Passed clean install, version, conformance and strict MCP checks. |
| Linux arm64 | `liwenjson-linux-arm64` | None in the current workflow matrix | Artifact exists; the release-platform matrix runs `windows-latest` and `ubuntu-latest` (x86_64), so this target has no clean CI run yet. |
| Windows x86_64 | `liwenjson-windows-x86_64.exe` | [platform run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022), `release-platform-windows-latest` | Passed clean install, version, conformance and strict MCP checks. |
| Intel macOS | None | Not supported by the pinned MoonBit target matrix | Not claimed. |

## Increment commit (outside the public tag)

The increment starts at [`92f057d`](https://github.com/wenhuang2333/LIWENJSON/commit/92f057d976dd58ba45dcbec4b8ba364e18d04526) on `main`. The release baseline is tag [`v1.5.4`](https://github.com/wenhuang2333/LIWENJSON/releases/tag/v1.5.4) at [`cb36f74`](https://github.com/wenhuang2333/LIWENJSON/commit/cb36f74f7251a00f202fbcc9de003e2da6ac3797); `8583154` was the public `main` tip before this increment. Its first main CI run ([46282905902](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46282905902)) failed because a clean runner could not resolve the newly pinned `moonbitlang/async` / `moonbitstack/moonmcp` registry dependencies; a follow-up commit runs `moon update` before the first moon command in every building workflow. These increments are **not** part of the public tag:

- Model-facing retry hints are context-free by default; raw context is diagnostic-only via `RetryHint::to_diagnostic_prompt()` and `--retry-hint-context` (`hint.mbt`, `cmd/liwenjson/args.mbt`).
- The agent loop stops when a refusal is not automatically retryable (`examples/agent_loop/main.mbt`).
- A 39-case cross-entry adjudication corpus, harness, report, and side-effect-free demo were added under `tests/adjudication/`; provider finality and revocable `root_ready` are explicit cases.
- A pinned moonmcp `0.2.2` external-host middleware proves gate → authorization → canonicalized-object binding → dispatch with actual handler body counts (`examples/moonmcp_middleware/main.mbt`); this pilot is sequential and does not claim raw-text, duplicate-key, provider-terminal or request-ID evidence.
- A fixed-revision official JSON Schema Test Suite subset adds 30 upstream cases plus 10 explicitly local cases, with per-case provenance, MIT license, subset hashing and a machine-readable 40/40 result.
- Release-platform installation checks are automated on main pushes; [run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022) passed on Windows and Ubuntu with the `v1.5.4` protocol harness.
- DSH plugin `0.2.1` source is committed but unpublished; the public plugin baseline remains `0.2.0`.

## Results and reproduction

Current working-tree engine, package, and corpus figures were freshly derived by
`tests/claims.sh`; the adjudication row comes from `EVAL_ADJUDICATION.json`:

| Evidence | Result |
| --- | --- |
| Four backends | `386/386` shared engine tests each; `387/387` native including one moonmcp host integration test |
| CLI smoke | `186` assertions |
| Coverage | root `4723/4957`; `llm` `529/696`; gate `5177/5578` |
| Protocol / MCP | `19/19` groups; strict MCP `13/13` |
| Truth evaluation | `1200` cases; `100.00%` recovery |
| Differential comparison | `402` cases; `0` unexplained divergences |
| Readiness table | `10` scenarios |
| Dispatch adjudication | `39/39`; gate false-pass/reject `0/23`, `0/16`; dispatch `0/26`, `0/13` (denominators: expected refusals/allows); retry `1/1`; non-normal provider dispatch `0`; readiness revocations `1`; overlapping asynchronous call pipelines preserve shared-host session isolation ([report](EVAL_ADJUDICATION.json)) |
| Fixed-release parity | `v1.5.4` vs candidate on the same 39 cases: `39/39`, `0` machine-decision changes, `0` stream differences, `0` retry changes; CI artifact `adjudication-report` contains `EVAL_VERSION_COMPARE.json` ([run 46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371)). |
| DSH real Harness evidence | `71/71` tests; candidate `0.2.1`; host `0.2.2-rc.2`; allowed `1`, denied `1`, denied dispatch `0` ([report](../../plugin/docs/EVAL_REAL_HARNESS.json)) |
| External moonmcp pilot | `0.2.2`; `20/20` measured calls, `5 cold` starts, `10/20` dispatch attempts; raw samples for 8 stages, 4/4 warmups and null retry `0/0`; sequential canonicalized-object scope, with host-denied body `0` in the isolated demo ([report](EVAL_MOONMCP.json)) |
| Official Schema subset | fixed `e2a68a15`; `40/40`; false-pass `0/19`, false-reject `0/21`, declaration errors `0`; 30 official + 10 marked local cases ([report](EVAL_SCHEMA_SUITE.json)) |

Navigation: [root README](../../README.md) · [acceptance and reproduction](ACCEPTANCE.md) · [reproduction guide](REPRODUCE.md) · [truth evaluation](EVAL.md) · [differential report](DIVERGENCES.md) · [readiness](READINESS.md) · [memory baseline](MEMORY.md) · [adjudication report](EVAL_ADJUDICATION.json) · [adjudication method](ADJUDICATION.md) · [moonmcp dispatch evidence](EVAL_MOONMCP.json) · [official Schema subset](EVAL_SCHEMA_SUITE.json) · [AI usage](AI_USAGE.md).

The adjudication report records baseline commit `92f057d976dd58ba45dcbec4b8ba364e18d04526`, generated from a clean worktree at that commit. Treat it as increment-commit evidence, not a `v1.5.4` tag result.

## Open items

1. Done: [release-platform run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022) records real Windows and clean Unix CI artifacts; clean local macOS evidence is already present.
2. Reproduce and fix the public Nightly failure; the local million-case native rerun passes after the malformed UTF-16 guard, but no public rerun exists yet.
3. Review and publish DSH `0.2.1` separately if accepted.
4. Obtain a fixed-version external maintainer/moonmcp rerun with machine-readable dispatch evidence.
5. Done: the reviewed code increment starts at [`92f057d`](https://github.com/wenhuang2333/LIWENJSON/commit/92f057d976dd58ba45dcbec4b8ba364e18d04526) on `main`; [`8583154`](https://github.com/wenhuang2333/LIWENJSON/commit/8583154f5005a4bfa4a14ebddab8ff746b67a90d) was the pre-increment main tip, not the release baseline. The release baseline remains tag `v1.5.4` at [`cb36f74`](https://github.com/wenhuang2333/LIWENJSON/commit/cb36f74f7251a00f202fbcc9de003e2da6ac3797). The current green increment CI is [46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371).
6. Confirm the existing-project maintenance entry with the organizers, verify the current official Feishu form and competition-group notice, use the GitHub ID as the group nickname, and retain a valid submission/review receipt. The official page currently says dates follow the official notice; an earlier form read showed 2026-11-30 23:59:59 Asia/Shanghai, so re-confirm the live form before submitting. If organizers require the new-project application path, its one-page Markdown must be finalized by the contestant (the form says not AI-written), include at least three complete use scenarios, and point to at least ten meaningful commits. No form submission, group change, or review receipt is present here.
7. Done: fixed-release/candidate same-corpus comparison is automated in CI; broader two-version local streaming replay remains deferred until an external pilot needs it, as the report recommends.
