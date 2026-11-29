// moon run examples/moonmcp_middleware --target native --release
// moon run examples/moonmcp_middleware --target native --release -- --stdio

///|
struct Timings {
  mut extract_declaration_ms : Double?
  mut gate_ms : Double?
  mut auth_ms : Double?
  mut pre_next_binding_ms : Double?
  mut dispatch_ms : Double?
  mut handler_binding_ms : Double?
  mut body_ms : Double?
  mut post_next_binding_ms : Double?
}

///|
fn Timings::new() -> Timings {
  {
    extract_declaration_ms: None,
    gate_ms: None,
    auth_ms: None,
    pre_next_binding_ms: None,
    dispatch_ms: None,
    handler_binding_ms: None,
    body_ms: None,
    post_next_binding_ms: None,
  }
}

///|
fn optional_ms(value : Double?) -> Json {
  match value {
    Some(value) => Json::number(value)
    None => Json::null()
  }
}

///|
fn Timings::to_json(self : Timings) -> Json {
  {
    "extractDeclarationMs": optional_ms(self.extract_declaration_ms),
    "gateMs": optional_ms(self.gate_ms),
    "authMs": optional_ms(self.auth_ms),
    "preNextBindingMs": optional_ms(self.pre_next_binding_ms),
    "dispatchMs": optional_ms(self.dispatch_ms),
    "handlerBindingMs": optional_ms(self.handler_binding_ms),
    "bodyMs": optional_ms(self.body_ms),
    "postNextBindingMs": optional_ms(self.post_next_binding_ms),
  }
}

///|
fn elapsed_ms(start : UInt64) -> Double {
  @env.now().to_double() - start.to_double()
}

///|
// The handler records per-call dispatch; cumulative counters are not evidence.
struct CallState {
  mut dispatched : Bool
  timings : Timings
}

///|
fn CallState::new() -> CallState {
  { dispatched: false, timings: Timings::new(), }
}

///|
struct Harness {
  authorized : Bool
  mut checked : String
  mut forwarded : Int32
  mut refused : Int32
  mut bodies : Int32
  mut binding_failures : Int32
  mut active_call : Ref[CallState]?
}

///|
fn canonical(value : Json) -> String {
  match value {
    Object(fields) => {
      let keys : Array[String] = fields.keys().collect()
      keys.sort()
      let written = keys.map(key => {
        Json::string(key).stringify() + ":" + canonical(fields[key])
      })
      "{" + written.join(",") + "}"
    }
    Array(items) => "[" + items.map(canonical).join(",") + "]"
    _ => value.stringify()
  }
}

///|
fn parse_declaration(text : String) -> @liwenjson.Schema? {
  let schema = @liwenjson.Schema::parse(text) catch { _ => return None }
  Some(schema)
}

///|
fn declaration(name : String) -> @liwenjson.Schema? {
  match name {
    "query_demo" => parse_declaration("{query:string,limit:integer}")
    "ping" => parse_declaration("{}")
    _ => None
  }
}

///|
fn checked_call(call : @layers.Call) -> (String, String, String)? {
  let parsed = @liwenjson.parse(
    call.fingerprint(),
    options=@liwenjson.Options::strict(),
  ) catch {
    _ => return None
  }
  guard parsed.value is Array(parts) && parts.length() == 3 else { return None }
  guard parts[0] is String(operation) &&
    parts[1] is String(name) &&
    parts[2] is String(raw) else {
    return None
  }
  Some((operation, name, raw))
}

///|
fn Harness::evidence(
  self : Harness,
  state : Ref[CallState],
) -> Map[String, Json] {
  {
    "dispatchedThisCall": Json(state.val.dispatched),
    "bodyCount": Json(self.bodies),
    "bodies": Json(self.bodies),
    "bindingFailures": Json(self.binding_failures),
    "timingsMs": state.val.timings.to_json(),
    "evidenceScope": Json("canonicalized-object"),
  }
}

///|
fn Harness::refuse(
  self : Harness,
  state : Ref[CallState],
  code : String,
  kind : String,
  auto_retry : Bool,
  message : String,
) -> Json raise @exceptions.FastMCPError {
  let data = self.evidence(state)
  data["code"] = Json(code)
  data["refusalKind"] = Json(kind)
  data["autoRetry"] = Json(auto_retry)
  raise @exceptions.Mcp({ code: -32000, message, data: Some(Json(data)), })
}

///|
fn Harness::binding_refusal(
  self : Harness,
  state : Ref[CallState],
  message : String,
) -> Json raise @exceptions.FastMCPError {
  self.binding_failures += 1
  self.refuse(state, "BINDING_FAILED", "host_binding", false, message)
}

///|
fn Harness::attach_evidence(
  self : Harness,
  answer : Json,
  state : Ref[CallState],
) -> Json {
  guard answer is Object(fields) else { return answer }
  let out = fields.copy()
  let structured = match fields.get("structuredContent") {
    Some(Object(content)) => content.copy()
    _ => Map([])
  }
  for pair in self.evidence(state) {
    structured[pair.0] = pair.1
  }
  out["structuredContent"] = Json(structured)
  Json(out)
}

///|
fn Harness::layer(self : Harness) -> @layers.Layer {
  @layers.Layer::new(name="liwenjson", run=async fn(
    call,
    next,
  ) -> Json raise @exceptions.FastMCPError {
    let state : Ref[CallState] = Ref(CallState::new())
    self.active_call = Some(state)

    let extract_start = @env.now()
    let extracted = checked_call(call)
    let schema = match extracted {
      Some((operation, name, _)) if operation == "tools/call" =>
        declaration(name)
      _ => None
    }
    state.val.timings.extract_declaration_ms = Some(elapsed_ms(extract_start))

    match extracted {
      None => {
        self.refused += 1
        return self.refuse(
          state, "E050", "host", false, "call fingerprint is not a tool object",
        )
      }
      Some((operation, _, raw)) => {
        if operation != "tools/call" {
          return next.then(call)
        }
        let schema = match schema {
          Some(schema) => schema
          None => {
            self.refused += 1
            return self.refuse(
              state, "E070", "host_declaration", false, "tool declaration is missing or unsupported; fix the host registry, not the arguments",
            )
          }
        }
        let gate_start = @env.now()
        let plan = @liwenjson.analyze(
          raw,
          options=@liwenjson.Options::for_agent(),
          schema~,
        )
        state.val.timings.gate_ms = Some(elapsed_ms(gate_start))
        if !plan.is_executable() {
          self.refused += 1
          return self.refuse(
            state,
            plan.error_code,
            plan.refusal_kind.name(),
            plan.refusal_kind.auto_retryable(),
            plan.prompt(),
          )
        }
        let auth_start = @env.now()
        let authorized = self.authorized
        state.val.timings.auth_ms = Some(elapsed_ms(auth_start))
        if !authorized {
          self.refused += 1
          return self.refuse(
            state, "HOST_DENIED", "host_authorization", false, "arguments passed the gate; host authorization denied dispatch",
          )
        }
        self.checked = plan.text
        self.forwarded += 1
        let pre_next_start = @env.now()
        let before = call.fingerprint()
        state.val.timings.pre_next_binding_ms = Some(elapsed_ms(pre_next_start))
        let dispatch_start = @env.now()
        let answer = next.then(call)
        state.val.timings.dispatch_ms = Some(elapsed_ms(dispatch_start))
        let post_next_start = @env.now()
        let unchanged = call.fingerprint() == before
        state.val.timings.post_next_binding_ms = Some(
          elapsed_ms(post_next_start),
        )
        if !unchanged {
          return self.binding_refusal(
            state, "dispatch call changed after adjudication",
          )
        }
        self.attach_evidence(answer, state)
      }
    }
  })
}

///|
fn Harness::run(self : Harness, args : Map[String, Json]) -> Json raise Error {
  let state = match self.active_call {
    Some(state) => state
    None => {
      self.binding_failures += 1
      raise Failure("tool handler has no active adjudicated call")
    }
  }
  let binding_start = @env.now()
  let actual = canonical(Json(args))
  let bound = actual == self.checked
  state.val.timings.handler_binding_ms = Some(elapsed_ms(binding_start))
  if !bound {
    self.binding_failures += 1
    raise Failure("dispatch arguments differ from the checked value")
  }
  state.val.dispatched = true
  let body_start = @env.now()
  self.bodies += 1
  let answer : Json = {
    "dispatched": Json(true),
    "bodyCount": Json(self.bodies),
    "arguments": Json(args),
  }
  state.val.timings.body_ms = Some(elapsed_ms(body_start))
  answer
}

///|
fn Harness::query_server(self : Harness) -> @mcp.Server {
  let mcp = @mcp.Server::new(
    "liwenjson-moonmcp-pilot",
    version=@liwenjson.VERSION,
    instructions="canonicalized-object adjudication pilot",
  )
  mcp.tool("query_demo", args => self.run(args), input_schema={
    "type": "object",
    "properties": {
      "query": { "type": "string" },
      "limit": { "type": "integer" },
    },
    "required": ["query", "limit"],
    "additionalProperties": false,
  })
  mcp.tool("ping", args => self.run(args), input_schema={
    "type": "object",
    "properties": {},
    "required": [],
    "additionalProperties": false,
  })
  mcp.use_layer(self.layer())
  mcp
}

///|
fn request(id : Int32, name : String, args : Map[String, Json]) -> Json {
  {
    "jsonrpc": "2.0",
    "id": Json(id),
    "method": Json("tools/call"),
    "params": { "name": Json(name), "arguments": Json(args) },
  }
}

///|
fn reply_evidence(reply : Json?) -> (String, Bool, Int32, Int32, Json) {
  match reply {
    None => ("no_reply", false, 0, 0, Json::null())
    Some(Object(fields)) => {
      let from_error = match fields.get("error") {
        Some(Object(error)) =>
          match error.get("data") {
            Some(Object(data)) => Json(data)
            _ => Json::null()
          }
        _ => Json::null()
      }
      let evidence = match fields.get("result") {
        Some(Object(result)) =>
          match result.get("structuredContent") {
            Some(content) => content
            _ => Json::null()
          }
        _ => from_error
      }
      match evidence {
        Object(data) => {
          let code = match data.get("code") {
            Some(String(code)) => code
            _ =>
              if fields.contains("error") {
                "protocol_error"
              } else {
                "allowed"
              }
          }
          let dispatched = data.get("dispatchedThisCall") ==
            Some(Json::boolean(true))
          let bodies = match data.get("bodyCount") {
            Some(Number(value, ..)) => value.to_int()
            _ =>
              match data.get("bodies") {
                Some(Number(value, ..)) => value.to_int()
                _ => 0
              }
          }
          let failures = match data.get("bindingFailures") {
            Some(Number(value, ..)) => value.to_int()
            _ => 0
          }
          (
            code,
            dispatched,
            bodies,
            failures,
            data.get("timingsMs").unwrap_or(Json::null()),
          )
        }
        _ => ("invalid_reply", false, 0, 0, Json::null())
      }
    }
    _ => ("invalid_reply", false, 0, 0, Json::null())
  }
}

///|
fn timing_is_null(timings : Json, name : String) -> Bool {
  match timings {
    Object(fields) => fields.get(name) == Some(Json::null())
    _ => false
  }
}

///|
struct Case {
  name : String
  code : String
  forwarded : Int32
  refused : Int32
  bodies : Int32
  binding_failures : Int32
  dispatched_this_call : Bool
  timings_ms : Json
}

///|
async fn run_case(
  name : String,
  tool : String,
  args : Map[String, Json],
  authorized : Bool,
) -> Case {
  let harness : Harness = {
    authorized,
    checked: "",
    forwarded: 0,
    refused: 0,
    bodies: 0,
    binding_failures: 0,
    active_call: None,
  }
  let server = Harness::query_server(harness)
  let reply = server.handle(request(1, tool, args)).unwrap()
  let (code, dispatched, bodies, failures, timings) = reply_evidence(
    Some(reply),
  )
  Case::{
    name,
    code,
    forwarded: harness.forwarded,
    refused: harness.refused,
    bodies,
    binding_failures: failures,
    dispatched_this_call: dispatched,
    timings_ms: timings,
  }
}

///|
async fn run_demo() -> Unit {
  let cases = [
    run_case(
      "normal_authorized",
      "query_demo",
      { "query": "MoonBit", "limit": 10 },
      true,
    ),
    run_case(
      "schema_conflict",
      "query_demo",
      { "query": 123, "limit": 10 },
      true,
    ),
    run_case(
      "host_denied",
      "query_demo",
      { "query": "MoonBit", "limit": 10 },
      false,
    ),
    run_case("no_arguments", "ping", Map([]), true),
    run_case("missing_declaration", "unregistered", Map([]), true),
  ]
  for case in cases {
    println(
      case.name +
      ": code=" +
      case.code +
      " forwarded=" +
      case.forwarded.to_string() +
      " refused=" +
      case.refused.to_string() +
      " bodies=" +
      case.bodies.to_string(),
    )
  }
  assert_eq(cases[0].code, "allowed")
  assert_eq(cases[0].bodies, 1)
  assert_eq(cases[0].dispatched_this_call, true)
  assert_eq(cases[1].code, "E070")
  assert_eq(cases[1].bodies, 0)
  assert_eq(cases[1].dispatched_this_call, false)
  assert_eq(cases[2].code, "HOST_DENIED")
  assert_eq(cases[2].bodies, 0)
  assert_eq(cases[2].dispatched_this_call, false)
  assert_eq(cases[3].code, "allowed")
  assert_eq(cases[3].bodies, 1)
  assert_eq(cases[3].dispatched_this_call, true)
  assert_eq(cases[4].code, "E070")
  assert_eq(cases[4].bodies, 0)
  assert_eq(cases[4].dispatched_this_call, false)
  for case in cases {
    assert_eq(case.binding_failures, 0)
  }
  for index in [0, 3] {
    for
      stage in [
        "extractDeclarationMs", "gateMs", "authMs", "preNextBindingMs", "dispatchMs",
        "handlerBindingMs", "bodyMs", "postNextBindingMs",
      ] {
      assert_eq(timing_is_null(cases[index].timings_ms, stage), false)
    }
  }
  for
    stage in [
      "authMs", "preNextBindingMs", "dispatchMs", "handlerBindingMs", "bodyMs", "postNextBindingMs",
    ] {
    assert_eq(timing_is_null(cases[1].timings_ms, stage), true)
    assert_eq(timing_is_null(cases[4].timings_ms, stage), true)
  }
  for
    stage in [
      "preNextBindingMs", "dispatchMs", "handlerBindingMs", "bodyMs", "postNextBindingMs",
    ] {
    assert_eq(timing_is_null(cases[2].timings_ms, stage), true)
  }
  if @env.args().contains("--json") {
    println(
      "{\"schema\":\"liwenjson.moonmcp-evidence.v1\",\"moonmcp\":\"0.2.2\",\"engine\":\"" +
      @liwenjson.VERSION +
      "\",\"evidenceScope\":\"canonicalized-object\",\"originalTextEvidence\":false,\"providerTerminalEvidence\":false,\"duplicateKeyEvidence\":false,\"cases\":" +
      Json(
        cases.map(case => {
          "name": Json(case.name),
          "code": Json(case.code),
          "forwarded": Json(case.forwarded),
          "refused": Json(case.refused),
          "bodies": Json(case.bodies),
          "bindingFailures": Json(case.binding_failures),
          "dispatchedThisCall": Json(case.dispatched_this_call),
          "timingsMs": case.timings_ms,
        }),
      ).stringify() +
      "}",
    )
  }
}

///|
async fn main {
  if @env.args().contains("--stdio") {
    let harness : Harness = {
      authorized: true,
      checked: "",
      forwarded: 0,
      refused: 0,
      bodies: 0,
      binding_failures: 0,
      active_call: None,
    }
    Harness::query_server(harness).run_stdio()
  } else {
    run_demo()
  }
}
