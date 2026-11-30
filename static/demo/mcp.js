(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const fixture = globalThis.liwenjsonMcp;
  const model = $("model-text");
  const schema = JSON.stringify({
    type: "object",
    properties: {
      amount: { type: "number", minimum: 0 },
      currency: { type: "string", pattern: "^[A-Z]{3}$" },
    },
    required: ["amount", "currency"],
  }, null, 2);
  $("tool-schema").textContent = schema;

  const clientSelect = $("client");
  function renderConfig() {
    const client = fixture.clients.find(({ id }) => id === clientSelect.value);
    $("client-config").textContent = client.config;
    $("config-command").textContent = "liwenjson mcp --print-config=" + client.id;
  }

  function renderWire(name) {
    const exchange = fixture.messages[name];
    $("wire-request").textContent = JSON.stringify(JSON.parse(exchange.request), null, 2);
    $("wire-response").textContent = JSON.stringify(JSON.parse(exchange.response), null, 2);
    for (const control of document.querySelectorAll("[data-wire]")) {
      control.setAttribute("aria-pressed", String(control.dataset.wire === name));
    }
  }

  if (fixture) {
    clientSelect.replaceChildren(...fixture.clients.map(({ id, label }) => new Option(label, id)));
    clientSelect.addEventListener("change", renderConfig);
    renderConfig();
    for (const control of document.querySelectorAll("[data-wire]")) {
      control.addEventListener("click", () => renderWire(control.dataset.wire));
    }
    renderWire("refused");
  } else {
    clientSelect.disabled = true;
    $("wire-request").textContent = "协议记录未加载。";
    $("wire-response").textContent = "协议记录未加载。";
  }

  let timer;
  function analyze() {
    clearTimeout(timer);
    let raw;
    let plan;
    let problem;
    try {
      const engine = globalThis.liwenjson;
      if (!engine?.analyze_json_schema) throw new Error("未加载 liwenjson.js");
      raw = engine.analyze_json_schema(model.value, "agent", schema);
      plan = JSON.parse(raw);
      if (!plan.decision) throw new Error(plan.error || "引擎未返回判定");
    } catch (error) {
      problem = error.message;
    }

    const valid = !problem;
    const passed = valid && plan.executable;
    const summary = $("result-summary");
    summary.className = passed ? "state-good" : "state-bad";
    summary.textContent = passed ? "参数通过检查" : valid ? "参数被拒绝" : "检查不可用";
    $("decision").textContent = valid ? plan.decision : "—";
    $("executable").textContent = valid ? String(plan.executable) : "—";
    $("exactness").textContent = valid ? plan.exactness : "—";
    $("schema").textContent = valid ? plan.schema_satisfied + " / " + plan.schema_total : "—";
    $("error").textContent = problem ?? plan?.error?.message ?? "";
    $("error").hidden = !$("error").textContent;
    $("retry").textContent = valid ? plan.retry?.prompt ?? "" : "";
    $("retry-block").hidden = !$("retry").textContent;
    $("retry-policy").textContent = plan?.refusal?.auto_retry === true
      ? "允许自动请求模型重发一次，重发结果须重新检查。"
      : "由宿主处理拒绝原因。";
    $("plan").textContent = valid ? raw : problem;
  }

  const samples = {
    "preset-truncated": '{"amount":100,"currency":"USD"',
    "run-good": '{"amount":100,"currency":"USD"}',
    "preset-conflict": '{"amount":-1,"currency":"USD"}',
  };
  for (const [id, text] of Object.entries(samples)) {
    $(id).addEventListener("click", () => {
      model.value = text;
      analyze();
    });
  }
  model.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(analyze, 250);
  });
  $("run-bad").addEventListener("click", analyze);
  analyze();
})();
