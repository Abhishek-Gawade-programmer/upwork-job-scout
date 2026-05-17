import type { ScrapedJob } from "../content/scraper/types";
import type { VerdictResult } from "../scoring/types";

const SESSION_KEY = "tabVerdicts";

interface StoredTabVerdict {
  job: ScrapedJob;
  verdict: VerdictResult;
}

type TabVerdictMap = Record<string, StoredTabVerdict>;

async function getMap(): Promise<TabVerdictMap> {
  const data = await chrome.storage.session.get(SESSION_KEY);
  return (data[SESSION_KEY] as TabVerdictMap | undefined) ?? {};
}

async function setMap(map: TabVerdictMap): Promise<void> {
  await chrome.storage.session.set({ [SESSION_KEY]: map });
}

async function upsertForTab(tabId: number, value: StoredTabVerdict): Promise<void> {
  const map = await getMap();
  map[String(tabId)] = value;
  await setMap(map);
}

async function getForTab(tabId: number): Promise<StoredTabVerdict | null> {
  const map = await getMap();
  return map[String(tabId)] ?? null;
}

async function removeForTab(tabId: number): Promise<void> {
  const map = await getMap();
  delete map[String(tabId)];
  await setMap(map);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "UPSERT_VERDICT") {
    if (sender.tab?.id !== undefined) {
      void upsertForTab(sender.tab.id, message.payload as StoredTabVerdict);
    }
    sendResponse({ ok: true });
    return true;
  }

  if (message?.type === "GET_ACTIVE_VERDICT") {
    void chrome.tabs.query({ active: true, currentWindow: true }).then(async (tabs) => {
      const activeTabId = tabs[0]?.id;
      if (activeTabId === undefined) {
        sendResponse({ verdict: null });
        return;
      }
      const stored = await getForTab(activeTabId);
      sendResponse({ verdict: stored?.verdict ?? null, job: stored?.job ?? null });
    });
    return true;
  }

  return false;
});

chrome.tabs.onRemoved.addListener((tabId) => {
  void removeForTab(tabId);
});

chrome.tabs.onUpdated.addListener((_tabId, changeInfo) => {
  if (changeInfo.status === "loading") {
    // Fresh page load will push a new verdict from content script.
  }
});

chrome.tabs.onActivated.addListener(() => {
  // Popup requests active tab verdict on demand.
});
