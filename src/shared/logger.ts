type Level = "info" | "warn" | "error";

export function log(level: Level, message: string, payload?: unknown): void {
  const prefix = "[UpworkJobScout]";
  if (payload === undefined) {
    console[level](`${prefix} ${message}`);
    return;
  }
  console[level](`${prefix} ${message}`, payload);
}
