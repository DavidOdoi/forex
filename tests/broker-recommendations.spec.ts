import { test, expect } from "@playwright/test";
import { brokerRecommendations, countryCode, countryOptions, detectedCountry } from "../src/lib/broker-recommendations/model";
import { isSelectedReviewSlug } from "../src/lib/reviews/selection";
import { exnessPartnerUrl } from "../src/lib/partners";

const date = "2026-12-05";
const articles = ["/insights/how-to-start-forex-trading-in-kenya", "/insights/how-to-send-usdc", "/insights/best-forex-brokers-accepting-mobile-money-in-uganda", "/reviews/exness", "/forex-brokers/sri-lanka", "/forex-brokers/united-kingdom", "/calculators/forex-profit-calculator", "/calculators/forex-lot-size-calculator", "/gold-price", "/gold-silver-prices", "/best-prop-firm-forex-eas", "/calculators/prop-firm-consistency-calculator", "/tools/forex-market-hours", "/insights/triangle-chart-patterns"];
const libraries = ["/", "/tools", "/reviews", "/insights", "/forex-brokers", "/best-brokers"];

test("all 249 country codes use reviewed brokers and sourced destinations independently of country articles", () => {
  expect(countryOptions).toHaveLength(249);
  for (const [code] of countryOptions) {
    const result = brokerRecommendations(code, "selected", date);
    expect(result.country).toBe(code);
    expect(result.brokers.length).toBeLessThanOrEqual(3);
    for (const broker of result.brokers) {
      expect(isSelectedReviewSlug(broker.slug)).toBe(true);
      expect(["aafx-trading", "z-forex"]).not.toContain(broker.slug);
      expect(broker.reviewUrl).toBe(`/reviews/${broker.slug}`);
      expect(broker.logo).toBe(`/images/broker-logos/${broker.slug}.webp`);
      expect(broker.mark.length).toBeGreaterThan(0);
      expect(broker.offer!.action).toBe("Open");
      expect(new URL(broker.offer!.url).protocol).toBe("https:");
      expect(new URL(broker.offer!.sourceUrl).protocol).toBe("https:");
      expect(Date.parse(broker.offer!.checkedAt)).toBeLessThanOrEqual(Date.parse(date));
    }
  }
  for (const code of ["FR", "DE", "CA", "BR", "BW", "ZM"]) {
    const result = brokerRecommendations(code, "automatic", date);
    expect(result.guide).toBeNull();
    expect(result.brokers.length, code).toBeGreaterThan(0);
  }
  expect(brokerRecommendations("US", "selected", date).brokers.map(b=>b.slug)).toEqual(["oanda", "trading-com"]);
  expect(brokerRecommendations("CA", "selected", date).brokers.map(b=>b.slug)).toEqual(["oanda", "interactive-brokers"]);
  expect(brokerRecommendations("FR", "selected", date).brokers.some(b=>b.slug === "exness")).toBe(false);
  for (const code of ["IN", "PK", "LK", "MY", "PH", "VN", "TZ", "ET"]) {
    const result = brokerRecommendations(code, "selected", date);
    expect(result.mode).toBe("guidance"); expect(result.brokers).toEqual([]); expect(result.guide).toBeTruthy();
  }
  for (const code of ["UG", "GB", "KE", "FR"]) {
    expect(brokerRecommendations(code, "selected", "2027-06-01").brokers.every(b=>!b.offer)).toBe(true);
    expect(brokerRecommendations(code, "selected", "2026-01-01").brokers.every(b=>!b.offer)).toBe(true);
  }
});

test("affiliate routing preserves the owner's link and regional routes, while excluded review subjects stay out", () => {
  const ug = brokerRecommendations("UG", "selected", date);
  expect(ug.brokers.find(b=>b.slug==="exness")!.offer).toMatchObject({ url:exnessPartnerUrl,isAffiliate:true });
  const ke = brokerRecommendations("KE", "selected", date);
  expect(ke.brokers.find(b=>b.slug==="exness")!.offer).toMatchObject({ url:"https://my.exness.ke/accounts/sign-up?lng=en",isAffiliate:false });
  expect(brokerRecommendations("UG", "selected", date,"exness").brokers.some(b=>b.slug==="exness")).toBe(false);
  expect(brokerRecommendations("GB", "selected", date).brokers.map(b=>b.slug)).toEqual(["ig","pepperstone","oanda"]);
  for (const country of ["FR", "DE"]) for (const exclude of [undefined, "xm", "ig", "ic-markets"]) {
    const fp = brokerRecommendations(country, "selected", date, exclude).brokers.find(b=>b.slug === "fp-markets");
    if (fp) { expect(fp.offer!.url).not.toContain("/stl-"); expect(fp.offer!.kind).toBe("website"); }
  }
});

test("detection trusts the deployment signal, and the API remains private with no personal location data", async ({ request }) => {
  expect(detectedCountry(new Headers({ "x-vercel-ip-country":"UG" }),true)).toBe("UG");
  expect(detectedCountry(new Headers({ "x-vercel-ip-country":"UG" }),false)).toBeNull();
  for (const value of ["", "ZZ", "../../GB", "USA", "<script>"]) expect(countryCode(value)).toBeNull();
  for (const code of ["UG", "GB", "FR", "CA", "IN"]) {
    const response = await request.get(`/api/broker-recommendations?country=${code}`);
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toContain("private");
    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["x-robots-tag"]).toBe("noindex");
    const data = await response.json(); expect(data.country).toBe(code); expect(data.source).toBe("selected");
    for (const key of ["ip","city","latitude","longitude"]) expect(data).not.toHaveProperty(key);
  }
  expect((await request.get("/api/broker-recommendations?country=ZZ")).status()).toBe(400);
  expect((await request.get("/api/broker-recommendations?exclude=not-a-reviewed-broker")).status()).toBe(400);
  const data=await (await request.get("/api/broker-recommendations?country=UG&exclude=exness")).json();
  expect(data.brokers.some((b:{slug:string})=>b.slug==="exness")).toBe(false);
});

test("articles have exactly two server-rendered placements and libraries keep one", async ({ browser }) => {
  test.setTimeout(120000);
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
  try { for (const path of [...articles,...libraries]) {
    await page.goto(`http://127.0.0.1:3100${path}`);
    const strips=page.locator("[data-broker-discovery]");
    await expect(strips,path).toHaveCount(articles.includes(path)?2:1);
    // No country is guessed during static rendering. Names still link to
    // reviews; account offers load only after detection or a manual selection.
    await expect(strips.locator('[data-country-broker-cta]')).toHaveCount(0);
    await expect(page.locator('[data-broker-discovery][data-placement="intro"]')).toHaveCount(1);
    if (articles.includes(path)) {
      const middle=page.locator('[data-broker-discovery][data-placement="middle"]');
      await expect(middle).toHaveCount(1);
      expect(await middle.evaluate(node=>!!node.closest('article'))).toBe(true);
    }
    const intro=page.locator('[data-broker-discovery][data-placement="intro"]');
    if(!["/reviews","/best-brokers"].includes(path)) expect(await intro.evaluate(node=>!!node.previousElementSibling&&["P","DIV","HEADER"].includes(node.previousElementSibling.tagName)),path).toBe(true);
    for (const button of await strips.locator('[data-country-broker-cta]').all()) await expect(button).toHaveText("Open");
    await expect(strips.getByRole('link',{name:'Review',exact:true})).toHaveCount(0);
    await expect(page.locator('h1')).toHaveCount(1);
  }}finally{await context.close()}
});

test("two strips share one automatic lookup and stay synchronized after manual country changes", async ({ page }) => {
  let requests=0;
  await page.route("**/api/broker-recommendations*",route=>{
    requests++;
    const url=new URL(route.request().url()),country=url.searchParams.get('country');
    return route.fulfill({json:brokerRecommendations(country??"UG",country?"selected":"automatic",date,url.searchParams.get('exclude')??undefined)});
  });
  await page.goto('/calculators/forex-profit-calculator');
  const strips=page.locator('[data-broker-discovery]');
  await expect(strips).toHaveCount(2);
  for(const strip of await strips.all()){
    await expect(strip).toHaveAttribute('data-country','UG');
    await expect(strip.getByRole('heading')).toHaveText('Reviewed brokers for Uganda');
    await expect(strip.locator('[data-country-broker-cta]')).toHaveCount(3);
    await expect(strip.locator(`a[href="${exnessPartnerUrl}"]`)).toHaveAttribute('rel','sponsored nofollow noopener noreferrer');
    await expect(strip).toContainText('Affiliate links');
  }
  expect(requests).toBe(1);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const rows = await strips.first().locator('[data-country-broker-cta]').evaluateAll(nodes => [...new Set(nodes.map(node => Math.round(node.getBoundingClientRect().top)))]);
    expect(rows.length).toBe(width === 1440 ? 1 : 3);
    if (width === 1440) expect(await strips.first().evaluate(node => node.getBoundingClientRect().height)).toBeLessThanOrEqual(180);
    await strips.first().screenshot({path:`test-results/profit-broker-strip-${width}.png`,style:'body>header{visibility:hidden}'});
  }
  await strips.first().getByLabel('Your country of residence',{exact:true}).selectOption('FR');
  for(const strip of await strips.all()){
    await expect(strip).toHaveAttribute('data-country','FR');
    await expect(strip.locator('[data-country-broker-cta]')).not.toHaveCount(0);
    await expect(strip.locator('a[href="/reviews/exness"]')).toHaveCount(0);
  }
  expect(requests).toBe(2);
  await page.goto('/insights/how-to-send-usdc');
  await expect(strips.first()).toHaveAttribute('data-country','FR');
  await strips.last().getByLabel('Your country of residence',{exact:true}).selectOption('IN');
  for(const strip of await strips.all()){
    await expect(strip).toHaveAttribute('data-mode','guidance');
    await expect(strip.locator('[data-country-broker-cta]')).toHaveCount(0);
  }
});

test("failed country lookup never presents an invented country offer",async({page})=>{
  await page.route('**/api/broker-recommendations*',route=>route.fulfill({status:503,json:{error:'Unavailable'}}));
  await page.goto(articles[0]);
  const strips=page.locator('[data-broker-discovery]');
  await expect(strips.first()).toContainText('Account links are temporarily unavailable');
  await expect(strips.locator('[data-country-broker-cta]')).toHaveCount(0);
  await strips.first().getByLabel('Your country of residence',{exact:true}).selectOption('FR');
  await expect(strips.first()).toHaveAttribute('data-country','FR');
  await expect(strips.locator('[data-country-broker-cta]')).toHaveCount(0);
});

test("compact logo strips fit narrow phones and desktop, exclude the current review, and retain keyboard controls",async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/api/broker-recommendations*',route=>route.fulfill({json:brokerRecommendations('UG','automatic',date,'exness')}));
  await page.goto('/reviews/exness');
  const strips=page.locator('[data-broker-discovery]');
  await expect(strips.first()).toHaveAttribute('data-country','UG');
  await expect(strips.locator('a[href="/reviews/exness"]')).toHaveCount(0);
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:1000});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width)).toBe(true);
    for(const button of await strips.locator('[data-country-broker-cta]').all()){
      await expect(button).toHaveText('Open');
      expect(await button.evaluate(node=>node.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
    }
    for(const logo of await strips.first().locator('img').all()) await expect.poll(()=>logo.evaluate(node=>(node as HTMLImageElement).naturalWidth>0)).toBe(true);
    if(width===390||width===1440)await strips.first().screenshot({path:`test-results/compact-broker-strip-${width}.png`,style:'body>header{visibility:hidden}'});
  }
  await strips.first().getByText('Location & selection',{exact:true}).focus();await page.keyboard.press('Enter');
  await expect(strips.first().locator('details')).toHaveAttribute('open','');
  expect(errors).toEqual([]);
});
