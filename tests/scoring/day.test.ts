import { describe, expect, it } from "vitest";
import { getDayLeverScore } from "../../src/scoring/levers/day";

describe("getDayLeverScore", () => {
  it("returns expected weekday scores", () => {
    expect(getDayLeverScore(0).score).toBe(0.75);
    expect(getDayLeverScore(1).score).toBe(0.7);
    expect(getDayLeverScore(2).score).toBe(1);
    expect(getDayLeverScore(3).score).toBe(1);
    expect(getDayLeverScore(4).score).toBe(1);
    expect(getDayLeverScore(5).score).toBe(0.45);
    expect(getDayLeverScore(6).score).toBe(0.1);
  });

  it("falls back to neutral for unknown weekday", () => {
    expect(getDayLeverScore(null).score).toBe(0.5);
    expect(getDayLeverScore(10).score).toBe(0.5);
  });
});
