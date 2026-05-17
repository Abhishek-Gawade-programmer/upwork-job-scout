import type { ScrapedJob } from "../types";
import { parseClientClockText } from "../../../shared/timezone";
import { parsePostedMinutes } from "./text-regex";

function readText(root: ParentNode, selectors: string[]): string | null {
  for (const selector of selectors) {
    const node = root.querySelector(selector);
    const text = node?.textContent?.trim();
    if (text) return text;
  }
  return null;
}

function parseBool(text: string | null): boolean | null {
  if (!text) return null;
  if (/verified/i.test(text)) return !/not verified/i.test(text);
  return null;
}

export function scrapeByDomAttributes(root: ParentNode = document): Partial<ScrapedJob> {
  const title = readText(root, ["h1", "[data-test='job-title']", "[data-cy='job-title']"]);
  const postedRaw = readText(root, ["[data-test='posted-on']", "[data-cy='posted-on']", "small, .text-muted"]);
  const localClock = readText(root, [
    "[data-test='client-location']",
    "[data-cy='client-location']",
    "[data-qa='client-location']",
    ".air3-badge"
  ]);

  const parsedClock = localClock ? parseClientClockText(localClock) : null;

  const paymentText = readText(root, ["[data-test='payment-verified']", "[data-cy='payment-verified']", "body"]);
  const phoneText = readText(root, ["[data-test='phone-verified']", "[data-cy='phone-verified']", "body"]);

  return {
    title,
    postedRaw,
    postedMinutesAgo: parsePostedMinutes(postedRaw),
    clientCountry: parsedClock?.country ?? null,
    clientLocalTime: parsedClock?.time ?? null,
    paymentVerified: parseBool(paymentText),
    phoneVerified: parseBool(phoneText)
  };
}
