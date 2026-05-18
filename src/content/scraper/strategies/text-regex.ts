import type { ScrapedJob } from "../types";
import { parseClientClockText } from "../../../shared/timezone";

const POSTED_RE = /Posted\s+(\d+)\s+(minute|hour|day)s?\s+ago/i;
const CONNECTS_RE = /Required Connects to submit a proposal:\s*(\d+)/i;
const HIRE_RATE_RE = /(\d+)%\s*hire\s*rate/i;
const JOBS_POSTED_RE = /(\d+)\s*jobs?\s*posted/i;
const MEMBER_SINCE_RE = /Member since\s+[A-Za-z]+\s+\d{1,2},?\s+\d{4}|Member since\s+\d{4}/i;
const TIME_RE = /\d{1,2}:\d{2}\s*(AM|PM)/i;

export function parsePostedMinutes(text: string | null): number | null {
  if (!text) return null;
  const match = text.match(POSTED_RE);
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  if (unit.startsWith("minute")) return amount;
  if (unit.startsWith("hour")) return amount * 60;
  return amount * 24 * 60;
}

export function scrapeByRegex(root: ParentNode = document): Partial<ScrapedJob> {
  const node = root as Node;
  const isDocument = node.nodeType === 9;
  const text = isDocument
    ? ((root as Document).body?.textContent ?? (root as Document).documentElement?.textContent ?? "")
    : (node.textContent ?? "");
  const postedRaw = text.match(POSTED_RE)?.[0] ?? null;
  const requiredConnects = Number(text.match(CONNECTS_RE)?.[1] ?? "") || null;
  const hireRatePercent = Number(text.match(HIRE_RATE_RE)?.[1] ?? "") || null;
  const jobsPosted = Number(text.match(JOBS_POSTED_RE)?.[1] ?? "") || null;
  const memberSince = text.match(MEMBER_SINCE_RE)?.[0] ?? null;

  const localTimeCandidate = findClientClockCandidate(root);

  const parsedClock = localTimeCandidate ? parseClientClockText(localTimeCandidate) : null;

  return {
    postedRaw,
    postedMinutesAgo: parsePostedMinutes(postedRaw),
    requiredConnects,
    hireRatePercent,
    jobsPosted,
    memberSince,
    clientCountry: parsedClock?.country ?? null,
    clientLocalTime: parsedClock?.time ?? null
  };
}

function findClientClockCandidate(root: ParentNode): string | null {
  const compactCandidate = Array.from(root.querySelectorAll("div,span,li,p,strong"))
    .map((el) => el.textContent?.trim() ?? "")
    .filter(Boolean)
    .find((value) => TIME_RE.test(value) && value.length <= 80);

  if (compactCandidate) return compactCandidate;

  const lines = ((root as Node).textContent ?? "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const timeIndex = lines.findIndex((line) => TIME_RE.test(line));
  if (timeIndex === -1) return null;

  const timeLine = lines[timeIndex];
  const previousLine = lines
    .slice(Math.max(0, timeIndex - 4), timeIndex)
    .reverse()
    .find((line) => /^[A-Za-z][A-Za-z\s.'-]{1,60}$/.test(line));

  return previousLine ? `${previousLine} ${timeLine}` : timeLine;
}
