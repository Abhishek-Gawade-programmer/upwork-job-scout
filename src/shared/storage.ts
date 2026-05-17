import type { ScoreWeights } from "../scoring/types";

export const SETTINGS_KEY = "jobScoutSettings";

export interface JobScoutSettings {
  weights: ScoreWeights;
}

export const DEFAULT_SETTINGS: JobScoutSettings = {
  weights: {
    day: 0.4,
    timeWindow: 0.4,
    postingAge: 0.2
  }
};

export async function loadSettings(): Promise<JobScoutSettings> {
  const data = await chrome.storage.sync.get(SETTINGS_KEY);
  return data[SETTINGS_KEY] ?? DEFAULT_SETTINGS;
}

export async function saveSettings(settings: JobScoutSettings): Promise<void> {
  await chrome.storage.sync.set({ [SETTINGS_KEY]: settings });
}
