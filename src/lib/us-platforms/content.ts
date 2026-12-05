import { countryPartnerDestination } from "../partners";
import { davidOdoi } from "../authors";
import { siteOrigin } from "../site";
import type { Software } from "./shared";
export { softwareNames } from "./shared";

export const platformPath = "/best-forex-trading-platforms";
export const platformDate = "2026-12-05";
export const platformTitle = "5 Best Forex Trading Platforms in the USA (2026)";
export const platformHeading = "5 Best Forex Trading Platforms in the USA";
export const platformDescription = "Compare the best forex trading platforms in the USA. Filter software, compare costs and check US account restrictions at OANDA, tastyfx, FOREX.com and more.";
export type PlatformProvider = {
  id:string; name:string; category:string; entity:string; nfaId?:string; site:string; logo:string; logoDark?:boolean;
  platforms:Software[]; beginnerInterface:boolean; pricing:string; advantage:string; limitation:string;
  paragraphs:string[]; sourceUrl:string; extraSource?:{label:string;url:string}; reviewHref?:string;
  screenshot?:{src:string;width:number;height:number;alt:string;caption:string};
};
export const platformProviders: PlatformProvider[] = [
  {
    id:"tastyfx",name:"tastyfx",category:"Platform variety",entity:"tastyfx LLC",nfaId:"0509630",site:"https://www.tastyfx.com/",
    logo:"/images/us-platforms/tastyfx-logo.svg",logoDark:true,platforms:["native","mt4","mt5","tradingview","prorealtime"],beginnerInterface:true,
    pricing:"Spreads; check software charges",advantage:"Several charting and automation workflows.",limitation:"ProRealTime charges can apply.",
    paragraphs:[
      "tastyfx documents its own web/mobile tools alongside MT4, MT5, TradingView and ProRealTime. That gives manual and automated traders several workflows to compare without starting with five different broker applications.",
      "Check the exact account connection before choosing software. An Expert Advisor built for MT4 will not automatically run on MT5. ProRealTime has its own eligibility and charging conditions; software access does not make trading free. The broad menu also creates a learning task: practice the order ticket, stop settings and position display on your chosen platform first.",
    ],
    sourceUrl:"https://www.tastyfx.com/platforms/",
    screenshot:{src:"/images/us-platforms/tastyfx-us-platform.webp",width:1000,height:670,alt:"Official tastyfx US forex trading platform preview with a EUR/USD chart and order ticket",caption:"tastyfx product illustration; displayed prices are examples, not live quotes."},
  },
  {
    id:"oanda",name:"OANDA",category:"Flexible position sizing",entity:"OANDA Corporation",nfaId:"0325821",site:"https://www.oanda.com/us-en/",
    logo:"/images/broker-logos/oanda.webp",platforms:["native","mt4","tradingview"],beginnerInterface:true,
    pricing:"Account-specific spreads/commission",advantage:"Native forex orders start at one unit.",limitation:"MT4 has a different trade minimum.",
    paragraphs:[
      "OANDA’s US documentation lists its native web/mobile platform, MT4 and TradingView. Its published minimum forex trade is one currency unit on the OANDA platform, compared with 0.01 lots on MT4. This is a platform-specific distinction, not a promise that every account can use identical order sizes.",
      "Unit sizing can help align a position with a chosen cash-risk budget. It does not remove leverage risk or stop slippage. Check the current pricing model, conversion charges and available order controls for the actual US account. MT5 is not listed in the US platform lineup checked for this comparison.",
    ],
    sourceUrl:"https://www.oanda.com/us-en/trading/platforms/",extraSource:{label:"OANDA’s minimum trade sizes",url:"https://help.oanda.com/us/en/faqs/minimum-trade-size.htm"},reviewHref:"/reviews/oanda",
  },
  {
    id:"forex-com",name:"FOREX.com",category:"Pricing and research",entity:"GAIN Capital Group LLC",nfaId:"0339826",site:"https://www.forex.com/en-us/",
    logo:"/images/us-platforms/forex-com-logo.svg",platforms:["native","mt4","mt5","tradingview"],beginnerInterface:false,
    pricing:"Spread-only or RAW; account-dependent",advantage:"Software and pricing choices to compare.",limitation:"Platform/account combinations differ.",
    paragraphs:[
      "FOREX.com offers US web and mobile trading alongside TradingView, MT4 and MT5. Use its platform comparison to check supported order types, tools and account connections. Existing MetaTrader users should confirm that their indicators or Expert Advisors work with the selected version.",
      "Compare the account behind the software. Spread-only and RAW pricing use different cost structures, and not every account/platform combination is interchangeable. Add both sides of commission, any financing and applicable account charges. Research tools are useful context; they do not establish that execution will be better or a strategy profitable.",
    ],
    sourceUrl:"https://www.forex.com/en-us/trading-platforms/compare-trading-platforms/",extraSource:{label:"FOREX.com US MT4 account information",url:"https://www.forex.com/en-us/trading-platforms/metatrader-4/"},
  },
  {
    id:"charles-schwab",name:"Charles Schwab",category:"Advanced desktop analysis",entity:"Charles Schwab Futures and Forex LLC",site:"https://www.schwab.com/forex/trade-forex",
    logo:"/images/us-platforms/charles-schwab-logo.webp",platforms:["native","thinkorswim"],beginnerInterface:false,
    pricing:"Forex spread; check account terms",advantage:"thinkorswim’s desktop research workspace.",limitation:"Forex approval required; no Ohio/Arizona accounts.",
    paragraphs:[
      "Schwab provides forex through Charles Schwab Futures and Forex LLC and the thinkorswim suite. Its forex page describes desktop, web and mobile access, with the desktop workspace offering extensive charting and analysis. paperMoney is a practice environment; simulated results do not predict live performance.",
      "There is an important eligibility limit: Schwab says forex accounts are unavailable to Ohio and Arizona residents. Other applicants still need an eligible brokerage account and separate forex approval. The analytical workspace can suit experienced researchers, but there is a learning curve and no MetaTrader workflow here.",
    ],
    sourceUrl:"https://www.schwab.com/forex/trade-forex",
    screenshot:{src:"/images/us-platforms/schwab-thinkorswim-desktop.webp",width:620,height:619,alt:"Official Charles Schwab thinkorswim desktop platform preview with charts and a watchlist",caption:"Schwab’s thinkorswim illustration; not a DEVIN FOREX account test."},
  },
  {
    id:"trading-com",name:"Trading.com",category:"MT5 and browser trading",entity:"Trading.com Markets Inc.",nfaId:"0516820",site:"https://www.trading.com/us/",
    logo:"/images/broker-logos/trading-com.webp",platforms:["native","mt5"],beginnerInterface:true,
    pricing:"Check current US spreads and financing",advantage:"MT5 plus a separate WebTrader interface.",limitation:"No documented MT4 route in this US lineup.",
    paragraphs:[
      "Trading.com’s US offering pairs MT5 with its browser-based WebTrader and mobile access. MT5 supports compatible Expert Advisors and strategy testing; WebTrader provides a separate browser workflow for charting, account management and orders without a desktop installation.",
      "This can be a practical shortlist for someone committed to MT5 who also wants browser access. Confirm the US account, instrument specifications, current spreads and overnight charges before applying. Automation still needs suitable code and monitoring; approval for a live account does not demonstrate that an EA or backtest will make money.",
    ],
    sourceUrl:"https://www.trading.com/us/mt5",extraSource:{label:"Trading.com US WebTrader",url:"https://www.trading.com/us/webtrader"},reviewHref:"/reviews/trading-com",
  },
];
export const platformFaqs = [
  { question:"What is the best forex trading platform for beginners?",answer:"Compare OANDA’s native tools, tastyfx’s web/mobile platform and Trading.com’s WebTrader. Practise orders, stops and position sizing in a demo, then compare US account costs and eligibility. Our beginner interface category does not assess financial suitability." },
  { question:"Is MT4 or MT5 better for forex trading?",answer:"MT4 can suit an existing collection of indicators and Expert Advisors. MT5 offers a different automation and testing environment; MT4 code does not automatically work on it. Choose the supported US broker/account combination first." },
  { question:"Can US residents legally trade forex?",answer:"US residents can access retail forex through appropriately registered providers, subject to account approval and local restrictions. Check the legal entity and current NFA BASIC record. A foreign licence or a broker accepting a payment does not establish US permission." },
];
export function usPlatformDestination(provider: PlatformProvider) {
  const partner = countryPartnerDestination(provider.id,"US");
  return { href:partner ?? provider.site, isAffiliate:Boolean(partner), rel:`${partner ? "sponsored " : ""}nofollow noopener noreferrer` };
}
export function usPlatformSchema() {
  const url=siteOrigin+platformPath;
  return {"@context":"https://schema.org","@graph":[
    {"@type":"Article","@id":url+"#article",headline:platformHeading,url,datePublished:platformDate,dateModified:platformDate,inLanguage:"en-US",mainEntityOfPage:url,author:{"@type":"Person",name:davidOdoi.name,url:siteOrigin+davidOdoi.profileUrl},publisher:{"@type":"Organization",name:"Devin Forex",url:siteOrigin},image:siteOrigin+"/images/us-platforms/tastyfx-us-platform.webp"},
    {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:siteOrigin+"/"},{"@type":"ListItem",position:2,name:"Compare brokers",item:siteOrigin+"/best-brokers"},{"@type":"ListItem",position:3,name:platformHeading,item:url}]},
    {"@type":"FAQPage",mainEntity:platformFaqs.map(faq=>({"@type":"Question",name:faq.question,acceptedAnswer:{"@type":"Answer",text:faq.answer}}))},
  ]};
}
