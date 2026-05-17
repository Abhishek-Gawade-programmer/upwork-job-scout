import { describe, expect, it } from "vitest";
import { getTimeWindowLeverScore } from "../../src/scoring/levers/timeWindow";

describe("getTimeWindowLeverScore", () => {
  it("scores prime morning window highest", () => {
    expect(getTimeWindowLeverScore(9, 0).score).toBe(1);
    expect(getTimeWindowLeverScore(11, 30).score).toBe(1);
  });

  it("scores adjacent windows as medium", () => {
    expect(getTimeWindowLeverScore(8, 59).score).toBe(0.65);
    expect(getTimeWindowLeverScore(11, 31).score).toBe(0.65);
    expect(getTimeWindowLeverScore(13, 30).score).toBe(0.65);
  });

  it("scores evening and overnight windows lower", () => {
    expect(getTimeWindowLeverScore(19, 0).score).toBe(0.4);
    expect(getTimeWindowLeverScore(23, 0).score).toBe(0.1);
    expect(getTimeWindowLeverScore(3, 0).score).toBe(0.1);
  });

  it("falls back to neutral when unavailable", () => {
    expect(getTimeWindowLeverScore(null).score).toBe(0.5);
  });
});
