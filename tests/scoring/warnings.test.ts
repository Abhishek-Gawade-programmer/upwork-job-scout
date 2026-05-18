import { describe, expect, it } from "vitest";
import { getClientWarnings } from "../../src/scoring/warnings/client";
import type { ScrapedJob } from "../../src/content/scraper/types";

const baseJob: ScrapedJob = {
  jobUrl: "https://www.upwork.com/nx/s/job-details-viewer/jobs/~123",
  title: "Test",
  postedRaw: "Posted 2 hours ago",
  postedMinutesAgo: 120,
  requiredConnects: 16,
  clientCountry: "Unknownland",
  clientLocalTime: { raw: "10:30 AM", hour24: 10, minute: 30 },
  paymentVerified: false,
  phoneVerified: false,
  hireRatePercent: 0,
  jobsPosted: 5,
  memberSince: `Member since ${new Date().getFullYear()}`
};

describe("getClientWarnings", () => {
  it("creates warning set for risky profile", () => {
    const warnings = getClientWarnings(baseJob);
    expect(warnings.some((w) => w.key === "payment_not_verified")).toBe(true);
    expect(warnings.some((w) => w.key === "phone_not_verified")).toBe(true);
    expect(warnings.some((w) => w.key === "low_hire_rate")).toBe(true);
    expect(warnings.some((w) => w.key === "unknown_region")).toBe(true);
    expect(warnings.some((w) => w.key === "high_connect_cost")).toBe(true);
  });

  it("returns fewer warnings for trusted profile", () => {
    const warnings = getClientWarnings({
      ...baseJob,
      requiredConnects: 8,
      clientCountry: "Canada",
      paymentVerified: true,
      phoneVerified: true,
      hireRatePercent: 80,
      jobsPosted: 20,
      memberSince: "Member since 2020"
    });

    expect(warnings.some((w) => w.key === "payment_not_verified")).toBe(false);
    expect(warnings.some((w) => w.key === "unknown_region")).toBe(false);
  });

  it("does not show unknown region for Australia or UK clients", () => {
    for (const country of ["Australia", "UK", "United Kingdom"]) {
      const warnings = getClientWarnings({
        ...baseJob,
        clientCountry: country,
        paymentVerified: true,
        phoneVerified: true,
        hireRatePercent: 80,
        jobsPosted: 20
      });

      expect(warnings.some((w) => w.key === "unknown_region")).toBe(false);
    }
  });
});
