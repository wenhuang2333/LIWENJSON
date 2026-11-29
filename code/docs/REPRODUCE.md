# 复现指南（TC-R / NFR-MNT-01）

从零复现本仓库的全部结论：构建、测试、差分、基准、CLI 与演示页。
所有命令都假设工作目录是仓库根目录（`Moonbit 黑客松/`），路径含空格时请加引号。

## 0. 环境

| 依赖 | 版本（实测） | 安装 |
| --- | --- | --- |
| MoonBit 工具链 | `moon 0.1.20261126`、`moonc v1.0.0-rc1+3c0520448` | `curl -fsSL https://cli.moonbitlang.com/install/unix.sh \| MOONBIT_INSTALL_VERSION=1.0.0-rc1+3c0520448 bash`，然后 `export PATH="$HOME/.moon/bin:$PATH"` |
| Python | 3.10+（CI 使用 3.12） | 差分测试脚本与 Python 客户端 |
| `json-repair`（Python） | 0.64.0 | `python3 -m pip install "json-repair==0.64.0"` |
| Node.js | 20+（本机实测 24.x） | JS 后端、演示 bundle 冒烟测试与第二个差分参照 |
| `jsonrepair`（npm） | 3.15.0 | `npm install "jsonrepair@3.15.0"`；脚本会自动搜索 `NODE_PATH`、仓库内 `node_modules`、`/tmp/node_modules` 与 `npm root -g`，也可以用 `--node-module-dir` 指定 |

CI（`.github/workflows/ci.yml`）使用同样的依赖版本；下面各节给出本地复现步骤，
实际门项与顺序以 workflow 为准。

```bash
export PATH="$HOME/.moon/bin:$PATH"
cd code
moon version --all
```

## 1. 构建与静态检查

> **工具链与 bundle 的耦合**：`static/demo/liwenjson.js` 与 `code/npm/vendor/liwenjson.js`
> 是 MoonBit JavaScript 后端的产物，不同 `moonc` 版本的 codegen 会有字节差异。
> CI 用 `MOONBIT_INSTALL_VERSION=1.0.0-rc1+3c0520448` 锁定编译器，并对两个 bundle
> 做 `git diff --exit-code`；升级工具链时同步更新锁定版本，重跑
> `bash static/demo/build.sh && bash code/npm/build.sh`，把新产物一起提交。
> 当前工作树产物由 `moonc v1.0.0-rc1+3c0520448` 生成。


```bash
cd code
moon check --deny-warn        # 0 errors, 0 warnings（警告即失败）
moon fmt --check              # 格式一致
moon build --target native --release
moon build --target wasm-gc --release
moon build --target js --release
```

## 2. 单元测试（黄金用例 + 流式用例 + 属性/模糊）

```bash
cd code
moon test --target wasm             # wasm 后端
moon test --target wasm-gc          # wasm-gc 后端
moon test --target native           # 本机后端
moon test --target js               # JS 后端
```

期望：**386 个共享引擎测试**在 wasm-gc、native、JS、wasm 全部通过；**387 个 native 测试**另含 1 个 moonmcp 宿主集成测试。当前数字由
`moon test` 自己打印的最后一行给出，`tests/claims.sh` 在每次门禁运行时重新读取，
不靠手抄。公开 `v1.5.4` tag 与当前未提交增量要分开陈述；任一后端失败都视为发布阻塞。

长跑（O-6）：把每个属性的用例数从 400 提到 N（上限 1 000 000），夜间工作流
`.github/workflows/nightly.yml` 用同一变量跑 1 000 000 例。公开 Nightly
[46202504314](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46202504314)
的失败已在本机复现：变异切开了 UTF-16 代理对，`skip_prose` 回退调用严格校验器时
触发核心词法器 abort。修复后同一命令在本机通过；公开 Nightly 仍需重跑，不能提前写成全绿。

```bash
cd code
LIWENJSON_LONGRUN=1000000 LIWENJSON_FUZZ=100000 moon test --target native
```

覆盖率（`-p` 限定到库包，否则 `bench/main.mbt` 会以 0% 计入分母）：

```bash
cd code
moon coverage clean
moon test --enable-coverage
moon coverage report -f summary -p zhanshishan/liwenjson
moon coverage report -f summary -p zhanshishan/liwenjson/llm
moon coverage report -f summary
```

当前 1.5.4 工作树由 `tests/claims.sh` 本次推导的结果：包覆盖率 `4723/4957`，LLM 包覆盖率 `529/696`。

```console
moon coverage report -f summary -p zhanshishan/liwenjson       # Total: 4723/4957
moon coverage report -f summary -p zhanshishan/liwenjson/llm   # Total: 529/696
```

门禁使用「有未覆盖行的文件」口径，本次为 `5177/5578`；完整报告包含
`bench/main.mbt`，因此分母更大。完整报告总计本次未单独记录，待重跑后再填，
不要沿用旧版数字。上述数字由 `tests/claims.sh` 每次运行重新推导；旧版覆盖率只作
历史，不作为当前结果。

`cmd/liwenjson` 在覆盖率报告里会因 `quit()` 的 native 实现而抛内部错误，属已知的
工具链限制，因此只对根包与 `llm` 包设口径。

## 3. 命令行冒烟测试（TC-C-01）

```bash
cd code
moon build cmd/liwenjson --target native --release
bash tests/cli_smoke.sh                       # 186 项断言，全部 ok 才算通过
bash tests/examples.sh                        # 示例输入与期望输出逐字节对照
bash tests/cli_smoke.sh ./path/to/liwenjson.exe  # 指定其它可执行文件
```

`code/examples/cases/` 下有 6 组 `*.json` 输入与同名 `*.expected` 期望输出
（引号与尾逗号、截断补全、围栏与注释、字面量与非有限值、多根值、前导说明），
`tests/examples.sh` 逐组比较，全部一致才算通过。

## 3b. 接入面一致性（serve / MCP / npm / Python）

```bash
cd code
moon build cmd/liwenjson --target native --release
J=./_build/native/release/build/cmd/liwenjson/liwenjson.exe

# 协议与 MCP：19 组用例（serve 17 + MCP + 版本）；strict MCP 输出契约 13/13；退出码 0 才算过
python3 tests/conformance/run_conformance.py --cli "$J"

# Python 客户端与 HTTP facade：89 项（未预构建 wheel 时 1 项跳过）
(cd python && LIWENJSON_BIN="$PWD/../_build/native/release/build/cmd/liwenjson/liwenjson.exe" \
  python3 -m unittest discover -s tests)

# npm 包：33 项；先确保 vendor bundle 与 static/demo/liwenjson.js 一致
(cd npm && node --test)
```

手工试一次协议（每行一个请求、每行一个响应，stdout 只走协议）：

```bash
printf '%s\n' '{"id":1,"method":"hello"}' \
  '{"id":2,"method":"analyze","params":{"text":"{\"words\":[\"a\" \"b\"]}","profile":"execution"}}' \
  '{"id":3,"method":"shutdown"}' | "$J" serve
```

MCP 配置（Claude Code / Cursor / Codex CLI / Gemini CLI / Cline / Windsurf）：

```bash
"$J" mcp --print-config=claude     # claude mcp add liwenjson -- liwenjson mcp
"$J" mcp --print-config=cursor     # mcpServers JSON
```

手工握手（stdout 只走 JSON-RPC）：

```bash
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"probe","version":"0"}}}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | "$J" mcp
```

协议规范见 `docs/PROTOCOL.md`，MCP 部署与逐客户端配置见 `docs/MCP.md`，
用例格式见 `docs/CONFORMANCE.md`，逐工具配方见 `docs/INTEGRATIONS.md`。

### 3c. 固定 tag 安装与平台边界

公开基线是 2026-11-27 发布的 [`v1.5.4`](https://github.com/wenhuang2333/LIWENJSON/releases/tag/v1.5.4)，
Release 带 8 个资产；固定 tag 的 [Release run 45977994500](https://github.com/wenhuang2333/LIWENJSON/actions/runs/45977994500)
与当前 [main CI 46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371)
均成功。本期增量已提交为 [`92f057d`](https://github.com/wenhuang2333/LIWENJSON/commit/92f057d976dd58ba45dcbec4b8ba364e18d04526)（未打 tag、未发布），不能把增量结果写成 `v1.5.4` tag 结果。

```bash
export LIWENJSON_VERSION=v1.5.4
export LIWENJSON_DIR="$(mktemp -d)"
sh code/install.sh                    # 下载 tag 资产与 SHA256SUMS，先校验再安装
shasum -a 256 "$LIWENJSON_DIR/liwenjson"
python3 code/tests/release_platform_check.py \
  --cli "$LIWENJSON_DIR/liwenjson" \
  --expected-version 1.5.4 --tag v1.5.4 \
  --release-commit "$(git rev-parse v1.5.4^{commit})" \
  --verification-commit "$(git rev-parse HEAD)"
```

验证器从 `--release-commit` 提取同一 tag 的 conformance/MCP harness，而不是用当前
`main` 的新语义回测旧二进制；JSON 报告记录 release/harness commit 与五个 harness
文件的 SHA256。运行时仍需要 `jsonschema==4.26.0` 与 `setuptools==80.9.0`。

官方 `v1.5.4` 的 macOS arm64 安装已在本机核验：[`EVAL_PLATFORM_MACOS.json`](EVAL_PLATFORM_MACOS.json)
记录脏工作树检查，[`EVAL_PLATFORM_MACOS_CLEAN.json`](EVAL_PLATFORM_MACOS_CLEAN.json)
记录隔离干净 `v1.5.4` 工作树检查（`local-clean-harness`）。两者 SHA256 均为
`ebf31436d2f6edb005e6ccd44e79896f36c8d05be8ad00e1bc0ea73e71001c07`，
conformance `19/19`、MCP strict `13/13`。[`release-platform.yml`](../../.github/workflows/release-platform.yml)
已在干净的 Windows 与 Ubuntu runner 上实际运行：[run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022)
成功，制品为 `release-platform-ubuntu-latest` 与 `release-platform-windows-latest`。发布集合没有
Intel macOS 或 Windows arm64 资产。
[Nightly 46202504314](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46202504314)
的 native long-run 失败，因此上述成功记录也不等于“全绿”。

同一份 39 例语料还可对照固定 release 与当前候选，覆盖整段、1/7 码元分片、语料自带
分片和一次允许的语法重试：

```bash
export LIWENJSON_DIR="$(mktemp -d)"
LIWENJSON_VERSION=v1.5.4 sh code/install.sh
node code/tests/adjudication/compare_versions.mjs \
  --baseline "$LIWENJSON_DIR/liwenjson" \
  --candidate code/_build/native/release/build/cmd/liwenjson/liwenjson.exe \
  --out /tmp/EVAL_VERSION_COMPARE.json
```

对照报告记录两个二进制的版本/SHA256、语料哈希、逐例机器裁决、分片一致性和重试结果；
它不把 CLI 门结果冒充宿主动作，实际派发计数仍由 `EVAL_ADJUDICATION.json` 单独测量。
公开 CI [run 46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371)
的 `adjudication-report` 制品包含该对照生成的 `EVAL_VERSION_COMPARE.json`。

## 4. 差分测试（TC-D）

```bash
cd code
moon build cmd/liwenjson --target native --release

# 只用 Python 参照（node 参照不可用时自动跳过并说明，而不是记 0%）
python3 tests/diff/run_diff.py \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe --no-node

# 两个参照都跑：模块目录自动探测，也可显式指定
python3 tests/diff/run_diff.py \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe \
  --node-module-dir "$(npm root -g)" \
  --out /tmp/diff-report.md

# 提交版报告：--no-stamp 去掉日期与二进制哈希，输出逐字节可复现
python3 tests/diff/run_diff.py \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe \
  --no-stamp --out docs/DIVERGENCES.md
```

脚本产出 402 条用例的对照结果，报告头部记录生成时间、被测二进制的 sha256、两个
参照实现的版本与模块目录、语料构成（固定列表 + 固定变异，无随机种子）。当且仅当
「有文档解释的差异比例 ≥ 90% 且未解释差异为 0」时退出码为 0。
`tests/diff/report.md` 是本地默认输出（已 gitignore），提交版是 `docs/DIVERGENCES.md`。

## 5. 基准（TC-B）

```bash
bash code/tests/bench.sh          # native + js + 体积
bash code/tests/bench.sh native
```

结果与 `docs/BENCHMARK.md` 对照；绝对值随机器变化，判定阈值见该文档。
`bench/main.mbt` 另输出 `deltas`（增量流开销，NFR-PERF-05）、`ttfv`（首个可见值，NFR-PERF-06）、
`agent`（4 KB 工具调用文档按 1/3/16/1024/65536 码元分块，NFR-PERF-07）、
`readiness`（字段就绪曲线成本与十分位，FR-29）与 `gate`（同一份 4.9 KiB 工具调用上
`repair` / `analyze` / `analyze for_agent` / `analyze +schema` / `semantic_readiness`
的单价与相对倍数，FR-32 … FR-36）。

`longtext`（TC-B-11）是长文本形状：4 Mi 码元的纯 ASCII 长串、CJK 长串与转义密集串，
每个都同时报 `feed`（字符串入口）与 `feed_bytes`（字节入口，CLI 默认路径）。它单独成组
是因为会干扰后续读数，所以要单独跑：

```bash
moon run bench --target native --release -- longtext
node _build/js/release/build/bench/bench.js longtext     # 先 moon build bench --target js --release
```

单位是 UTF-16 码元/秒（`Mu/s`），不是 MB/s：同一份 CJK 文档的字节数是码元数的三倍，
用 MB/s 比较会把「按字节同价」读成「慢三倍」。内存一侧用
`python3 tests/memory_baseline.py` 重新生成 `docs/MEMORY.md`，其第五节是同一形状的峰值。

## 5b. 真值评测（TC-EVAL）

协议先冻结（`docs/EVAL_REGISTRATION.md` 的版本号与数据集 sha256），再跑：

```bash
cd code
moon build cmd/liwenjson --target native --release
python3 tests/eval/run_eval.py \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
```

1200 条用例（19 个变异族 + 1 个对照组，每族 60 条，固定种子 `20261015`）经 `--batch` 一次性喂入，
产出 `docs/EVAL.md`。四条预登记判据全 PASS 时退出码为 0，`--allow-fail` 可只看报告。
语料本身可校验：`python3 tests/eval/corpus.py` 打印数据集指纹。

同一语料上的参照库对照（`jsonrepair` 3.15.0 / `json_repair` 0.64.0）与多路径评测：

```bash
cd code
python3 tests/eval/refcompare.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
python3 tests/eval/run_eval_paths.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
```

对抗歧义语料与「判据机制本身可失败」的守卫：

```bash
cd code
python3 tests/eval/run_ambiguity.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
python3 tests/eval/check_amb_guard.py  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
```

`run_ambiguity.py` 的对照列需要 `jsonrepair`（Node，默认从 `/private/tmp/node_modules` 取，
用 `--node-dir` 改）与 `json_repair`（Python）。**两者缺失时脚本不失败**，
只在报告里把对应列写成 `n/a (library not installed)`，因为对照列是信息性的，
而 suite 自身只依赖 LIWENJSON 的判定——否则这套证据就只能在一台机器上跑得出来。

独立第三方语料（`nst/JSONTestSuite`，MIT，逐字节 vendor 在
`code/tests/eval/third_party/jsontestsuite/`），用来补上「1200 条语料是自造的、
缺少独立评测」这个证据缺口：

```bash
cd code
python3 tests/eval/run_independent.py
```

318 个文件（95 `y_` / 188 `n_` / 35 `i_`）逐个喂给 `liwenjson --report`，并用同一份
输入对照 `json_repair` 与 `jsonrepair`，产出 `docs/EVAL_INDEPENDENT.md`。判据不是我们
定的：`y_` 是**合法 JSON**，合法文档必须零修复，所以那里的每一条修复记录都是误报。
两个 oracle 缺失时同样不失败，对应列写成 `n/a (library not installed)`。上游 URL、
commit SHA、许可与「不得修改 vendor 文件」的约定见
`tests/eval/third_party/jsontestsuite/PROVENANCE.md`。

骨架就绪表（同一份输入上「语法就绪」与「骨架就绪」两个分数的十个场景）：

```bash
cd code
python3 tests/eval/run_readiness.py \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe --check
```

`--check` 要求表里既有落差（某场景骨架就绪远早于语法就绪）也有并列（声明字段就是最后写的东西），
否则脚本失败——一张永远给出同一个数的表证明不了任何事。产出 `docs/READINESS.md`。
readiness 只描述当前输入已可观察/可执行到哪一步；它**不保证节省 token**，也**不授权
宿主停止生成**。是否截断、重试或执行仍由生成协议与宿主策略决定。

### 5c. 跨入口派发裁决

24–40 例的机读 JSONL 语料是 [`../tests/adjudication/cases.jsonl`](../tests/adjudication/cases.jsonl)，
判据、贡献规范与 90 秒演示分镜见 [`docs/ADJUDICATION.md`](ADJUDICATION.md)。当前
[`docs/EVAL_ADJUDICATION.json`](EVAL_ADJUDICATION.json) 记录 39 例：`39/39` 通过。
npm gate 的 false-pass / false-reject 为 `0/23`、`0/16`，native serve 为 `0/22`、`0/17`，
dispatch 为 `0/26`、`0/13`；分母分别是本应拒绝和本应放行的样例数。自动重试 `1/1`，
provider 非正常结束派发 `0`，`root_ready` 后撤销 `1` 例。A31–A32 在同一宿主 guard
中先交错记录两个会话的原文，再交错执行 guard 与工具体并复用 call ID，逐例核对原文归属与派发计数。

```bash
npm ci --prefix plugin --ignore-scripts   # DSH guard 的本地依赖
cd code
moon build cmd/liwenjson --target native --release
node tests/adjudication/run.mjs \
  --binary ./_build/native/release/build/cmd/liwenjson/liwenjson.exe \
  --out docs/EVAL_ADJUDICATION.json
node tests/adjudication/demo.mjs       # 工具体纯计数器，side effects=0
```

报告写 baseline commit `92f057d976dd58ba45dcbec4b8ba364e18d04526`，生成时工作树干净；因此它是**增量提交证据**，
不是公开 `v1.5.4` tag 的结果。npm 与 DSH 显式注入同一份本地候选引擎，
`baseline.engineBundleSha256` 绑定 `code/npm/index.cjs` 与 `code/npm/vendor/liwenjson.js`，
不把插件公开依赖的旧引擎行为混入候选比较。重跑会刷新时间、环境与路径，应连同工作树状态一起审阅。

### 5d. 外部 MoonBit 宿主派发证据

固定依赖 `moonbitstack/moonmcp@0.2.2` 的中间件示例同时提供隔离用例和真实 stdio 服务。
探针核对握手、工具列表、JSON-only stdout、结构化拒绝、每例工具体增量与无参调用，
结果必须与 [`docs/EVAL_MOONMCP.json`](EVAL_MOONMCP.json) 在稳定化后一致：比较器剔除环境、路径、二进制哈希、原始耗时与提交状态，只比较样本数、阶段结构和正确结果。

```bash
cd code
moon build examples/moonmcp_middleware --target native --release
python3 tests/moonmcp_pilot.py \
  ./_build/native/release/build/examples/moonmcp_middleware/moonmcp_middleware.exe \
  --out docs/EVAL_MOONMCP.json
```

该试点只证明 canonicalized-object 绑定与顺序派发：moonmcp 0.2.2 不暴露原始供应商文本、
重复键历史、供应商终态或请求 ID 上下文，报告相应字段保持 `false`。不得把共享检查值
用于并发生产调用；并发绑定必须由提供逐调用上下文的宿主实现。

横向内存基线（与 Node / Python 同文件对照）：

```bash
cd code
python3 tests/memory_baseline.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
```

`llm` 夹具由生成脚本与 MoonBit 内嵌副本同源产出，检查是否同步：

```bash
python3 tests/gen_llm_fixtures.py --check
```

`llm` 适配器的三类证据（合成夹具、文档转录、真实录制）与其来源的区别见
`docs/LLM_EVENTS.md`；本机凭据探测的结果与「有 Key 时的一条命令」见
`docs/PROVIDER_PROBE.md`。

真实传输的 loopback 录制（不需要任何第三方 Key）：`record_stream.py --loopback`
在 `127.0.0.1` 起一个本地 HTTP 服务，按 Anthropic `/v1/messages` 线格式发真实 SSE
字节流，再用普通 HTTP 客户端从真实 socket 读回，写出的夹具标记为
`transport: loopback-sse`（四个场景：正常工具调用、`\uXXXX` 转义中间切分、
无 `message_stop` 的截断、交错的并行工具调用）：

```bash
cd code
python3 tests/record_stream.py --loopback --out llm/fixtures \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
```

一条命令重录并逐字节比对全部 loopback 夹具，再把每个夹具同时经 `--sse`（原始字节）
与 `.jsonl`（逐行载荷）喂给真实 CLI 并对照金标准（CI 中也会执行）：

```bash
cd code
python3 tests/run_llm_loopback.py
```

真实供应商流的录制（需要凭据）：`docs/PROVIDER_PROBE.md` 记录了本机的探测结果——
没有第一方供应商 Key，只有一个 Anthropic 兼容中继（Claude Code 的
`~/.claude/settings.json` 里配置的 endpoint），`live_relay_*.{sse,jsonl}` 就是它的
实况录制，标记为 `transport: live-http-sse`。有 Key 时的命令用 `read -s`，密钥不进
shell 历史：

```bash
cd code
read -rsp 'ANTHROPIC_API_KEY: ' ANTHROPIC_API_KEY && export ANTHROPIC_API_KEY && \
  python3 tests/record_stream.py --provider anthropic \
    --out llm/fixtures/anthropic_recorded.jsonl \
    --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
# 已有 Claude Code 配置时，连密钥都不用手输：
python3 tests/record_stream.py --provider anthropic --from-claude-settings \
  --out llm/fixtures/live_relay_tool_call.jsonl \
  --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
```

## 6. 浏览器演示页（TC-W-01）

演示页不依赖构建（bundle 已提交）：

```bash
cd code && moon build examples/web --target js --release
cp _build/js/release/build/examples/web/web.js ../static/demo/liwenjson.js

# 打开静态页（file:// 即可，无需服务器）
open ../static/demo/index.html
# 或：bash ../static/demo/build.sh   # 重新生成 bundle 并复制
```

页面上的「一次性修复」「修复记录」「流式快照」三个区域都由 MoonBit 的 JS 产物
直接驱动（`code/examples/web/main.mbt` 通过 `globalThis.liwenjsonRegister*` 暴露
`repair` / `report` / `snapshot` / `live`），页面内没有第二份实现。

[`static/demo/README.md`](../../static/demo/README.md) 索引 `index.html`、`live.html`
与 `mcp.html`。`live.html` 是现有实时演示页，同样只调用 bundle 里的 `live` 入口：
四个场景逐帧重放（截断 → 重试 → 通过；歧义 → 重试 → 通过；唯一读法直接通过；
长尾流 19% 处即可停），一帧里同时给出 `consumed/total`、实时结构、成员就绪、
三个 readiness 数字（语法/骨架/执行）与拒绝时的重试提示。

```bash
open ../static/demo/live.html
python3 test/live_page_check.py     # 可选：无头重放两个场景并截图
```

bundle 冒烟测试（Node 直接执行，CI 中也会先重建再比对，防止提交的 bundle 过期）：

```bash
node code/tests/demo_smoke.mjs        # 四个入口 + 典型修复/记录/快照/实时帧
bash static/demo/build.sh && git diff --exit-code -- static/demo/liwenjson.js
```

无头验证（可选，需要 Python Playwright）：

```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    page = p.chromium.launch(headless=True).new_page()
    page.goto("file:///.../static/demo/index.html")
    page.wait_for_load_state("networkidle")
    print(page.locator("#out").inner_text())
```

## 7. 发布检查清单（TC-R）

```bash
cd code
moon check --deny-warn && moon fmt --check     # 无警告、格式一致
moon test --target wasm && moon test --target wasm-gc \
  && moon test --target native && moon test --target js
bash tests/cli_smoke.sh && bash tests/examples.sh
moon run examples/agent_gate --target native --release   # 拒绝 → 回灌 → 再执行
moon run examples/agent_loop --target native --release   # 自愈闭环：四次 episode，两次成功
python3 tests/diff/run_diff.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe
bash tests/bench.sh size                       # wasm-gc ≤ 150 KB（当前 121.2 KiB）
node ../code/tests/demo_smoke.mjs              # 演示 bundle 仍可用
```

逐项状态（含未达标项）见 `docs/TRACEABILITY.md`。

### 7.1 发布到 mooncakes.io

**第一条规则：先探测，再打标签。** 标签一旦推送不再移动，而平台限制只能在
`moon publish` 时才暴露。历史事故 `1.0.0` 就是这样被拦下的（mooncakes 现阶段只接受
`0.x.y`，`In this very early stage, the major version must be '0'`）。顺序反一次，
选择就要重做。

```bash
moon whoami                 # 必须是模块名里的用户名（当前 zhanshishan）
moon publish --dry-run      # 打包并检查；注意：dry-run 成功也可能以 255 退出，看输出里的 Server status
moon publish                # 上传；成功以 `Server status: 200 OK` 结束
```

`moon.mod` 的 `name` 必须等于 `moon whoami` 的用户名，否则 `moon publish` 报
「User mismatch」。版本与渠道映射见根 `README.md`「发布通道与版本映射」；
发布后把映射表第一行更新到新版本（`cli_smoke.sh` 有断言防止漂移）。

**历史故障与临时通道（1.0.x）**：0.7.0 起 `moon publish` 的上传阶段在本机会
以 `send failed because receiver is gone` 失败（退出码 255），而同一条 token、
同一个已校验产物用 `curl` multipart POST 同一端点 1.7 s 成功——指向 moon 的
HTTP 客户端实现而非账号或网络。因此每次发布**先试官方路径**；若仍失败：

1. 用 `moon package` 产出的已校验 zip 手工 POST：
   `curl -F token=<token> -F file=@<zip> https://mooncakes.io/api/v0/publish`；
2. 用「重复提交得 409 Version … is duplicated」做二次校验；
3. 把这次失败如实记录（这是临时通道，不改变发布的字节）。

工具链升级后按第一条规则复测官方路径；确认修好后删掉本节的手工步骤。

**关于二次校验**：**只有 409 可用**。mooncakes 没有版本查询 API
（`/api/v0/packages/...` 返回 404），而包页 URL 对**任何**版本都返回 200——
连 `9.9.9` 也一样，所以「页面能打开」什么都不能证明。唯一能证明「这个版本存在」
的办法是重新 POST 同一个版本，平台回答 409。

#### 历史注册表实测结果

下表保留当时的发布记录；旧行中的探测方式只作历史，当前存在性判据以下文规则为准。

| mooncakes 版本 | 第一次 POST | 第二次 POST（复核） | 结论 |
| --- | --- | --- | --- |
| `0.7.0` | 200 `{"status":"ok"}` | 409 duplicated | 存在 |
| `0.8.0` | （上一轮发布） | 409 `…is duplicated with an existing version (0.8.0)` | 存在 |
| `0.8.1` | 200 `{"status":"ok"}` | 409 `…is duplicated with an existing version (0.8.1)` | 存在 |
| `0.11.0` | 200 OK | 未做第二次 POST（本次未使用手工 token；以 registry API 返回 `0.11.0` 为存在证据） | 存在（2026-10-27） |
| `0.12.0` | 200 OK | 未做第二次 POST（`moon search liwenjson` 可见；重复上传返回 409） | 存在（2026-10-28） |
| `0.13.0` | 200 OK（模块名 `zhanshishan/interjson`） | 独立模块 `moon add zhanshishan/interjson` 拉回编译通过 | 存在（2026-10-29） |
| `0.14.0` | 200 OK（模块名 `zhanshishan/liwenjson`） | 独立模块 `moon add zhanshishan/liwenjson` 解析到 `0.14.0`，native 编译并跑通门调用；注册表源码与 `v1.5.2` 逐文件比对 | 存在（2026-11-20） |
| `0.15.0` | 200 OK（模块名 `zhanshishan/liwenjson`） | 独立模块 `moon add zhanshishan/liwenjson` 拉回后报 `VERSION=1.5.3` / `REGISTRY_VERSION=0.15.0` | 存在（2026-11-23） |
| `0.16.0` | 200 OK（模块名 `zhanshishan/liwenjson`） | 对应公开 `v1.5.4`；四渠道于 2026-11-27 发布并直连复验 | 当前公开基线 |

**模块名随产品改名换了三次**：0.3.0–0.8.1 是 `zhanshishan/jsonmend`，0.11.0–0.13.0
是 `zhanshishan/interjson`，0.14.0 起是 `zhanshishan/liwenjson`。mooncakes 没有改名
接口，旧条目永远留在旧名上，所以「查这个包在不在」必须按名字分别查
（`moon search <name>` 或 `moon add <name>` 能否解析）。补充一条探测规则：
`moon view <user>/<pkg>` 与 `/api/v0/manifest/...` 对**任何**包都返回 404（连已确认
存在的 `zhanshishan/interjson@0.13.0` 也一样），它不是存在性证据；能证明存在的是
`moon search` 命中、`moon add` 拉回成功，或对同一版本第二次 POST 得 409。

**1.5.0 的对应号是 0.12.0**（`1.5.x` ↔ `0.12.x`），已于 2026-10-28 上传；**1.4.0 的
对应号是 0.11.0**（`1.4.x` ↔ `0.11.x`），已于 2026-10-27 上传：把
`moon.mod` 的 `version` 改成对应号后 `moon package` / `moon publish`，其余字节不动；
源码与 GitHub 侧仍是 `VERSION` 报的那个版本，CLI `--version` 与 `serve` 的 `engine`
字段报它，`hello` 同时报 `registry`。0.14.0 这一次是把整棵 `code/` 复制到仓库外，只改
副本 `moon.mod` 的 `version` 再发布——工作树的 `moon.mod` 必须保持 `1.5.4`，
`tests/cli_smoke.sh`、`python/build_wheel.sh` 与 `python/tests/version.py` 都读它。

**历史可复现证据**：0.8.1 的包由 `v1.1.1` 标签重建得到，把 `moon.mod` 与 CLI 的
`--version` 字符串改写为 `0.8.1` 之外**不改一个字节**，两次独立重建得到**同一个
sha256**：

```
size   : 819750 bytes
sha256 : 874bba92a0ba69ec5f0069b45a7bb843cb532461356c9190a8a543bc33d6da43
```

重建脚本是 `test/verify_mooncakes.sh`（一次性脚本，按工作区约定不入库）。

### 7.2 GitHub 发布核对（操作指引）

> 1.0.0 起这三项都已完成或已可由仓库 token 走 API 完成；保留本节作为操作指引。

1. **建 Issue 与 PR**：官方要求保留 Issues、PR 与更新记录。`#1`（tracking）与
   `#2`（发布证据）均已关闭，闭环示例见 `docs/GITHUB.md`。
2. **手动触发一次 `nightly.yml`**：Actions 页 → 左侧选 `Nightly` → `Run workflow`；
   此后由 `schedule` 自动运行（首次定时运行已 success）。
3. **确认 Release 页**：`release.yml` 在 `v*` 标签上构建 **8 个资产**
   （Linux x86_64 / Linux arm64 / macOS arm64 / Windows CLI 四个二进制、wasm 探针、
   浏览器包、安装脚本、`SHA256SUMS`）。
   发布后 job 会自动比对「已发布附件」与「已发布 `SHA256SUMS`」，不一致即失败；
   本地查同一个东西：

   ```bash
   GH_TOKEN=<token> bash tests/release_assets.sh v1.5.4
   ```

   > 历史事故：`v1.1.0` 的附件少了 Windows 二进制（`SHA256SUMS` 里却有它），
   > 这个脚本对 `v1.1.0` 会退出 1 并指出缺哪个文件——它是那类缺陷的检测器。
   > `v1.5.0` 的 Release 工作流失败，没有 Release 记录或产物；`v1.5.2` 曾在 fixture
   > 同步门失败后、Release 与注册表产物均不存在时移动标签。这些都只作为历史记录，
   > 不代表当前 `v1.5.4` 的状态；详见 `CHANGELOG.md`。

## 8. 已知的环境差异

- `moon test` 的默认后端由 `moon.mod` 的 `preferred_target = "wasm"` 决定；
  在 Apple Silicon 上默认落到 wasm-gc，因此 `moon build` 需要显式
  `--target native` 才能产生 CLI 可执行文件。
- CLI 包声明了 `supported_targets = "native"`，不能构建到 JS/wasm 后端。
- 演示 bundle 需要 `examples/web` 包声明 `supported_targets = "js"`。
- `/usr/bin/time -l` 是 macOS 的写法；Linux 上改用 `/usr/bin/time -v` 看
  `Maximum resident set size`。
