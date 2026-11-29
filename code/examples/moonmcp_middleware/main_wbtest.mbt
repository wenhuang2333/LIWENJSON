///|
async test "TC-MOONMCP-01 sequential per-call evidence" {
  let harness : Harness = {
    authorized: true,
    checked: "",
    forwarded: 0,
    refused: 0,
    bodies: 0,
    binding_failures: 0,
    active_call: None,
  }
  let server = Harness::query_server(harness)
  let normal = server
    .handle(request(1, "query_demo", { "query": "MoonBit", "limit": 10 }))
    .unwrap()
  let schema = server
    .handle(request(2, "query_demo", { "query": 123, "limit": 10 }))
    .unwrap()
  let ping = server.handle(request(3, "ping", Map([]))).unwrap()
  let missing = server.handle(request(4, "unregistered", Map([]))).unwrap()

  let (
    normal_code,
    normal_dispatch,
    normal_bodies,
    normal_failures,
    normal_timings,
  ) = reply_evidence(Some(normal))
  let (
    schema_code,
    schema_dispatch,
    schema_bodies,
    schema_failures,
    schema_timings,
  ) = reply_evidence(Some(schema))
  let (ping_code, ping_dispatch, ping_bodies, ping_failures, ping_timings) = reply_evidence(
    Some(ping),
  )
  let (
    missing_code,
    missing_dispatch,
    missing_bodies,
    missing_failures,
    missing_timings,
  ) = reply_evidence(Some(missing))

  assert_eq(normal_code, "allowed")
  assert_eq(normal_dispatch, true)
  assert_eq(normal_bodies, 1)
  assert_eq(schema_code, "E070")
  assert_eq(schema_dispatch, false)
  assert_eq(schema_bodies, 1)
  assert_eq(ping_code, "allowed")
  assert_eq(ping_dispatch, true)
  assert_eq(ping_bodies, 2)
  assert_eq(missing_code, "E070")
  assert_eq(missing_dispatch, false)
  assert_eq(missing_bodies, 2)
  assert_eq(
    normal_failures + schema_failures + ping_failures + missing_failures,
    0,
  )

  for
    stage in [
      "extractDeclarationMs", "gateMs", "authMs", "preNextBindingMs", "dispatchMs",
      "handlerBindingMs", "bodyMs", "postNextBindingMs",
    ] {
    assert_eq(timing_is_null(normal_timings, stage), false)
    assert_eq(timing_is_null(ping_timings, stage), false)
  }
  for
    stage in [
      "authMs", "preNextBindingMs", "dispatchMs", "handlerBindingMs", "bodyMs", "postNextBindingMs",
    ] {
    assert_eq(timing_is_null(schema_timings, stage), true)
    assert_eq(timing_is_null(missing_timings, stage), true)
  }
  assert_eq(timing_is_null(missing_timings, "gateMs"), true)
}
