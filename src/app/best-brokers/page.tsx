import { BrokerRecommendations } from "@/components/broker-recommendations/broker-recommendations";
import type { Metadata } from "next";
import Link from "next/link";
import { canonical, indexable } from "@/lib/site";
export const metadata: Metadata = {
  ...{
    title: { absolute: "Forex Broker Comparisons — Devin Forex" },
    description:
      "Compare forex broker account documents, pricing structures and regional conditions. Start with your local rules and the company behind the account.",
    openGraph: {
      title: "Forex Broker Comparisons — Devin Forex",
      description:
        "Compare account conditions using linked broker reviews. No live-account testing or performance rating is claimed.",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Forex Broker Comparisons — Devin Forex",
      description:
        "Compare account conditions using linked broker reviews. No live-account testing or performance rating is claimed.",
    },
  },
  alternates: canonical("/best-brokers"),
  robots: { index: indexable, follow: true },
};
import { PageHero } from "@/components/site-header";
import { BrokerCard } from "@/components/broker-card";
import { brokers, brokerResearchNotice } from "@/lib/brokers";
import { visibleReviewHref } from "@/lib/reviews/visibility";

export default function Page() {
  return (
    <main>
      <PageHero
        eyebrow="Broker account comparisons"
        title="Explore forex"
        accent="brokers"
        text={brokerResearchNotice}
      ><BrokerRecommendations /></PageHero>
      <section className="mx-auto max-w-7xl px-6 pb-10"><h2 className="mb-3 text-2xl font-semibold">Comparing platforms as a US resident?</h2><p className="text-lg leading-relaxed"><Link className="underline underline-offset-4" href="/best-forex-trading-platforms">Compare five US forex trading platforms</Link> by software, account costs and state eligibility, including OANDA, tastyfx and thinkorswim.</p></section>
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-12 md:grid-cols-2">
        {brokers.map((b) => (
          <BrokerCard key={b.slug} b={b} reviewHref={visibleReviewHref(b.slug)} />
        ))}
      </section>
      <section id="comparison" className="scroll-mt-32 mx-auto max-w-7xl overflow-x-auto px-6 pb-28">
        <h2 className="mb-6 font-display text-4xl">
          Side-by-side <em className="text-gold">comparison</em>
        </h2>
        <table className="w-full min-w-[640px] rounded-2xl border bg-card text-left text-sm">
          <thead className="text-muted-foreground">
            <tr>
              {[
                "Broker",
                "Rating",
                "Spread",
                "Min deposit",
                "Leverage",
                "Research scope",
              ].map((h) => (
                <th key={h} className="border-b p-4 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {brokers.map((b) => (
              <tr key={b.slug} className="border-b last:border-0">
                <td className="p-4 font-semibold">{b.name}</td>
                <td className="p-4 text-muted-foreground">Not rated</td>
                <td className="p-4">{b.spread}</td>
                <td className="p-4">{b.min}</td>
                <td className="p-4">{b.lev}</td>
                <td
                  className="p-4 text-muted-foreground"
                >
                  Global overview
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
