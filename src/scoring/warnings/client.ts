import type { ScrapedJob } from "../../content/scraper/types";
import type { WarningSignal } from "../types";
import { getTimezoneFromCountry } from "../../shared/countries";

function parseMemberSinceYear(memberSince: string | null): number | null {
  if (!memberSince) return null;
  const match = memberSince.match(/(\d{4})/);
  return match ? Number(match[1]) : null;
}

export function getClientWarnings(job: ScrapedJob): WarningSignal[] {
  const warnings: WarningSignal[] = [];

  if (job.paymentVerified === false) {
    warnings.push({
      key: "payment_not_verified",
      level: "error",
      message: "Payment is not verified."
    });
  }

  if (job.phoneVerified === false) {
    warnings.push({
      key: "phone_not_verified",
      level: "warn",
      message: "Phone number is not verified."
    });
  }

  const memberYear = parseMemberSinceYear(job.memberSince);
  if (memberYear !== null) {
    const years = new Date().getFullYear() - memberYear;
    if (years < 1 && (job.jobsPosted ?? 0) <= 1) {
      warnings.push({
        key: "brand_new_client",
        level: "warn",
        message: "Brand new client with limited history."
      });
    }
  }

  if ((job.hireRatePercent ?? 100) === 0 && (job.jobsPosted ?? 0) >= 3) {
    warnings.push({
      key: "low_hire_rate",
      level: "warn",
      message: "Client has 0% hire rate across several postings."
    });
  }

  if (!getTimezoneFromCountry(job.clientCountry)) {
    warnings.push({
      key: "unknown_region",
      level: "info",
      message: "Client region is outside default high-spend timezone map."
    });
  }

  if ((job.requiredConnects ?? 0) >= 16) {
    warnings.push({
      key: "high_connect_cost",
      level: "info",
      message: "High connects requirement suggests expensive boosting."
    });
  }

  return warnings;
}
