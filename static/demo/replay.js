(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const engine = globalThis.liwenjson;
  const search = "{!query:string,!limit:integer}";
  const scenarios = [
    { label: "截断与重试", schema: search, attempts: ['{"query":"MoonBit","limit":', '{"query":"MoonBit","limit":10}'] },
    { label: "歧义与重试", schema: "{!words:[string]}", attempts: ['{"words":["colour" "color"]}', '{"words":["colour","color"]}'] },
    { label: "记法修复", schema: search, attempts: ['{"query":"MoonBit" "limit":10}'] },
    { label: "长尾参数", schema: search, attempts: [JSON.stringify({ query: "MoonBit", limit: 10, note: "x".repeat(120) })] },
  ];
  const state = { scenario: 0, attempt: 0, position: 0, playing: false, timer: 0 };
  const percent = (value) => Number.isFinite(value) && value >= 0 ? (value / 10).toFixed(1) + "%" : "—";

  function currentScenario() {
    return scenarios[state.scenario];
  }

  function currentText() {
    return currentScenario().attempts[state.attempt];
  }

  function button(label, onClick) {
    const control = document.createElement("button");
    control.type = "button";
    control.textContent = label;
    control.addEventListener("click", onClick);
    return control;
  }

  function setPlaying(playing) {
    clearTimeout(state.timer);
    state.playing = playing;
    $("replay-play").textContent = playing ? "暂停" : "播放";
    $("replay-play").setAttribute("aria-pressed", String(playing));
  }

  function renderFrame() {
    const text = currentText();
    const end = state.position === text.length;
    $("replay-range").max = String(text.length);
    $("replay-range").value = String(state.position);
    $("replay-position").textContent = state.position + " / " + text.length + " 码元";

    const available = typeof engine?.live === "function";
    $("replay-play").disabled = !available;
    $("replay-back").disabled = state.position === 0;
    $("replay-step").disabled = end;
    $("stream").textContent = text.slice(0, state.position) || "尚未接收输入";
    $("retry").hidden = true;

    const verdict = $("verdict");
    const members = $("members");
    let frame;
    let problem = "";
    try {
      if (!available) throw new Error("未加载 liwenjson.js");
      frame = JSON.parse(engine.live(text, state.position, currentScenario().schema));
      if (frame.error) throw new Error(frame.error);
    } catch (error) {
      problem = error.message;
    }

    members.replaceChildren();
    const plan = frame?.schema || frame?.plan;
    if (!plan || problem) {
      setPlaying(false);
      verdict.className = "state-bad";
      verdict.textContent = "无法读取快照";
      $("structure").textContent = "尚无快照";
      $("meta").textContent = problem || "引擎未返回判定";
      for (const id of ["exactness", "ambiguity", "syntax", "settled", "schema"]) $(id).textContent = "—";
      return;
    }

    $("structure").textContent = frame.snapshot || "尚无快照";
    for (const member of frame.members) {
      const node = document.createElement("span");
      node.className = "member " + (member.ready ? "ready" : "open");
      node.textContent = (member.ready ? "已定稿 · " : "接收中 · ") + member.key;
      members.append(node);
    }
    $("exactness").textContent = plan.exactness;
    $("ambiguity").textContent = plan.ambiguous ? plan.ambiguity || "有歧义" : "无";
    $("syntax").textContent = percent(frame.syntax_ready);
    $("settled").textContent = percent(frame.settled_ready);
    $("schema").textContent = percent(frame.schema_ready);

    verdict.className = plan.executable ? "state-good" : end ? "state-bad" : "state-pending";
    verdict.textContent = plan.executable ? "当前参数通过检查" : end ? "参数被拒绝" : "当前前缀尚未通过";
    const meta = ["结构 " + frame.completeness, "已定稿 " + frame.ready + " / " + frame.seen];
    if (frame.open_path) meta.push("开放路径 " + frame.open_path);
    if (plan.error) meta.push(plan.error.code);
    $("meta").textContent = meta.join(" · ");

    if (end && !plan.executable && plan.retry?.prompt) {
      $("retry").hidden = false;
      $("prompt").textContent = plan.retry.prompt;
      $("replay-retry").hidden = state.attempt + 1 >= currentScenario().attempts.length;
    }
  }

  function seek(position) {
    setPlaying(false);
    state.position = Math.max(0, Math.min(position, currentText().length));
    renderFrame();
  }

  function selectAttempt(index) {
    state.attempt = index;
    for (const [i, control] of Array.from($("attempts").children).entries()) {
      control.setAttribute("aria-pressed", String(i === index));
    }
    seek(0);
  }

  const tabs = $("tabs");
  function selectScenario(index) {
    const surfaces = index === scenarios.length;
    for (const [i, control] of Array.from(tabs.children).entries()) {
      control.setAttribute("aria-pressed", String(i === index));
    }
    $("replay").hidden = surfaces;
    $("surfaces").hidden = !surfaces;
    if (surfaces) {
      setPlaying(false);
      return;
    }

    state.scenario = index;
    const scenario = currentScenario();
    $("scenario-title").textContent = scenario.label;
    $("scenario-declaration").textContent = scenario.schema;
    const attempts = $("attempts");
    attempts.replaceChildren();
    attempts.hidden = scenario.attempts.length < 2;
    if (!attempts.hidden) {
      attempts.append(
        button("初始输出", () => selectAttempt(0)),
        button("模型重发", () => selectAttempt(1)),
      );
    }
    selectAttempt(0);
  }

  function tick() {
    if (!state.playing) return;
    const length = currentText().length;
    const step = Math.max(1, Math.ceil(length / 100));
    state.position = Math.min(length, state.position + step);
    renderFrame();
    if (state.position === length) setPlaying(false);
    if (state.playing) state.timer = setTimeout(tick, 36 / Number($("replay-speed").value));
  }

  $("replay-play").addEventListener("click", () => {
    if (state.playing) {
      setPlaying(false);
      return;
    }
    if (state.position === currentText().length) state.position = 0;
    setPlaying(true);
    tick();
  });
  $("replay-back").addEventListener("click", () => seek(state.position - 1));
  $("replay-step").addEventListener("click", () => seek(state.position + 1));
  $("replay-start").addEventListener("click", () => seek(0));
  $("replay-end").addEventListener("click", () => seek(currentText().length));
  $("replay-range").addEventListener("input", (event) => seek(Number(event.target.value)));
  $("replay-retry").addEventListener("click", () => {
    selectAttempt(state.attempt + 1);
    $("replay-play").focus();
  });

  scenarios.forEach((scenario, index) => {
    const control = button(scenario.label, () => selectScenario(index));
    control.dataset.scene = String(index);
    tabs.append(control);
  });
  tabs.append(button("接入面", () => selectScenario(scenarios.length)));

  const integrations = [
    ["MCP", "claude mcp add liwenjson -- liwenjson mcp", "以 stdio 提供四个只读工具。"],
    ["stdio", "liwenjson serve", "通过常驻进程收发逐行 JSON 请求和响应。"],
    ["Node.js", "npm install liwenjson", "在宿主进程内通过 gate 检查工具参数。"],
    ["Python", "pip install liwenjson", "提供 Python 客户端、liwenjson-mcp 和 liwenjson-http。"],
    ["MoonBit", "moon add zhanshishan/liwenjson", "直接使用原生库、PartialParser 和 analyze。"],
  ];
  for (const [label, command, description] of integrations) {
    const card = document.createElement("article");
    card.className = "surface";
    const head = document.createElement("div");
    head.className = "line-head";
    const title = document.createElement("h3");
    title.textContent = label;
    const commandText = document.createElement("pre");
    commandText.id = "cmd-" + label.toLowerCase().replace(/[^a-z]/g, "");
    commandText.textContent = command;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "复制命令";
    copy.dataset.copy = commandText.id;
    head.append(title, copy);
    const note = document.createElement("p");
    note.textContent = description;
    card.append(head, commandText, note);
    $("surface-list").append(card);
  }

  const invoiceSchema = {
    type: "object",
    properties: { amount: { type: "number" }, currency: { type: "string" } },
    required: ["amount"],
  };
  const presets = {
    truncated: [invoiceSchema, '{"amount":100,"currency":"USD"'],
    whole: [invoiceSchema, '{"amount":100,"currency":"USD"}'],
    ref: [{ $ref: "#/$defs/Invoice" }, '{"amount":100}'],
  };

  function analyzeSchema() {
    const verdict = $("p-verdict");
    const retry = $("p-retry");
    let raw;
    let plan;
    let problem;
    try {
      if (!engine?.analyze_json_schema) throw new Error("未加载 liwenjson.js");
      raw = engine.analyze_json_schema($("model-args").value, $("policy").value, $("tool-schema").value);
      plan = JSON.parse(raw);
    } catch (error) {
      problem = error.message;
    }
    const valid = Boolean(plan?.decision);
    verdict.className = valid && plan.executable ? "state-good" : "state-bad";
    verdict.textContent = valid ? (plan.executable ? "参数通过检查" : "参数被拒绝") : "无法检查声明";
    $("p-decision").textContent = plan?.decision ?? "—";
    $("p-executable").textContent = valid ? String(plan.executable) : "—";
    $("p-exactness").textContent = plan?.exactness ?? "—";
    $("p-ambiguity").textContent = plan?.ambiguity ?? "—";
    retry.textContent = plan?.retry?.prompt ?? "";
    retry.hidden = !retry.textContent;
    $("p-plan").textContent = problem ?? raw ?? "无判定";
    $("plan-meta").textContent = plan?.error?.code ?? "";
  }

  function loadPreset(name) {
    const [schema, args] = presets[name];
    $("tool-schema").value = JSON.stringify(schema, null, 2);
    $("model-args").value = args;
    analyzeSchema();
  }

  let schemaTimer;
  $("run-analyze").addEventListener("click", analyzeSchema);
  $("policy").addEventListener("change", analyzeSchema);
  for (const field of [$("tool-schema"), $("model-args")]) {
    field.addEventListener("input", () => {
      clearTimeout(schemaTimer);
      schemaTimer = setTimeout(analyzeSchema, 250);
    });
  }
  for (const control of document.querySelectorAll("[data-preset]")) {
    control.addEventListener("click", () => loadPreset(control.dataset.preset));
  }

  loadPreset("truncated");
  selectScenario(0);
})();
