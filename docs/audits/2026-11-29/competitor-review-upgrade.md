# Broker review comparison and improvements — 29 November 2026

The owner supplied a saved ForexBrokers.com IG review as a structural reference. Its headings and tables were inspected as content; scripts in the attachment were not executed and its text, proprietary ratings, awards and testing claims were not copied into Devin Forex.

## Gaps and implemented changes

| Area in the reference | Previous Devin Forex coverage | Implemented change |
| --- | --- | --- |
| Platform/mobile feature tables | Broad paragraphs combining platforms, mobile and markets | Added evidence-bound feature tables. IG now lists UK web/app, Android/iOS, MetaTrader, specialist platforms and mobile risk controls from current official IG pages. UK availability is explicitly separated from IG International access. |
| Research and education | Mixed into platform information where present | Added a dedicated section when source-backed findings exist. IG Academy and IG's Autochartist/PIA-First signal providers are documented from primary sources; XM's existing learning evidence is displayed in its own section. |
| Complete costs | Some conversion/inactivity fields existed in the data but were omitted by the condensed layout | Added valid, scope-matched conversion and inactivity fields unless already displayed. Existing charge exceptions and conflicting-source qualifications are retained. |
| Broker comparisons | Mostly rotating related links; the Exness comparison could show a publication-pending placeholder | All 21 main reviews now show two peer account examples with internal review links and external account terms. Only selected reviewed brokers appear; warning-listed brokers are not offered as alternatives. Advertised terms are distinguished from measured averages and country eligibility is qualified. |
| Testing methodology | Repeated generic notes, with a fuller table only on Exness | Every review now has a concise evidence/testing table identifying document research, actual approval status and the absence of live trading/withdrawal/support tests. Actual author/check dates remain visible. No reviewer identity is invented. |
| Scanability and mobile reading | Repeated closing advice and narrow scrolling tables | Removed the generic repeated conclusion while preserving the `verdict` anchor and all five account-action placements. Condensed repeated wording, made source publishers available as link tooltips, shortened XM FAQs without changing their facts, and made fact tables stack on phones. The peer table remains a wrapping comparison on phones. |

## Evidence and editorial safeguards

- IG platform and mobile pages, IG Academy and the UK signals page were inspected directly in Chromium. Source URLs, retrieval times, hashes, findings and scope are recorded in `docs/research/ig-feature-checks-2026-11-29.json`.
- New table rows use the existing source/entity/jurisdiction/date guards. Missing, mismatched or unresearched evidence cannot become a displayed feature.
- Peer account terms come from the existing review catalogue and its guarded account rows. No third-party historical spread sample is presented as our own measurement or a live quote.
- Actual broker covers, Trustpilot snapshots, affiliate destinations, calculators, canonical tags and the three-FAQ structure remain intact. The shared standalone Exness HTML example was refreshed from the local production page.

## Information requiring further evidence

The reference's proprietary Trust Score, rankings, category stars, awards, tester credentials and measured execution/spread results require our own methodology and actual evidence; they cannot be inherited from another publisher. Likewise, complete per-platform order-type matrices, exact indicator counts, investment/product counts, regional funding availability and measured support/withdrawal performance need current entity-specific documentation or real tests. Additional brokers' verified platform/research rows can use the new feature-table structure as that research becomes available.

## Validation

- Production webpack build, TypeScript compilation and ESLint passed.
- Thirteen scoped model/browser checks passed, including evidence rejection, all 21 comparison pairs, new IG sections/fees, all selected review images and phone layouts, Exness affiliate destinations/disclosures, and semantic FAQ/heading structure without JavaScript.
- The full 1,800-word cap check passed across 36 main/country/template URLs, including collapsed content and review navigation; the longest was XM Global at 1,799 words. 8 main reviews exceeded the cap before this change.
- Desktop platform/research tables and the phone comparison table were inspected visually.
