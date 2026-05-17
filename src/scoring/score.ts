import type { ScrapedJob } from "../content/scraper/types";
import { getClientWeekday, getHoursUntilWindow } from "../shared/timezone";
import { getDayLeverScore } from "./levers/day";
import { getPostingAgeLeverScore } from "./levers/postingAge";
import { getTimeWindowLeverScore } from "./levers/timeWindow";
import type { ScoreWeights, VerdictKind, VerdictResult } from "./types";
import { THRESHOLDS, DEFAULT_WEIGHTS } from "./weights";
import { getClientWarnings } from "./warnings/client";

function clampWeights(weights: ScoreWeights): ScoreWeights {
  const safe = {
    day: Math.max(0, weights.day),
    timeWindow: Math.max(0, weights.timeWindow),
    postingAge: Math.max(0, weights.postingAge)
  };
  const sum = safe.day + safe.timeWindow + safe.postingAge;
  if (sum === 0) return DEFAULT_WEIGHTS;
  return {
    day: safe.day / sum,
    timeWindow: safe.timeWindow / sum,
    postingAge: safe.postingAge / sum
  };
}

function getVerdict(score: number): VerdictKind {
  if (score >= THRESHOLDS.go) return "GO";
  if (score >= THRESHOLDS.wait) return "WAIT";
  return "SKIP";
}

function buildRecommendation(verdict: VerdictKind, job: ScrapedJob): string {
  if (verdict === "GO") {
    return "Apply now. Timing signals are favorable.";
  }

  if (verdict === "WAIT" && job.clientLocalTime) {
    const hours = getHoursUntilWindow(job.clientLocalTime.hour24, job.clientLocalTime.minute);
    return `Wait for next client morning window in about ${hours} hours.`;
  }

  if (verdict === "WAIT") {
    return "Consider waiting for a stronger timing window.";
  }

  return "Skip for now. Recheck during Tue-Thu, 9:00-11:30 client time.";
}

export function scoreJob(job: ScrapedJob, weights: ScoreWeights = DEFAULT_WEIGHTS): VerdictResult {
  const normalized = clampWeights(weights);
  const weekday = getClientWeekday(job.clientCountry);

  const dayLever = getDayLeverScore(weekday);
  const timeLever = getTimeWindowLeverScore(job.clientLocalTime?.hour24 ?? null, job.clientLocalTime?.minute ?? 0);
  const postingLever = getPostingAgeLeverScore(job.postedMinutesAgo);

  const finalScore =
    dayLever.score * normalized.day +
    timeLever.score * normalized.timeWindow +
    postingLever.score * normalized.postingAge;

  const verdict = getVerdict(finalScore);
  const warnings = getClientWarnings(job);

  return {
    verdict,
    score: Math.round(finalScore * 1000) / 1000,
    levers: [dayLever, timeLever, postingLever],
    warnings,
    recommendation: buildRecommendation(verdict, job),
    generatedAt: new Date().toISOString()
  };
}
