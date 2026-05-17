import type { VerdictResult } from "../../scoring/types";

function warningClass(level: "info" | "warn" | "error"): string {
  if (level === "error") return "ujs-warn ujs-warn--error";
  if (level === "warn") return "ujs-warn ujs-warn--warn";
  return "ujs-warn ujs-warn--info";
}

function leverLabel(key: string): string {
  if (key === "day") return "Day advantage";
  if (key === "timeWindow") return "Client-time fit";
  if (key === "postingAge") return "Posting freshness";
  return key;
}

export function buildOverlayHtml(result: VerdictResult, collapsed: boolean): string {
  return `
    <div class="ujs-card">
      <div class="ujs-header">
        <div class="ujs-brandWrap">
          <span class="ujs-logo">UJS</span>
          <span class="ujs-title">Upwork Job Scout</span>
        </div>
        <div class="ujs-headerActions">
          <span class="ujs-pill ujs-pill--${result.verdict}">${result.verdict}</span>
          <button class="ujs-iconBtn" type="button" title="${collapsed ? "Expand card" : "Collapse card"}" data-action="toggle-collapse">
            ${collapsed ? "+" : "-"}
          </button>
        </div>
      </div>
      <div class="ujs-muted">Score: ${(result.score * 100).toFixed(1)} / 100</div>
      ${
        collapsed
          ? `<div class="ujs-muted ujs-muted--compact">${result.recommendation}</div>`
          : `
      ${result.levers
        .map(
          (lever) => `
            <div class="ujs-lever">
              <div class="ujs-leverRow">
                <span>${leverLabel(lever.key)}</span>
                <span>${Math.round(lever.score * 100)}%</span>
              </div>
              <div class="ujs-bar"><div class="ujs-barFill" style="width:${Math.round(lever.score * 100)}%"></div></div>
              <details class="ujs-explain">
                <summary>Why this score?</summary>
                <p>${lever.reason}</p>
              </details>
            </div>
          `
        )
        .join("")}
      <div class="ujs-muted">${result.recommendation}</div>
      <details class="ujs-explain ujs-explainGlobal">
        <summary>How this verdict is calculated</summary>
        <p>Final score = Day advantage (40%) + Client-time fit (40%) + Posting freshness (20%).</p>
        <p>Verdict thresholds: GO (>=75), WAIT (50-74), SKIP (<50).</p>
      </details>
      ${result.warnings.map((w) => `<div class="${warningClass(w.level)}">${w.message}</div>`).join("")}
      <div class="ujs-actions">
        <button class="ujs-btn" type="button" data-action="refresh">Refresh</button>
      </div>
      `
      }
    </div>
  `;
}
