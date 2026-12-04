import Link from "next/link";
import type { BrokerReview } from "@/lib/reviews/types";
import { isReviewPublished } from "@/lib/reviews/publication";
import { isVisibleReviewHref } from "@/lib/reviews/visibility";
import { isSelectedReviewSlug, reviewAvailabilityDate, reviewAvailabilityDates } from "@/lib/reviews/selection";
import { reviewComparisonRows } from "@/lib/reviews/enhancements";
import { reviewContentModifiedAt } from "@/lib/reviews/seo";

export function EditorialAccountability({ review }: { review: BrokerReview }) {
  const modifiedAt = reviewContentModifiedAt(review);
  const date = (value: string | null | undefined) => value ? new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "Not published";
  return <aside className="br-accountability" aria-label="Editorial accountability">
    <p>{review.author ? <>By {review.author.profileUrl ? <Link href={review.author.profileUrl}>{review.author.name}</Link> : review.author.name}</> : "Author not assigned"}{review.factChecker && <> · Reviewed by {review.factChecker.name}</>}</p>
    <p>{isReviewPublished(review) ? `Published: ${date(review.publication?.publishedAt)}` : isSelectedReviewSlug(review.broker.slug) ? `Available on site: ${date(reviewAvailabilityDates[review.broker.slug] ?? reviewAvailabilityDate)}` : "Not published"}{modifiedAt && <> · Substantive update: <time dateTime={modifiedAt}>{date(modifiedAt)}</time></>}</p>
  </aside>;
}

export function RelatedResearch({ review }: { review: BrokerReview }) {
  return <section className="br-related" aria-label="Related provider research"><div><h2>Explore more</h2></div>{review.jurisdiction !== "Global" && review.relatedResearch?.filter(entry => isVisibleReviewHref(entry.href)).map(entry => <Link key={entry.slug} href={entry.href}><span>{entry.name}{entry.href.includes("?country=") ? ` · ${review.jurisdiction}` : ""}</span><span aria-hidden="true">↗</span></Link>)}<Link href="/reviews#all-providers">Broker review library ↗</Link>{(!review.providerType || review.providerType === "retail") && <Link href="/tools">Trading calculators ↗</Link>}</section>;
}

export function ResearchComparisons({ review }: { review: BrokerReview }) {
  const rows = reviewComparisonRows(review);
  if (!rows.length) return null;
  return <section className="br-section br-peer-comparison" id="alternatives"><h2>{review.broker.name} alternatives</h2><div className="br-table-scroll" role="region" aria-label="Broker account comparison" tabIndex={0}><table className="br-comparison"><caption>Account examples</caption><thead><tr><th scope="col">Broker / account</th><th scope="col">Spread and commission</th></tr></thead><tbody>{rows.map(row => <tr key={row.slug}><th scope="row"><Link href={row.href}>{row.name} review</Link><span className="br-peer-account">{row.account.name}{row.account.category.toLowerCase() !== row.account.name.toLowerCase() && <><br />{row.account.category}</>}</span></th><td>{row.account.spread}<br />{row.account.commission}<br /><a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">Account terms</a></td></tr>)}</tbody></table></div><p className="br-table-note">Advertised examples, not measured averages. Entities and country eligibility differ.</p></section>;
}
