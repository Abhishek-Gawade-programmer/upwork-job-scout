import type { ScrapedJob } from "../types";

function tryParseNuxtData(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function findString(payload: unknown, contains: string): string | null {
  if (typeof payload === "string") {
    return payload.toLowerCase().includes(contains.toLowerCase()) ? payload : null;
  }
  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = findString(item, contains);
      if (found) return found;
    }
  } else if (payload && typeof payload === "object") {
    for (const value of Object.values(payload as Record<string, unknown>)) {
      const found = findString(value, contains);
      if (found) return found;
    }
  }
  return null;
}

export function scrapeByNuxtState(root: ParentNode = document): Partial<ScrapedJob> {
  const nuxtNode = root.querySelector("#__NUXT_DATA__");
  const raw = nuxtNode?.textContent?.trim();
  if (!raw) return {};
  const parsed = tryParseNuxtData(raw);
  if (!parsed) return {};

  // Keep this conservative: we only read strings we can reliably locate.
  const memberSince = findString(parsed, "Member since");
  return { memberSince };
}
