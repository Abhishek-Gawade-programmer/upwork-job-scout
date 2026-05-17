import type { ScoreWeights } from "./types";

export const DEFAULT_WEIGHTS: ScoreWeights = {
  day: 0.4,
  timeWindow: 0.4,
  postingAge: 0.2
};

export const THRESHOLDS = {
  go: 0.75,
  wait: 0.5
};
