import countryNames from "./countries.json";

export const countryOptions = Object.entries(countryNames);
export function countryCode(value: string | null | undefined): string | null {
  const code = value?.trim().toUpperCase();
  return code && Object.hasOwn(countryNames, code) ? code : null;
}
export function countryName(code: string | null) {
  return code ? countryNames[code as keyof typeof countryNames] ?? null : null;
}
export type BrokerSuggestion = {
  slug: string; name: string; reviewUrl: string; focus: string; logo: string; mark: string;
  offer: { url: string; action: "Open"; sourceUrl: string; checkedAt: string; isAffiliate: boolean; kind: "application" | "website" } | null;
};
export type BrokerRecommendationsData = {
  country: string | null; countryName: string | null; source: "automatic" | "selected" | "unavailable";
  mode: "regional" | "research" | "guidance" | "neutral"; guide: string | null; brokers: BrokerSuggestion[];
};
