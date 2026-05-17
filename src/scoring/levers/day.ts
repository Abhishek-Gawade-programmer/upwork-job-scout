import type { LeverScore } from "../types";

const SCORES: Record<number, number> = {
  0: 0.75, // Sun
  1: 0.7, // Mon
  2: 1.0, // Tue
  3: 1.0, // Wed
  4: 1.0, // Thu
  5: 0.45, // Fri
  6: 0.1 // Sat
};

export function getDayLeverScore(weekday: number | null): LeverScore {
  if (weekday === null || !(weekday in SCORES)) {
    return {
      key: "day",
      score: 0.5,
      reason: "Client weekday unavailable. Using neutral score."
    };
  }

  const score = SCORES[weekday];
  let reason = "Neutral weekday.";
  if ([2, 3, 4].includes(weekday)) reason = "Power day (Tue-Thu).";
  if (weekday === 0) reason = "Sunday has lower competition than weekdays.";
  if (weekday === 6) reason = "Saturday has lowest win rate.";
  if (weekday === 5) reason = "Friday trends weaker than mid-week.";

  return {
    key: "day",
    score,
    reason
  };
}
