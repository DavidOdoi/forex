import type { BrokerReview, ReviewFeatureTable } from "./types";
import { checkedField, reviewAccounts } from "./flow";
import { hasDisplayableField, isValidSource } from "./template";
import { getReview } from "./catalog";
import { isSelectedReviewSlug } from "./selection";

export function reviewFeatureTables(review: BrokerReview, section: ReviewFeatureTable["section"]) {
  return (review.featureTables ?? []).filter(table => table.section === section).map(table => ({
    ...table,
    fields: table.fields.filter(field => field.jurisdiction === review.jurisdiction && hasDisplayableField(field, review)),
  })).filter(table => table.fields.length > 0);
}

export function additionalCostFields(review: BrokerReview, displayedIds: string[]) {
  return ["currency-conversion-fee", "inactivity-fee"].flatMap(id => {
    const field = checkedField(review, id);
    return field && !displayedIds.includes(id) ? [field] : [];
  });
}

// Editorial peer groups identify comparable product/account topics; they are
// not rankings or assertions that every broker serves the same residents.
const peers: Record<string, string[]> = {
  exness: ["xm", "ic-markets"], xm: ["exness", "fp-markets"],
  "ic-markets": ["fusion-markets", "fp-markets"], pepperstone: ["ic-markets", "fp-markets"],
  "fusion-markets": ["tickmill", "ic-markets"], ig: ["cmc-markets", "oanda"],
  "fp-markets": ["ic-markets", "fusion-markets"], "capital-com": ["plus500", "xtb"],
  "hantec-markets": ["exness", "xm"], plus500: ["capital-com", "xtb"],
  oanda: ["ig", "cmc-markets"], tickmill: ["fp-markets", "fusion-markets"],
  "cmc-markets": ["ig", "capital-com"], xtb: ["capital-com", "interactive-brokers"],
  "interactive-brokers": ["xtb", "etoro"], avatrade: ["ig", "fp-markets"],
  "blackbull-markets": ["ic-markets", "fp-markets"], etoro: ["xtb", "interactive-brokers"],
  "aafx-trading": ["exness", "ig"], "z-forex": ["exness", "ig"],
  "trading-com": ["oanda", "ig"],
};

export function reviewComparisonRows(review: BrokerReview) {
  if (review.jurisdiction !== "Global" || !isSelectedReviewSlug(review.broker.slug)) return [];
  return (peers[review.broker.slug] ?? []).flatMap(slug => {
    if (!isSelectedReviewSlug(slug)) return [];
    const peer = getReview(slug)?.review;
    if (!peer || peer.accountOpeningBlockReason) return [];
    const account = reviewAccounts(peer).find(account => !/demo|cent|shares/i.test(account.name));
    const source = account && peer.sources.find(source => account.sourceIds.includes(source.id) && isValidSource(source));
    return account && source ? [{ slug, name: peer.broker.name, href: `/reviews/${slug}`, account, sourceUrl: source.url }] : [];
  });
}
