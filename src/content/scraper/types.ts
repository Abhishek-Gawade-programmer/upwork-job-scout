export interface ClientLocalTime {
  raw: string;
  hour24: number;
  minute: number;
}

export interface ScrapedJob {
  jobUrl: string;
  title: string | null;
  postedRaw: string | null;
  postedMinutesAgo: number | null;
  requiredConnects: number | null;
  clientCountry: string | null;
  clientLocalTime: ClientLocalTime | null;
  paymentVerified: boolean | null;
  phoneVerified: boolean | null;
  hireRatePercent: number | null;
  jobsPosted: number | null;
  memberSince: string | null;
}
