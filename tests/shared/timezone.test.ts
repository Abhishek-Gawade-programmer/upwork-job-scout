import { describe, expect, it } from "vitest";
import { getHoursUntilWindow, parseClientClockText } from "../../src/shared/timezone";

describe("parseClientClockText", () => {
  it("parses country and time from combined label", () => {
    const parsed = parseClientClockText("Canada 1:31 PM");
    expect(parsed.country).toBe("Canada");
    expect(parsed.time?.hour24).toBe(13);
    expect(parsed.time?.minute).toBe(31);
  });

  it("supports bullet separator formatting", () => {
    const parsed = parseClientClockText("Canada · 1:31 PM");
    expect(parsed.country).toBe("Canada");
    expect(parsed.time?.hour24).toBe(13);
  });

  it("returns country-only when time is missing", () => {
    const parsed = parseClientClockText("Canada");
    expect(parsed.country).toBe("Canada");
    expect(parsed.time).toBeNull();
  });
});

describe("getHoursUntilWindow", () => {
  it("returns same-day offset if before target", () => {
    expect(getHoursUntilWindow(8, 0, 9, 0)).toBe(1);
  });

  it("rolls to next day when after target", () => {
    expect(getHoursUntilWindow(23, 0, 9, 0)).toBe(10);
  });
});
