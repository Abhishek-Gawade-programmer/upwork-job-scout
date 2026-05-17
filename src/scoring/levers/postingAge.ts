import type { LeverScore } from "../types";

export function getPostingAgeLeverScore(postedMinutesAgo: number | null): LeverScore {
  if (postedMinutesAgo === null || Number.isNaN(postedMinutesAgo)) {
    return {
      key: "postingAge",
      score: 0.5,
      reason: "Posting age unavailable. Using neutral score."
    };
  }

  if (postedMinutesAgo <= 5) {
    return {
      key: "postingAge",
      score: 0.3,
      reason: "Rush bracket (0-5 min): most crowded, low win rate."
    };
  }

  if (postedMinutesAgo <= 120) {
    return {
      key: "postingAge",
      score: 0.4,
      reason: "Early rush period (5 min-2 h): often over-competitive."
    };
  }

  if (postedMinutesAgo <= 240) {
    return {
      key: "postingAge",
      score: 1,
      reason: "Sweet spot (2-4 h): strongest win-rate window."
    };
  }

  if (postedMinutesAgo <= 1440) {
    return {
      key: "postingAge",
      score: 0.7,
      reason: "Same-day posting: still viable."
    };
  }

  if (postedMinutesAgo <= 4320) {
    return {
      key: "postingAge",
      score: 0.4,
      reason: "1-3 days old: moderate chance, often stale."
    };
  }

  return {
    key: "postingAge",
    score: 0.2,
    reason: "Older than 3 days: low expected visibility."
  };
}
