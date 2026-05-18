import { describe, expect, it } from "vitest";
import { getTimezoneFromCountry } from "../../src/shared/countries";

describe("getTimezoneFromCountry", () => {
  it("recognizes common high-spend country names and aliases", () => {
    expect(getTimezoneFromCountry("Canada")).toBe("America/Toronto");
    expect(getTimezoneFromCountry("Australia")).toBe("Australia/Sydney");
    expect(getTimezoneFromCountry("UK")).toBe("Europe/London");
    expect(getTimezoneFromCountry("United Kingdom")).toBe("Europe/London");
    expect(getTimezoneFromCountry("Great Britain")).toBe("Europe/London");
  });

  it("can recover country names from noisy sidebar text", () => {
    expect(getTimezoneFromCountry("Payment verified Phone number verified Canada 12:25 AM")).toBe("America/Toronto");
  });

  it("returns null for unsupported countries", () => {
    expect(getTimezoneFromCountry("Unknownland")).toBeNull();
  });
});
