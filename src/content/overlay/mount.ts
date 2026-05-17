import styles from "./styles.css?inline";
import { buildOverlayHtml } from "./view";
import type { VerdictResult } from "../../scoring/types";

const ROOT_ID = "upwork-job-scout-overlay-root";
let overlayCollapsed = false;

function getOrCreateHost(): ShadowRoot {
  let host = document.getElementById(ROOT_ID);
  if (!host) {
    host = document.createElement("div");
    host.id = ROOT_ID;
    document.body.appendChild(host);
  }
  if (!host.shadowRoot) {
    return host.attachShadow({ mode: "open" });
  }
  return host.shadowRoot;
}

export function renderOverlay(result: VerdictResult, onRefresh: () => void): void {
  const shadowRoot = getOrCreateHost();
  shadowRoot.innerHTML = `
    <style>${styles}</style>
    ${buildOverlayHtml(result, overlayCollapsed)}
  `;

  const refreshBtn = shadowRoot.querySelector<HTMLButtonElement>("[data-action='refresh']");
  refreshBtn?.addEventListener("click", onRefresh);

  const collapseBtn = shadowRoot.querySelector<HTMLButtonElement>("[data-action='toggle-collapse']");
  collapseBtn?.addEventListener("click", () => {
    overlayCollapsed = !overlayCollapsed;
    renderOverlay(result, onRefresh);
  });
}
