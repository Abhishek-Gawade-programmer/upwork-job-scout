import { describe, expect, it } from "vitest";
import { getPostingAgeLeverScore } from "../../src/scoring/levers/postingAge";

describe("getPostingAgeLeverScore", () => {
  it("maps age buckets correctly", () => {
    expect(getPostingAgeLeverScore(2).score).toBe(0.3);
    expect(getPostingAgeLeverScore(60).score).toBe(0.4);
    expect(getPostingAgeLeverScore(180).score).toBe(1);
    expect(getPostingAgeLeverScore(720).score).toBe(0.7);
    expect(getPostingAgeLeverScore(2000).score).toBe(0.4);
    expect(getPostingAgeLeverScore(10000).score).toBe(0.2);
  });

  it("returns neutral when age is unavailable", () => {
    expect(getPostingAgeLeverScore(null).score).toBe(0.5);
  });
});
