# Integrating LIWENJSON into an agent

LIWENJSON is the execution gate for LLM output. There are two sides to
integrate with, and the right one depends on *where* in the loop you need the
gate. The distinction that matters:

- **MCP** is a tool the *model* can call. It is the widest discovery surface
  (Claude Code, Cursor, Cline, Windsurf, VS Code, Codex CLI, Zed, …) and needs
  no code, but the model decides when to use it.
- **`serve` / the language packages** are for the *host*: the application that
  receives a tool call and is about to execute it. This is where the guarantee
  is strongest, because the gate runs whether or not the model remembered to
  ask.

Both exist; use both. The MCP deployment guide — install paths, per-client
config, the privacy model, troubleshooting — is [MCP.md](MCP.md).

| Where you are | Use | Why |
| --- | --- | --- |
| Claude Code / Cursor / Cline / Windsurf / VS Code / Codex CLI / Zed | `liwenjson mcp` | one stdio server, no code change |
| Python application or agent SDK | `liwenjson` (pip), `import liwenjson`, `Client` | one long-lived process, full decision object |
| Node / TypeScript application | `liwenjson` (npm) | same engine as the browser bundle |
| LangChain / LlamaIndex output parsing | Python `Client` in a parser | repairs before the framework parses |
| Vercel AI SDK / raw provider stream | npm `analyze`, or `llm.*` over `serve` | gate the raw argument text |
| n8n / Dify / Coze / a gateway | `liwenjson-http` | one POST per call, stateless |
| Browser | npm package or `static/demo/liwenjson.js` | same engine, no server |
| MoonBit | `moon add zhanshishan/liwenjson` | in-process library |

The MCP server, the `serve` protocol, the npm package, the pip package, the
HTTP facade, and the browser bundle are all wrappers over the same engine. They
do not reimplement parsing or repair. The npm and Python wrappers additionally
refuse execution when their host numeric representation would change the exact
JSON value; string-returning repair still preserves the original number text.
Raw `serve` and MCP hosts must preserve numeric text themselves.

## The one pattern to remember

Everything below is a variation of this:

```python
plan = jm.analyze(
    original_text,
    profile="agent",
    schema_json=TRUSTED_TOOLS[tool_name]["inputSchema"],
    with_text=True,
)
if not plan["executable"]:
    if (plan.get("refusal") or {}).get("auto_retry", False):
        return retry_with(plan["retry"]["prompt"])
    return refuse(plan["retry"]["prompt"])
if not authorize(tool_name, plan["value"]):
    return refuse_host("business authorization denied")
if dispatch_text != plan["text"]:
    return refuse_host("dispatch arguments differ from the checked value")
execute(tool_name, plan["text"])
```

`TRUSTED_TOOLS` is a host-owned registry, not model output. `original_text` is
the model's argument text before host re-serialization; `dispatch_text` is the
payload the host will actually pass to the tool. `profile="agent"` refuses a
lossy or ambiguous repair. The example binds text exactly; an API that dispatches
a typed object must instead prove lossless structural equality with the checked
value and must not let host number conversion change it.

`liwenjson mcp`'s gate tool applies the same JSON/Schema rule with the same
default: the model or the client calls `liwenjson_gate` with the raw argument
text, reads `executable`, and sends `retry.prompt` back when it is false.
Automatic retries are only appropriate when `refusal.auto_retry` is true;
schema/intent conflicts, unsupported declarations and host-number conversion
refusals require the host to stop or seek review.

## The dispatch contract

`executable: true` is necessary but not sufficient. It means the JSON/Schema
policy passed; `business_authorized` is always `false`. A complete integration
must preserve all of these links:

1. **Trusted declaration.** Obtain the Schema from a registered tool definition
   or another host-controlled source, never from the model's current output.
   The DSH plugin prefers a per-call host Schema, then the session request-header
   snapshot, then the scoped tool registry. Missing required Schema is denied by
   default. `E070` / unsupported Schema is a host configuration failure: fix the
   declaration; do not auto-retry the model.
2. **Judge the original input.** Gate the raw argument text before typed parsing
   or canonicalization. This is what exposes truncation, duplicate keys and
   precision changes. A host that only gates an already-rounded object cannot
   prove what the model emitted.
3. **Make fallback explicit.** DSH defaults to `original-first`; if the recorded
   original is missing, canonicalization is allowed only by configuration and is
   logged as `arguments:canonicalized`, not presented as original evidence.
   `original-only` never falls back: missing original text is an independent
   `original_missing` rejection, even if the host's parsed arguments look valid.
   `allow-unverified` and `shadow` can deliberately weaken enforcement; their
   outcomes are not verified dispatch evidence.
4. **Require finality.** For `watch.*`, stop on `root_ready` if desired, then call
   `watch.finish`; require the final profile result and `verdict.ok`, and check
   `ready_standing`. If `conflict` is true, re-adjudicate the final text with the
   requested duplicate-key policy. For provider streams, require
   `end == "complete"` as well as `executable: true`; `max_tokens`, interrupted,
   refused, unknown and ambiguous calls are not dispatchable. Finality still
   does not authorize the business action.
5. **Bind what was checked to what will run.** After host approval and immediately
   before dispatch, compare the actual invocation arguments with the checked
   value (or require exact equality with the checked text). DSH `enforce` does
   this in `ctx.tools.guard()` using `node:util.isDeepStrictEqual` against
   `plan.value`; a string payload is parsed first. Missing, unreadable or
   different dispatch arguments fail closed. No mutation is allowed between the
   gate, authorization and invocation: original input, gate output and actual
   call arguments must describe the same value.
6. **Cover representation edge cases.** Large integers must survive host
   conversion: `9007199254740993` rounded to `9007199254740992` is a different
   value and must be refused. The npm/Python wrappers reject executable host
   values that cannot preserve the engine's JSON; raw `serve`/MCP hosts must
   preserve numeric text or perform their own exact binding. A no-argument call
   is not silently valid JSON: under `original-only`, an empty recorded argument
   string is refused; non-original-only modes may explicitly canonicalize DSH's
   empty call to `{}`, which must still pass the trusted Schema and bind to the
   actual empty dispatch arguments.
7. **Enforce at a mandatory host point.** MCP alone is advisory. Use a host SDK,
   middleware or a mandatory hook/guard that the model cannot route around, and
   keep business authorization as a separate policy decision.

The runnable middleware example is
[`examples/moonmcp_middleware/main.mbt`](../examples/moonmcp_middleware/main.mbt).
It uses pinned `moonbitstack/moonmcp@0.2.2` and `Server::use_layer` to run a
trusted declaration registry, host authorization and canonicalized-object
adjudication before the actual tool handler. The handler recomputes canonical
JSON and compares it with the checked text before entering the body; a mismatch
fails closed.

The stdio probe records normal, Schema-conflict, no-argument and
missing-declaration calls; the isolated demo also records host denial. Tool-body
counts are `1` for normal and no-argument calls, and `0` for Schema conflict,
host denial and missing declaration ([machine-readable report](EVAL_MOONMCP.json)).

**Evidence boundary:** moonmcp 0.2.2 exposes parsed canonical arguments, not raw
provider text, duplicate-key history, provider terminal state or a request-ID
context channel. This pilot is therefore **sequential only**: its shared checked
value is not a concurrency-safe per-call binding mechanism. A production host
must supply those missing channels or use an integration that does.

## Making the gate mandatory

This is the distinction that decides whether you have a gate or a suggestion:

| You wired up | The gate runs when | Is it a gate? |
| --- | --- | --- |
| `liwenjson mcp` only | the model chooses to call `liwenjson_gate` | **no — advisory** |
| a `PreToolUse` hook, or `gate()` in the host SDK | every matching tool call, before execution | **yes** |

Plain MCP is **advisory**: `liwenjson_gate` is one tool among many, the model can
skip it, and nothing in the protocol makes the host check the answer. A model
that never calls the gate is not violating anything — it is doing what an
optional tool allows. Every MCP client has this property; it is not specific to
LIWENJSON.

If the requirement is "no tool call executes without passing the gate", the check
has to live on the **host** side, at a point the model cannot route around.
Below are the two shapes that work.

### Claude Code `PreToolUse` hook

The wiring below is shipped and installable:

```sh
bash code/tests/install_gate_hook.sh /path/to/project
```

It copies the hook, writes the declarations file, adds the `PreToolUse` entry to
`.claude/settings.json` (keeping whatever was there), and points
`env.LIWENJSON_BIN` at the binary. The exact wiring it installs is the one
recorded in `code/tests/claude-e2e/`, and `code/tests/hook_replay.py` replays the
recorded `PreToolUse` payloads through it — including the branch where the gate
binary is missing, which must block.


Claude Code fires `PreToolUse` after it has built a tool call and before it
executes it. The hook receives the call as JSON on stdin and can return
`permissionDecision: "deny"` to block it, with a reason the model reads. That is
exactly the shape of an execution gate.

The exchange, end to end:

```text
Claude builds a tool call
      │
      ▼
PreToolUse hook ──► liwenjson explain --policy agent --json
      │                       │
      │                       └─ exit 0 → executable, exit 5 → refused
      ▼
{"permissionDecision":"deny",      ┌── no decision (exit 0, no JSON):
 "permissionDecisionReason": …}    │   the tool call proceeds normally
      │                            ▼
      ▼                       tool executes
tool call blocked; Claude reads
retry.prompt as the tool result
```

Configuration, in `.claude/settings.json` (project scope; use
`~/.claude/settings.json` for every project):

```json
{
  "env": { "LIWENJSON_BIN": "/usr/local/bin/liwenjson" },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "mcp__orders__.*",
        "hooks": [
          {
            "type": "command",
            "command": "\"${CLAUDE_PROJECT_DIR}/.claude/hooks/liwenjson-gate.sh\"",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
```

`env.LIWENJSON_BIN` is not decoration: a hook process inherits almost no
`PATH`, so a bare `liwenjson` is `exit 127` — a hook error, which Claude Code
reports and then ignores, so the tool runs.

The `command` value carries **literal double quotes** around the path. Claude
Code passes the string to `/bin/sh`; a project directory containing a space
would otherwise be split, the hook would exit 127, and the tool would run
ungated. The installer writes this form and `code/tests/hook_replay.py` runs
the recorded command through `/bin/sh` under a directory whose name contains a
space, so the wiring cannot regress silently.

`matcher` is a tool-name filter. `mcp__orders__.*` matches every tool from an MCP
server named `orders`; `Bash|Edit|Write` matches built-in tools by exact name.
Omitting `matcher` runs the hook on every tool call.

The script reads the call from stdin, looks the tool's declaration up in a file
you keep next to it, and asks the gate:

```bash
#!/bin/bash
# .claude/hooks/liwenjson-gate.sh — route a tool call through the execution gate.
set -u
input=$(cat)
tool=$(printf '%s' "$input" | jq -r '.tool_name // empty')
# `tool_input` is the arguments object in the hook payload. It is unwrapped
# when it arrives as a JSON *string* instead, because a quoted string fed to
# the gate is a document whose root is a string, and it would be refused for
# the wrong reason -- a mismatch that looks like a gate decision but is a
# shape mismatch in the hook.
tool_input=$(printf '%s' "$input" |
  jq -c '.tool_input // empty | if type == "string" then (fromjson? // .) else . end')

# The declarations this project gates, keyed by the tool name the hook sees.
# A tool that is not listed is not gated: start narrow, widen deliberately.
declarations="${CLAUDE_PROJECT_DIR:-.}/.claude/liwenjson-schemas.json"
[ -f "$declarations" ] || exit 0
decl=$(jq -r --arg t "$tool" '.[$t] // empty' "$declarations")
[ -n "$decl" ] || exit 0

# A hook inherits almost no PATH, so a bare `liwenjson` is usually exit 127 --
# and the call then runs, because a 127 is just another hook error. Name the
# binary, in the hook's `env` (see the settings example) or here.
gate="${LIWENJSON_BIN:-liwenjson}"
if [ ! -x "$gate" ] && ! command -v "$gate" >/dev/null 2>&1; then
  echo "liwenjson gate: \"$gate\" is not executable; refusing to run $tool" >&2
  exit 2
fi
plan=$(printf '%s' "$tool_input" | "$gate" explain \
  --policy agent --schema "$decl" --json 2>/dev/null)
status=$?

# 5 is the CLI's documented refusal for model arguments (E010/E011). 0 means
# executable. Anything else is a gate failure or a host declaration error
# (for example E070, normally exit 2), and must block rather than retry the model.
#
# **Exit 2, not 1.** Claude Code treats exit 1 as "the hook errored": it shows
# the error and then runs the tool anyway. Exit 2 is the one that blocks. This
# was found by running the gate in a real session -- the first version of this
# recipe exited 1, and `touch pwned.txt` was created by a hook that had just
# failed to find its binary.
case "$status" in
  0) exit 0 ;;                       # no decision: normal permission flow
  5) ;;
  *)
    echo "liwenjson gate failed (exit $status); refusing to run $tool" >&2
    exit 2
    ;;
esac

prompt=$(printf '%s' "$plan" | jq -r '.retry.prompt // "arguments refused"')
jq -n --arg p "$prompt" '{
  hookSpecificOutput: {
    hookEventName: "PreToolUse",
    permissionDecision: "deny",
    permissionDecisionReason: $p
  }
}'
exit 0
```

This recipe provides a mandatory pre-execution check and fail-closed hook error
handling. It is **not by itself a raw-byte preservation or final dispatch-binding
guarantee**: `jq` parses and re-serializes `.tool_input`, and a hook approval does
not prove that the arguments remain unchanged before the tool runs. If those
properties are in scope, use the DSH `ctx.tools.guard()` enforcement path or host
middleware that captures the original text and binds the actual dispatch
payload as described in [The dispatch contract](#the-dispatch-contract).

And `.claude/liwenjson-schemas.json`, mapping tool name → declaration. The
declaration is the library's skeleton language; a JSON Schema subset also works
via `schema_json` in the SDK path, but the CLI flag `--schema` takes the DSL:

```json
{
  "mcp__orders__create": "{!amount:integer,!currency:string}"
}
```

Make the script executable (`chmod +x .claude/hooks/liwenjson-gate.sh`) and
install `jq`. Three behaviours worth knowing:

- **Denial carries the retry prompt.** `permissionDecisionReason` is shown to
  Claude, so the refusal reaches the model in the same wording the MCP tool
  would have used. The model can re-emit and the call passes the next time.
- **A tool with no declaration is not gated.** `liwenjson explain` without
  `--schema` still checks syntax and exactness, but it cannot check a schema it
  was not given. Listing a tool is a deliberate act.
- **Fail closed on a broken hook — with `exit 2`.** A non-zero exit that is not
  `5` prints to stderr and exits `2`, which blocks the call. `exit 1` does
  **not** block: Claude Code shows "hook error" and then runs the tool, which is
  fail-open wearing an error message. The "gate binary missing" branch is in the
  script for the same reason and takes the same exit code.

> **Historical evidence (real client session, 2026-11-08).** Claude Code
> 2.1.145 with this hook installed:
>
> * ran `touch pwned.txt` — the hook denied it, the refusal reached the model,
>   and **the file was never created**;
> * ran `echo read-only-ok`, which is the one command the declaration admits —
>   the hook allowed it and the command ran;
> * called the gate tool and reported
>   `decision: invalid, executable: false`. The recording preserves the
>   pre-rename tool name.
>
> The wiring, the declarations and both sessions are in `code/tests/claude-e2e/`
> (with a README), and `code/tests/hook_replay.py` replays the recorded
> `PreToolUse` payloads through the installed script — including the
> "gate binary missing" branch, which must exit 2 — so the wiring cannot rot
> between recordings. What the session changed in this recipe: **exit 1 does
> not block** (it ran the tool), and the binary must be named in `env`.
>
> This is a historical recording of the hook wiring, not validation of the
> current 1.5.4 working-tree increment, DSH plugin 0.2.1, a real provider stream,
> or fixed-tag Windows/macOS release artifacts. The `mcp__interjson__interjson_gate`
> name is preserved because the recording used the pre-rename build; the current
> name is `mcp__liwenjson__liwenjson_gate`.

### Host SDK: `gate(args) -> authorized, bound dispatch`

Whatever the SDK, the insertion point is the same — the function that turns a
model's tool call into an execution. The exception names and `authorize()` below
are host code; the LIWENJSON package supplies the plan, not business policy.

```python
from liwenjson import Client

GATE = Client()   # one long-lived engine process for the session
TRUSTED_TOOLS = load_registered_tools()  # host-owned, never model output

def gate(tool_name: str, original_text: str, dispatch_text: str) -> str:
    spec = TRUSTED_TOOLS[tool_name]
    plan = GATE.analyze(
        original_text,
        profile="agent",
        schema_json=spec["inputSchema"],
        with_text=True,
    )
    if not plan["executable"]:
        raise ToolArgumentsRefused(plan["retry"]["prompt"])
    if not authorize(tool_name, plan["value"]):
        raise HostDenied("business authorization denied")
    if dispatch_text != plan["text"]:
        raise HostDenied("dispatch arguments differ from the checked value")
    return plan["text"]  # dispatch exactly the text that passed the gate

# In the tool-call handler, before anything runs:
args_text = gate(call.name, call.arguments_text, call.dispatch_text)
execute(call.name, args_text)
```

The same shape in Node:

```js
import { analyze } from "liwenjson";

const TRUSTED_TOOLS = loadRegisteredTools(); // host-owned registry

function gate(toolName, originalText, dispatchText) {
  const spec = TRUSTED_TOOLS[toolName];
  const plan = analyze(originalText, {
    profile: "agent",
    schemaJson: spec.inputSchema,
    withText: true,
  });
  if (!plan.executable) throw new ToolArgumentsRefused(plan.retry.prompt);
  if (!authorize(toolName, plan.value)) throw new HostDenied("business authorization denied");
  if (dispatchText !== plan.text) throw new HostDenied("dispatch arguments differ from the checked value");
  return plan.text;
}
```

For a typed dispatch API, replace the text comparison with an exact structural
comparison against the actual arguments and require lossless host-number
representation. Do not authorize one value and then invoke the tool with
another. These host-side properties are stronger than MCP alone: the gate runs
before execution on a model-independent path, sees the raw argument text, and
turns refusals, authorization failures and binding failures into explicit host
decisions.

## MCP

`liwenjson mcp` is a local MCP server over stdio (JSON-RPC 2.0): no socket, no
network, no API key. The binary under the alias `liwenjson-mcp` starts the same
server with no arguments. It implements `initialize`, `tools/list`, `tools/call`
and `ping`, and exposes four read-only tools — `liwenjson_gate` (**the gate**;
`decision`, `exactness`, ambiguity, schema, retry hint, defaults to the `agent`
profile), `liwenjson_repair`, `liwenjson_validate` and `liwenjson_readiness`.
`content[0].text` is a summary and `structuredContent` is the payload; a tool
failure carries `isError: true` and no `structuredContent`. The tools, their
`outputSchema` fields, the protocol revisions and the JSON-RPC error codes are
in [MCP.md](MCP.md) — this section only covers wiring.

With the binary on `PATH`:

```json
{
  "mcpServers": {
    "liwenjson": { "command": "liwenjson", "args": ["mcp"] }
  }
}
```

Installed with pip, the console script resolves the engine itself (`pip
install` alone does not provide it; the binary must be on `PATH` or named by
`LIWENJSON_BIN`):

```json
{
  "mcpServers": {
    "liwenjson": { "command": "liwenjson-mcp" }
  }
}
```

Installed from npm, `liwenjson-mcp` is the package's bin; it spawns the
resolved native binary with `mcp`. **The npm package is the JS engine; the MCP
server still needs the native binary**, so build one
(`moon build cmd/liwenjson --target native --release`) or set `LIWENJSON_BIN`
as well. The server writes JSON-RPC to stdout and nothing else;
diagnostics go to stderr.

Print the right snippet for your client instead of transcribing it:

```sh
liwenjson mcp --print-config=claude    # claude mcp add liwenjson -- liwenjson mcp
liwenjson mcp --print-config=cursor    # mcpServers JSON (also Cline, Windsurf)
liwenjson mcp --print-config=vscode
liwenjson mcp --print-config=codex
liwenjson mcp --print-config=zed
liwenjson mcp --print-config=json      # generic
```

Version negotiation, the 8 MiB request-line cap, the security model, and
troubleshooting are in [MCP.md](MCP.md).

## Python

> Registry names: the npm package and the PyPI distribution are both
> **`liwenjson`** — the bare name, no suffix, and the same name on both
> registries and as the Python import. `1.5.2` is the first release published
> under it; everything up to `1.5.1` was published as `interjson-moonbit`.

```bash
pip install liwenjson        # no dependencies; the wheel carries the engine
liwenjson-mcp --version              # the MCP console script
```

Keep one client for the session; each `Client` is one `liwenjson serve` process.

```python
from liwenjson import Client

with Client() as jm:
    plan = jm.analyze(text, profile="agent", schema_json=tool["inputSchema"])
```

The package installs three console scripts: `liwenjson` (the native CLI),
`liwenjson-mcp` (the MCP launcher, see [MCP.md](MCP.md)) and `liwenjson-http`
(below). Generated MCP configs can therefore run in a pip-only environment.

A LangChain output parser is a thin wrapper:

```python
from langchain_core.output_parsers import BaseOutputParser
from liwenjson import Client

class LIWENJSONParser(BaseOutputParser[dict]):
    def __init__(self, schema_json: dict | None = None):
        self._jm = Client()
        self._schema = schema_json

    def parse(self, text: str) -> dict:
        plan = self._jm.analyze(text, profile="agent", schema_json=self._schema)
        if not plan["executable"]:
            raise ValueError(plan["retry"]["prompt"])
        return plan["value"]
```

This is a parse/transform boundary, not an authorization or dispatch boundary.
If the returned value will cause a side effect, pass the original text through
the full dispatch contract instead of treating `plan["value"]` as permission.

The same shape works for an LlamaIndex output parser, an OpenAI Agents SDK
guardrail, or a Claude Agent SDK hook: call `analyze`, and on
`executable == false` hand `plan["retry"]["prompt"]` back to the model. For
SDKs that hand you typed arguments rather than raw text, the useful insertion
point is the provider stream (`llm_open`/`llm_feed`/`llm_close`), not the typed
call.

## Node / TypeScript

```bash
npm install liwenjson
```

```js
import { analyze, repair } from "liwenjson";

const plan = analyze(rawArguments, {
  profile: "agent",
  schemaJson: tool.inputSchema,
});
if (!plan.executable) {
  throw new Error(plan.retry.prompt);
}
// Continue with host authorization and exact dispatch binding. `executable`
// alone is not permission to invoke the tool; see "The dispatch contract".
```

This is framework-agnostic: call it in the `onToolCall`/stream handler before
executing, whatever the SDK is. The package also exports `repair`,
`repairResult`, `report`, `snapshot` and `live` (one frame of the streaming
view for a UI), and its `liwenjson-mcp` bin starts the MCP server once the
native engine is installed.

## HTTP

```bash
liwenjson-http --port 8080
```

| Route | Body |
| --- | --- |
| `POST /analyze` | `{"text": "...", "profile": "agent", "schema_json": {…}}` |
| `POST /repair` | `{"text": "...", "profile": "execution"}` |
| `POST /validate` | `{"text": "...", "schema": "{!query:string}"}` |
| `POST /readiness` | `{"text": "...", "schema_json": {…}}` |
| `GET /healthz` | — |

Responses are `{"ok":true,"result":{…}}` or `{"ok":false,"error":{…}}` with a
4xx status for a structured refusal. CORS is open, so a browser page can call
it directly. Each request uses a fresh engine process, so one bad input cannot
poison the next call; for throughput, use the Python `Client` or the npm
package instead.

n8n/Dify/Coze: an HTTP Request node with `POST http://127.0.0.1:8080/analyze`
and the JSON body above.

## Streaming

For token-by-token work, the protocol has two stream families:

```python
with Client() as jm:
    jm.watch_start(profile="agent", schema_json=tool["inputSchema"])
    for chunk in model_stream:
        frame = jm.watch_feed(chunk)
        for event in frame["events"]:
            if event["kind"] == "root_ready":
                stop_generation()          # provisional: finish and re-check
    final = jm.watch_finish()
    if not final["verdict"]["ok"] or not final["ready_standing"]:
        refuse("final value does not satisfy the declaration")
    if final["conflict"]:
        # This minimal integration fails closed. A host supporting other
        # duplicate policies must replay the final text with that policy.
        refuse("duplicate key requires final-policy re-adjudication")
    dispatch_only_if_authorized_and_bound(tool["name"], final["final"]["text"])
```

```python
with Client() as jm:
    jm.llm_open("anthropic")
    for event in provider_events:          # already-extracted payloads
        frame = jm.llm_feed(event)
        for call in frame["calls"]:
            render(call["name"], call["value"], call["done"])  # display only
    closed = jm.llm_close()
    for call in closed["calls"]:
        if call["end"] != "complete" or not call["executable"]:
            refuse("provider call did not complete with a non-lossy value")
        # Not a dispatch: llm.* does not accept a Schema and its wire view
        # exposes a host value, not the original argument text. Retain the
        # original provider argument bytes, run the trusted-Schema gate, then
        # authorize and bind the actual invocation before dispatch.
```

`llm.*` understands Anthropic `input_json_delta` and OpenAI-compatible
`tool_calls` fragments, so a host does not reimplement provider parsing to get
a streaming completeness/JSON gate. It does not replace the trusted-Schema,
business-authorization or dispatch-binding steps.

## Choosing a profile

| Profile | Use |
| --- | --- |
| `permissive` | display, logging, best-effort repair |
| `interactive` | a human is about to look at the result |
| `execution` | tool arguments that will run: refuses lossy and ambiguous |
| `agent` | the same, tuned for a model in the loop; the MCP gate's default |
| `strict` | any repair at all is a failure |

The default in the library is permissive, because a display channel should show
what it can. **An integration that executes must pass `profile="agent"` or
`"execution"` explicitly.** A wrapper that defaults to permissive turns the
gate into a suggestion. The one exception is designed in: the MCP gate defaults
to `agent`, so a client that never sets a profile still gets a refusal instead
of a guess.

## Verifying the integration

The protocol is pinned by an executable corpus:

```bash
python3 code/tests/conformance/run_conformance.py --cli <liwenjson>
```

It covers `serve` and `mcp` (19 groups in total, including the MCP handshake,
notification handling, and the four tools). If your wrapper produces a
different decision than `serve` does, the wrapper is wrong.
`code/docs/CONFORMANCE.md` explains the case format and how to add one.

### Dispatch adjudication (local synthetic evidence)

The dispatch contract is exercised by these local artifacts:

- [`code/tests/adjudication/cases.jsonl`](../tests/adjudication/cases.jsonl) —
  39 cases covering duplicates, no-argument calls, large integers, missing
  originals, canonicalized fallback, dispatch mismatch, host denial,
  provider finality, readiness revocation, unsupported Schema and
  anchored/unanchored `pattern`;
- [`code/tests/adjudication/demo.mjs`](../tests/adjudication/demo.mjs) — four
  side-effect-free synthetic scenes;
- [`code/examples/moonmcp_middleware/main.mbt`](../examples/moonmcp_middleware/main.mbt) —
  runnable trusted-Schema, authorization and exact-text binding example;
- [`code/docs/EVAL_ADJUDICATION.json`](EVAL_ADJUDICATION.json) — generated local
  report for engine 1.5.4 and plugin candidate 0.2.1.

The report records 39/39 passing cases, zero gate/serve/dispatch false passes or
false rejects, and one expected cross-entry difference. Its baseline is the clean
increment commit `92f057d976dd58ba45dcbec4b8ba364e18d04526`, not the public `v1.5.4` tag.
The harness uses a fake DSH context and a synthetic dispatch counter, with no
network or model provider. Provider terminal states and `root_ready` revocation
are deterministic fixtures, not recordings of real provider frames; it does not
validate a real DSH process or fixed-tag release installation. A separate local macOS
record is not a Windows or CI run; see
[PROTOCOL.md](PROTOCOL.md#fixed-tag-installed-release-verification). The public
plugin version is 0.2.0; local 0.2.1 is an unpublished candidate aligned to
LIWENJSON 1.5.4.
