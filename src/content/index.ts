import { scoreJob } from "../scoring/score";
import { DEFAULT_WEIGHTS } from "../scoring/weights";
import { loadSettings } from "../shared/storage";
import { renderOverlay } from "./overlay/mount";
import { scrapeJobDetails } from "./scraper";

let lastUrl = "";
let scanTimer: number | null = null;

async function runScan(): Promise<void> {
  const payload = scrapeJobDetails(document);
  const settings = await loadSettings();
  const verdict = scoreJob(payload, settings.weights ?? DEFAULT_WEIGHTS);
  renderOverlay(verdict, () => void runScan());

  chrome.runtime.sendMessage({
    type: "UPSERT_VERDICT",
    payload: {
      job: payload,
      verdict
    }
  });
}

function scheduleScan(): void {
  if (scanTimer) {
    window.clearTimeout(scanTimer);
  }
  scanTimer = window.setTimeout(() => {
    void runScan();
  }, 250);
}

function onPotentialRouteChange(): void {
  if (window.location.href !== lastUrl) {
    lastUrl = window.location.href;
    scheduleScan();
  }
}

export function bootContentScanner(): void {
  lastUrl = window.location.href;
  scheduleScan();

  const observer = new MutationObserver(() => {
    onPotentialRouteChange();
    scheduleScan();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

bootContentScanner();
