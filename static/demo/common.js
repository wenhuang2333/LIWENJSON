"use strict";

// The MoonBit bundle calls the host hook at load time.
globalThis.liwenjson = Object.create(null);
function registerEngineFunction(name, entryPoint) {
  globalThis.liwenjson[name] = entryPoint;
}
globalThis.liwenjsonRegister1 = registerEngineFunction;
globalThis.liwenjsonRegister2 = registerEngineFunction;
globalThis.liwenjsonRegister3 = registerEngineFunction;

const themeControl = document.getElementById("theme-toggle");
if (themeControl) {
  const themeKey = "liwenjson-theme";
  let savedTheme;
  try {
    savedTheme = localStorage.getItem(themeKey);
  } catch {
    // Some browsers restrict storage for local files.
  }
  const themeLabels = { system: "跟随系统", light: "浅色", dark: "深色" };
  let theme = ["light", "dark"].includes(savedTheme) ? savedTheme : "system";
  const applyTheme = () => {
    if (theme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = theme;
    }
    themeControl.textContent = themeLabels[theme];
    themeControl.setAttribute("aria-label", "切换主题，当前：" + themeLabels[theme]);
  };
  applyTheme();
  themeControl.addEventListener("click", () => {
    theme = { system: "dark", dark: "light", light: "system" }[theme];
    applyTheme();
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // Some browsers restrict storage for local files.
    }
  });
}

const copyFeedback = document.getElementById("copy-feedback");
document.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-copy], button[data-copy-target]");
  if (!button) return;
  const target = document.getElementById(button.dataset.copyTarget || button.dataset.copy);
  if (!target || target.closest("[hidden]")) return;
  const text = target instanceof HTMLTableElement
    ? Array.from(target.rows, (row) => Array.from(row.cells, (cell) => cell.textContent.trim()).join("\t")).join("\n")
    : target.textContent;
  if (!text.trim()) return;
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch {
    const previousFocus = document.activeElement;
    const input = document.createElement("textarea");
    input.value = text;
    input.readOnly = true;
    input.className = "clipboard-buffer";
    document.body.append(input);
    input.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      // Keep a selectable representation for manual copying.
    } finally {
      input.remove();
      previousFocus?.focus({ preventScroll: true });
    }
    if (!copied) {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = globalThis.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }
  if (copyFeedback) {
    copyFeedback.textContent = copied ? "已复制到剪贴板" : "已选中文本，请手动复制";
    clearTimeout(copyFeedback.dismissTimer);
    copyFeedback.dismissTimer = setTimeout(() => { copyFeedback.textContent = ""; }, 2500);
  }
});
