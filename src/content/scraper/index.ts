import type { ScrapedJob } from "./types";
import { scrapeByDomAttributes } from "./strategies/dom-attrs";
import { scrapeByNuxtState } from "./strategies/nuxt-state";
import { scrapeByRegex } from "./strategies/text-regex";

function merge<T extends object>(base: T, extra: Partial<T>): T {
  const next = { ...base };
  (Object.keys(extra) as Array<keyof T>).forEach((key) => {
    const value = extra[key];
    if (value !== null && value !== undefined && value !== "") {
      next[key] = value;
    }
  });
  return next;
}

export function createEmptyScrapedJob(url: string): ScrapedJob {
  return {
    jobUrl: url,
    title: null,
    postedRaw: null,
    postedMinutesAgo: null,
    requiredConnects: null,
    clientCountry: null,
    clientLocalTime: null,
    paymentVerified: null,
    phoneVerified: null,
    hireRatePercent: null,
    jobsPosted: null,
    memberSince: null
  };
}

export function scrapeJobDetails(doc: Document = document): ScrapedJob {
  let result = createEmptyScrapedJob(window.location.href);
  result = merge(result, scrapeByNuxtState(doc));
  result = merge(result, scrapeByDomAttributes(doc));
  result = merge(result, scrapeByRegex(doc));
  return result;
}
