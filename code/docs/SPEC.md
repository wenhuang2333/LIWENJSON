# LIWENJSON 规范（SPEC）

> **状态**：1.0.0 现行（公开面稳定）。本文件规定 LIWENJSON 的**公开契约**，不是实现说明。
> 规范性关键词：**必须**（MUST）、**必须不**（MUST NOT）、**应当**（SHOULD）、**可以**（MAY）。
> 每条要求有编号（`SR-n`），测试与评审可以逐条引用。
>
> **不重复的内容**：22 条修复规则的触发条件、级别与消息模板见
> 规则表（22 条）与错误码表（12 个）。两张表由仓库内的 `docs/RULES.md` 与
> `docs/ERRORS.md` 维护，不在发布范围内；规则的**权威列表**同时出现在
> [`../README.md`](../README.md)，那是接入方读得到的版本。本文件只规定这些表之间
> **必须成立的契约**。

## SR-0　兼容性承诺（1.0.0 起生效）

`pkg.generated.mbti` 是公开 API 的权威清单，它**已经进版本库**，并由 CI 断言与源码一致。
因此「1.0.0 代表 API 冻结」这句话是可验证的，而不只是声明。

**承诺稳定**（1.0.0 之后改动需要 major 版本）：

| 面 | 承诺 |
| --- | --- |
| `pub` API 的签名与语义 | `pkg.generated.mbti` 里的一切；新增是 minor，删除或改签名是 major |
| `explain --json` 的四个字段 | `valid_json` / `normalized` / `ambiguity` / `execution` 的名字与取值域 |
| delta 契约 | `Set` / `Close` / `AppendText` 的顺序与 `pointer()` 的输出格式 |
| 骨架语法 | 0.7.0 的语法全集；**新增**约束是 minor，**改变已有声明的含义**是 major |
| CLI 退出码 | 0/1/2/3/4/5/70 的含义 |
| 就绪口径的**定义** | `settled` / `syntax_at` / `schema_permille` 的含义（`Delta.at` 的单位是 UTF-16 码元） |

**明确不承诺**（可以随 minor 变化，且已写进文档）：

- 任何**性能数字**与内存倍数——它们随机器和版本浮动，测量记录不是契约；
- `AppendText` 的**增量粒度**与它的 `at`（它是 drain 时刻的属性，天然依赖分块）；
- 内部文件布局、`code/` 之外的路径、CI 工作流细节；
- `--chunk` 的分块大小对 `AppendText` 的影响。


---

## 1. 范围与总不变量

**SR-1**　规范对象是三个入口：一次性 `repair` / `parse` / `analyze`，流式
`PartialParser`（`feed` / `feed_bytes` / `snapshot` / `finish`），以及把两者包成文件与进程的
`liwenjson` CLI。任何实现只要满足本文全部要求即为合规实现；本文不规定内部数据结构。

**SR-2**　对任意输入，库**必须**满足三条不变量，且由属性测试强制（`prop_wbtest.mbt`）：

1. **输出合法** —— 修复后的文本一定能被标准 JSON 解析器接受；
2. **幂等** —— 再修一次不再产生任何改动、记录或标签变化（`TC-P-02`）；
3. **分块不变** —— 见 SR-3。

**SR-3**　**分块不变性是硬契约**：同一份输入，一次性喂入与按**任意**切分逐块喂入，
**必须**给出逐字节相同的修复文本、相同的修复记录序列（码、级别、位置、消息）、
相同的精确度标签与相同的错误（含错误码与偏移）。它不因为切分粒度而放宽。

```bash
# 复现：文本、记录、退出码在任意分块下相同
cd code && J=./_build/native/release/build/cmd/liwenjson/liwenjson.exe
for n in 1 2 3 7 1000; do
  printf '%s' '{"a":[1,2,{"b":"x y"}],"c":NaN,}' | $J --report          > /tmp/a 2>/tmp/ae
  printf '%s' '{"a":[1,2,{"b":"x y"}],"c":NaN,}' | $J --report --chunk $n > /tmp/b 2>/tmp/be
  diff /tmp/a /tmp/b && diff /tmp/ae /tmp/be      # 必须为空
done
```

**SR-4**　**快照是稳定前缀**：`snapshot()` 给出「目前为止已确定」的值、完整性状态与未闭合路径；
输入继续增长时，已确定的部分**必须不**回退或改变含义。流式调用方据此在文档结束前就开始渲染。

## 2. 增量流（delta）契约

**SR-5**　当 `Options.collect_deltas` 打开时，`drain_deltas()` 返回自上次 drain 以来对当前值的
增量变更，`op ∈ {Set, AppendText, Close}`，路径为 RFC 6901 JSON Pointer。

**SR-6**　**重放契约（必须成立）**：把 `drain_deltas()` 返回的 delta 依次应用到上一次 drain 得到的值上，
结果**必须**与 `snapshot().value` 逐值相同。`delta_wbtest.mbt` 以「重放 == 快照」的形式检查它。

**SR-7**　**时间戳契约**：每个 `Delta` 带 `at : Int32`，含义是**产生该 delta 时已消费的输入码元数**
（UTF-16 code unit）——与 `Position.offset` **同一单位**，库内不存在第二套位置单位。
`Set` 与 `Close` 的 `at` **必须**分块不变；一次喂入 `"{\"a\":1}"` 与逐码元喂入**必须**给出相同的 `at` 序列。

**SR-8**　`AppendText` 是 SR-7 的**显式例外**：文本在 `drain_deltas()` 时成块刷出（否则长字符串要为每个码元付一次路径计算），
因此它的 `at` 记录的是**调用方 drain 的时刻**，其条数与出现时机**依赖切分**。
凡需要时间线的调用方**必须**只读结构 delta（`Set` / `Close`），
**必须不**把 `AppendText` 的 `at` 当作文本位置。

## 3. 三个就绪数字

就绪不是布尔量，而是**输入的比例**，单位是千分比（permille，`0`–`1000`）。
`1000` 一律读作「**在输入结束之前没有发生**」，`-1` 读作「输入无法解析」。

**SR-9**　`syntax_ready`（`syntax_permille`）：文档已经**不再需要任何闭合**的最早输入比例。
它就是「这份文本什么时候已经就是它最终的样子」。`1000` = 直到结束才成立。

**SR-10**　`schema_ready`（`schema_permille`）：声明的**全部必填成员都已出现且已定稿、且类型正确**
（即骨架被满足）的最早输入比例；从未满足过则为 `1000`。
它回答的是「声明要求的字段**此刻**是否已定稿并通过检查」，这是**临时观察**，
不是执行许可；后续可选成员仍可能让最终值不满足声明。

**SR-11**　`settled`（`settled_permille`）：声明的**全部必填成员都已出现且已定稿**的最早输入比例，
**不论类型对不对**；从未发生则为 `1000`。它回答的是「**我现在知道答案了吗**」，
也就是运行时可以据此取消剩余流、甚至提前拒绝的那个时刻。

**SR-12**　三个数在同一个输入上**必须**可以不同，且差异是**信息而不是噪声**。下表**是契约而非示例** ——
它就是产品文档 §20.1 登记的那张表（本文档不在发布范围内），本规范把它冻结在这里；
任何一行被改动都算破坏契约：

| 情形 | `syntax_ready` | `settled` | `schema_ready` | 谁定的 |
| --- | ---: | ---: | ---: | --- |
| 声明的成员类型不对 | 984‰ | **218‰** | 1000‰ | 该成员**自己的值**到达时 |
| 声明的成员在**容器内部**缺失 | 987‰ | **987‰** | 1000‰ | **那个容器的闭合括号** |
| 声明的成员在**根上**缺失 | 980‰ | **1000‰** | 1000‰ | 根闭合括号（对正常文档即输入结束） |

第一行是「错误可以被**提前**报出来」；第二行是「闭合括号决定其内部」；第三行是同一规则在根上的结果 ——
闭合之前，一条还开着的流不能排除模型接着写这个成员，因此根上缺失**必须**记在 `1000‰`。
`settled` 与 `schema_ready` 落在不同桶里，正是 0.5.0 报不出前两行的原因。

```bash
cd code && J=./_build/native/release/build/cmd/liwenjson/liwenjson.exe
printf '%s' '{"limit":"ten","pad":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}' \
  | $J readiness --schema '{!limit:integer}'          # settled 218/1000, schema-ready 1000/1000
printf '%s' '{"outer":{"pad":"xxxxxxxxxxxxxxxxxxxx"},"tail":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}' \
  | $J readiness --schema '{!outer:{!limit:integer},!tail:string}'   # settled 987/1000
printf '%s' '{"outer":{"pad":"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"}}' \
  | $J readiness --schema '{!outer:{!pad:string},!limit:integer}'    # settled 1000/1000
```

**SR-13**　就绪数字**必须不**表达「允不允许执行」。执行与否由 SR-16 的 `execution` 单独回答；
调用方把 `schema_ready = 1000‰` 直接当成放行是**误用**，因为「从未满足过」与「最后一刻满足」都等于 1000‰。
即使 `schema_ready` 曾小于 `1000‰`，最终派发仍须满足 SR-40 的最终判定与宿主条件。

**SR-14**　当 `syntax_ready` 为 `-1`（输入无法解析）时，另外两个数**必须不**被解释为时间点。

## 4. 精确度格（exactness lattice）

**SR-15**　每个结果类型都带 `exactness`，取值构成一个**全序格**：

| 取值 | 秩 | 允许的改动 |
| --- | ---: | --- |
| `Exact` | 0 | 没有做任何改动：输入已经是合法 JSON，记录为空 |
| `Cosmetic` | 1 | 只改**记法**，信息不增不减：引号、逗号、注释、围栏、字面量大小写、空白 |
| `Lossy` | 2 | 发明或丢弃了信息：补 `null`、闭合半个字符串、冲突重复键归一化、多根值取舍 |

数字写法按**值是否改变**分类，而不是按文本是否改变：`+1`→`1`、`01`→`1`、
`1.`→`1`、`.5`→`0.5`、`-01`→`-1` 只改记法，属于 `Cosmetic`；
`1e`/`1e+`→`1` 丢弃了指数，属于 `Lossy`。这条区分由 `R011` 的调用点级别实现。

**SR-16**　`max_loss` 是**执行前的闸门**，不是建议：当结果的 `exactness` 秩**严格大于** `max_loss` 的秩时，
面向执行档的入口**必须**在第一条越界记录处拒绝（`E010`，退出码 5），而不是先执行再报告。
`Options::default()` 的 `max_loss` 是 `Lossy`（默认不拒绝）；`for_execution` / `for_agent` 为 `Cosmetic`。
`--max-loss <exact|cosmetic|lossy>` 是同一个闸门的命令行形式。

**SR-17**　在 `max_loss` 允许范围内，`Exact` 与 `Cosmetic` 的结果**可以**通过引擎精确度闸门；
任何 `Lossy` 结果**必须不**被静默执行 —— 调用方要么显式放宽 `max_loss`，要么把拒绝原因回灌模型。
通过闸门不等于获得业务授权；实际派发还须满足 SR-21、SR-40 以及宿主的授权与派发绑定要求。

## 5. 四个字段：语法、归一化、歧义、执行

`analyze` / `explain --json` **必须**同时给出下面四个互相独立的答案：

**SR-18**　`valid_json : Bool` —— **输入本身**是不是合法 JSON（RFC 8259），与 LIWENJSON 做了什么无关。
口径是「记录为空，或全部记录都是 `R018` 重复键归一化」：在合法的 JSON 上只有 `R018` 会触发，
该口径在 `nst/JSONTestSuite` 的 95 个 `y_` 文件与 188 个 `n_` 文件上验证过。

**SR-19**　`normalized : Bool` —— LIWENJSON **有没有改写文本**（即记录是否非空）。

**SR-20**　`ambiguity ∈ {none, syntactic, semantic}` —— 前缀是否还有第二种读法：

- `none`：唯一读法；
- `syntactic`：记法有两种读法但**值相同**（如相邻字符串拼接 `["a" "b"]`）；
- `semantic`：**两个值被合成一个**，不同消费者可以不同意（如重复键 `{"a":"b","a":"c"}`）。

**SR-21**　`execution ∈ {allowed, blocked}` —— 当前前缀**是否通过引擎执行策略**（精确度、歧义与声明），
不是业务授权。`is_executable()` / `executable: true` 只表示 JSON/Schema 策略通过；
计划中的 `business_authorized` 恒为 `false`，路径、权限、用户意图与工具是否获准仍由宿主独立判定。

**SR-22**　**本项目的核心原则**：语法合法**不等于**通过引擎执行策略，更不等于获得业务授权。
`{"a":"b","a":"c"}` 是合法 JSON，却没有唯一含义；LIWENJSON 把它归一化、标成 `Lossy`、
报 `ambiguity = "semantic"`，并在执行档下 `execution = "blocked"`（退出码 5）。
`valid_json: true` 与 `execution: "blocked"` 并列出现**必须**是可能的，这正是这条原则的全文。

```bash
cd code && J=./_build/native/release/build/cmd/liwenjson/liwenjson.exe
printf '%s' '{"a":"b","a":"c"}' | $J explain --json --policy execution ; echo "exit=$?"
# {"decision":"lossy_repair",...,"valid_json":true,"normalized":true,
#  "ambiguity":"semantic","execution":"blocked",...}   exit=5
```

重复键策略由 `Options.duplicate_keys` 选择，默认 `KeepLast`：

| 策略 | 相同值的重复键 | 不同值的重复键 |
| --- | --- | --- |
| `KeepLast` | 保留后者，记录 `Info` / `Cosmetic` 的 `R018` | 保留后者，记录 `Warning` / `Lossy` 的 `R018`，标为 `semantic` 歧义 |
| `KeepFirst` | 保留前者，记录 `Info` / `Cosmetic` 的 `R018` | 保留前者，但仍记录 `Warning` / `Lossy` 的 `R018` 与 `semantic` 歧义 |
| `AsError` | **拒绝**，`E010` / `MergeDuplicateKey` | **拒绝**，`E010` / `MergeDuplicateKey` |

「相同」按结构相等判定，数值按十进制值精确比较，因此 `9007199254740993` 与
`9007199254740992` 是不同值。相同值的重复键不构成语义歧义；不同值的重复键在
`execution` / `agent` 档下**必须**被拒绝。合法 JSON 仅含 `R018` 归一化时，
`valid_json` 仍可为 `true`（SR-18）。

`KeepFirst` 与 `collect_deltas: true` 的组合是 `E050`：已 announce 的容器无法用 delta 撤回。
就绪 watcher 为测量改用 `KeepLast`；重复键重开已定稿成员时置 `conflict`，先前事件转为临时事件。
调用方若请求 `KeepFirst`，**必须**用请求策略对最终输入重新解析，不能把 watcher 的
`KeepLast` 判定当作 `KeepFirst` 判定。

**SR-23**　`execution = "blocked"` 的结果**应当**同时给出可回灌模型的拒绝原因（`retry.prompt`）。
默认 `RetryHint::to_prompt()` **必须不**回显原始上下文，也不包含 `Context:` 行或插入符；
它只含稳定错误码、位置、固定诊断与修正指令。只有显式调用
`RetryHint::to_diagnostic_prompt()`（CLI 为 `--retry-hint-context`）才包含有界原文上下文，
可能含敏感数据，**必须不**作为默认模型提示。只有 `syntax` 拒绝可自动重试；
`E070` / 不支持 Schema 是宿主配置故障，**必须不**自动回灌给模型重试。

## 6. `settled = 1000‰` 的含义

**SR-24**　`settled = 1000‰` **必须**只表示一件事：**必填成员是否定稿，直到输入结束才成为已知**。
它**必须不**按情形改写含义。因此：

- 全部成员都在中途定稿 → 严格小于 1000；
- 必填成员在根上缺失 → 1000（见 SR-12 第三行，根闭合即输入结束）；
- 文档结尾才满足 → 1000。

一个数只有一种含义，优先于两种情形各自最优。若调用方需要知道根闭合发生在何处，
**应当**读事件表里的 `RootInvalid(offset)`，而**必须不**要求 `settled` 换一套语义。

## 7. 骨架声明文法（0.7.0）

**SR-25**　骨架声明是**类型检查 + 值约束**，文法如下（EBNF，空白可以出现在记号之间）：

```ebnf
schema     = (kind | object | array) constraints? ;
kind       = "any" | "null" | "boolean" | "number" | "integer" | "string" ;
constraints= "(" [ constraint { ("," | ";") constraint } [("," | ";")] ] ")" ;
constraint = name ":" value ;
name       = ASCII 字母，大小写不敏感（见 SR-27）；
object     = "{" [ member { [("," | ";")] member } [("," | ";")] ] "}" ;
member     = [("!" | "?")] key ":" schema ;
array      = "[" schema "]" ;
key        = 裸标识符 | 双引号字符串 ;
```

`!` 表示必填，`?` 表示可选（可选成员不参与 SR-10/SR-11 的就绪时刻）；省略标记等价于 `!`，
但 `stringify()` 总会把标记写回来，因此文本形式只有一个规范拼写。
**约束之间**的 `,` / `;` **必须**写出（末项之后可以有一个）；**成员之间**的 `,` / `;` 可以省略。
成员名重复、括号未闭合、`(` 未闭合都是 `E070`。同一节点的同一约束名**必须只能出现一次**：
重复的约束名是 `E070`，**必须不**由后一个值覆盖前一个（否则改变书写顺序就会改变闸门放行的集合，
与 SR-35 的合取要求相同）。不同的约束仍按合取叠加。

**SR-26**　`stringify()` **必须**是 `parse` 的逆：`parse(stringify(s))` 与 `s` 等价，
且含 `:`、空白、引号的成员名**必须**被写回引号形式，使规范拼写唯一。

**SR-27**　约束名（0.7.0 起）与**适用类型**是一张闭合表；把约束写在不接受它的类型上是 `E070`，
**必须不**退化成「永远不触发的规则」：

| 约束 | 适用类型 | 取值 |
| --- | --- | --- |
| `minimum` / `maximum` | `number`、`integer` | JSON 数字（`1`、`-1`、`1.5`、`1e3`） |
| `exclusiveMinimum` / `exclusiveMaximum` | `number`、`integer` | 同上 |
| `minLength` / `maxLength` | `string` | 非负整数（`-1`、`1.5` 是 `E070`） |
| `enum` | 任何类型 | JSON 字面量数组；标量类型只接受该类型的标量，容器类型接受对象/数组字面量 |
| `additionalProperties` | `object` | `true`（开放，默认）或 `false`（封闭） |
| `pattern` | `string` | 字符类（见 SR-28） |

`enum` 的拼写、转义与数字形式**必须**是 JSON 自己的（`enum:["low","high"]`），不得另立方言。
`const` 是 JSON Schema 桥接层关键字，桥接层会将其归一化为单值 `enum`；DSL 本身不接受
`const` 约束。容器上的 `enum` 是**值约束**：它和容器内部的结构（`required`、`items`）是**合取**关系，不是二选一。

**SR-28**　DSL 的 `pattern` **必须**是**字符类子集，不是正则表达式**：
`pattern:[a-zA-Z0-9_]` 表示「值的每个字符都属于该类」，前导 `^` 表示取反，
允许 `\ \] \- \^ \n \t \r \d \w \s` 与 `a-z` 形式的区间（区间不可倒置、不可起止于转义），
空类 `[]`、`[^]` 与任何正则语法（`*`、`+`、`?`、`|`、`.`、锚点、分组、`{n}` 量词）都是 `E070`。
本库**必须不**内置正则引擎。`{n}`、`{n,}`、`{n,m}` 只出现在 JSON Schema 桥接层接受的
**锚定字符类子集**中，并被精确翻译为长度边界（见 SR-45）；它们不是 DSL 语法。

**SR-29**　0.6.x 能解析的声明，0.7.0 **必须**解析成同一个骨架、`stringify()` 写回同一文本、
`accepts` / `evaluate` 行为不变；约束只有在**写出来**时才可见。
（自本次修复起 SR-29 的适用面收窄为：声明的**解析**与 `stringify` 仍逐字节向后兼容；
`evaluate` 的语义按 SR-34 变化——这**必须**按版本契约处理，而不是悄悄改变。）

**SR-30**　就绪与判定**必须**共用同一个声明：`semantic_readiness` 给的两个数、
`walk_schema` / `evaluate` 的判定、`at_path` 的按路径查询，**必须**来自同一份解析结果，
不得各自解释一遍文本。

**SR-31**　值级约束的违反**必须**在值定稿时即刻可见（进入 `FieldInvalid` / `RootInvalid` 一类的判定），
而不是等到文档结束；这是「值级早拒绝」与 SR-10/SR-11 咬合的地方。

## 7a. Schema 闸门的合取与顺序无关（1.5.2 起的语义）

**SR-34**　根声明**必须**参与执行判定：`evaluate(schema, value).ok` 为真**必须**蕴含
`value` 满足该声明的**类型**（不只是它声明的成员）。裸标量根（`string`、`integer`、
`boolean`、`null`、`any`）与容器根一视同仁。这是 1.5.1 与更早版本之间的公开语义变化：
旧版本对裸标量根只查 `accepts`、不查 `evaluate`，因此 `{"type":"string"}` 会放行数字 `42`。

**SR-35**　JSON Schema 桥接层中，同一节点上的约束**必须**按**合取**解释：`const` 与 `enum` 同时出现时，
允许的值集合**必须**是 `{const}` ∩ `enum`；交集为空是 `E070`（声明不可满足），
**必须不**退回其中一个集合。判定结果**必须**与关键字的书写顺序、与 Map 的迭代顺序无关。

**SR-36**　带值约束的容器（`{...}(enum:[...])`、`[...](enum:[[1]])`）**必须**同时执行两层语义：
当前节点的值约束，以及内部容器的结构约束（`required`、`items`）。
遍历器（`evaluate`、`required_paths`、`at_path`、`member_keys`、`field`、`collect_required`
与流式 watcher）**必须**通过同一个「取结构内层」的访问器看到约束内部的结构，
不得各自处理一遍。

**SR-37**　`Schema::stringify` **必须**对桥接层可构造的全部声明无损：
容器上的值约束**必须**写出来（`{!a:integer}(enum:[{"a":1}])`、`[integer](enum:[[1]])`），
且 `parse(stringify(s))` **必须**是 `s` 的等价声明。有损输出**必须不**被继续当作声明使用。

**SR-38**　声明里无法被当前子集准确表达的结构关键字组合**必须**是 `E070`，不得静默丢弃：
`items` 只能和 `type:"array"` 一起出现；`properties` / `required` 只能和 `type:"object"`
一起出现；空 `enum` 与不可满足的数值/长度上下界**必须**在建模阶段拒绝。

**SR-39**　流式路径**必须**与批处理给出同一最终判定，且 `RootReady` **必须不**早于
嵌套约束可知的时刻：带容器值约束的声明要等根值闭合后再发布 verdict；
一次 feed、逐码元 feed 与任意分块大小的最终判定**必须**一致。
例外是 `KeepFirst` 的就绪测量：watcher 内部按 `KeepLast` 观察并置 `conflict`，
请求策略下的最终判定**必须**来自按该策略对最终输入的重新解析（见 SR-22）。

**SR-40**（1.5.2）　`RootReady` **不是**永久执行许可。它表示「此刻若停止，已声明的必需字段
都已定稿且合法」；后续到达的**可选**成员仍可能让它不成立，重复键重开已定稿成员也会使先前事件
变为临时事件（`conflict`）。流结束时**必须**用最终值重新评价一次，若不成立**必须**发布
`RootInvalid`（撤销先前的 `RootReady`）。`SemanticWatcher::ready_standing()` 报告该许可是否仍然成立。

真正派发**必须**同时满足：最终解析通过所用档位、最终 Schema 判定为真、`conflict` 已按请求的
重复键策略重新裁定；来自 provider 的流还须有 `CallEnd::Complete`。之后仍须由宿主独立授权，
并把实际派发参数绑定到门检查过的值或文本。仅在 `RootReady` 上执行、或只检查
`ready_standing` 而跳过最终判定，都是误用。宿主若在 `RootReady` 上停止生成，仍须调用
`finish()` 并检查最终结果。

**SR-41**（1.5.2）　数值约束**必须**按十进制原值精确比较，不得经过 `Double`：
`maximum:9007199254740992` **必须**拒绝 `9007199254740993`，
`minimum:9007199254740993` **必须**拒绝 `9007199254740992`。
`integer` 判定同理：`2147483648`、`1e3`、`1.0` 是整数，`1.5` 不是。
无法精确归一化的边界（`1e9999999999`）**必须**在建模阶段是 `E070`；
无法精确归一化的值在声明了边界时**必须**被拒绝（fail closed）。

**SR-42**（1.5.2）　`minLength` / `maxLength` **必须**按 Unicode 码点计数，不是 UTF-16 码元：
`"😀"` 的长度是 1。组合字符仍按码点计数（`"e\u0301"` 是 2），不采用字素簇规则。

**SR-43**（1.5.2）　`additionalProperties: false` **必须**实现为**封闭对象**：值中任何未在
`properties` 里声明的成员**必须**被拒绝，并在 mismatch 里指出该成员名。
`additionalProperties: true` 是开放语义（默认），`additionalProperties` 出现在非 `object`
节点上是 `E070`。嵌套对象与数组内对象同样适用。

**SR-44**（1.5.2）　`format`、`contentEncoding`、`contentMediaType` **必须**被显式拒绝
（`E070`），而不是当作 annotation 静默忽略。JSON Schema 把它们定义为 annotation，
但本产品的契约是「不支持就拒绝」：一个写了 `format: "email"` 的宿主会以为地址被校验过，
而这里并没有校验。拒绝时消息**必须**说明该关键字未被检查、以及宿主可以怎么处理。

**SR-45**　JSON Schema 桥接层的支持面**必须**是下表的明确支持集合；supported 关键字按合取解释：

| 类别 | 支持的关键字与形状 |
| --- | --- |
| 类型 | 单个 `type` 字符串；接受单元素 `type` 数组 |
| 对象 | `properties`、`required`；仅在 `type: "object"` 上可用 |
| 数组 | 单个 schema 的 `items`；仅在 `type: "array"` 上可用 |
| 值集合 | 非空 `enum`、`const`；交集为空是 `E070` |
| 数值 | `minimum`、`maximum`、`exclusiveMinimum`、`exclusiveMaximum` |
| 字符串 | `minLength`、`maxLength`（Unicode 码点） |
| `pattern` | 仅锚定单字符类：`^[a-z]*$`、`^[a-z]+$`、`^[a-z]?$`、`^[a-z]$`、`^[A-Z]{2,4}$`；量词只翻译为长度边界 |
| 额外成员 | 布尔 `additionalProperties`；`false` 为封闭对象，`true` 为开放对象 |
| 被忽略的 annotation | `title`、`description`、`default`、`examples`、`$schema`、`$id`、`$comment`、`deprecated`、`readOnly`、`writeOnly` |

**SR-46**　JSON Schema 桥接层遇到下表任一结构**必须**显式 `E070`，不得静默忽略、近似或放宽：

| 类别 | 显式失败 |
| --- | --- |
| 引用与组合 | `$ref`、`oneOf`、`anyOf`、`allOf`、`not`、`if` / `then` / `else` |
| 未实现的断言 | `format`、`contentEncoding`、`contentMediaType`、`minItems`、`maxItems`、`uniqueItems`、`multipleOf` |
| 多类型 | 含多个元素的 `type` 数组 |
| 一般正则 | 未锚定 `pattern`、锚点/分组/`|` alternation/转义/嵌套类/非字符类语法、不支持的量词 |
| 额外成员 | schema 值的 `additionalProperties` |
| 未知关键字 | 上表未列出的任何验证关键字 |
| 不可建模结构 | `items` 缺 `type: "array"`；`properties` / `required` 缺 `type: "object"`；封闭对象中 required 成员未在 `properties` 声明 |
| 不可满足声明 | 空 `enum`、空 `const`/`enum` 交集、矛盾上下界、错误类型的约束、超出 `Int32` 的量词 |
| 资源边界 | 声明深度超过 `MAX_SCHEMA_DEPTH = 256` |

`E070` 是宿主声明/配置故障，不是模型参数错误；宿主**必须**修复或移除声明，**必须不**自动重试模型输出。

**SR-47**　桥接层的支持矩阵**必须**有独立、固定版本的证据：从官方
`json-schema-org/JSON-Schema-Test-Suite` 的固定 revision 抽取支持范围内的正反样例，
保留来源文件 SHA256、JSON pointer、dialect compatibility、许可与子集哈希；本地补充用例
**必须**单独标记，不得冒充官方覆盖。runner **必须**同时报告误放行与误拒绝的分子和分母，
声明建模故障与值不满足声明**必须**分开计数。

固定语料为 30 条官方样例 + 10 条本地补充，当前 40/40 通过，覆盖根类型、单元素类型数组、`enum` / `const`、
对象成员与必填、递归 `items`、开放对象、超大整数、数值边界、Unicode 码点长度、
锚定字符类与封闭对象；证据见 `docs/EVAL_SCHEMA_SUITE.json`。

```bash
# 复现：约束在 0.7.0 上逐条生效（退出码 5 = 拒绝执行，2 = E070 声明写错）
cd code && J=./_build/native/release/build/cmd/liwenjson/liwenjson.exe
printf '%s' '{"limit":0}'    | $J explain --json --schema '{!limit:integer(minimum:1)}'    ; # 5
printf '%s' '{"s":"abcdef"}' | $J explain --json --schema '{!s:string(maxLength:3)}'      ; # 5
printf '%s' '{"s":"abcD"}'   | $J explain --json --schema '{!s:string(pattern:[a-z])}'    ; # 5
printf '%s' '{"k":"mid"}'    | $J explain --json --schema '{!k:any(enum:["low","high"])}' ; # 5
printf '%s' '{"n":1.5}'      | $J explain --json --schema '{!n:number(exclusiveMaximum:1.5)}' ; # 5
printf '%s' '{"limit":1}'    | $J explain --json --schema '{!limit:integer(maxLength:3)}' ; # 2 E070
printf '%s' '{"s":"a"}'      | $J explain --json --schema '{!s:string(pattern:a+)}'       ; # 2 E070
# 向后兼容：带约束的声明与不带约束的声明都能解析，行为只在写出约束时才不同
printf '%s' '{"a":"x","b":1}' | $J explain --json --schema '{!a:string b:integer}'       ; # 0
```

## 8. 明确不在范围内

**SR-32**　LIWENJSON **不是**完整 JSON Schema 实现，也不打算成为：不支持 `$ref`、
`oneOf`/`allOf`/`anyOf`、`if`/`then`，也不执行 `format` 断言。JSON Schema `pattern` 仅接受
SR-45 的锚定字符类子集，一般正则表达式**必须** `E070`；DSL 的字符类规则见 SR-28。
判定**已完成**的文档是成熟领域；本库的贡献在**流式**这一半。
`format` 的契约见 SR-44：它**不是**被忽略的 annotation，而是被拒绝的关键字。

**SR-33**　恢复策略是启发式的，**不是**任何标准的合规实现；规则级的触发条件以规则表为准。

---

## 附：一条命令跑完全部规范检查

```bash
cd code
moon test                                  # wasm-gc 后端：SR-2/3/5/6/7/8 的属性测试
moon test --target native && moon test --target js
bash tests/cli_smoke.sh                    # SR-12/16/18–24 的命令行断言
python3 tests/eval/run_readiness.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe --check
python3 tests/eval/run_independent.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe --node-dir <node_modules>
python3 tests/json_schema_diff.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe  # SR-34…SR-39
python3 tests/eval/official_schema_suite.py --cli ./_build/native/release/build/cmd/liwenjson/liwenjson.exe  # SR-47
```

需求编号与用例的对应关系维护在仓库内的 `docs/TRACEABILITY.md`，每条规则的详细语义
维护在 `docs/RULES.md`；两者不在发布范围内，规则的权威列表见 [`../README.md`](../README.md)。
