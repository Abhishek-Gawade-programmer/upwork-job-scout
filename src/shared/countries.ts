const COUNTRY_TO_TIMEZONE: Record<string, string> = {
  au: "Australia/Sydney",
  australia: "Australia/Sydney",
  britain: "Europe/London",
  canada: "America/Toronto",
  england: "Europe/London",
  "united states": "America/New_York",
  usa: "America/New_York",
  us: "America/New_York",
  india: "Asia/Kolkata",
  pakistan: "Asia/Karachi",
  "great britain": "Europe/London",
  "united kingdom": "Europe/London",
  uk: "Europe/London",
  germany: "Europe/Berlin",
  france: "Europe/Paris",
  netherlands: "Europe/Amsterdam",
  nigeria: "Africa/Lagos",
  philippines: "Asia/Manila"
};

function normalizeCountry(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getTimezoneFromCountry(country: string | null): string | null {
  if (!country) return null;
  const key = normalizeCountry(country);
  if (COUNTRY_TO_TIMEZONE[key]) return COUNTRY_TO_TIMEZONE[key];

  const matchedAlias = Object.keys(COUNTRY_TO_TIMEZONE)
    .sort((a, b) => b.length - a.length)
    .find((alias) => new RegExp(`(^|\\s)${alias.replace(/\s+/g, "\\s+")}(\\s|$)`).test(key));

  return matchedAlias ? COUNTRY_TO_TIMEZONE[matchedAlias] : null;
}
