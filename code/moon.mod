// LIWENJSON — the execution gate for LLM output, as a local MCP server and a library.
// Module manifest for the MoonBit toolchain.
name = "zhanshishan/liwenjson"

version = "1.5.4"

readme = "README.md"

repository = "https://github.com/wenhuang2333/LIWENJSON"

license = "Apache-2.0"

keywords = [
  "json",
  "repair",
  "streaming",
  "llm",
  "mcp",
  "execution-gate",
  "parser",
]

description = "The execution gate for LLM output: local MCP server, streaming JSON repair and partial parsing in pure MoonBit"

preferred_target = "wasm"

import {
  "moonbitlang/async@0.22.5",
  "moonbitstack/moonmcp@0.2.2",
}
