# 发布与追溯清单 — liwenjson-dsh 0.3.2

> **状态边界。** 上一版 npm 公开发布包是 `liwenjson-dsh@0.3.1`（2026-12-03）。
> 当前工作树 manifest 是 `liwenjson-dsh@0.3.2`，依赖精确 `liwenjson@1.5.4`。
> 0.3.2 是打包与文档修复：512×512 插件图标从 316,746 字节压到 108,147 字节
> （低于 DSH 插件元信息的 256 KiB 上限），README 在英文介绍后增加中文简介；
> 运行时代码与 0.3.1 相同。0.3.2 的发布后结果由
> `node scripts/registry-check.mjs 0.3.2 --require-git-head` 核验；在核验完成前，
> 本地结果只代表工作树。

本地打包清单以 `liwenjson-dsh@0.3.2` 为准；上一公开安装名是
`liwenjson-dsh@0.3.1`。包名与发布状态不可混用。

## 当前证据 — 0.3.2 / liwenjson@1.5.4

0.3.2 只改插件图标与 README，不触碰运行时代码；以下为 0.3.2 工作树上的记录：

| 项目 | 结果 |
| --- | --- |
| 当前单元测试 | **93/93 通过**（56 gate + 18 loop + 14 package + 5 registry） |
| 插件图标 | **108,147 字节**（512×512 8-bit indexed PNG，250 色）；DSH 元信息上限 256 KiB |
| 图标门 | `scripts/package-check.mjs` 要求声明的图标存在、类型受支持、≤ 256 KiB；1 条正例 + 3 条负例 |
| Schema | **3/3 通过**；支持子集生效，E070 声明故障拒绝 |
| 模拟 E2E | **5 calls / 2 denied**；截断参数与冲突重复键被拒绝 |
| Profile matrix | **5/5 通过** |
| tarball 真宿主检查 | **通过**；真实 tarball、隔离 `DSH_HOME`、真宿主检查与真实 Harness 端到端 |
| real Harness loop evidence | 0.3.1 实测（见下节）；0.3.2 运行时代码未变，未重跑 |
| 公开可复现性 | 0.3.2 发布后由注册表检查闭环；0.3.1 为上一公开版本 |

这些证据覆盖精确依赖 `liwenjson@1.5.4`，不能回填为旧 `1.5.3` 测试记录。

## 历史证据 — 0.3.1 / liwenjson@1.5.4（运行时代码与 0.3.2 相同）

以下为 0.3.1 的验证记录，原样保留：

| 项目 | 结果 |
| --- | --- |
| 0.3.1 单元测试 | **89/89 通过**（56 gate + 18 loop + 10 package + 5 registry） |
| Schema | **3/3 通过**；支持子集生效，E070 声明故障拒绝 |
| 模拟 E2E | **5 calls / 2 denied**；截断参数与冲突重复键被拒绝 |
| Profile matrix | **5/5 通过** |
| tarball 真宿主检查 | **通过**；真实 tarball、隔离 `DSH_HOME` 与真宿主检查 |
| real Harness loop evidence | **通过**；DeepSeek Harness `0.2.2-rc.2`，`liwenjson-dsh@0.3.1` + `liwenjson@1.5.4`；假 OpenAI 兼容 provider 只收到 **4** 次对话请求，第 5 次 `agent/pre-step` 以 `blocked` 结束回合，日志记 `SAME_FAILURE_NO_PROGRESS` / `attempts: 4`，headless 记录 `unanswered`（无应答者），被拒工具体未运行（`test/real-harness-loop.mjs`） |
| real Harness dispatch evidence | 0.2.1 旧记录，见下方历史证据；不回流为 0.3.1 证据 |
| 适用范围 | 只证明 0.3.1 工作树；0.3.2 的运行时代码与之相同，但测试计数以上节为准 |

## 历史证据 — 0.2.1 / liwenjson@1.5.4 与 0.2.0 / liwenjson@1.5.3

以下属于旧 0.2.1 候选、旧 0.2.0 tarball 与 2026-11-26 早期记录，原样保留，
不与 0.3.1 / 0.3.2 证据合并：

| 项目 | 旧记录 |
| --- | --- |
| 0.2.1 候选 | 单元测试 71/71；真实 Harness 派发证据见 [`EVAL_REAL_HARNESS.json`](EVAL_REAL_HARNESS.json)（合法写入 1、恢复写入 1、拒绝 1、denied dispatch 0） |
| 0.2.0 引擎 | `liwenjson@1.5.3`；当时依赖为 `^1.5.3` |
| 0.2.0 单测 | 63/63（Node 24.15.0 与 20.20.2） |
| 其他门 | 模拟 E2E、profile matrix、schema matrix、engine compatibility、真实 Cordis lifecycle、npm tarball 安装、真实 Harness 会话、注册表后门桩测试均有旧记录 |
| 适用范围 | 只证明旧工作树/旧产物；不能替代当前 0.3.2 的 93/93、3/3、5/5 等结果 |

### 旧 tarball 与 gitHead（历史，不改写）

公开发布的 0.2.0 tarball 曾使注册表后门得到两条真实失败，继续保留为历史：

1. 旧 tarball 内的 `docs/RELEASE.md` 仍把当时版本标注为“候选、尚未发布”；
2. 注册表 `gitHead` 为 `ea96d92`，该提交不含 `plugin/` 源码。

0.3.2 测试通过不会修好旧 tarball，也不会移动旧元数据。只有实际发布 0.3.2
tarball 并完成注册表检查后，才能闭环新产物的追溯问题。

0.3.2 单元测试由 `npm test` 现跑现推；公开 `0.2.0` 的旧 `63/63` 仍只属于历史记录。

## 2026-11-26 评测问题（历史闭环状态）

| 编号 | 处理 | 证据 |
| --- | --- | --- |
| DSH-1126-01 | 已修：`deny` 与 `allow-unverified` 在 enforce 下优先于 `onUnverifiable`；shadow 仍一律允许 | `test/run.mjs` 的 3×2 全组合与 original-only 回归 |
| DSH-1126-02 | 已修：mount 的 `plugin` 固定为插件名，版本改用 `pluginVersion` | `test/run.mjs` mount/decide 一致性；`scripts/report.mjs` |
| DSH-1126-03 | 已修：发布说明明确版本/发布状态，不含白名单外链接 | `scripts/package-check.mjs` 检查版本与全部打包 Markdown 相对链接；`scripts/registry-check.mjs` 核对已发布 tarball |
| DSH-1126-04 | **闭环推进**：插件源码已随增量提交公开入库；0.3.2 发布后由注册表 `gitHead` 检查核验 | 下方“源码追溯”与“发布后门”必须逐项执行 |
| DSH-1126-05 | 已修：中英文 locale 都明确仅覆盖共享工具 pipeline | `scripts/package-check.mjs` 锁定文案口径 |
| DSH-1126-06 | 已说明：测试命令与 npm development scripts 仅适用于源码 checkout | 两份 README；tarball 仍不含 `test/` 与 `scripts/` |
| DSH-1126-07 | 已修：仅 `action: deny` 的原因写“工具未运行” | `test/run.mjs` allow/deny × enforce/shadow 回归 |
| DSH-1126-08 | 已修：`enabled:false` 不写 logger、不挂 listener/guard | `test/run.mjs` disabled 静默回归 |

## 本地验证

以下命令用于源码 checkout；本轮结果见上方“当前证据”：

```sh
cd plugin
npm test
node test/e2e-simulated.mjs
node test/profile-matrix.mjs --check
node --test test/schema-matrix.mjs
node scripts/engine-compat.mjs
node scripts/bench.mjs
bash scripts/tarball-check.sh
```

有 Cordis 与真实模型网关时，再运行真实宿主门：

```sh
CORDIS_PATH=/path/to/@deepseek-ai/cordis/lib/index.js \
REAL_HARNESS=1 TARBALL=1 bash scripts/verify.sh <profile>
```

未来发布前还必须加上源码追溯门：

```sh
REQUIRE_TRACKED=1 TARBALL=1 bash scripts/verify.sh <profile>
```

`test/` 与 `scripts/` 只存在于源码 checkout，npm tarball 不包含它们。

## 打包门

`bash scripts/tarball-check.sh` 会：

1. 打包真实 npm tarball，并核对当前版本的 21 个运行时、文档、评测证据、locale 与图标文件。
2. 拒绝测试、脚本、工作区文档或凭据进入 tarball。
3. 解包后检查全部 Markdown 相对链接、发布说明版本、locale 覆盖表述和
   README 的源码 checkout 提示。
4. 安装到隔离 `DSH_HOME`，验证 profile 组合与真实包加载。
5. 网关可用时运行真实 Harness；否则明确打印跳过。

旧 0.2.0 tarball 的 18 文件清单是历史记录，不拿当前 21 文件清单回改旧产物。

## 源码追溯（未来发布前必须）

旧 0.2.0 的 npm `gitHead` `ea96d92` 不含 `plugin/`。0.3.2 源码必须从已提交、
干净的插件源码打包，不能复用该错误元数据：

```sh
repo=$(git rev-parse --show-toplevel)
git -C "$repo" status --short
git -C "$repo" ls-tree -r --name-only HEAD plugin | grep -qx 'plugin/package.json'
REQUIRE_TRACKED=1 bash scripts/tarball-check.sh
```

`REQUIRE_TRACKED=1` 要求 tarball 中每个文件都存在于 `HEAD`，且工作树相对 `HEAD`
没有差异。发布前必须在干净工作树运行此门，不能把本地工作树写成已发布制品。

manifest、Cordis 模块身份与注册表脚本都使用 `liwenjson-dsh`。各版本是同一个包名的
不同版本；不得把 0.3.2 的本地结果回填为旧版本（0.2.0 / 0.3.1）的注册表证据。

## 发布后门

0.3.2 发布后运行：

```sh
node scripts/registry-check.mjs 0.3.2 --require-git-head
```

脚本只读查询 `registry.npmjs.org`（直连，不走 `~/.npmrc` 的镜像源），逐项核对：

1. 该版本存在，tarball 可下载，SHA-1 与 SHA-512 与注册表元数据一致；
2. tarball 不含 `test/`、`scripts/`、`PRODUCT.md` 或任何凭据，文件数为 21；
3. 解包后重跑 `scripts/package-check.mjs`（版本号、相对链接、locale 口径、发布状态、
   插件图标 ≤ 256 KiB）；
4. `--require-git-head` 时，注册表 `gitHead` 必须存在于本地仓库，且该提交含
   `plugin/package.json`。

任何一项失败即退出码 1。旧 0.2.0 的两条失败见上方“旧 tarball 与 gitHead”，不会
因 0.3.2 本地通过而自动消失。

公开发布包可用下列只读命令独立复核历史元数据：

```sh
npm view liwenjson-dsh@0.2.0 gitHead --registry=https://registry.npmjs.org/
git cat-file -e <gitHead>:plugin/package.json
npm view liwenjson-dsh@0.2.0 dist.tarball --registry=https://registry.npmjs.org/
```

下载公开发布 tarball，确认 `package.json` 版本为 0.2.0、文件清单与当时发布记录
一致。0.3.2 只有在实际发布并完成同等检查后，才能把 DSH-1126-04 标为闭环。

## 保留的边界

- 当前版本只实测精确 `liwenjson@1.5.4`；旧 `1.5.3` 证据单独保留，其他 1.x 版本仍需兼容矩阵。
- 只实测 Harness 0.2.2-rc.2；`engines.dsh` 的上界是声明，不是完整矩阵证据。
- 自定义 `ToolExecutor` 不在共享 pipeline 覆盖范围内。
- `executable: true` 不等于宿主业务授权；权限审批、文件系统保护、沙箱与用户意图确认仍由宿主负责。
- 多进程日志轮转、Windows 轮转与长时间 soak 仍是开放项。
- 原始参数缓存按 session 限额，但没有按字节计的总量上限。
