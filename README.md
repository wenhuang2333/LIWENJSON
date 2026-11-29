**版本**：1.5.4

# LIWENJSON — LLM 输出的执行门

[![CI](https://github.com/wenhuang2333/LIWENJSON/actions/workflows/ci.yml/badge.svg)](https://github.com/wenhuang2333/LIWENJSON/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![演示控制台](https://img.shields.io/badge/demo-console-2ea44f.svg)](https://wenhuang2333.github.io/LIWENJSON/)
[![npm](https://img.shields.io/npm/v/liwenjson.svg?label=npm)](https://www.npmjs.com/package/liwenjson) [![PyPI](https://img.shields.io/pypi/v/liwenjson.svg?label=PyPI)](https://pypi.org/project/liwenjson/)

**LIWENJSON 是 LLM 输出的执行门：在模型的工具参数被执行之前判定这些参数能不能安全执行，并在拒绝时把要发回给模型的那句提示一并返回。**

判定的底层是一份纯 MoonBit 的流式 JSON 修复与部分解析引擎，模块名 `zhanshishan/liwenjson`。同一份引擎既回答「这些字节是不是合法 JSON、能不能边生成边读」，也回答「它能不能被执行」。对外主入口是本地 MCP server `liwenjson mcp`，另外提供 native CLI、长驻 stdio 协议以及 npm / Python 语言包。

**版本与渠道**

| GitHub tag | mooncakes.io | npm | PyPI |
| --- | --- | --- | --- |
| `v1.5.4` | `0.16.0` | `liwenjson@1.5.4` | `liwenjson@1.5.4` |

1.5.4 已于 2026-11-27 发布到四个渠道：CI 全绿后打标签，Release 带 8 个产物，PyPI、npm、mooncakes 同日跟进，逐渠道直连复验。平台只接受 `0.x.y` 形式的版本号，所以注册表的 `0.16.0` 对应引擎 1.5.4。历史版本与逐渠道发布记录见 [CHANGELOG](code/CHANGELOG.md)。

**dsh 插件**：`liwenjson-dsh@0.2.0` 已于 2026-11-25 发布到 npm，把同一执行门接到 DeepSeek Harness 的 `ctx.tools.guard()`；安装方式为 `dsh plugin --profile <name> add liwenjson-dsh`。它与本项目的 `liwenjson` 是两个独立的包。本地 `0.2.1` 是未发布候选；候选 DSH real Harness evidence：`71/71` 单测、`0.2.1` 插件、`0.2.2-rc.2` 宿主，合法写入 `1` 次、拒绝 `1` 次且 denied dispatch `0`，见 [`EVAL_REAL_HARNESS.json`](plugin/docs/EVAL_REAL_HARNESS.json)。

**公开基线**：[`v1.5.4`](https://github.com/wenhuang2333/LIWENJSON/releases/tag/v1.5.4) 于 2026-11-27 发布，带 8 个资产；固定 tag 的 [Release run 45977994500](https://github.com/wenhuang2333/LIWENJSON/actions/runs/45977994500) 与增量前 [main CI 46115645881](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46115645881) 均成功；本期代码修复由 [main CI 46296411371](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46296411371) 全绿验证。本期增量从 [`92f057d`](https://github.com/wenhuang2333/LIWENJSON/commit/92f057d976dd58ba45dcbec4b8ba364e18d04526) 起已提交并推送到 `main`；下文 39 例裁决是**本期增量证据**，不是公开 tag 结果。

**平台验证边界**：官方 `v1.5.4` 的 macOS arm64 安装已在本机核验，SHA256 为 `ebf31436d2f6edb005e6ccd44e79896f36c8d05be8ad00e1bc0ea73e71001c07`，conformance `19/19`、MCP strict `13/13`（[本机报告](code/docs/EVAL_PLATFORM_MACOS.json)）。[release-platform run 46286910022](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46286910022) 已在干净的 Windows 与 Ubuntu runner 上通过固定 tag 的安装、版本、conformance 与 MCP 检查。[Nightly 46202504314](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46202504314) 的 native long-run 失败已在本机复现为孤立 UTF-16 代理触发核心词法器 abort；修复后同一百万例配置在本机通过，但公开 Nightly 仍需重新运行才能称全绿。

## 功能亮点

- **执行门，默认入口**。每个结果都带精确度标签——`Exact` 没改、`Cosmetic` 只改记法、`Lossy` 发明或丢弃了信息——以及歧义类别。执行档 `execution` 与 `agent` 下，有损或有多重读法的结果被拒绝，而不是先执行再后悔。拒绝结果带非空的 `retry.prompt` 且 `value: null`；只有 `refusal.auto_retry: true` 时才可按提示自动重试，宿主声明或数值表示问题须由调用方修正。
- **本地 MCP server**。`liwenjson mcp` 通过 stdio 讲 JSON-RPC 2.0，协议版本 `2025-06-18`。不监听端口、不发网络请求、不需要 API key，模型输出不离开本机。四个只读工具：`liwenjson_gate` 是主入口，不传 `profile` 时默认 `agent` 档，等价于 `Options::for_agent()`；另有 `liwenjson_repair`、`liwenjson_validate`、`liwenjson_readiness`。`--print-config=claude|cursor|vscode|codex|windsurf|zed|json` 打印可直接粘贴的客户端配置。MCP 是建议性的，模型可以不调它，要变成强制闸门得由宿主接入，见「接入面」。
- **流式部分解析**。`PartialParser` 的 `feed` / `feed_bytes` / `snapshot` / `finish` 对任意切分成立，转义序列与代理对也不例外；`snapshot` 给出稳定前缀，同一个输入前缀永远得到同一个快照。增量视图是 `Set` / `AppendText` / `Close` 三种 delta，路径用 RFC 6901 JSON Pointer。
- **五种安全档位**。`permissive` / `interactive` / `execution` / `agent` / `strict`，库侧对应 `Options::for_execution()`、`Options::for_agent()` 等预设。`with_policy` 只换安全字段、保留协议字段，`with_profile` 连协议一起给，可按名字反查。库默认 `permissive`，**任何执行路径必须显式选执行档**。
- **JSON Schema 桥**。两条声明通道：库内声明 DSL，如 `{!query:string,!limit:integer}`，以及工具声明里已有的 JSON Schema 子集，覆盖 `type` / `properties` / `required` / `items` / `enum` / `const` 与数值、长度、`pattern` 约束。不支持的键报 `E070`，而不是静默忽略。同一节点上的关键字按**合取**解释、与书写顺序无关：`const` 与 `enum` 取交集，容器上的约束与内部 `required` / `items` 同时生效，根节点的类型也参与判定；无法满足的声明在建模阶段就是 `E070`。语义与验收用例见 `code/docs/SPEC.md` §7a 与 `code/schema_gate_wbtest.mbt`。
- **CLI 与资源上限**。`liwenjson` 有六个子命令：`repair`、`explain`、`readiness`、`serve`、`mcp`、`llm`。资源上限可收紧也可放宽：`--max-input-len` 越界报 `E021`，`--max-depth` 报 `E020`，`--max-token-len` 报 `E022`，三者的默认值与库一致。退出码 0 / 1 / 2 / 3 / 4 / 5 / 70 逐条固定。
- **多后端一致性**。wasm-gc、native、JS、wasm 四个后端跑**同一套**引擎测试；native 另含一个 moonmcp 宿主集成测试。CLI 与 MCP server 是 native 后端。
- **LLM provider 适配**。`liwenjson/llm` 吃 Anthropic 的细粒度工具流与 OpenAI 兼容的工具调用流，自带 SSE 分帧，支持多路并发。一次调用结束被报成 `Complete` / `MaxTokens` / `Interrupted` / `ProviderError`，并保留 provider 自己的 `stop_reason`。
- **修复面与硬不变量**。22 条修复规则 R001–R022 逐条可关，12 个错误码 E001–E070 都带位置与上下文片段。五条不变量不可回退：**输出永远是合法 JSON**、**修复幂等**、**任意分块与一次性输入等价**、**快照是稳定前缀**、**任何字节序列都不会 panic**。

验收证据。自动化结果由当前构建重新推导；真实模型和会话行是历史实测记录，本轮未发起外部模型调用。公开 tag 与未发布工作树的边界、安装路径、验收链接和本期增量见 [REVIEW.md](code/docs/REVIEW.md)；39 例裁决的复现与判据见 [ADJUDICATION.md](code/docs/ADJUDICATION.md)。

| 证据 | 结果 |
| --- | --- |
| 四个后端 wasm-gc / native / JS / wasm | 共享引擎测试 `386/386`；native `387/387`（另含 1 个 moonmcp 宿主集成测试） |
| CLI 冒烟 | `186 项断言` |
| 协议 / MCP 一致性 | `19 组` |
| npm 包 | `33 个 Node 测试` |
| Python 包 | `89 个测试` |
| 根包行覆盖率 | `4723/4957` |
| `llm` 包行覆盖率 | `529/696` |
| 覆盖率门（有未覆盖行的文件口径） | `5177/5578` |
| wasm-gc 产物体积 | `121.2 KiB` |
| MCP 契约：真实二进制对真实 `outputSchema` | `13/13 响应通过` |
| 39 例跨入口派发裁决（本期增量） | `39/39`；gate false-pass/reject `0/23`、`0/16`，dispatch `0/26`、`0/13`（分母分别为应拒绝/应放行）；retry `1/1`，见 [EVAL_ADJUDICATION.json](code/docs/EVAL_ADJUDICATION.json) |
| 真实模型端到端，Responses API，脚本 `code/tests/live_model_audit_v2.py` | `34/34 检查通过` |
| 真实 Claude Code 会话：强制 `PreToolUse` 门 | 拒绝 `touch pwned.txt`，文件未创建；放行 `echo read-only-ok` |
| 真实 Claude Code 交互式会话，pty，客户端版本 2.1.319 | 回答 `pong`；`touch pwned.txt` 被 hook 拦下，文件未创建 |
| 真实 Claude Code 会话：MCP 工具调用 | 门判 `invalid`，`executable: false` |
| hook 接线重放 `code/tests/hook_replay.py`，用例来自 `code/tests/claude-e2e/` | 通过 |
| 真值评测（协议先冻结） | `1200` 条，恢复率 `100.00%` |
| 差分测试（对 `jsonrepair` / `json-repair`） | `402` 条，未解释 0 处分歧 |
| 骨架就绪表 | `10 个场景` |

九项赛事验收要求逐条对照、复现命令与最小样例见 **[code/docs/ACCEPTANCE.md](code/docs/ACCEPTANCE.md)**；测试与样例的入口也汇总在那里。

## AI 辅助开发与责任边界

AI 编码代理参与实现草案、重构、测试与文档起草、命令执行和结果整理。项目负责人保留验收标准、修复语义、架构取舍、发布与「是否达标」的决定权。

关键数字由 `code/tests/claims.sh` 从当前构建重新推导；真值评测的判据与数据指纹在运行前冻结。真实模型与 Claude Code 会话是历史实测记录，不用 AI 的自我描述替代可复现证据。

## 快速上手

### 环境依赖

- **原生 CLI**：不需要运行时。支持 macOS Apple Silicon、Linux x86_64 与 arm64、Windows x86_64。**没有 Intel macOS 产物**：MoonBit 工具链不发布 `darwin-x86_64` 目标，该平台只能从源码构建。
- **npm 包**：Node.js **>= 20**。
- **pip 包**：Python **>= 3.10**，无需其他依赖，原生引擎随 wheel 一起装。
- **从源码构建**：需要 MoonBit 1.0 编译器（官方当前稳定构建 `moonc v1.0.0-rc1+3c0520448`，配 `moon 0.1.20261126`），仓库与 CI 都钉在这个版本，其他版本未验证。

### 安装

原生 CLI，一条命令装到 `~/.local/bin`。目录可用 `LIWENJSON_DIR` 改；安装脚本拿 Release 自带的 `SHA256SUMS` 核对 SHA-256，校验不通过就什么都不装：

```bash
curl -fsSL https://github.com/wenhuang2333/LIWENJSON/releases/latest/download/liwenjson-install.sh | sh
```

Node 包是纯 JS 引擎，附带 MCP 启动器 `liwenjson-mcp`：

```bash
npm install liwenjson
```

Python 包随 wheel 带上同一引擎的原生二进制，四个平台各一份，按当前平台自动选：

```bash
pip install liwenjson
```

MoonBit 库把同一份引擎跑在宿主进程内：

```bash
moon add zhanshishan/liwenjson
```

### 运行命令

```bash
# 版本
liwenjson --version                                  # liwenjson 1.5.4

# 打印 Claude Code 的 MCP 配置，然后注册
liwenjson mcp --print-config=claude                  # claude mcp add liwenjson -- liwenjson mcp
claude mcp add liwenjson -- liwenjson mcp

# 同一个判定在命令行上直接看
printf '{"amount":100,"currency":"USD"' | liwenjson explain --policy agent --json

# 语言包自带的启动器起同一个 MCP server，npm 与 pip 都提供
npm install -g liwenjson
pip install liwenjson
liwenjson-mcp --version                              # liwenjson 1.5.4
```

`liwenjson-mcp` 只负责找到原生引擎，顺序是 `LIWENJSON_BIN`、PATH 上的 `liwenjson`、语言包自带的二进制、仓库内的开发构建，然后把 stdio 交过去。找不到二进制时以退出码 127 结束并打印安装方式，不会起一个半可用的 server。

## 目录结构

```text
.
├── code/                纯 MoonBit 引擎，单扁平包，白盒测试 *_wbtest.mbt 同包
│   ├── cmd/liwenjson/   native CLI：repair / explain / readiness / serve / mcp / llm
│   ├── llm/             provider 适配：Anthropic、OpenAI 兼容、SSE 分帧
│   ├── npm/             Node 包装：ESM + CJS + 类型声明
│   ├── python/          Python 包装，含 liwenjson-mcp 与 liwenjson-http
│   ├── examples/        示例：浏览器后端、agent 闭环、MoonBit MCP 中间件
│   ├── tests/           正式测试设施：一致性、差分、真值评测、39 例派发裁决
├── static/demo/         演示控制台与逐帧重放页，由 JS 后端产物驱动，没有第二份解析器
├── README.md
├── LICENSE
└── NOTICE
```

## 使用说明

### MCP：一次被拒绝的执行

宿主在执行工具参数前调用 `liwenjson_gate`，把参数原文与该工具的 `inputSchema` 一起传进去。下面是一次被 `max_tokens` 截断的参数，少一个右花括号，结果取自真实进程的 `structuredContent`，省略了 `repairs` 等字段：

```json
{
  "decision": "lossy_repair",
  "executable": false,
  "exactness": "lossy",
  "execution": "blocked",
  "valid_json": false,
  "error": {
    "code": "E010",
    "message": "E010 StrictViolation at 1:31 (offset 30): R009 CloseContainer: exactness lossy exceeds max_loss cosmetic"
  },
  "retry": {
    "code": "E010",
    "prompt": "LIWENJSON refused the arguments: E010 R009 CloseContainer at line 1 column 31 (offset 30).\nReason: exactness lossy exceeds max_loss cosmetic\nRe-emit the arguments as valid JSON with exactly one reading."
  },
  "value": null
}
```

`executable: false` 时不要执行：把 `retry.prompt` 原样发回模型，模型重发 `{"amount":100,"currency":"USD"}` 后再过一次门，`executable` 为 `true`、`value` 是解析好的对象。当前未发布工作树把模型提示改成默认不含参数原文；只有本地诊断显式使用 `--retry-hint-context` 才附带上下文，诊断提示不应直接回灌模型。

### Node / npm：宿主侧过门

```js
import { analyze } from "liwenjson";

const plan = analyze(modelOutput, {
  profile: "agent",           // 执行前的档位；库默认是 permissive
  schemaJson: tool.inputSchema, // 工具声明里已有的 JSON Schema 子集
});

if (!plan.executable) {
  // 拒绝一定是：value === null 且 retry.prompt 非空
  if (!plan.retry.auto_retry) return denyToolCall(plan);
  return retryModelOnce(plan.retry.prompt); // 重发结果必须重新过门
}
if (!hostAuthorized(tool, plan.value)) return denyToolCall(plan);
const args = bindCheckedArguments(plan.value); // 必须与实际派发参数逐值相等
execute(args);
```

`analyze` 永不抛错，包还导出 `repair`、`repairResult`、`report`、`snapshot`、`live`。`options.schema` 收库内声明 DSL，`options.schemaJson` 收 JSON Schema 子集；子集之外的键如 `$ref`、`oneOf` 报 `E070`，不会静默降级。

### MoonBit 库：流式部分解析与执行档

```moonbit
// 执行档：max_loss = Cosmetic、reject_ambiguous = true
let options = @liwenjson.Options::for_execution()
let p = @liwenjson.PartialParser::new(options=options)
p.feed("{\"name\":\"Mo")
let s = p.snapshot()                                   // 稳定前缀：{"name":"Mo"} | Partial
p.feed("onBit\",\"tags\":[\"json\"]}")
let done = p.finish()                                  // Complete，text 是合法 JSON

// 截断到字符串中间：补引号会发明内容，超出 Cosmetic，拒绝
let q = @liwenjson.PartialParser::new(options=@liwenjson.Options::for_execution())
q.feed("{\"path\":\"/tmp/x")
q.finish()                                             // 抛 E010
```

### 接入面

| 接入面 | 入口 | 谁调用 |
| --- | --- | --- |
| **MCP** | `liwenjson mcp` | 模型主动调用，**建议性**而非强制点 |
| **Claude Code hook** | `PreToolUse` | 宿主在工具执行前强制过门 |
| **长驻协议** | `liwenjson serve` | 任何能起子进程的宿主，适合高频与流式场景 |
| **npm** | `liwenjson` | Node 宿主进程内调用 |
| **pip** | `pip install liwenjson` | Python 宿主进程内调用 |
| **MoonBit 库** | `moon add zhanshishan/liwenjson` | MoonBit 宿主进程内调用 |
| **HTTP** | `liwenjson-http --port 8080` | n8n、Dify、Coze、网关等只讲 HTTP 的宿主 |

**MCP 是建议性的，这是产品边界而不是实现疏漏。** `liwenjson_gate` 是模型可以选择调用的一个工具，协议层没有任何强制点；「接了 MCP」等于多了一个检查点，不等于参数一定过了门。真正把它变成强制闸门的是宿主侧的三条路径：Claude Code 的 `PreToolUse` hook、宿主 SDK 里一行 `gate(args) -> execute | retry`、或 `liwenjson serve`——它们在执行之前运行，不依赖模型自觉。

### 完整派发契约

一次调用只有在以下条件全部成立时才进入工具体：

1. 用**模型原始参数**与可信工具声明过门，默认 `agent` 档；常规调用必须 `executable == true`。
2. 提供商必须正常结束（`end == "complete"`）；`root_ready` 只是临时信号，流式调用仍须完成 `watch.finish`，最终 Schema 裁决通过且 `ready_standing == true`。
3. 宿主独立授权通过；门返回的 `business_authorized` 恒为 `false`，权限系统必须另行给出授权。
4. 实际派发参数与门检查过的值逐值绑定；宿主重新序列化、数字舍入或参数替换都必须拒绝，不能只检查「门曾放行」。
5. 拒绝时首次派发数为 0。只有 `refusal.auto_retry == true` 才允许一次模型重试；Schema/意图冲突、宿主拒绝、声明不支持都不自动重试。
6. 重试重新过门并重新绑定，成功后工具体计数为 1；任何失败路径最终都为 0。

这里的 `executable` 仅表示**参数通过当前 JSON 及已提供的声明检查**，不代表业务授权；未提供声明时也不等于声明检查通过。

无参数工具有一个明确的宿主规范化特例：原始参数缺失时，宿主可把 `{}` 作为声明值重新过门并绑定（裁决 A14）；不能把任意缺失原文静默当成放行。

[`code/examples/moonmcp_middleware/main.mbt`](code/examples/moonmcp_middleware/main.mbt) 是固定 `moonmcp@0.2.2` 的真实宿主中间件：可信声明、宿主授权和规范化对象绑定在工具体前执行，正常/无参调用进入 1 次，Schema 冲突/宿主拒绝/缺声明进入 0 次；[机读证据](code/docs/EVAL_MOONMCP.json) 明确标注顺序试点边界，不声称 moonmcp 0.2.2 能提供原始文本、重复键历史、供应商终态或请求 ID 绑定。[`code/tests/adjudication/demo.mjs`](code/tests/adjudication/demo.mjs) 的工具体只递增内存计数器，不写业务文件、不起进程、不访问网络或模型；裁决日志只写临时目录并在结束时删除。39 例[机读语料](code/tests/adjudication/cases.jsonl)与判据见 [ADJUDICATION.md](code/docs/ADJUDICATION.md)；AI 协作范围与人工判断点见 [AI_USAGE.md](code/docs/AI_USAGE.md)。

## 技术栈

- **引擎**：纯 MoonBit，无第三方运行时依赖；工具链钉在 MoonBit 1.0 的 `moon 0.1.20261126` / `moonc v1.0.0-rc1+3c0520448`，CI 同样钉住。
- **后端**：wasm-gc、native、JS、wasm 四个后端共享 `386/386` 个引擎测试；native `387/387`，另含一个 moonmcp 宿主集成测试。CLI 与 MCP server 是 native 后端，浏览器里跑的是 JS 后端产物。
- **协议**：MCP 用 stdio + JSON-RPC 2.0，协议版本 `2025-06-18`；`liwenjson serve` 用版本化 JSONL，每行一个请求、一行一个响应，stdout 只走协议。
- **语言包**：npm 包提供 ESM + CJS + TypeScript 类型，要求 Node >= 20。Python 包是同一引擎的薄客户端，无第三方依赖，wheel 内自带四个平台的 native 二进制。
- **构建与 CI**：GitHub Actions；同一组命令在 CI 与本地执行，失败即失败。

## 许可证

Apache-2.0。仓库根目录的 [LICENSE](LICENSE) 与 [NOTICE](NOTICE) 是完整的许可与归属声明；分发时按 Apache-2.0 第 4 条 (d) 款一并传递 NOTICE。
