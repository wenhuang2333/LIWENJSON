# LIWENJSON 执行门

在 DeepSeek Harness 里，于**工具函数体真正运行之前**，判定每一次经过**共享
ToolExecutionPipeline** 的调用；不是"恰好一种可执行读法"的，就拒绝。

执行门的价值在于它躲不开。模型可以自己决定调不调用的工具只是建议；Harness 自己的执行前
策略不是。这个插件坐在 `ctx.tools.guard()` 上——它位于可扩展的 `tools/pre-execute`
waterfall 与审批之后，是单调拒绝点：guard 没有 allow 返回值，后续 listener 无法把
已经拒绝的调用重新放行。

它**不代替**权限审批、文件系统保护、命令沙箱或用户意图确认。

> **发布状态。** npm 公开发布包是 `liwenjson-dsh@0.2.0`（2026-11-25）。
> 当前 checkout 是**未发布**的 `liwenjson-dsh@0.2.1` 候选，依赖精确
> `liwenjson@1.5.4`。候选测试结果只是工作树证据，不是已公开可复现的 npm 发布。

| | |
| --- | --- |
| npm 公开发布包 | `liwenjson-dsh@0.2.0` |
| 当前工作树 | `liwenjson-dsh@0.2.1` —— 未发布候选 |
| Harness | DeepSeek Harness `>=0.2.2-rc.2 <0.3.0`（Cordis bundle） |
| 引擎 | [`liwenjson`](https://www.npmjs.com/package/liwenjson) **精确 `1.5.4`**（无 caret 范围） |
| 插件身份 | `liwenjson-dsh`（Cordis 模块/配置行身份，不是 npm 公开发布包名） |
| 执行点 | `ctx.tools.guard()`；`tools/pre-execute` 仅作影子模式的兜底 |
| 默认 | `agent` 档、`enforce`、original-first、required schema、fail-closed |

## 安装

安装公开发布包，并钉住公开版本：

```sh
dsh plugin --profile <name> add liwenjson-dsh@0.2.0
dsh --profile <name> --dump-config | grep -A4 'id: liwenjson-gate'
```

0.2.1 候选不在 npm 上。要测试当前 checkout，用本地链接：

```sh
dsh plugin --profile <name> add link:/absolute/path/to/plugin
```

候选 bundle 声明精确 `liwenjson@1.5.4`，不要替换成 caret 范围。然后在该 profile
的 `cordis.patch.yml` 里改配置。新会话生效；替换已安装的包需要重启。

## 关闭

```yaml
- id: liwenjson-gate
  name: liwenjson-dsh
  config:
    enabled: false
```

`enabled: false` 不挂监听器、不挂 guard：不判定、不写日志、不占开销。彻底移除公开发布包用
`dsh plugin --profile <name> remove liwenjson-dsh`；当前链接 checkout 的
manifest 名是 `liwenjson-dsh`。

想先观察再收紧，用**影子模式**——guard 已挂上，但永不拒绝：

```yaml
config:
  enforcement: shadow
  logPath: ~/.dsh/liwenjson-gate.jsonl
```

## 配置

| 键 | 默认 | 含义 |
| --- | --- | --- |
| `enabled` | `true` | 总开关；`false` 什么都不挂 |
| `profile` | `agent` | 引擎档：`permissive` · `interactive` · `execution` · `agent` · `strict` |
| `enforcement` | `enforce` | `shadow` 只记录；`enforce` 真正拒绝 |
| `inputSource` | `original-first` | 优先用 `tool/call` 记录的模型原文，缺失时按 `onOriginalMissing`；`original-only` 不回退；`arguments` 判定解析后的参数 |
| `onOriginalMissing` | `canonicalize` | `canonicalize` 回退到解析参数；enforce 下 `deny` 与 `allow-unverified` 优先于 `onUnverifiable` |
| `schemaPolicy` | `required` | `required` · `when-available` · `disabled` |
| `onMissingSchema` | `deny` | `deny` · `allow-with-warning`（仅 `when-available` 时生效） |
| `onUnverifiable` | `deny` | `deny` · `allow-with-warning`，用于缺原文/超限/无声明等证据不足；派发绑定失败在 enforce 下始终拒绝 |
| `onEngineError` | `deny` | `deny` · `allow`，用于一般门/引擎故障；不适用于 `schema_unsupported` |
| `skipTools` | `[]` | 显式跳过名单；不猜测任何内置工具名 |
| `logPath` | `""` | 空：只写 `ctx.logger`。给定路径：JSONL 判定记录；开头的 `~` 会展开 |
| `logLevel` | `summary` | `off` · `summary`（reason 首行、无参数摘要）· `full`（附带脱敏摘要） |
| `logMaxBytes` | `1048576` | 超过即轮转一次为 `<path>.1` |
| `maxInputBytes` | `1048576` | 超过此大小的参数记为 `unverifiable`，绝不静默放行 |

未知键（包括 0.1.x 已移除的键）在激活期直接报错，并给出迁移提示；见
[`docs/MIGRATION.md`](docs/MIGRATION.md)。

`schema_unsupported` 刻意不受 `onEngineError` 控制：E070 声明故障在 enforce 下
即使配置 `onEngineError: allow` 也拒绝；shadow 只记录并放行，绝不会记为
`verified`。

## 档位

`enforcement: enforce` 下，guard 的最终结果：

| 档位 | 尾逗号 | Markdown 围栏 | JSON 前的散文 | 冲突重复键（先 `a:1` 后 `a:2`） |
| --- | --- | --- | --- | --- |
| `permissive` | verified | verified | denied | denied |
| `interactive` / `execution` | verified | verified | denied | denied |
| `agent`（默认） | verified | verified | verified（跳过散文） | denied |
| `strict` | denied | denied | denied | denied |

重复键一列只表示**值冲突**，不是所有重复键。每个重复键都会记录 R018
`MergeDuplicateKey`。当前钉住引擎采用 `KeepLast`：结构相同的重复值属于 cosmetic，
在 `permissive`、`interactive`、`execution`、`agent` 下仍可执行；`strict` 拒绝
任何修复，包括相同值重复。值不同会丢失信息，冲突值在五个 profile 下都拒绝。`KeepLast` 是
当前兼容行为，不是插件永久承诺。严格 JSON 工具通道可以选引擎的
`duplicate_keys: AsError` 拒绝所有重复键；本插件只暴露 profile，没有暴露该选项。

`profile: permissive` 是**引擎档**，不是影子模式。影子模式是
`enforcement: shadow`：表中每个 `denied` 变成 `would_deny`，调用继续执行。该表由
`node test/profile-matrix.mjs --check` 从真实的 gate 映射重新推导。

"拒绝"是一条 guard denial：pipeline 把 `Error: <reason>` 交给模型，工具函数体不执行。
结构化错误身份是
`{ name: "LIWENJSONError", code: "LIWENJSON_ARGUMENT_REFUSED" | "LIWENJSON_UNVERIFIABLE" | "LIWENJSON_GATE_ERROR" | "LIWENJSON_SCHEMA_UNSUPPORTED" }`。

## 结果

| `outcome` | 证据 | `action` |
| --- | --- | --- |
| `verified` | 引擎判定可执行；required/available schema 已检查；且与实际派发值绑定 | `allow` |
| `denied` | 引擎拒绝；enforce | `deny` |
| `would_deny` | 引擎拒绝；shadow | `allow` |
| `unverifiable` | 缺原文/声明、参数超限、无派发参数或派发值不一致 | 缺原文按 `onOriginalMissing`；其余可配置证据按 `onUnverifiable`；派发绑定失败在 enforce 下始终拒绝（shadow 放行） |
| `schema_unsupported` | E070：宿主 schema 声明不被支持 | enforce：无视 `onEngineError` 一律 `deny`；shadow：`allow`；绝不 `verified`，不要求模型重试参数 |
| `skipped` | 显式 `skipTools`、无工具名、或调用已取消 | `allow` |
| `gate_error` | 门自身或引擎抛错，或 shadow 无引擎降级挂载 | 按 `onEngineError`（shadow 一律 allow） |

**`executable: true` 不等于宿主业务授权。** `verified` / `allow` 只表示这道门没有
拒绝；权限审批、文件系统保护、沙箱与用户意图确认仍然有效。在
`schemaPolicy: when-available` + `onMissingSchema: allow-with-warning` 下，
`verified` 只代表 **JSON/可执行性**；记录里的 `schema.checked` 为 `false`。

## 证据来源

- **原始参数**：`tool/call` 事件里未经解析的 `arguments` 字符串，按 session + callId
  索引。内存缓存按 session 限额，`tool/result` 后删除原文；恢复的会话从
  `session.events` 回读。
- **声明**：PTC 子调用优先 `exec.schema`；根调用优先会话的 `toolHistory()`（模型看到
  的请求头快照）；再回退到实际 scope 的 `ctx.tools.get(name, agent, toolSet)`。
  不存在全局的「工具名 → schema」表。
- **原文缺失**：由 `onOriginalMissing` 决定。`canonicalize` 记为
  `arguments:canonicalized`，绝不伪装成模型原文。enforce 下，`deny` 与
  `allow-unverified` 对这一失败优先于 `onUnverifiable`；shadow 仍一律放行。
- **空文本与无参数调用**：DSH 在调度前把空参数串映射为 `{}`。`original-first`
  判定这个 `{}` 并记为 `arguments:canonicalized`；`original-only` 按空串本身判定，
  而空串不是合法 JSON。`null` 作为 JSON 值判定；缺少 `exec.arguments` 是
  `unverifiable`，不是跳过；`{}` 也绝不全局跳过。
- **精确派发绑定**：返回 `verified` 前，引擎检查的 `plan.value` 必须与宿主实际派发的
  `exec.arguments` 深度严格相等（派发值为字符串时先 JSON 解析）。缺失或改写记为
  `dispatch_missing` / `dispatch_mismatch`，即使 `onUnverifiable: allow-with-warning`，
  enforce 下也拒绝，防止"检查一个值、派发另一个值"。
- **大整数**：JavaScript 宿主解析可能舍入安全范围外的整数，例如
  `9007199254740993` 可能变成 `9007199254740992`。钉住引擎对这种宿主声明丢失返回
  拒绝（`auto_retry: false`），不会把舍入值判为 verified；派发绑定是第二道检查。
- **规范化就是改写**：`inputSource: arguments` 与 `canonicalize` 回退判定的是解析后
  重新序列化的宿主值。尾逗号若已被宿主修掉，门看不到原证据；日志会写
  `arguments:canonicalized`，不能把它当成模型原始字节可执行的证据。

## 一条判定记录

```json
{"at":"2026-11-25T01:46:31.347Z","plugin":"liwenjson-dsh","profile":"agent",
 "enforcement":"enforce","kind":"decide","tool":"write_file","callId":"call-7",
 "outcome":"denied","action":"deny","subject":{"source":"session:raw"},
 "schema":{"source":"session-header","checked":true},
 "detail":{"decision":"lossy_repair","exactness":"lossy","code":"E010",
           "repairs":[{"rule":"R018","name":"MergeDuplicateKey","action":"merge"}]},
 "reason":"LIWENJSON refused the arguments: E010 R018 MergeDuplicateKey at line 1 column 18 …"}
```

`kind` 在激活时是 `mount`，之后每次调用是 `decide`。`plugin` 始终是
`liwenjson-dsh`，mount 记录另用 `pluginVersion` 保存包版本。`ctx.logger` 只收判定
标签；可选 JSONL 保存完整记录。每一行 JSONL 都是合法 JSON：超限记录先逐字段收缩，
仍然超限则写固定信封（`"truncated":true` 与 `originalBytes`）。

模型可见 reason 上限 2,000 字符，并经过尽力而为的密钥脱敏，包括引擎 retry prompt
与错误原因。默认 `summary` 日志只保留 reason 第一行（最多 256 字符），不写参数摘要。
`full` 是显式 opt-in：保留脱敏后的完整 reason 与有界脱敏参数摘要（512 字符）。
序列化字符串字段也会尽力脱敏并截断；这不是 DLP 保证。日志文件以 `0600` 创建、
目录 `0700`。

`logLevel: off` 同时关闭两个 sink，包括 mount 记录。

## 需要知道的边界

- **覆盖范围是共享 pipeline。** 经过 `ToolExecutionPipeline` 的调用会被判定；自行实现
  调度、绕过 `tools/pre-execute` 与 `ctx.tools.guard()` 的自定义 `ToolExecutor`，
  本插件看不到。
- **同步 CPU 与取消。** 判定是同步的；分析前检查 `exec.signal.aborted`，取消记为
  `skipped`，不会误报为参数拒绝。超大输入仍可能消耗 CPU，上限是 `maxInputBytes`。
- **PTC 子调用**使用随调用传入的 `exec.schema`。外层 `tool/call` 没有子调用的模型原文，
  默认 `onOriginalMissing: canonicalize` 判定解析后的参数，并在记录中注明。
- **schema 支持是 LIWENJSON 的子集**，不是所有 JSON Schema 关键字。不支持的声明会抛
  E070，记为 `schema_unsupported`，结构化代码是 `LIWENJSON_SCHEMA_UNSUPPORTED`。
  enforce 下即使 `onEngineError: allow` 也一律拒绝；shadow 记录并放行。模型可见
  reason 明确说是维护者/宿主声明故障，并要求不要重试参数；绝不会是 `verified`，
  也不计入重复参数拒绝计数。
- **默认 fail-closed。** enforce 在引擎或 `ctx.tools.guard()` 不可用时拒绝挂载。
  `onUnverifiable` 与一般 `onEngineError` 默认拒绝；`schema_unsupported` 不受
  `onEngineError` 控制。只有在你确认"拒绝比未经验证的执行更贵"时，才把一般策略改成
  `allow-with-warning` / `allow`。
- **没有 UI。** 判定写 `ctx.logger`，可选写 JSONL 文件。
- **真实模型闭环是可选证据，不是质量声明。** 本机有 OpenAI 兼容网关时，
  `test/real-harness.mjs` 会跑一次真实 `dsh headless` 会话；没有网关则跳过。
  它证明宿主闭环（工具调用 → 拒绝 → 错误持久化 → 模型重试），不评价模型行为。

## 校验

以下命令与 `package.json` 中的 npm scripts 仅适用于**源码 checkout**；npm tarball
有意不包含 `test/` 与 `scripts/`。

当前未发布候选在精确 `liwenjson@1.5.4` 上的证据：**单测 71/71、Schema 3/3、
模拟 E2E 5 calls / 2 denied、profile matrix 5/5、tarball 真宿主检查通过**。这些是
工作树结果，不是注册表可复现证据；旧 `1.5.3` 记录在
[`docs/RELEASE.md`](docs/RELEASE.md) 中单独保留。

```sh
npm test                            # 71/71 单元/打包/注册表测试
node --test test/run.mjs          # gate 单元 + 仿 Cordis 语义
node test/e2e-simulated.mjs       # index.js -> apply -> guard -> engine -> log
node test/profile-matrix.mjs --check
node --test test/schema-matrix.mjs # 支持的 schema 关键字生效，E070 拒绝
CORDIS_PATH=/path/to/@deepseek-ai/cordis/lib/index.js node --test test/cordis-lifecycle.mjs
node --test test/real-harness.mjs # 真实 headless 模型闭环（需要本地网关，否则跳过）
bash scripts/tarball-check.sh     # npm tarball + 隔离 DSH_HOME 安装
bash scripts/engine-compat.sh     # 当前精确安装的 liwenjson API
node scripts/bench.mjs            # 延迟预算与会话隔离
node scripts/report.mjs <log>     # JSONL 日志的 outcome/source/延迟报告
bash scripts/verify.sh <profile>  # 已安装 profile、真实 mount、全部本地门
REAL_HARNESS=1 TARBALL=1 bash scripts/verify.sh <profile>  # 完整发布门
REQUIRE_TRACKED=1 TARBALL=1 bash scripts/verify.sh <profile>  # 另加源码已提交门
```

只有未来候选真正发布后，才用注册表本身核对已发布产物：

```sh
node scripts/registry-check.mjs 0.2.1 --require-git-head
```

脚本从 npm 读取同一个 `liwenjson-dsh` 包身份，可以检查公开的 0.2.0 产物或未来版本；
0.2.1 目前没有发布后检查结果。

Apache-2.0，见 `LICENSE` 与 `NOTICE`。
