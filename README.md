# LIWENJSON

**版本**：1.5.4

[![CI](https://github.com/wenhuang2333/LIWENJSON/actions/workflows/ci.yml/badge.svg)](https://github.com/wenhuang2333/LIWENJSON/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/liwenjson.svg?label=npm)](https://www.npmjs.com/package/liwenjson)
[![PyPI](https://img.shields.io/pypi/v/liwenjson.svg?label=PyPI)](https://pypi.org/project/liwenjson/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

LIWENJSON 是用 MoonBit 编写的流式 JSON 修复、部分解析和工具参数执行门。它标注每次修复的精确度与歧义，并可按可信工具声明校验模型输出。拒绝结果包含原因和重试提示，派发与业务授权由宿主负责。

## 交互演示

| 页面 | 可操作内容 | 在线 | 仓库文件 |
| --- | --- | --- | --- |
| 修复工作台 | 粘贴或导入 JSON，切换档位，查看修复记录、声明校验与决策计划 | [打开工作台][console] | [index.html](static/demo/index.html) |
| 流式回放 | 播放、逐码元定位，对照部分结构、字段就绪和重试结果 | [打开回放][live] | [live.html](static/demo/live.html) |
| MCP 接入 | 切换客户端配置，编辑工具参数，查看拒绝与重发及 JSON-RPC 记录 | [打开接入演示][mcp] | [mcp.html](static/demo/mcp.html) |

三页均由同一份 MoonBit JavaScript 构建产物驱动，输入在浏览器内处理。下载仓库后可直接打开对应文件，也可在仓库根目录运行：

```bash
python3 -m http.server 8000 -d static/demo
```

本地文件、历史录屏和原始会话的入口见 [演示目录说明](static/demo/README.md)。

## 快速上手

| 安装渠道 | 命令或入口 | 运行环境 |
| --- | --- | --- |
| 原生 CLI | [GitHub Releases][releases] | macOS arm64、Linux x86_64 / arm64、Windows x86_64 |
| Node.js | `npm install liwenjson` | Node.js 20+ |
| Python | `pip install liwenjson` | Python 3.10+，wheel 自带原生引擎 |
| MoonBit | `moon add zhanshishan/liwenjson` | [mooncakes][moon] |

在 macOS 或 Linux 上，可以用 Release 安装脚本下载并校验原生 CLI。

```bash
curl -fsSL https://github.com/wenhuang2333/LIWENJSON/releases/latest/download/liwenjson-install.sh | sh
```

```bash
# 在 CLI 中检查一段被截断的工具参数
printf '{"amount":100,"currency":"USD"' | liwenjson explain --policy agent --json

# 为客户端生成本地 MCP 配置
liwenjson mcp --print-config=claude
```

MCP 服务通过 stdio 提供 `liwenjson_gate`、`liwenjson_repair`、`liwenjson_validate` 和 `liwenjson_readiness`。模型可主动调用这些只读工具。需要强制检查时，在宿主的派发路径接入库、预执行 hook 或 `liwenjson serve`。其他接入方式包括 Python HTTP 门面和 DeepSeek Harness 插件。[MCP 协议](code/docs/MCP.md) · [接入指南](code/docs/INTEGRATIONS.md) · [DSH 插件](plugin/README.zh.md)

## 算法与运行原理

1. **增量解析。** MoonBit 引擎用词法状态与显式容器栈构成下推自动机。每次送入新分块时，解析器沿用此前的状态，按规则处理尾逗号、截断等情况，并记录修复规则与位置。
2. **流式观察。** `PartialParser` 能读取前缀快照，也可输出 `Set`、`AppendText`、`Close` 增量事件，供宿主跟踪字段定稿。后续输入可能撤销 `root_ready`，派发前仍需完成最终校验。
3. **生成执行计划。** 输入结束后，引擎把修复结果、精确度、歧义和可选的工具声明交给策略判定，返回检查结果或拒绝原因。一次性修复和流式解析共用这套 MoonBit 引擎。

[引擎源码](code/engine.mbt) · [流式协议](code/docs/PROTOCOL.md) · [字段就绪报告](code/docs/READINESS.md)

## 执行门契约

- 将模型原始参数与宿主提供的可信声明传给执行门。执行路径显式使用 `agent` 或 `execution`。MCP 的 `liwenjson_gate` 默认使用 `agent`，底层库默认使用 `permissive`。
- `exact` 表示无需修复，`cosmetic` 表示只调整记法，`lossy` 表示信息被补造或丢弃。两个执行档均拒绝有损或有歧义的结果。
- `executable: true` 表示参数通过当前检查。宿主还需核对提供商终态、完成流式最终校验，并独立授权及绑定实际派发参数。
- 拒绝时 `value` 为 `null`。只有 `refusal.auto_retry: true` 时，宿主才可按 `retry.prompt` 自动请求模型重发一次，并重新校验。声明或意图冲突由宿主处理。

Node.js 宿主可以用 `gate` 执行参数检查：

```js
import { gate } from "liwenjson";

const plan = gate(modelOutput, {
  profile: "agent",
  schemaJson: tool.inputSchema,
});
```

`schemaJson` 接受 JSON Schema 子集，未支持的关键字会报 `E070`。浏览器演示显示引擎的原始计划，npm 的 `gate` 还验证 JS 值能否精确表示引擎输出。[引擎规范](code/docs/SPEC.md) · [跨入口派发契约](code/docs/ADJUDICATION.md)

## 发布与验收

| GitHub tag | mooncakes | npm | PyPI |
| --- | --- | --- | --- |
| `v1.5.4` | `0.16.0` | `liwenjson@1.5.4` | `liwenjson@1.5.4` |

截至 2026-11-30，公开 `main` 的 [CI #127](https://github.com/wenhuang2333/LIWENJSON/actions/runs/46378392647) 已通过。下表的用例数字取自各项最新可查的仓库报告。Schema 子集和派发裁决记录的是 `v1.5.4` 发布后的增量。

| 项目 | 记录结果 | 依据 |
| --- | --- | --- |
| 四个后端 wasm-gc / native / JS / wasm | 共享引擎测试 `386/386`，native 含宿主集成共 `387/387` | [审阅报告](code/docs/REVIEW.md) |
| 协议 / MCP 一致性 | `19 组` | [一致性说明](code/docs/CONFORMANCE.md) |
| MCP 契约 | `13/13 响应通过` | [验收说明](code/docs/ACCEPTANCE.md) |
| 真值评测（协议先冻结） | `1200` 条，恢复率 `100.00%`（`eval-2` 合成语料） | [真值报告](code/docs/EVAL.md) |
| JSON Schema 子集（发布后增量） | `40/40`，含 30 个上游用例与 10 个本地用例 | [Schema 报告](code/docs/EVAL_SCHEMA_SUITE.json) |
| 跨入口派发裁决（发布后增量） | `39/39`。执行门误放行、误拒绝 `0/23`、`0/16`，派发误放行、误拒绝 `0/26`、`0/13`，retry `1/1` | [派发报告](code/docs/EVAL_ADJUDICATION.json) |

<details>
<summary>更多测试与构建指标</summary>

| 项目 | 记录结果 |
| --- | --- |
| CLI 冒烟 | `186 项断言` |
| npm 包 | `33 个 Node 测试` |
| Python 包 | `89 个测试` |
| 根包行覆盖率 | `4723/4957` |
| `llm` 包行覆盖率 | `529/696` |
| 覆盖率门（有未覆盖行的文件口径） | `5177/5578` |
| wasm-gc 产物体积 | `121.2 KiB` |
| 差分测试（对 Python `json-repair`） | `402` 条，未解释 0 处分歧（[2026-11-22 差分报告](code/docs/DIVERGENCES.md)） |
| 骨架就绪表 | `10 个场景` |

DSH real Harness evidence（候选版）记录 `71/71`、插件 `0.2.1`、宿主 `0.2.2-rc.2`、denied dispatch `0`。[机读报告](plugin/docs/EVAL_REAL_HARNESS.json)

</details>

[变更日志](code/CHANGELOG.md) · [平台与验收记录](code/docs/REVIEW.md) · [复现步骤](code/docs/REPRODUCE.md) · [AI 协作与人工决策记录](code/docs/AI_USAGE.md)

## 源码与许可

- [code/](code/) 包含引擎、CLI、语言包和接入示例。[中文文档](code/README.zh.md) · [English](code/README.md)
- [plugin/](plugin/) 包含 DeepSeek Harness 插件。
- [static/demo/](static/demo/) 包含三页演示与浏览器引擎产物。

Apache-2.0。[LICENSE](LICENSE) · [NOTICE](NOTICE)

[console]: https://wenhuang2333.github.io/LIWENJSON/
[live]: https://wenhuang2333.github.io/LIWENJSON/live.html
[mcp]: https://wenhuang2333.github.io/LIWENJSON/mcp.html
[releases]: https://github.com/wenhuang2333/LIWENJSON/releases
[moon]: https://mooncakes.io/docs/zhanshishan/liwenjson
