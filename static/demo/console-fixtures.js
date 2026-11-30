"use strict";

globalThis.liwenjsonConsole = {
  "evidence": [
    { "n": "386", "label": "项共享引擎测试" },
    { "n": "1544", "label": "次跨后端检查（共享测试）" },
    { "n": "1200", "label": "条真值评测 · 恢复率 100.00%" },
    { "n": "402", "label": "例差分 · 202 处差异全部归因" },
    { "n": "19", "label": "组协议一致性检查" },
    { "n": "121.2 KiB", "label": "wasm-gc 产物" }
  ],
  "policies": [
    { "id": "permissive", "label": "permissive", "hint": "默认：能修就修，允许有损与第二种读法（显示通道）。" },
    { "id": "interactive", "label": "interactive", "hint": "人来判断：记法可修；发明/丢弃内容拒绝（max_loss cosmetic）。" },
    { "id": "execution", "label": "execution", "hint": "执行档：有损或有第二种读法都拒绝（E010 / E011）。" },
    { "id": "agent", "label": "agent", "hint": "agent 档：执行档 + 64 层/1 MiB 资源上限 + 前导说明处理。" },
    { "id": "strict", "label": "strict", "hint": "严格档：第一条修复记录就报 E010，连单引号也不放过。" }
  ],
  "workbenchSamples": [
    {
      "id": "mixed",
      "label": "围栏 + 注释 + 单引号",
      "policy": "permissive",
      "skipProse": false,
      "text": "```json\n{'name': 'MoonBit', // LLM 常见的注释\n 'tags': ['json', 'repair',],\n 'meta': {ok: true, score: 1500,}\n}\n```"
    },
    { "id": "trunc-container", "label": "截断的容器", "policy": "permissive", "skipProse": false, "text": "{\"tool\":\"search\",\"args\":{\"q\":\"Mo" },
    { "id": "trunc-string", "label": "截断的字符串", "policy": "execution", "skipProse": false, "text": "{\"path\":\"/tmp/x" },
    { "id": "adjacent", "label": "相邻字符串（两种读法）", "policy": "execution", "skipProse": false, "text": "{\"words\":[\"colour\" \"color\"]}" },
    { "id": "dup", "label": "重复键（语义歧义）", "policy": "execution", "skipProse": false, "text": "{\"a\":1,\"a\":2}" },
    { "id": "literals", "label": "NaN / undefined / True", "policy": "permissive", "skipProse": false, "text": "{\"ok\":true,\"score\":NaN,\"mode\":undefined,\"flag\":True}" },
    { "id": "prose", "label": "前导说明（需 skip_prose）", "policy": "permissive", "skipProse": true, "text": "Sure! Here is the JSON you asked for:\n{\"a\":1,\"b\":[1,2,]}" },
    { "id": "multiroot", "label": "多个根值", "policy": "permissive", "skipProse": false, "text": "{\"a\":1}{\"b\":2}" },
    { "id": "numbers", "label": "数字形态", "policy": "permissive", "skipProse": false, "text": "{\"n\":01,\"e\":1.5e3,\"p\":+2}" },
    { "id": "valid", "label": "合法 JSON（原样通过）", "policy": "execution", "skipProse": false, "text": "{\"name\":\"MoonBit\",\"tags\":[\"json\",\"repair\"],\"meta\":{\"ok\":true,\"n\":1.5e3}}" }
  ],
  "rules": [
    { "code": "R001", "name": "StripFence", "severity": "info", "action": "remove", "trigger": "文档前导或根值之后出现三个反引号围栏行", "sample": "```json\n{\"a\":1}\n```", "skipProse": false },
    { "code": "R002", "name": "StripComment", "severity": "info", "action": "remove", "trigger": "字符串外出现 // 行注释或 /* */ 块注释", "sample": "{\"a\":1 // note\n}", "skipProse": false },
    { "code": "R003", "name": "NormalizeQuote", "severity": "info", "action": "normalize", "trigger": "字符串用单引号或弯引号作界定符", "sample": "{'a':1}", "skipProse": false },
    { "code": "R004", "name": "QuoteBareWord", "severity": "info", "action": "wrap", "trigger": "裸词出现在键位置或容器内的值位置", "sample": "{a:1}", "skipProse": false },
    { "code": "R005", "name": "RemoveExtraComma", "severity": "info", "action": "remove", "trigger": "尾逗号、前导逗号或连续逗号", "sample": "{\"a\":1,}", "skipProse": false },
    { "code": "R006", "name": "InsertComma", "severity": "info", "action": "insert", "trigger": "容器内两个值/键之间缺少逗号", "sample": "{\"a\":1 \"b\":2}", "skipProse": false },
    { "code": "R007", "name": "InsertColon", "severity": "info", "action": "insert", "trigger": "对象中键之后缺少冒号", "sample": "{\"a\" 1}", "skipProse": false },
    { "code": "R008", "name": "FillNull", "severity": "warning", "action": "insert", "trigger": "有键无值就遇到闭合符、逗号或输入结束", "sample": "{\"a\":}", "skipProse": false },
    { "code": "R009", "name": "CloseContainer", "severity": "warning", "action": "insert", "trigger": "输入结束时仍有未闭合的数组或对象", "sample": "{\"a\":[1,2", "skipProse": false },
    { "code": "R010", "name": "CloseString", "severity": "warning", "action": "insert", "trigger": "输入结束时字符串仍未闭合", "sample": "{\"a\":\"hel", "skipProse": false },
    { "code": "R011", "name": "FixNumber", "severity": "warning", "action": "normalize", "trigger": "数字形态需要规范化（去 +、去前导零、去尾点、去残缺指数）；保值的记法改动是 Info，丢弃残缺指数是 Warning", "sample": "{\"a\":1e}", "skipProse": false },
    { "code": "R012", "name": "ConvertLiteral", "severity": "warning", "action": "replace", "trigger": "字面量前缀补全、Python/JS 写法或 NaN/Infinity 转换", "sample": "{\"a\":None}", "skipProse": false },
    { "code": "R013", "name": "EscapeControl", "severity": "info", "action": "normalize", "trigger": "字符串内出现未转义的控制字符（码元 < 0x20）", "sample": "{\"a\":\"line\nbreak\"}", "skipProse": false },
    { "code": "R014", "name": "FixEscape", "severity": "warning", "action": "normalize", "trigger": "非法转义、残缺 \\u 序列或未配对的代理码元", "sample": "{\"a\":\"\\q\"}", "skipProse": false },
    { "code": "R015", "name": "MismatchedCloser", "severity": "info", "action": "replace", "trigger": "数组遇到 }，或对象遇到 ]", "sample": "{\"a\":1]", "skipProse": false },
    { "code": "R016", "name": "DropUnexpected", "severity": "warning", "action": "remove", "trigger": "当前状态无法识别的内容，或 KeepFirst 时根值之后的内容", "sample": "{\"a\":1} garbage", "skipProse": false },
    { "code": "R017", "name": "DropExtraCloser", "severity": "info", "action": "remove", "trigger": "根值结束后、栈空时出现多余的 } 或 ]", "sample": "{\"a\":1}}", "skipProse": false },
    { "code": "R018", "name": "MergeDuplicateKey", "severity": "info/warning", "action": "merge", "trigger": "对象中同一个键被赋值两次（合法 JSON 的语义歧义）", "sample": "{\"a\":1,\"a\":2}", "skipProse": false },
    { "code": "R019", "name": "ConcatStrings", "severity": "info", "action": "merge", "trigger": "相邻字符串用 + 拼接", "sample": "{\"a\":\"x\"+\"y\"}", "skipProse": false },
    { "code": "R020", "name": "DropEllipsis", "severity": "warning", "action": "remove", "trigger": "独立的 ... 裸词占位符", "sample": "{\"a\":...}", "skipProse": false },
    { "code": "R021", "name": "SkipProse", "severity": "info", "action": "remove", "trigger": "skip_prose=true 且第一个 { 或 [ 之前存在非空白文字", "sample": "Sure, here is the JSON you asked for:\n{\"a\":1}", "skipProse": true },
    { "code": "R022", "name": "NormalizeLiteral", "severity": "info", "action": "normalize", "trigger": "字面量只是 ASCII 大小写变体（True、FALSE、nUll）", "sample": "{\"a\":True}", "skipProse": false }
  ],
  "gatePresets": [
    { "id": "decl-truncated", "mode": "decl", "label": "截断的参数 → E010", "policy": "agent", "args": "{\"query\":\"MoonBit\",\"limit\":", "schema": "{!query:string,!limit:integer}" },
    { "id": "decl-whole", "mode": "decl", "label": "补齐的参数 → 放行", "policy": "agent", "args": "{\"query\":\"MoonBit\",\"limit\":10}", "schema": "{!query:string,!limit:integer}" },
    { "id": "decl-missing", "mode": "decl", "label": "缺必填成员", "policy": "agent", "args": "{\"query\":\"MoonBit\"}", "schema": "{!query:string,!limit:integer}" },
    { "id": "decl-wrongkind", "mode": "decl", "label": "类型不对：limit 是字符串", "policy": "agent", "args": "{\"query\":\"MoonBit\",\"limit\":\"ten\"}", "schema": "{!query:string,!limit:integer}" },
    { "id": "decl-constraint", "mode": "decl", "label": "值约束：limit ≥ 0", "policy": "agent", "args": "{\"limit\":-1}", "schema": "{!limit:integer(minimum:0)}" },
    { "id": "decl-ambiguous", "mode": "decl", "label": "相邻字符串 → E011", "policy": "agent", "args": "{\"words\":[\"colour\" \"color\"]}", "schema": "{!words:[string]}" },
    { "id": "decl-dup", "mode": "decl", "label": "重复键 → 语义歧义", "policy": "execution", "args": "{\"a\":1,\"a\":2}", "schema": "" },
    { "id": "json-truncated", "mode": "json", "label": "inputSchema：截断的金额", "policy": "agent", "args": "{\"amount\":100,\"currency\":\"USD\"", "schema": "{\n  \"type\": \"object\",\n  \"properties\": {\n    \"amount\": { \"type\": \"number\" },\n    \"currency\": { \"type\": \"string\" }\n  },\n  \"required\": [\"amount\"]\n}" },
    { "id": "json-whole", "mode": "json", "label": "inputSchema：完整参数", "policy": "agent", "args": "{\"amount\":100,\"currency\":\"USD\"}", "schema": "{\n  \"type\": \"object\",\n  \"properties\": {\n    \"amount\": { \"type\": \"number\" },\n    \"currency\": { \"type\": \"string\" }\n  },\n  \"required\": [\"amount\"]\n}" },
    { "id": "decl-schema-error", "mode": "decl", "label": "声明写错 → E070", "policy": "agent", "args": "{\"a\":1}", "schema": "{!query:string" },
    { "id": "json-ref", "mode": "json", "label": "不支持的 $ref → E070", "policy": "agent", "args": "{\"amount\":100}", "schema": "{ \"$ref\": \"#/$defs/Invoice\" }" }
  ],
  "streamScenarios": [
    { "id": "longtail", "label": "长尾参数：30% 就能停", "schema": "{!query:string,!limit:integer}", "text": "{\"query\":\"MoonBit\",\"limit\":10,\"note\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\"}" },
    { "id": "ambiguous", "label": "相邻字符串：E011 拒绝", "schema": "{!words:[string]}", "text": "{\"words\":[\"colour\" \"color\"]}" },
    { "id": "truncated", "label": "截断的字符串：E010 拒绝", "schema": "{!path:string}", "text": "{\"path\":\"/tmp/x" }
  ],
  "readinessScenarios": [
    { "id": "early", "label": "长尾参数（30% 定稿）", "schema": "{!query:string,!limit:integer}", "text": "{\"query\":\"MoonBit\",\"limit\":10,\"note\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\"}" },
    { "id": "small", "label": "短文档（只能等到结尾）", "schema": "{!query:string,!limit:integer}", "text": "{\"query\":\"MoonBit\",\"limit\":10}" },
    { "id": "reject", "label": "值约束拒绝（11.7% 就知道不行）", "schema": "{!limit:integer(minimum:0)}", "text": "{\"limit\":-1,\"tail\":\"yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy\"}" },
    { "id": "wrongkind", "label": "类型不对（13.3% 就知道不行）", "schema": "{!limit:integer}", "text": "{\"limit\":\"ten\",\"tail\":\"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz\"}" }
  ],
  "exitCodes": [
    { "code": "0", "meaning": "成功（可能有修复）" },
    { "code": "1", "meaning": "--check 发现需要修复" },
    { "code": "2", "meaning": "用法错误（含声明写错 E050/E070）" },
    { "code": "3", "meaning": "输入无效（E001/E002/E040/E060）" },
    { "code": "4", "meaning": "资源限制（E020/E021/E022）" },
    { "code": "5", "meaning": "严格模式违规 / 歧义 / 骨架不符（E010/E011/E070 计划内拒绝）" },
    { "code": "70", "meaning": "内部错误（E030）" }
  ],
  "errors": [
    { "code": "E001", "variant": "EmptyInput", "exit": 3, "summary": "输入为空或只有空白" },
    { "code": "E002", "variant": "NoJsonFound", "exit": 3, "summary": "没有任何可识别的 JSON 值" },
    { "code": "E010", "variant": "StrictViolation", "exit": 5, "summary": "修复超出 max_loss 或 strict 模式下的第一条记录" },
    { "code": "E011", "variant": "AmbiguousRepair", "exit": 5, "summary": "修复有第二种读法（reject_ambiguous）" },
    { "code": "E020", "variant": "DepthLimit", "exit": 4, "summary": "嵌套超过 max_depth" },
    { "code": "E021", "variant": "SizeLimit", "exit": 4, "summary": "输入超过 max_input_len" },
    { "code": "E022", "variant": "TokenLimit", "exit": 4, "summary": "单个 token 超过 max_token_len" },
    { "code": "E030", "variant": "InvalidState", "exit": 70, "summary": "调用顺序错误（feed/finish 生命周期）" },
    { "code": "E040", "variant": "InvalidUtf8", "exit": 3, "summary": "非法 UTF-8 或未完成的序列" },
    { "code": "E050", "variant": "InvalidOption", "exit": 2, "summary": "选项取值越界" },
    { "code": "E060", "variant": "InvalidEvent", "exit": 3, "summary": "provider 事件流无法识别" },
    { "code": "E070", "variant": "SchemaError", "exit": "2 / 5", "summary": "骨架声明写错（2）或计划内骨架/JSON Schema 不符（5）" }
  ],
  "cli": {
    "subcommands": [
      { "id": "repair", "label": "repair（默认动作）" },
      { "id": "explain", "label": "explain（完整分析）" },
      { "id": "readiness", "label": "readiness（字段就绪曲线）" },
      { "id": "llm", "label": "llm（provider 事件流）" },
      { "id": "serve", "label": "serve（长驻 stdio 协议）" },
      { "id": "mcp", "label": "mcp（MCP stdio server）" }
    ],
    "flags": [
      { "flag": "--strict", "cmds": ["repair", "explain"], "desc": "严格模式：需要修复就报错（退出码 5）" },
      { "flag": "--check", "cmds": ["repair"], "desc": "只检查不输出；需要修复时退出码 1" },
      { "flag": "--report", "cmds": ["repair"], "desc": "把修复记录写到标准错误" },
      { "flag": "--explain", "cmds": ["repair"], "desc": "逐条解释修复并打印精确度小结" },
      { "flag": "--json", "cmds": ["explain"], "desc": "与 explain 同用：打印机器可读的 JSON 计划（readiness 上无额外效果）" },
      { "flag": "--policy", "arg": "execution", "cmds": ["repair", "explain", "readiness", "serve"], "desc": "安全档位：permissive/interactive/execution/agent/strict" },
      { "flag": "--schema", "arg": "{!query:string,!limit:integer}", "cmds": ["repair", "explain", "readiness"], "desc": "骨架声明，检查必填成员、类型与值约束" },
      { "flag": "--skip-prose", "cmds": ["repair", "explain", "llm"], "desc": "跳过 JSON 之前的说明文字" },
      { "flag": "--for-execution", "cmds": ["repair", "explain"], "desc": "执行档：max_loss cosmetic + reject_ambiguous" },
      { "flag": "--reject-ambiguous", "cmds": ["repair", "explain"], "desc": "拒绝有第二种读法的修复，报 E011" },
      { "flag": "--retry-hint", "cmds": ["repair", "explain"], "desc": "拒绝时打印可直接回灌模型的提示" },
      { "flag": "--indent", "arg": "2", "cmds": ["repair"], "desc": "输出缩进空格数，默认紧凑输出" },
      { "flag": "--multi-root", "arg": "array", "cmds": ["repair"], "desc": "多个根值：first/array/error" },
      { "flag": "--chunk", "arg": "64", "cmds": ["repair", "explain"], "desc": "分块喂入：每次喂 N 个码元（≤1048576），验证流式路径；与 --batch 同用时按 N 字节切每条输入" },
      { "flag": "--batch", "cmds": ["repair"], "desc": "逐行读 {id,input} JSON，逐行输出结果" },
      { "flag": "--step", "arg": "8", "cmds": ["readiness"], "desc": "每 N 个码元观察一次" },
      { "flag": "--max-loss", "arg": "cosmetic", "cmds": ["repair", "explain"], "desc": "精确度上限：exact、cosmetic 或 lossy；超出即拒绝（退出码 5）" },
      { "flag": "--max-input-len", "arg": "1048576", "cmds": ["repair", "explain"], "desc": "最多接受多少码元，超过报 E021（默认 67108864）" },
      { "flag": "--max-depth", "arg": "64", "cmds": ["repair", "explain"], "desc": "容器最大嵌套深度，超过报 E020（默认 512）" },
      { "flag": "--max-token-len", "arg": "65536", "cmds": ["repair", "explain"], "desc": "单个 token 的最大码元数，超过报 E022（默认 16777216）" },
      { "flag": "--max-repairs", "arg": "10000", "cmds": ["repair", "explain"], "desc": "最多记录多少条修复记录（默认 10000）" },
      { "flag": "--max-prose-buffer", "arg": "65536", "cmds": ["repair", "explain"], "desc": "跳过前言时最多缓存多少码元供结束回放（默认 65536）" },
      { "flag": "--quote-lookahead", "cmds": ["repair", "explain"], "desc": "启用引号歧义前瞻" },
      { "flag": "--with-text", "cmds": ["explain"], "desc": "与 explain --json 同用时在计划里带上修复后的全文" },
      { "flag": "--text", "cmds": ["llm"], "desc": "读取文本增量（delta.content / text_delta）而不是工具调用参数" },
      { "flag": "--print-config", "cmds": ["mcp"], "desc": "打印客户端配置后退出；客户端用等号指定：--print-config=claude、cursor、vscode、codex、windsurf、zed、json（默认 json）" },
      { "flag": "--provider", "arg": "anthropic", "cmds": ["llm"], "desc": "anthropic（默认）或 openai" },
      { "flag": "--sse", "cmds": ["llm"], "desc": "输入是 SSE 文本" },
      { "flag": "--follow", "cmds": ["llm"], "desc": "每次增量都输出一行" }
    ]
  },
  "surfaces": [
    {
      "title": "MCP · 模型主动调用",
      "tag": "liwenjson mcp",
      "cmd": "claude mcp add liwenjson -- liwenjson mcp",
      "note": "模型客户端可通过 stdio 调用四个只读工具，liwenjson_gate 默认使用 agent。"
    },
    {
      "title": "stdio 协议 · 宿主应用",
      "tag": "liwenjson serve",
      "cmd": "liwenjson serve",
      "note": "宿主启动常驻进程，每行收发一条 JSON 消息，支持流式与批量调用。"
    },
    {
      "title": "npm · Node / TypeScript",
      "tag": "liwenjson",
      "cmd": "npm install liwenjson",
      "note": "在 Node.js 或 TypeScript 进程内调用 gate。MCP 启动器需要可用的原生引擎。"
    },
    {
      "title": "pip · Python",
      "tag": "liwenjson",
      "cmd": "pip install liwenjson",
      "note": "Python 客户端复用 liwenjson serve 进程，wheel 提供原生引擎和 MCP、HTTP 入口。"
    },
    {
      "title": "HTTP · n8n / Dify / Coze",
      "tag": "liwenjson-http",
      "cmd": "liwenjson-http --port 8080",
      "note": "供使用 HTTP 的工作流或网关调用，随 Python 包一起提供。"
    },
    {
      "title": "MoonBit 库 · 进程内",
      "tag": "moon add zhanshishan/liwenjson",
      "cmd": "moon add zhanshishan/liwenjson",
      "note": "在 MoonBit 宿主内直接调用 PartialParser 或 analyze。"
    }
  ]
};
