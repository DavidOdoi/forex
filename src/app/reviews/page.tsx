import { BrokerRecommendations } from "@/components/broker-recommendations/broker-recommendations";
import type { Metadata } from "next";
import { canonical, indexable } from "@/lib/site";
import Link from "next/link";
import { ReviewGallery } from "@/components/review-gallery";
import { ReviewDirectoryIndex } from "@/components/review-directory-index";
import { visibleReviewEntries } from "@/lib/reviews/visibility";
import { getReview } from "@/lib/reviews/catalog";
import styles from "./reviews.module.css";

const entries = visibleReviewEntries();
export const metadata: Metadata = {
  title: { absolute: "Forex Broker Reviews — Devin Forex" },
  description: "Forex broker reviews: compare account costs, platforms, funding requirements and entity-specific protections using linked sources from Devin Forex.",
  openGraph: { title: "Forex Broker Reviews — Devin Forex", description: "Explore our selected broker reviews, with linked evidence and transparent verification status.", type: "website" },
  twitter: { card: "summary_large_image", title: "Forex Broker Reviews — Devin Forex", description: "Compare forex broker fees, platforms and entity-specific protections using source-based research." },
  alternates: canonical("/reviews"),
  robots: { index: indexable, follow: true },
};
export default function Page() {
  const gallery = entries.map(entry => ({ ...entry, reviewYear: getReview(entry.slug)?.review.sources.map(source => source.checkedAt).sort().at(-1)?.slice(0, 4) }));
  return <main className={styles.page}>
    <div className={styles.shell}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>THE DEVIN FOREX REVIEW LIBRARY</p>
        <h1>Forex broker reviews</h1>
        <p className={styles.lede}>Compare fees, platforms and account rules across {entries.length} forex brokers. Choose a review for account comparisons, key risks and links to the original sources.</p>
        <p className={styles.method}>Our reviews use source-based research; we have not carried out live-account testing. <Link href="/about#research-methodology">How we research brokers</Link>.</p>
      </header>
      <details className={styles.country}><summary>Brokers for your country</summary><BrokerRecommendations /></details>
      <section aria-label="Selected broker reviews"><ReviewGallery entries={gallery} /></section>
      <div className={styles.index}><ReviewDirectoryIndex entries={entries} /></div>
    </div>
  </main>;
}
