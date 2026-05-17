const COUNTRY_TO_TIMEZONE: Record<string, string> = {
  canada: "America/Toronto",
  "united states": "America/New_York",
  usa: "America/New_York",
  india: "Asia/Kolkata",
  pakistan: "Asia/Karachi",
  "united kingdom": "Europe/London",
  uk: "Europe/London",
  germany: "Europe/Berlin",
  france: "Europe/Paris",
  netherlands: "Europe/Amsterdam",
  nigeria: "Africa/Lagos",
  philippines: "Asia/Manila"
};

export function getTimezoneFromCountry(country: string | null): string | null {
  if (!country) return null;
  const key = country.trim().toLowerCase();
  return COUNTRY_TO_TIMEZONE[key] ?? null;
}
