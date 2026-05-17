import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { JSDOM } from "jsdom";
import { scrapeJobDetails } from "../../src/content/scraper";

describe("scrapeJobDetails", () => {
  it("extracts expected fields from fixture", () => {
    const fixturePath = resolve(process.cwd(), "tests/fixtures/job-page.html");
    const html = readFileSync(fixturePath, "utf8");
    const dom = new JSDOM(html, {
      url: "https://www.upwork.com/nx/s/job-details-viewer/jobs/~022055794304853882635"
    });

    Object.defineProperty(globalThis, "window", {
      value: dom.window,
      configurable: true
    });
    Object.defineProperty(globalThis, "document", {
      value: dom.window.document,
      configurable: true
    });

    const job = scrapeJobDetails(dom.window.document);

    expect(job.title).toContain("Jobber GraphQL");
    expect(job.postedMinutesAgo).toBe(16 * 60);
    expect(job.requiredConnects).toBe(13);
    expect(job.clientCountry).toBe("Canada");
    expect(job.clientLocalTime?.hour24).toBe(13);
    expect(job.memberSince).toContain("Member since");
  });
});
