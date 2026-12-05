# US forex trading platforms: publication checks

Page: `/best-forex-trading-platforms`

Research date: 5 December 2026. Audience: US residents. This is a document-based comparison, not a live-account test.

## Primary-source checks

| Source | Finding used on the page |
| --- | --- |
| [tastyfx US platforms](https://www.tastyfx.com/platforms/) | Native web/mobile, MT4, MT5, TradingView and ProRealTime. The footer identifies tastyfx LLC and NFA ID 0509630. Separate software charging conditions apply. |
| [OANDA US platforms](https://www.oanda.com/us-en/trading/platforms/) | Native web/mobile, MT4 and TradingView. No MT5 claim is imported from international OANDA products. Footer: OANDA Corporation, NFA ID 0325821. |
| [OANDA minimum trade size](https://help.oanda.com/us/en/faqs/minimum-trade-size.htm) | OANDA platform minimum: one currency unit. MT4 minimum: 0.01 lots. These are platform-specific figures. |
| [FOREX.com US comparison](https://www.forex.com/en-us/trading-platforms/compare-trading-platforms/) and [dedicated US MT4 page](https://www.forex.com/en-us/trading-platforms/metatrader-4/) | The overview emphasizes MT5, but the dedicated MT4 page is available, self-canonical and links to an MT4 application. The page includes native web/mobile, MT4, MT5 and TradingView, with an account-combination caveat. Footer: GAIN Capital Group LLC, NFA ID 0339826. StoneX ownership does not change the named contracting entity to StoneX Financial Inc. |
| [FOREX.com US accounts](https://www.forex.com/en-us/trading-accounts/compare-trading-accounts/) and [costs](https://www.forex.com/en-us/about-us/financial-transparency/trading-costs/) | Spread-only and RAW account structures differ. The worked cost example uses explicitly hypothetical inputs rather than advertised minimum spreads. |
| [Schwab forex](https://www.schwab.com/forex/trade-forex) and [risk disclosure](https://disclosures.schwab.com/SchwabDashboard/72443/REG118703.pdf) | thinkorswim desktop, web and mobile. Forex entity: Charles Schwab Futures and Forex LLC. Separate approval is required. The forex page states: “Forex accounts are not available to residents of Ohio or Arizona.” |
| [Trading.com US MT5](https://www.trading.com/us/mt5), [WebTrader](https://www.trading.com/us/webtrader) and [regulation](https://www.trading.com/us/regulation) | MT5 and a separate native WebTrader/mobile workflow. No US MT4 claim. Trading.com Markets Inc., NFA ID 0516820. |
| [NFA Financial Requirements Section 12](https://www.nfa.futures.org/rulebooksql/rules.aspx?RuleID=SECTION+12&Section=7) | Minimum security deposits of 2% for designated currencies and 5% for others, equivalent to 50:1 and 20:1. Higher requirements can apply. |
| [CFTC retail forex advisory](https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CustomerAdvisory_MustKnowForex.html) | Retail OTC forex risks and registration checks. No claim of guaranteed execution, protection from loss or profitability. |

### Registration evidence and its limits

The [CFTC financial-data directory](https://www.cftc.gov/MarketReports/financialfcmdata/index.htm) provided the [September 2026 report](https://www.cftc.gov/sites/default/files/2026-11/01%20-%20FCM%20Webpage%20Update%20-%20September%202026.xlsx). The `FCM Data September 2026` worksheet lists these entities as of 30 September 2026:

| Legal entity | Report classification |
| --- | --- |
| CHARLES SCHWAB FUTURES AND FOREX LLC | FCM |
| GAIN CAPITAL GROUP LLC | FCM RFED |
| OANDA CORPORATION | FCM RFED |
| TASTYFX LLC | RFED |
| TRADING.COM MARKETS INC | FCM RFED |

This is a dated financial report, not a live registration decision. Individual [NFA BASIC](https://www.nfa.futures.org/basicnet/) profiles could not be retrieved reliably: direct profile links returned the generic search shell and browser search attempts did not return the records. Do not describe those attempts as completed registration checks or infer current disciplinary history.

Four NFA IDs match the checked broker disclosures. The supplied brief gives Schwab ID 0477394, but the retrieved Schwab page and risk PDF did not independently establish that number. The published Schwab card therefore identifies the verified legal entity and omits the number. The CFTC spreadsheet's first numeric column is a row number, not an NFA ID.

## Genuine visual assets

All newly added assets are served locally from `/images/us-platforms/`. Existing OANDA and Trading.com logo assets are reused. No generated broker interface or claimed personal trading screenshot is used.

| Local asset | Official origin | Treatment |
| --- | --- | --- |
| `tastyfx-logo.svg` | [tastyfx Contentstack logo](https://images.contentstack.io/v3/assets/bltc23b87e0fef43b66/blt8c1b09e0f3218cf6/65f4a3aef4a4cf64b114eb3f/tfx-logo.svg) | Original SVG; dark backing preserves white lettering. |
| `forex-com-logo.svg` | [FOREX.com header asset](https://www.forex.com/en-us/-/media/project/gain-capital/forex/icons/core/header/fx-by-sx-logo-dark.svg) | Original SVG. |
| `charles-schwab-logo.webp` | [Schwab logo](https://www.schwab.com/themes/custom/schwabcog/images/charles_schwab_logo_720x400.png) | White margin trimmed; resized to 158 × 160 and converted to WebP. |
| `tastyfx-us-platform.webp` | [tastyfx product image](https://images.contentstack.io/v3/assets/bltc23b87e0fef43b66/bltf65e6de7ca888c64/6661d026abe4392972d15aaf/02-Platform-01.png) | 1000 × 670 WebP, 29,422 bytes. Caption identifies illustrative prices; not a live quote or account test. |
| `schwab-thinkorswim-desktop.webp` | [Schwab product image](https://www.schwab.com/sites/g/files/eyrktu451/files/TOS_Overview_Desktop.png) | 620 × 619 WebP, 21,298 bytes. Caption credits Schwab and does not claim a DEVIN FOREX test. |

These source records document provenance, not a Creative Commons licence or a grant of unrestricted reuse rights. Logos identify the compared products; publishers retain their marks and images. Below-the-fold screenshots have declared dimensions and lazy loading. Source HTML, PDFs, spreadsheets and browser logs stay outside the public repository.

## Commercial and technical controls

- No US-approved affiliate agreement or tracking URL has been supplied. CTAs resolve to official US sites through the central country-scoped partner helper. The existing global Exness link cannot be substituted on this page.
- The general geolocation broker strip is not mounted here, so a non-US browsing location cannot introduce offshore recommendations into this US-specific comparison.
- Five provider cards, six comparison filters, a two-input software finder and exactly three FAQs. Beginner categories concern interface/workflow, not financial suitability or measured execution quality.
- All editorial copy renders without JavaScript. Filters work locally and do not create indexable filter URLs. Parameter variants retain the clean canonical.
- Article, BreadcrumbList and FAQPage JSON-LD match visible content. No fabricated rating, credential, test result or review schema.
- Discovery links are added to the broker-comparison hub, insights hub and shared footer. The sitemap adds one canonical URL with the actual publication date.
- Existing country-guide layout, white/black styling, section navigation and gold buttons are reused. Small-screen comparisons become labelled cards; desktop CTA labels must not break inside “Open.”

## Maintenance

Review platform/account combinations, state exclusions, costs, disclosures, signup destinations and the latest available regulator records before material updates. Recheck at least quarterly and when a provider announces changes. Only update the source-check date after a real check. Add paid US referrals only after the owner supplies a programme that explicitly permits those referrals; retain nearby disclosure and `rel="sponsored"`.

Production validation is recorded by the dedicated Playwright suite: official US destinations, no-JavaScript content, the word limit, all filters, finder combinations, matching FAQs/schema, internal links, genuine image loading, sitemap discovery, clean canonicals and 320–1440 px layouts. Build/lint and existing crawlability, indexing, navigation and affiliate regression checks run before publication. Lab checks do not establish field Core Web Vitals.
