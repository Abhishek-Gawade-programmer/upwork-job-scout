import type { LeverScore } from "../types";

export function getTimeWindowLeverScore(hour24: number | null, minute = 0): LeverScore {
  if (hour24 === null || Number.isNaN(hour24)) {
    return {
      key: "timeWindow",
      score: 0.5,
      reason: "Client local time unavailable. Using neutral score."
    };
  }

  const minutes = hour24 * 60 + minute;

  // 09:00 - 11:30
  if (minutes >= 540 && minutes <= 690) {
    return {
      key: "timeWindow",
      score: 1,
      reason: "Client is in the prime morning hiring window."
    };
  }

  // 07:00-09:00 or 11:30-13:30
  if ((minutes >= 420 && minutes < 540) || (minutes > 690 && minutes <= 810)) {
    return {
      key: "timeWindow",
      score: 0.65,
      reason: "Client is near the best hiring window."
    };
  }

  // 18:00-22:00
  if (minutes >= 1080 && minutes <= 1320) {
    return {
      key: "timeWindow",
      score: 0.4,
      reason: "Evening window. Some review activity, less reliable."
    };
  }

  // 22:00-07:00
  if (minutes > 1320 || minutes < 420) {
    return {
      key: "timeWindow",
      score: 0.1,
      reason: "Late-night window. Proposal likely buried by morning."
    };
  }

  return {
    key: "timeWindow",
    score: 0.5,
    reason: "Midday window with mixed response rates."
  };
}
