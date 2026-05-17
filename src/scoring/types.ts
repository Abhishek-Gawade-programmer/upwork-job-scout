export type VerdictKind = "GO" | "WAIT" | "SKIP";
export type WarningLevel = "info" | "warn" | "error";

export interface LeverScore {
  key: "day" | "timeWindow" | "postingAge";
  score: number;
  reason: string;
}

export interface WarningSignal {
  key: string;
  level: WarningLevel;
  message: string;
}

export interface ScoreWeights {
  day: number;
  timeWindow: number;
  postingAge: number;
}

export interface VerdictResult {
  verdict: VerdictKind;
  score: number;
  levers: LeverScore[];
  warnings: WarningSignal[];
  recommendation: string;
  generatedAt: string;
}
