import type { ClientLocalTime } from "../content/scraper/types";
import { getTimezoneFromCountry } from "./countries";

const LOCAL_TIME_RE = /(\d{1,2}):(\d{2})\s*(AM|PM)/i;

export interface ParsedClientClock {
  country: string | null;
  time: ClientLocalTime | null;
}

function normalizeHour(hour12: number, period: string): number {
  const isPm = period.toUpperCase() === "PM";
  if (hour12 === 12) {
    return isPm ? 12 : 0;
  }
  return isPm ? hour12 + 12 : hour12;
}

export function parseClientClockText(input: string): ParsedClientClock {
  const trimmed = input.trim();
  if (!trimmed) {
    return { country: null, time: null };
  }

  const match = trimmed.match(LOCAL_TIME_RE);
  if (!match) {
    return { country: trimmed, time: null };
  }

  const country = trimmed.replace(match[0], "").replace(/[|·-]+/g, " ").trim() || null;
  const hour12 = Number(match[1]);
  const minute = Number(match[2]);
  const hour24 = normalizeHour(hour12, match[3]);

  return {
    country,
    time: {
      raw: match[0],
      hour24,
      minute
    }
  };
}

export function getClientWeekday(country: string | null, date = new Date()): number | null {
  const timeZone = getTimezoneFromCountry(country);
  if (!timeZone) return null;
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short"
  }).format(date);
  const map: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };
  return map[weekday] ?? null;
}

export function getHoursUntilWindow(
  hour24: number,
  minute: number,
  targetHour = 9,
  targetMinute = 0
): number {
  const current = hour24 * 60 + minute;
  const target = targetHour * 60 + targetMinute;
  const minutes = current <= target ? target - current : 24 * 60 - current + target;
  return Math.round((minutes / 60) * 10) / 10;
}
