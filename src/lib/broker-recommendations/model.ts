// Server catalogue: the browser receives three summaries, not the research library.
import { countryResearch, regionalOffers } from "./markets";
import { countryCode, countryName, type BrokerRecommendationsData, type BrokerSuggestion } from "./shared";
import { selectedReviewBrokers, isSelectedReviewSlug } from "../reviews/selection";
import { getReview } from "../reviews/catalog";
import { accountOpeningHref, isValidSource } from "../reviews/template";

export { countryCode, countryOptions } from "./shared";
export type { BrokerRecommendationsData, BrokerSuggestion } from "./shared";
export function detectedCountry(headers: Pick<Headers, "get">, onVercel: boolean) {
  return onVercel ? countryCode(headers.get("x-vercel-ip-country")) : null;
}
const excludedFromPromotion = new Set(["aafx-trading", "z-forex"]);
const eea = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE".split(" "));
// Deny filters, not a claim that every unlisted residence is accepted.
const restricted: Record<string, string[]> = {
  exness: ["US", "CA", "GB", "AU", "NZ", "IL", ...eea],
  xm: ["US", "CA", "IL", "IR"], "ic-markets": ["US", "CA", "IR", "KP"],
  "fusion-markets": ["US"],
  pepperstone: ["US", "CA"],
  "capital-com": ["US", "CA", "IN", "ID", "MY", "PH", "SG", "ZA", "NZ"],
  "hantec-markets": ["US", "AE", "JP", "IR", "MM", "KP", "RU"],
};
const focus: Record<string, string> = { exness: "Compare five account types", xm: "Accounts, platforms & fees", "ic-markets": "Standard & Raw account pricing", pepperstone: "Platform choice & Razor pricing", ig: "Markets & trading platforms", oanda: "Pricing & account terms", plus500: "CFD platform & costs", avatrade: "Platforms & account fees", "fusion-markets": "Classic & Zero accounts", "hantec-markets": "Account terms & costs", etoro: "Investing & copy trading", "interactive-brokers": "Multi-asset account access", "trading-com": "US forex account terms" };
const reviews = new Map(selectedReviewBrokers.filter(b => !excludedFromPromotion.has(b.slug)).map(b => [b.slug as string, getReview(b.slug)!.review]));
function recent(checkedAt: string, asOf: string) {
  const age = Date.parse(asOf) - Date.parse(checkedAt);
  return Number.isFinite(age) && age >= 0 && age <= 90 * 86400000;
}
function https(value: string | null | undefined) {
  try { const url = new URL(value!); return url.protocol === "https:" && !url.username && !url.password ? url.href : null; } catch { return null; }
}
function opening(slug: string, country: string | null, asOf: string): BrokerSuggestion["offer"] {
  const regional = country ? regionalOffers[country]?.find(o => o.slug === slug) : undefined;
  if (regional && recent(regional.checkedAt, asOf) && https(regional.url)) return { ...regional, action: "Open", isAffiliate: false, kind: regional.action === "Open account" ? "application" : "website" };
  const review = reviews.get(slug)!;
  // EEA readers must not be sent to IC Markets' offshore application.
  if (slug === "ic-markets" && country && eea.has(country)) {
    if (country === "BE") return null;
    const source = review.sources.find(s => s.id === "ic-eu-accounts" && isValidSource(s));
    return source && recent(source.checkedAt, asOf) ? { url: new URL(source.url).origin + "/", action: "Open", sourceUrl: source.url, checkedAt: source.checkedAt, isAffiliate: false, kind: "website" } : null;
  }
  // The recorded FP Markets application explicitly chooses Saint Lucia. An
  // EEA visitor instead starts at the official site and its residency routing.
  const url = country && eea.has(country) && slug === "fp-markets" ? null : accountOpeningHref(review);
  const source = review.sources.find(s => review.accountOpening.sourceIds.includes(s.id) && isValidSource(s));
  if (url && source && review.accountOpening.checkedAt && recent(review.accountOpening.checkedAt, asOf)) return {
    url, action: "Open", sourceUrl: source.url, checkedAt: review.accountOpening.checkedAt, isAffiliate: review.accountOpening.isAffiliate, kind: "application",
  };
  // Without a verified standalone application, use the evidenced official
  // website and its own country selector. Never invent a registration URL.
  const website = https(review.broker.website);
  const websiteSource = website && review.sources.find(s => isValidSource(s) && new URL(s.url).hostname.replace(/^www\./, "") === new URL(website).hostname.replace(/^www\./, "") && recent(s.checkedAt, asOf));
  return website && websiteSource ? { url: new URL(website).origin + "/", action: "Open", sourceUrl: websiteSource.url, checkedAt: websiteSource.checkedAt, isAffiliate: false, kind: "website" } : null;
}
export function brokerRecommendations(code: string | null, source: BrokerRecommendationsData["source"] = "unavailable", asOf = new Date().toISOString().slice(0, 10), excludeBroker?: string): BrokerRecommendationsData {
  const country = countryCode(code), profile = country ? countryResearch[country] : undefined;
  const available = [...reviews.keys()].filter(slug => slug !== excludeBroker && isSelectedReviewSlug(slug) && !(country && restricted[slug]?.includes(country)) && (slug !== "trading-com" || country === "US"));
  // Country articles are optional. Other countries use the reviewed catalogue;
  // EEA readers get brands with a documented European entity. No eligibility,
  // licensing or personal suitability is inferred from inclusion.
  const pool = country && eea.has(country) && !profile ? available.filter(slug => reviews.get(slug)!.entities?.some(entity => /Cyprus|Ireland|Germany/i.test(entity.country))) : available;
  const subjects = profile?.guidanceOnly ? [] : profile ? profile.brokers.filter(slug => available.includes(slug)) : country === "CA" ? pool.filter(slug => ["oanda", "interactive-brokers"].includes(slug)) : pool;
  const brokers = subjects.flatMap(slug => {
    const review = reviews.get(slug); if (!review) return [];
    // Keep the prior text mark/action fields for visitors whose older client
    // remains open during deployment. New strips render the actual logo.
    return [{ slug, name: review.broker.name, reviewUrl: `/reviews/${slug}`, focus: focus[slug] ?? "Account features & trading fees", logo: `/images/broker-logos/${slug}.webp`, mark: review.broker.name.slice(0, 2), offer: country ? opening(slug, country, asOf) : null }];
  }).filter(broker => broker.offer || !country).slice(0, 3);
  return { country, countryName: countryName(country), source: country ? source : "unavailable", mode: profile?.guidanceOnly ? "guidance" : profile ? "regional" : country ? "research" : "neutral", guide: profile?.guide ?? null, brokers };
}
