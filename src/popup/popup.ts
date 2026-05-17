import type { VerdictResult } from "../scoring/types";

interface ActiveVerdictResponse {
  verdict: VerdictResult | null;
}

function leverLabel(key: string): string {
  if (key === "day") return "Day advantage";
  if (key === "timeWindow") return "Client-time fit";
  if (key === "postingAge") return "Posting freshness";
  return key;
}

function render(verdict: VerdictResult | null): void {
  const app = document.getElementById("app");
  if (!app) return;

  if (!verdict) {
    app.innerHTML = `
      <div class="title">Upwork Job Scout</div>
      <div class="muted">Open an Upwork job-details tab to see a verdict.</div>
      <div class="actions">
        <button id="open-options" class="btn">Open settings</button>
      </div>
    `;
  } else {
    app.innerHTML = `
      <div class="title">Upwork Job Scout</div>
      <span class="pill ${verdict.verdict}">${verdict.verdict}</span>
      <div class="muted">Score: ${(verdict.score * 100).toFixed(1)} / 100</div>
      ${verdict.levers
        .map(
          (lever) => `
          <div class="lever">
            <div class="lever-row">
              <span>${leverLabel(lever.key)}</span>
              <span>${Math.round(lever.score * 100)}%</span>
            </div>
            <div class="bar"><div class="fill" style="width:${Math.round(lever.score * 100)}%"></div></div>
            <details class="why">
              <summary>Why?</summary>
              <p>${lever.reason}</p>
            </details>
          </div>
        `
        )
        .join("")}
      <div class="muted">${verdict.recommendation}</div>
      ${verdict.warnings.map((w) => `<div class="warn ${w.level}">${w.message}</div>`).join("")}
      <div class="actions">
        <button id="open-options" class="btn">Open settings</button>
      </div>
    `;
  }

  document.getElementById("open-options")?.addEventListener("click", () => {
    chrome.runtime.openOptionsPage();
  });
}

async function boot(): Promise<void> {
  const response = (await chrome.runtime.sendMessage({
    type: "GET_ACTIVE_VERDICT"
  })) as ActiveVerdictResponse;
  render(response?.verdict ?? null);
}

void boot();
