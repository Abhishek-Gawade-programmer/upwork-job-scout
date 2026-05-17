import { describe, expect, it } from "vitest";
import { scoreJob } from "../../src/scoring/score";
import type { ScrapedJob } from "../../src/content/scraper/types";

const job: ScrapedJob = {
  jobUrl: "https://www.upwork.com/nx/s/job-details-viewer/jobs/~123",
  title: "GraphQL Integration",
  postedRaw: "Posted 3 hours ago",
  postedMinutesAgo: 180,
  requiredConnects: 8,
  clientCountry: "Canada",
  clientLocalTime: { raw: "9:30 AM", hour24: 9, minute: 30 },
  paymentVerified: true,
  phoneVerified: true,
  hireRatePercent: 60,
  jobsPosted: 10,
  memberSince: "Member since 2022"
};

describe("scoreJob", () => {
  it("returns GO for strong timing signals", () => {
    const result = scoreJob(job, { day: 0, timeWindow: 0.8, postingAge: 0.2 });
    expect(result.verdict).toBe("GO");
    expect(result.score).toBeGreaterThanOrEqual(0.75);
  });

  it("returns SKIP for weak timing signals", () => {
    const result = scoreJob(
      {
        ...job,
        postedMinutesAgo: 2,
        clientLocalTime: { raw: "2:00 AM", hour24: 2, minute: 0 },
        clientCountry: "Unknownland"
      },
      { day: 0, timeWindow: 0.8, postingAge: 0.2 }
    );
    expect(result.verdict).toBe("SKIP");
    expect(result.score).toBeLessThan(0.5);
  });

  it("normalizes invalid weights", () => {
    const result = scoreJob(job, { day: 0, timeWindow: 0, postingAge: 0 });
    expect(result.score).toBeGreaterThan(0);
  });
});
