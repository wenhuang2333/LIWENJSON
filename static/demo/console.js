(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const F = globalThis.liwenjsonConsole;
  const engine = globalThis.liwenjson || null;
  const api = (name) =>
    engine && typeof engine[name] === "function" ? engine[name] : null;
  const hasEngine = Boolean(api("analyze") && api("live"));

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const clear = (node) => {
    while (node.firstChild) node.removeChild(node.firstChild);
  };
  const parseJson = (raw) => {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  };
  const pct = (p) =>
    typeof p === "number" && p >= 0 ? (p / 10).toFixed(1) + "%" : "—";
  const joinPath = (path) => (path && path.length ? path : "—");
  const verdictClass = (plan) => {
    if (!plan) return "";
    if (plan.executable) return "ok";
    if (
      plan.decision === "ambiguous" ||
      plan.decision === "invalid" ||
      plan.decision === "lossy_repair"
    )
      return "bad";
    return "warn";
  };

  // ---- engine status -------------------------------------------------
  const status = $("engine-status");
  if (hasEngine) {
    status.textContent = "引擎已加载";
    document.body.classList.remove("no-engine");
  } else {
    status.textContent = "引擎未加载";
    document.body.classList.add("no-engine");
    $("no-engine-banner").hidden = false;
  }

  // ---- evidence strip ------------------------------------------------
  const strip = $("evidence-strip");
  for (const item of F.evidence) {
    const card = el("div", "stat");
    card.appendChild(el("b", "", item.n));
    card.appendChild(el("span", "", item.label));
    strip.appendChild(card);
  }

  // ---- MCP (documentation: the real transcripts come from the CLI) ---
  const mcpData = globalThis.liwenjsonMcp ?? { clients: [], messages: {} };
  const mcpSelect = $("mcp-client");
  for (const client of mcpData.clients) {
    const option = el("option", "", client.label);
    option.value = client.id;
    mcpSelect.appendChild(option);
  }
  const mcpConfig = (id) => {
    const found = mcpData.clients.find((c) => c.id === id);
    return found ? found.config : "—";
  };
  const renderMcpConfig = () => {
    $("mcp-config").textContent = mcpConfig(mcpSelect.value);
  };
  mcpSelect.addEventListener("change", renderMcpConfig);
  renderMcpConfig();

  const mcpMessages = mcpData.messages || {};
  const mcpTab = (name) => {
    const pair = mcpMessages[name];
    if (!pair) return;
    for (const button of document.querySelectorAll("[data-mcp-tab]")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.mcpTab === name),
      );
    }
    const request = JSON.parse(pair.request);
    const response = JSON.parse(pair.response);
    const shown =
      "→ 请求\n" +
      JSON.stringify(request, null, 2) +
      "\n\n← 响应\n" +
      JSON.stringify(response, null, 2);
    $("mcp-msg").textContent = shown;
    const result = response && response.result;
    const structured = result && result.structuredContent;
    if (structured) {
      $("mcp-meta").textContent =
        "executable " +
        structured.executable +
        " · decision " +
        structured.decision +
        " · exactness " +
        structured.exactness +
        (structured.error ? " · " + structured.error.code : "") +
        " · 文本通道是摘要，structuredContent 是载荷";
    } else {
      $("mcp-meta").textContent =
        "协议 " +
        (response && response.result
          ? response.result.protocolVersion
          : "—") +
        " · 协议版本 2025-06-18（同时接受 2024-11-05）";
    }
  };
  for (const button of document.querySelectorAll("[data-mcp-tab]")) {
    button.addEventListener("click", () => mcpTab(button.dataset.mcpTab));
  }
  mcpTab("refused");

  // ---- shared selects ------------------------------------------------
  function fillPolicies(select, value) {
    for (const p of F.policies) {
      const opt = el("option", "", p.label);
      opt.value = p.id;
      select.appendChild(opt);
    }
    select.value = value;
  }
  fillPolicies($("wb-policy"), "permissive");
  fillPolicies($("gate-policy"), "agent");
  const policyHint = () => {
    const p = F.policies.find((x) => x.id === $("wb-policy").value);
    $("wb-policy-hint").textContent = p?.hint ?? "";
  };
  $("wb-policy").addEventListener("change", () => {
    policyHint();
    runWorkbench();
  });
  policyHint();

  // ---- workbench -----------------------------------------------------
  const wbInput = $("wb-input");
  $("wb-skip-prose").addEventListener("change", runWorkbench);

  function setWbTab(name) {
    for (const button of document.querySelectorAll("[data-wb-tab]")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.wbTab === name),
      );
    }
    for (const panel of ["output", "plan", "repairs"]) {
      $("wb-panel-" + panel).hidden = panel !== name;
    }
    $("wb-copy-output").dataset.copy =
      name === "output" ? "wb-output" : name === "plan" ? "wb-plan" : "wb-repairs-table";
  }
  for (const button of document.querySelectorAll("[data-wb-tab]")) {
    button.addEventListener("click", () => setWbTab(button.dataset.wbTab));
  }

  function renderRepairs(plan) {
    const body = $("wb-repairs-body");
    clear(body);
    const repairs = (plan && plan.repairs) || [];
    if (!repairs.length) {
      const tr = el("tr");
      const td = el(
        "td",
        "",
        plan && plan.error
          ? "没有修复记录：本次在 " + plan.error.code + " 处失败。"
          : "没有修复记录：输入已经是合法 JSON，或在当前档位下没有可记录的修复。",
      );
      td.colSpan = 6;
      tr.appendChild(td);
      body.appendChild(tr);
      return;
    }
    for (const r of repairs) {
      const tr = el("tr");
      const code = el("td", "nowrap");
      code.appendChild(el("code", "", r.rule));
      code.appendChild(el("span", "", " " + (r.name || "")));
      tr.appendChild(code);
      const severity = el("td");
      severity.appendChild(
        el(
          "span",
          "pill " + (r.severity === "warning" ? "warn" : "info"),
          r.severity,
        ),
      );
      tr.appendChild(severity);
      tr.appendChild(el("td", "", r.action));
      tr.appendChild(
        el("td", "nowrap", (r.line || 0) + ":" + (r.column || 0)),
      );
      tr.appendChild(el("td", "", r.ambiguity || "unambiguous"));
      tr.appendChild(
        el(
          "td",
          "",
          (r.confidence || "—") +
            (typeof r.confidence_value === "number"
              ? " (" + r.confidence_value + ")"
              : ""),
        ),
      );
      body.appendChild(tr);
    }
  }

  let repairText = "";
  function renderWorkbenchPlan(plan, raw) {
    repairText = typeof plan.text === "string" ? plan.text : "";
    $("wb-download").disabled = !repairText;
    const verdict = $("wb-verdict");
    clear(verdict);
    verdict.className = "verdict " + verdictClass(plan);
    verdict.appendChild(el("span", "", plan.label || plan.decision || "—"));
    if (plan.error) {
      verdict.appendChild(
        el(
          "span",
          "sub",
          plan.error.code + " · " + (plan.error.message || ""),
        ),
      );
    } else if (plan.repairs_truncated) {
      verdict.appendChild(el("span", "sub", "修复记录已截断"));
    }
    $("wb-decision").textContent = plan.decision || "—";
    $("wb-exactness").textContent = plan.exactness || "—";
    $("wb-ambiguity").textContent = plan.ambiguity || "—";
    $("wb-execution").textContent = plan.execution || "—";
    $("wb-valid").textContent = String(plan.valid_json);
    $("wb-normalized").textContent = String(plan.normalized);
    $("wb-output").textContent =
      typeof plan.text === "string" && plan.text.length
        ? plan.text
        : plan.error
          ? "没有可输出的修复文本：" + plan.error.code + " " + plan.error.message
          : "（空）";
    $("wb-plan").textContent = raw;
    renderRepairs(plan);
    const retry = $("wb-retry");
    if (plan.retry && plan.retry.prompt) {
      retry.hidden = false;
      $("wb-retry-text").textContent = plan.retry.prompt;
    } else {
      retry.hidden = true;
      $("wb-retry-text").textContent = "—";
    }
    $("wb-meta").textContent =
      "输入 " +
      wbInput.value.length +
      " 码元 · policy " +
      $("wb-policy").value +
      " · repairs " +
      ((plan.repairs && plan.repairs.length) || 0) +
      (plan.error ? " · " + plan.error.code : "") +
      " · valid_json " +
      plan.valid_json +
      " · normalized " +
      plan.normalized;
  }

  function workbenchFailure(message) {
    repairText = "";
    $("wb-download").disabled = true;
    for (const field of ["decision", "exactness", "ambiguity", "execution", "valid", "normalized"]) {
      $("wb-" + field).textContent = "—";
    }
    const verdict = $("wb-verdict");
    verdict.className = "verdict bad";
    verdict.textContent = "无法分析";
    $("wb-meta").textContent = message;
    $("wb-output").textContent = message;
    $("wb-plan").textContent = message;
    $("wb-retry").hidden = true;
    renderRepairs(null);
  }

  function runWorkbench() {
    clearTimeout(wbTimer);
    const analyze = api($("wb-skip-prose").checked ? "analyze_prose" : "analyze");
    if (!analyze) {
      workbenchFailure(
        "liwenjson.js 没有加载。请通过 HTTP 打开本页，或先运行 bash static/demo/build.sh。",
      );
      return;
    }
    try {
      const raw = analyze(wbInput.value, $("wb-policy").value, "");
      const plan = JSON.parse(raw);
      if (!plan.decision) throw new Error("Missing decision");
      renderWorkbenchPlan(plan, raw);
    } catch {
      workbenchFailure("引擎返回了无法解析的结果。");
    }
  }

  let wbTimer = 0;
  let fileRequest = 0;
  const fileError = $("wb-file-error");
  wbInput.addEventListener("input", () => {
    fileRequest++;
    fileError.hidden = true;
    $("wb-download").disabled = true;
    clearTimeout(wbTimer);
    wbTimer = setTimeout(runWorkbench, wbInput.value.length > 20000 ? 800 : 300);
  });
  $("wb-run").addEventListener("click", runWorkbench);
  $("wb-clear").addEventListener("click", () => {
    fileRequest++;
    fileError.hidden = true;
    wbInput.value = "";
    runWorkbench();
    wbInput.focus();
  });

  async function importFile(file) {
    const request = ++fileRequest;
    fileError.hidden = true;
    try {
      const text = await file.text();
      if (request !== fileRequest) return;
      wbInput.value = text;
      runWorkbench();
    } catch {
      if (request !== fileRequest) return;
      fileError.textContent = "无法读取该文件。请重新选择文件或直接粘贴内容。";
      fileError.hidden = false;
    }
  }

  const fileInput = $("wb-file");
  $("wb-open-file").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) importFile(file);
    fileInput.value = "";
  });
  wbInput.addEventListener("dragover", (event) => {
    if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
  });
  wbInput.addEventListener("drop", (event) => {
    const file = event.dataTransfer?.files[0];
    if (!file) return;
    event.preventDefault();
    importFile(file);
  });
  $("wb-download").addEventListener("click", () => {
    if (!repairText) return;
    const url = URL.createObjectURL(new Blob([repairText], { type: "application/json" }));
    const link = el("a");
    link.href = url;
    link.download = "liwenjson-repaired.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  $("wb-to-gate").addEventListener("click", () => {
    $("gate-args").value = wbInput.value;
    runGate();
    location.hash = "gate";
    $("gate-args").focus({ preventScroll: true });
  });

  const sampleBox = $("wb-samples");
  for (const sample of F.workbenchSamples) {
    const button = el("button", "pill", sample.label);
    button.type = "button";
    button.dataset.sample = sample.id;
    button.addEventListener("click", () => {
      fileRequest++;
      fileError.hidden = true;
      wbInput.value = sample.text;
      $("wb-policy").value = sample.policy;
      $("wb-skip-prose").checked = Boolean(sample.skipProse);
      policyHint();
      runWorkbench();
      setWbTab("output");
    });
    sampleBox.appendChild(button);
  }

  // ---- execution gate ------------------------------------------------
  const gateState = {
    mode: "decl",
    memory: { decl: null, json: null },
    timer: 0,
  };
  const GATE_DECL_DEFAULT = {
    args: "{\"query\":\"MoonBit\",\"limit\":10}",
    schema: "{!query:string,!limit:integer}",
    policy: "agent",
  };
  const GATE_JSON_DEFAULT = {
    args: "{\"amount\":100,\"currency\":\"USD\"}",
    schema:
      '{\n  "type": "object",\n  "properties": {\n    "amount": { "type": "number" },\n    "currency": { "type": "string" }\n  },\n  "required": ["amount"]\n}',
    policy: "agent",
  };

  function updateGateMode() {
    for (const button of document.querySelectorAll("[data-gate-mode]")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.gateMode === gateState.mode),
      );
    }
    const isJson = gateState.mode === "json";
    $("gate-schema-label").textContent = isJson
      ? "工具 inputSchema（JSON Schema 子集）"
      : "骨架声明";
    $("gate-schema-hint").textContent = isJson
      ? "支持 type / properties / required / items / enum / const / 数值与长度约束；不支持的关键字报 E070。"
      : "例：{!query:string,!limit:integer} 或 {!limit:integer(minimum:0)}。";
  }

  function setGateMode(mode) {
    gateState.memory[gateState.mode] = {
      args: $("gate-args").value,
      schema: $("gate-schema").value,
      policy: $("gate-policy").value,
    };
    gateState.mode = mode;
    const remembered = gateState.memory[mode];
    const fallback = mode === "json" ? GATE_JSON_DEFAULT : GATE_DECL_DEFAULT;
    const value = remembered || fallback;
    $("gate-args").value = value.args;
    $("gate-schema").value = value.schema;
    $("gate-policy").value = value.policy;
    updateGateMode();
    runGate();
  }

  function renderGateChecklist(plan) {
    const box = $("gate-checklist");
    clear(box);
    if (plan.error && !plan.decision) {
      box.appendChild(
        el("span", "chip miss", "声明无法解析：" + plan.error),
      );
      return;
    }
    if (!plan.schema_total) {
      box.appendChild(el("span", "chip", "未声明骨架：只做语法与执行判定"));
      if (plan.error) {
        box.appendChild(
          el("span", "chip miss", plan.error.code + " " + plan.error.message),
        );
      }
      return;
    }
    box.appendChild(
      el(
        "span",
        plan.schema_satisfied === plan.schema_total ? "chip ready" : "chip",
        "满足 " + plan.schema_satisfied + " / " + plan.schema_total + " 个必填成员",
      ),
    );
    for (const missing of plan.schema_missing || []) {
      box.appendChild(el("span", "chip miss", "缺失 " + missing));
    }
    if (plan.error) {
      box.appendChild(
        el("span", "chip miss", plan.error.code + " " + plan.error.message),
      );
    }
  }

  function renderGate(plan, raw) {
    const verdict = $("gate-verdict");
    clear(verdict);
    if (plan.error && !plan.decision) {
      verdict.className = "verdict bad";
      verdict.appendChild(el("span", "", "声明无法解析（E070）"));
      verdict.appendChild(el("span", "sub", String(plan.error)));
      $("gate-decision").textContent = "—";
      $("gate-execution").textContent = "—";
      $("gate-schema-count").textContent = "—";
      $("gate-exactness").textContent = "—";
      renderGateChecklist(plan);
      $("gate-retry").hidden = true;
      $("gate-plan").textContent = raw;
      $("gate-meta").textContent = "声明本身不能使用；不支持的关键字不会被静默丢掉。";
      return;
    }
    verdict.className = "verdict " + verdictClass(plan);
    if (plan.executable) {
      verdict.appendChild(el("span", "", "参数通过检查"));
      verdict.appendChild(el("span", "sub", plan.label));
    } else if (plan.decision === "ambiguous") {
      verdict.appendChild(el("span", "", "EXECUTION: BLOCKED"));
      verdict.appendChild(el("span", "sub", "两种读法 — 先问模型要唯一写法"));
    } else {
      verdict.appendChild(el("span", "", "EXECUTION: BLOCKED"));
      verdict.appendChild(el("span", "sub", plan.label));
    }
    $("gate-decision").textContent = plan.decision || "—";
    $("gate-execution").textContent = plan.execution || "—";
    $("gate-schema-count").textContent = plan.schema_total
      ? plan.schema_satisfied + " / " + plan.schema_total
      : "—";
    $("gate-exactness").textContent = plan.exactness || "—";
    renderGateChecklist(plan);
    if (plan.retry && plan.retry.prompt) {
      $("gate-retry").hidden = false;
      $("gate-retry-text").textContent = plan.retry.prompt;
    } else {
      $("gate-retry").hidden = true;
      $("gate-retry-text").textContent = "—";
    }
    $("gate-plan").textContent = raw;
    $("gate-meta").textContent =
      "policy " +
      $("gate-policy").value +
      " · " +
      (plan.label || "") +
      (plan.error ? " · " + plan.error.code + " " + plan.error.message : "") +
      (plan.executable ? " · 参数通过当前检查" : " · 参数未通过当前检查");
  }

  function gateFailure(message) {
    $("gate-verdict").className = "verdict bad";
    $("gate-verdict").textContent = message;
    $("gate-plan").textContent = "—";
    $("gate-meta").textContent = "—";
    $("gate-retry").hidden = true;
    clear($("gate-checklist"));
    for (const field of ["decision", "execution", "schema-count", "exactness"]) {
      $("gate-" + field).textContent = "—";
    }
  }

  function runGate() {
    clearTimeout(gateState.timer);
    const fn = api(gateState.mode === "json" ? "analyze_json_schema" : "analyze");
    if (!fn) {
      gateFailure("未加载 liwenjson.js");
      return;
    }
    try {
      const raw = fn($("gate-args").value, $("gate-policy").value, $("gate-schema").value);
      const plan = JSON.parse(raw);
      if (!plan.decision && !plan.error) throw new Error("Missing decision");
      renderGate(plan, raw);
    } catch {
      gateFailure("引擎返回了无法解析的结果");
    }
  }

  for (const button of document.querySelectorAll("[data-gate-mode]")) {
    button.addEventListener("click", () =>
      setGateMode(button.dataset.gateMode),
    );
  }
  $("gate-run").addEventListener("click", runGate);
  $("gate-args").addEventListener("input", () => {
    clearTimeout(gateState.timer);
    gateState.timer = setTimeout(runGate, 300);
  });
  $("gate-schema").addEventListener("input", () => {
    clearTimeout(gateState.timer);
    gateState.timer = setTimeout(runGate, 300);
  });
  $("gate-policy").addEventListener("change", runGate);

  const presetBox = $("gate-presets");
  for (const preset of F.gatePresets) {
    const button = el("button", "pill", preset.label);
    button.type = "button";
    button.dataset.gatePreset = preset.id;
    button.addEventListener("click", () => {
      gateState.mode = preset.mode;
      $("gate-args").value = preset.args;
      $("gate-schema").value = preset.schema;
      $("gate-policy").value = preset.policy;
      updateGateMode();
      runGate();
    });
    presetBox.appendChild(button);
  }
  updateGateMode();

  // Defaults for the gate after the mode buttons exist.
  $("gate-args").value = GATE_DECL_DEFAULT.args;
  $("gate-schema").value = GATE_DECL_DEFAULT.schema;
  $("gate-policy").value = GATE_DECL_DEFAULT.policy;

  // ---- depth budget ---------------------------------------------------
  // The engine's value walks became iterative in 1.5, so the depth a
  // document may reach is bounded by the heap, not the native stack. The
  // page builds a deeply nested array and asks the same bundle to judge
  // it under a caller-chosen budget; nothing here parses anything.
  function renderDepth() {
    const analyzeDepth = api("analyze_depth");
    if (!analyzeDepth) {
      $("dp-verdict").className = "verdict bad";
      $("dp-verdict").textContent = "liwenjson.js 没有加载";
      return;
    }
    const depth = Number($("dp-depth").value);
    const budget = Number($("dp-budget").value);
    const text = "[".repeat(depth) + "]".repeat(depth);
    const started = performance.now();
    const plan = parseJson(analyzeDepth(text, budget));
    const elapsed = performance.now() - started;
    if (!plan) {
      $("dp-verdict").className = "verdict bad";
      $("dp-verdict").textContent = "引擎返回了无法解析的结果";
      return;
    }
    const verdict = $("dp-verdict");
    clear(verdict);
    if (plan.executable) {
      verdict.className = "verdict ok";
      verdict.appendChild(el("span", "", "PARSED"));
      verdict.appendChild(
        el("span", "sub", depth + " 层在 " + budget + " 的预算内判为可执行"),
      );
    } else {
      verdict.className = "verdict bad";
      verdict.appendChild(el("span", "", "REFUSED"));
      verdict.appendChild(
        el(
          "span",
          "sub",
          plan.error
            ? plan.error.code + " · " + plan.error.message
            : plan.decision,
        ),
      );
    }
    $("dp-meta").textContent =
      "输入 " +
      text.length +
      " 码元 · 判定用时 " +
      elapsed.toFixed(1) +
      " ms · 预算 " +
      budget +
      " · 库默认 512 · MAX_VALUE_DEPTH 1048576";
  }
  $("dp-run").addEventListener("click", renderDepth);
  $("dp-depth").addEventListener("change", renderDepth);
  $("dp-budget").addEventListener("change", renderDepth);

  // ---- hero gate -----------------------------------------------------
  const heroArgs = $("hero-input").textContent;
  const heroSchema = JSON.stringify({
    type: "object",
    properties: { amount: { type: "number" }, currency: { type: "string" } },
    required: ["amount"],
  }, null, 2);
  $("hero-try").addEventListener("click", () => {
    if (gateState.mode !== "json") setGateMode("json");
    $("gate-args").value = heroArgs;
    $("gate-schema").value = heroSchema;
    $("gate-policy").value = "agent";
    runGate();
    location.hash = "gate";
    $("gate-args").focus({ preventScroll: true });
  });

  function renderHero() {
    const analyze = api("analyze_json_schema");
    if (!analyze) {
      $("hero-verdict").className = "verdict warn";
      $("hero-verdict").textContent = "引擎未加载 — 打开方式见页首提示";
      $("hero-code").textContent = "—";
      $("hero-decision").textContent = "—";
      $("hero-retry").textContent = "—";
      return;
    }
    const plan = parseJson(analyze(heroArgs, "agent", heroSchema));
    if (!plan || !plan.decision) {
      $("hero-verdict").className = "verdict bad";
      $("hero-verdict").textContent = "判定失败";
      return;
    }
    const box = $("hero-verdict");
    clear(box);
    box.className = "verdict " + verdictClass(plan);
    box.appendChild(el("span", "", plan.executable ? "参数通过检查" : "EXECUTION: BLOCKED"));
    box.appendChild(el("span", "sub", plan.label));
    $("hero-code").textContent = plan.error ? plan.error.code : "none";
    $("hero-decision").textContent = plan.decision;
    $("hero-retry").textContent =
      plan.retry && plan.retry.prompt
        ? plan.retry.prompt
        : "参数通过当前检查，派发仍需宿主授权。";
  }

  // ---- stream --------------------------------------------------------
  const stState = {
    scenario: null,
    upto: 0,
    playing: false,
    timer: 0,
    factor: 1,
  };

  function stLength() {
    return stState.scenario ? stState.scenario.text.length : 0;
  }
  function stopStream() {
    stState.playing = false;
    clearTimeout(stState.timer);
    $("st-play").textContent = "▶ 播放";
    $("st-play").setAttribute("aria-pressed", "false");
    $("st-text").classList.remove("busy");
  }
  function renderStream() {
    if (!stState.scenario) return;
    const scene = stState.scenario;
    const len = scene.text.length;
    const upto = Math.max(0, Math.min(len, stState.upto));
    stState.upto = upto;
    const live = api("live");
    if (!live) {
      $("st-text").textContent = "liwenjson.js 没有加载";
      $("st-meta").textContent = "需要引擎 bundle 才能逐帧重放。";
      return;
    }
    const frame = parseJson(live(scene.text, upto, scene.schema));
    if (!frame || frame.error) {
      $("st-text").textContent = "无法解析当前前缀";
      $("st-meta").textContent = frame && frame.error ? frame.error : "—";
      return;
    }
    $("st-text").textContent = scene.text.slice(0, upto) || "（空）";
    $("st-text").classList.toggle("busy", upto < len && stState.playing);
    const structure = $("st-structure");
    structure.textContent = frame.snapshot || "—";
    if (frame.open_path) {
      structure.textContent += "\nopen_path: " + frame.open_path;
    }
    const members = $("st-members");
    clear(members);
    if (!frame.members || !frame.members.length) {
      members.appendChild(el("span", "chip", "尚无成员"));
    } else {
      for (const member of frame.members) {
        members.appendChild(
          el(
            "span",
            "chip " + (member.ready ? "ready" : "open"),
            (member.ready ? "✓ " : "◐ ") + member.key,
          ),
        );
      }
    }
    $("st-syntax").textContent = pct(frame.syntax_ready);
    $("st-schema").textContent = pct(frame.schema_ready);
    $("st-settled").textContent = pct(frame.settled_ready);
    $("st-declared").textContent =
      typeof frame.declared === "number"
        ? frame.declared + " / " + frame.declared_total
        : "—";
    const plan = frame.schema || frame.plan;
    const verdict = $("st-verdict");
    clear(verdict);
    // `execution_ready` is the engine's "you know enough to stop"
    // signal, not "the value may be executed": a truncated string is
    // settled and schema-complete, yet the gate refuses E010 because
    // closing it would invent content. Show the two answers separately.
    if (frame.execution_ready && plan && plan.executable) {
      verdict.className = "verdict ok";
      verdict.appendChild(el("span", "", "参数通过检查"));
      verdict.appendChild(
        el("span", "sub", "声明字段已定稿，当前前缀通过检查"),
      );
    } else if (
      frame.execution_ready &&
      plan &&
      !plan.executable &&
      frame.completeness !== "Complete"
    ) {
      // All declared members are final, but the prefix is not closed, so
      // the gate refuses to execute it as-is. Stopping the generation and
      // executing the raw prefix are two different decisions.
      verdict.className = "verdict warn";
      verdict.appendChild(el("span", "", "声明字段已定稿"));
      verdict.appendChild(
        el(
          "span",
          "sub",
          "声明成员已定稿；当前前缀未闭合，执行门拒绝：" +
            (plan.error ? plan.error.code + " " : "") +
            plan.label,
        ),
      );
    } else if (plan && plan.decision === "ambiguous") {
      verdict.className = "verdict bad";
      verdict.appendChild(el("span", "", "EXECUTION: BLOCKED"));
      verdict.appendChild(el("span", "sub", "两种读法"));
    } else if (frame.completeness === "Complete") {
      verdict.className = "verdict " + (plan && plan.executable ? "ok" : "bad");
      verdict.appendChild(el("span", "", "EXECUTION: " + (plan ? plan.label : "—")));
    } else {
      verdict.className = "verdict warn";
      verdict.appendChild(el("span", "", "EXECUTION: WAIT"));
      verdict.appendChild(el("span", "sub", plan ? plan.label : "还没定稿"));
    }
    const retry = $("st-retry");
    if (
      plan &&
      plan.retry &&
      plan.retry.prompt &&
      !plan.executable &&
      (frame.completeness === "Complete" ||
        frame.execution_ready ||
        plan.decision === "ambiguous")
    ) {
      retry.hidden = false;
      $("st-retry-text").textContent = plan.retry.prompt;
    } else {
      retry.hidden = true;
    }
    const deltas = api("deltas") ? parseJson(api("deltas")(scene.text, upto)) : null;
    const log = $("st-deltas");
    clear(log);
    const list = deltas && deltas.deltas ? deltas.deltas : [];
    if (!list.length) {
      log.appendChild(el("div", "empty", "当前前缀还没有结构 delta"));
    } else {
      for (const delta of list) {
        const row = el("div");
        row.appendChild(el("span", "at", "@" + delta.at));
        row.appendChild(el("span", "op", delta.op));
        const ptr = el("span", "ptr");
        ptr.textContent =
          delta.pointer +
          (delta.op === "append_text" && delta.text
            ? "  +" + JSON.stringify(delta.text)
            : delta.value
              ? "  = " + delta.value
              : "");
        row.appendChild(ptr);
        log.appendChild(row);
      }
      log.scrollTop = log.scrollHeight;
    }
    $("st-meta").textContent =
      "consumed " +
      upto +
      " / " +
      len +
      " 码元 · " +
      frame.completeness +
      " · members ready " +
      frame.ready +
      " / " +
      frame.seen +
      (frame.open_path ? " · open_path " + frame.open_path : "") +
      (frame.execution_ready
        ? plan && plan.executable
          ? " · 字段已定稿，当前前缀通过检查"
          : " · 字段已定稿，当前前缀被拒绝"
        : "");
    $("st-range").max = String(len);
    $("st-range").value = String(upto);
  }

  function streamTick() {
    if (!stState.playing || !stState.scenario) return;
    const len = stLength();
    if (stState.upto >= len) {
      stopStream();
      return;
    }
    const base = Math.max(1, Math.round(len / 130));
    stState.upto = Math.min(len, stState.upto + Math.max(1, Math.round(base * stState.factor)));
    renderStream();
    if (stState.upto >= len) {
      stopStream();
    } else {
      stState.timer = setTimeout(streamTick, 38);
    }
  }
  function toggleStream() {
    if (!stState.scenario) return;
    if (stState.playing) {
      stopStream();
      return;
    }
    if (stState.upto >= stLength()) stState.upto = 0;
    stState.playing = true;
    $("st-play").textContent = "⏸ 暂停";
    $("st-play").setAttribute("aria-pressed", "true");
    streamTick();
  }
  $("st-play").addEventListener("click", toggleStream);
  $("st-step").addEventListener("click", () => {
    stopStream();
    const len = stLength();
    stState.upto = Math.min(
      len,
      stState.upto + Math.max(1, Math.round(len / 80)),
    );
    renderStream();
  });
  $("st-reset").addEventListener("click", () => {
    stopStream();
    stState.upto = 0;
    renderStream();
  });
  $("st-speed").addEventListener("change", () => {
    stState.factor = Number($("st-speed").value) || 1;
  });
  $("st-range").addEventListener("input", () => {
    stopStream();
    stState.upto = Number($("st-range").value) || 0;
    renderStream();
  });

  const stScenarios = $("st-scenarios");
  for (const scenario of F.streamScenarios) {
    const button = el("button", "pill", scenario.label);
    button.type = "button";
    button.dataset.streamScenario = scenario.id;
    button.addEventListener("click", () => {
      stopStream();
      stState.scenario = scenario;
      stState.upto = 0;
      for (const other of stScenarios.querySelectorAll("button")) {
        other.setAttribute(
          "aria-pressed",
          String(other.dataset.streamScenario === scenario.id),
        );
      }
      renderStream();
    });
    stScenarios.appendChild(button);
  }
  if (F.streamScenarios.length) {
    stState.scenario = F.streamScenarios[0];
    stScenarios.querySelector("button").setAttribute("aria-pressed", "true");
  }

  // ---- rules ---------------------------------------------------------
  const verifiedRules = new Set();
  const rulesBody = $("rules-body");

  function ruleMatches(rule, query, filter) {
    if (filter !== "all") {
      if (filter === "info" || filter === "warning") {
        if (!rule.severity.split("/").includes(filter)) return false;
      } else if (rule.action !== filter) {
        return false;
      }
    }
    if (!query) return true;
    const haystack = (
      rule.code +
      " " +
      rule.name +
      " " +
      rule.trigger +
      " " +
      rule.sample
    ).toLowerCase();
    return haystack.includes(query.toLowerCase());
  }

  function renderRules() {
    const query = $("rules-search").value.trim();
    const filter = $("rules-filter").value;
    clear(rulesBody);
    let visible = 0;
    for (const rule of F.rules) {
      if (!ruleMatches(rule, query, filter)) continue;
      visible += 1;
      const tr = el("tr");
      tr.dataset.rule = rule.code;
      const code = el("td", "nowrap");
      code.appendChild(el("code", "", rule.code));
      if (verifiedRules.has(rule.code)) {
        code.appendChild(el("span", "pill ok", "✓"));
      }
      code.appendChild(el("br"));
      code.appendChild(el("span", "", rule.name));
      tr.appendChild(code);
      const severity = el("td");
      for (const part of rule.severity.split("/")) {
        severity.appendChild(
          el("span", "pill " + (part === "warning" ? "warn" : "info"), part),
        );
      }
      tr.appendChild(severity);
      tr.appendChild(el("td", "", rule.action));
      tr.appendChild(el("td", "", rule.trigger));
      const sample = el("td", "rule-sample");
      sample.textContent = rule.sample.replace(/\n/g, "⏎");
      tr.appendChild(sample);
      const action = el("td");
      const tryButton = el("button", "", "试用");
      tryButton.type = "button";
      tryButton.dataset.ruleTry = rule.code;
      tryButton.addEventListener("click", () => {
        fileRequest++;
        fileError.hidden = true;
        wbInput.value = rule.sample;
        $("wb-policy").value = "permissive";
        $("wb-skip-prose").checked = Boolean(rule.skipProse);
        policyHint();
        runWorkbench();
        setWbTab("repairs");
        document
          .getElementById("workbench")
          .scrollIntoView({ behavior: "smooth", block: "start" });
        const first = $("wb-repairs-body").querySelector("tr");
        if (first) {
          first.classList.add("flash");
          setTimeout(() => first.classList.remove("flash"), 1200);
        }
      });
      action.appendChild(tryButton);
      tr.appendChild(action);
      rulesBody.appendChild(tr);
    }
    $("rules-count").textContent =
      visible === F.rules.length
        ? F.rules.length + " 条规则"
        : visible + " / " + F.rules.length + " 条规则";
  }
  $("rules-search").addEventListener("input", renderRules);
  $("rules-filter").addEventListener("change", renderRules);
  $("rules-verify").addEventListener("click", () => {
    if (!api("analyze")) {
      $("rules-verify-out").textContent = "引擎未加载";
      return;
    }
    const failed = [];
    for (const rule of F.rules) {
      const fn = api(rule.skipProse ? "analyze_prose" : "analyze");
      const plan = fn
        ? parseJson(fn(rule.sample, "permissive", ""))
        : null;
      const ok =
        plan &&
        (plan.repairs || []).some((repair) => repair.rule === rule.code);
      if (ok) verifiedRules.add(rule.code);
      else failed.push(rule.code);
    }
    $("rules-verify-out").textContent = failed.length
      ? "自检 " +
        (F.rules.length - failed.length) +
        "/" +
        F.rules.length +
        " 通过；失败：" +
        failed.join(", ")
      : "自检 " + F.rules.length + "/" + F.rules.length + " 通过";
    renderRules();
  });

  // ---- readiness -----------------------------------------------------
  const rdState = { scenario: null };
  function rdRender() {
    if (!rdState.scenario) return;
    const fn = api("readiness");
    if (!fn) {
      $("rd-verdict").className = "verdict bad";
      $("rd-verdict").textContent = "liwenjson.js 没有加载";
      return;
    }
    const parsed = parseJson(fn(rdState.scenario.text, $("rd-schema").value));
    if (!parsed || parsed.error) {
      $("rd-verdict").className = "verdict bad";
      $("rd-verdict").textContent = "声明或输入无法解析";
      $("rd-meta").textContent = parsed && parsed.error ? parsed.error : "—";
      $("rd-syntax").textContent = "—";
      $("rd-schema-ready").textContent = "—";
      $("rd-settled").textContent = "—";
      clear($("rd-fields"));
      clear($("rd-events"));
      clear($("rd-timeline"));
      return;
    }
    $("rd-syntax").textContent = pct(parsed.syntax_permille);
    $("rd-schema-ready").textContent = pct(parsed.schema_permille);
    $("rd-settled").textContent = pct(parsed.settled_permille);
    const verdict = $("rd-verdict");
    clear(verdict);
    const v = parsed.verdict || { ok: false, total: 0, satisfied: 0, missing: [], mismatched: [] };
    if (v.ok) {
      verdict.className = "verdict ok";
      verdict.appendChild(el("span", "", "ALL DECLARED MEMBERS SATISFIED"));
      verdict.appendChild(el("span", "sub", v.satisfied + " / " + v.total + " 个必填成员"));
    } else {
      verdict.className = "verdict bad";
      verdict.appendChild(el("span", "", "NOT EXECUTABLE"));
      const details = [];
      if (v.missing && v.missing.length) details.push("缺失 " + v.missing.join(", "));
      for (const m of v.mismatched || []) {
        details.push(m.path + " 期望 " + m.expected + "，得到 " + m.got);
      }
      verdict.appendChild(el("span", "sub", details.join(" · ") || "见事件流"));
    }
    const fields = $("rd-fields");
    clear(fields);
    const fieldList = parsed.fields || [];
    if (!fieldList.length) {
      fields.appendChild(el("div", "hint", "没有顶级字段"));
    }
    for (const field of fieldList) {
      const row = el("div", "bar-row");
      row.appendChild(el("span", "name", field.key));
      const bar = el("div", "bar");
      const fill = el("i");
      fill.style.width = Math.max(0, Math.min(100, field.permille / 10)) + "%";
      bar.appendChild(fill);
      row.appendChild(bar);
      row.appendChild(el("span", "val", pct(field.permille)));
      fields.appendChild(row);
    }
    const events = $("rd-events");
    clear(events);
    const timeline = $("rd-timeline");
    clear(timeline);
    timeline.appendChild(el("span", "end", "100%"));
    const evs = parsed.events || [];
    const labels = {
      field_ready: "ready",
      field_invalid: "invalid",
      field_rejected: "reject",
      field_incomplete: "incomplete",
      root_ready: "root",
      root_invalid: "root✗",
    };
    for (const item of evs) {
      const e = item.event || {};
      const tr = el("tr");
      const kind = el("td");
      const good = e.kind === "field_ready" || e.kind === "root_ready";
      const bad = e.kind === "field_invalid" || e.kind === "field_rejected" || e.kind === "root_invalid";
      kind.appendChild(
        el("span", "pill " + (good ? "ok" : bad ? "bad" : "warn"), e.kind || "—"),
      );
      tr.appendChild(kind);
      tr.appendChild(el("td", "", e.path || "—"));
      tr.appendChild(el("td", "nowrap", pct(item.permille)));
      const detail = [];
      if (e.expected) detail.push("expected " + e.expected);
      if (e.got) detail.push("got " + e.got);
      if (typeof e.offset === "number") detail.push("offset " + e.offset);
      tr.appendChild(el("td", "", detail.join(" · ") || "—"));
      events.appendChild(tr);

      if (e.kind !== "field_incomplete" && e.path !== undefined) {
        const tick = el("span", "tick " + (good ? "ok" : bad ? "bad" : ""));
        tick.style.left = Math.max(0, Math.min(99.8, item.permille / 10)) + "%";
        const label = el("em", "", (labels[e.kind] || e.kind || "") + (e.path ? " " + e.path : ""));
        tick.appendChild(label);
        timeline.appendChild(tick);
      }
    }
    $("rd-meta").textContent =
      "输入 " +
      rdState.scenario.text.length +
      " 码元 · " +
      evs.length +
      " 个事件 · " +
      fieldList.length +
      " 个顶级字段";
  }
  const rdSamples = $("rd-samples");
  for (const scenario of F.readinessScenarios) {
    const button = el("button", "pill", scenario.label);
    button.type = "button";
    button.dataset.rdSample = scenario.id;
    button.addEventListener("click", () => {
      rdState.scenario = scenario;
      $("rd-schema").value = scenario.schema;
      for (const other of rdSamples.querySelectorAll("button")) {
        other.setAttribute(
          "aria-pressed",
          String(other.dataset.rdSample === scenario.id),
        );
      }
      rdRender();
    });
    rdSamples.appendChild(button);
  }
  if (F.readinessScenarios.length) {
    rdState.scenario = F.readinessScenarios[0];
    $("rd-schema").value = rdState.scenario.schema;
    rdSamples.querySelector("button").setAttribute("aria-pressed", "true");
  }
  $("rd-run").addEventListener("click", rdRender);

  // ---- CLI -----------------------------------------------------------
  const cliState = { cmd: "repair", flags: new Set() };
  const cliCmd = $("cli-cmd");
  for (const sub of F.cli.subcommands) {
    const opt = el("option", "", sub.label);
    opt.value = sub.id;
    cliCmd.appendChild(opt);
  }
  cliCmd.value = "repair";

  function quoteArg(value) {
    return /[^\w@%+=:,./-]/.test(value) ? "'" + value.replace(/'/g, "'\\''") + "'" : value;
  }
  function cliBuild() {
    const parts = ["liwenjson"];
    if (cliState.cmd !== "repair") parts.push(cliState.cmd);
    for (const flag of F.cli.flags) {
      if (!cliState.flags.has(flag.flag)) continue;
      if (!flag.cmds.includes(cliState.cmd)) continue;
      parts.push(flag.flag);
      if (flag.arg) parts.push(quoteArg(flag.arg));
    }
    if (["repair", "explain", "readiness", "llm"].includes(cliState.cmd)) {
      const file = $("cli-file").value;
      parts.push(file && file !== "-" ? quoteArg(file.startsWith("-") ? "./" + file : file) : "-");
    }
    $("cli-out").textContent = parts.join(" ");
  }
  function renderCliFlags() {
    const box = $("cli-flags");
    clear(box);
    for (const flag of F.cli.flags) {
      if (!flag.cmds.includes(cliState.cmd)) continue;
      const label = el("label", "check");
      label.title = flag.desc;
      const input = document.createElement("input");
      input.type = "checkbox";
      input.dataset.cliFlag = flag.flag;
      input.checked = cliState.flags.has(flag.flag);
      input.addEventListener("change", () => {
        if (input.checked) cliState.flags.add(flag.flag);
        else cliState.flags.delete(flag.flag);
        cliBuild();
      });
      label.appendChild(input);
      label.appendChild(el("span", "", flag.flag + (flag.arg ? " " + flag.arg : "")));
      box.appendChild(label);
    }
    cliBuild();
  }
  cliCmd.addEventListener("change", () => {
    cliState.cmd = cliCmd.value;
    renderCliFlags();
  });
  $("cli-file").addEventListener("input", cliBuild);
  renderCliFlags();

  const exitBody = $("cli-exit-body");
  for (const item of F.exitCodes) {
    const tr = el("tr");
    tr.appendChild(el("td", "nowrap", item.code));
    tr.appendChild(el("td", "", item.meaning));
    exitBody.appendChild(tr);
  }
  const errorBody = $("cli-error-body");
  for (const item of F.errors) {
    const tr = el("tr");
    tr.appendChild(el("td", "nowrap", item.code));
    tr.appendChild(el("td", "", item.variant));
    tr.appendChild(el("td", "nowrap", String(item.exit)));
    tr.appendChild(el("td", "", item.summary));
    errorBody.appendChild(tr);
  }

  // ---- surfaces ------------------------------------------------------
  const surfaceList = $("surface-list");
  F.surfaces.forEach((surface, index) => {
    const card = el("div", "card surface");
    card.appendChild(el("h3", "", surface.title));
    card.appendChild(el("span", "pill info", surface.tag));
    const line = el("div", "cmdline");
    const pre = el("pre", "short", surface.cmd);
    pre.id = "surface-cmd-" + index;
    const button = el("button", "", "复制");
    button.type = "button";
    button.dataset.copyTarget = pre.id;
    button.dataset.copy = pre.id;
    line.appendChild(pre);
    line.appendChild(button);
    card.appendChild(line);
    card.appendChild(el("p", "", surface.note));
    surfaceList.appendChild(card);
  });

  // ---- nav highlight -------------------------------------------------
  const navLinks = new Map();
  for (const link of document.querySelectorAll("[data-nav]")) {
    navLinks.set(link.dataset.nav, link);
  }
  if ("IntersectionObserver" in globalThis) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const link of navLinks.values()) link.removeAttribute("aria-current");
          const link = navLinks.get(entry.target.id);
          if (link) link.setAttribute("aria-current", "location");
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    for (const section of document.querySelectorAll("section.band[id]")) {
      observer.observe(section);
    }
  }

  // ---- editor shortcut ----------------------------------------------
  $("workbench").addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      runWorkbench();
    }
  });

  // ---- initial render ------------------------------------------------
  renderHero();
  if (F.workbenchSamples.length) {
    wbInput.value = F.workbenchSamples[0].text;
    $("wb-policy").value = F.workbenchSamples[0].policy;
    $("wb-skip-prose").checked = Boolean(F.workbenchSamples[0].skipProse);
    policyHint();
  }
  renderRules();
  runWorkbench();
  runGate();
  renderStream();
  renderDepth();
  rdRender();
})();
