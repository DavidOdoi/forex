import { test, expect } from "@playwright/test";
import { platformPath, platformTitle, platformDescription, platformProviders, platformFaqs, usPlatformDestination } from "../src/lib/us-platforms/content";
import { countryPartnerDestination, exnessPartnerUrl } from "../src/lib/partners";
import { siteOrigin } from "../src/lib/site";
import { wordCount } from "../src/lib/reviews/digest";

test("the five US destinations stay separate from unapproved international affiliate links",()=>{
  expect(platformProviders.map(p=>p.id)).toEqual(["tastyfx","oanda","forex-com","charles-schwab","trading-com"]);
  for(const provider of platformProviders){
    const destination=usPlatformDestination(provider);
    expect(destination.href).toBe(provider.site);expect(destination.isAffiliate).toBe(false);
    expect(destination.href).not.toBe(exnessPartnerUrl);
    expect(new URL(destination.href).protocol).toBe("https:");
    expect(provider.entity.length).toBeGreaterThan(5);if(provider.nfaId)expect(provider.nfaId).toMatch(/^\d{7}$/);
  }
  expect(countryPartnerDestination('exness','US')).toBeNull();
  expect(platformTitle.length).toBeLessThan(60);
  expect(platformDescription.length).toBeGreaterThanOrEqual(150);expect(platformDescription.length).toBeLessThanOrEqual(160);
});

test("editorial content, five picks, US caveats and three matching FAQs work without JavaScript",async({browser,request})=>{
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
  try{
    expect((await page.goto('http://127.0.0.1:3100'+platformPath))?.status()).toBe(200);
    await expect(page).toHaveTitle(platformTitle);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',siteOrigin+platformPath);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','index, follow');
    await expect(page.locator('#shortlist article')).toHaveCount(5);
    await expect(page.locator('[data-us-provider-cta]')).toHaveCount(15);
    await expect(page.locator('[data-broker-discovery]')).toHaveCount(0);
    await expect(page.locator('main')).toContainText('Ohio');await expect(page.locator('main')).toContainText('Arizona');
    await expect(page.locator('#platform-faq details')).toHaveCount(3);
    const graph=JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
    expect(graph.map((node:{'@type':string})=>node['@type'])).toEqual(['Article','BreadcrumbList','FAQPage']);
    expect(JSON.stringify(graph)).not.toMatch(/aggregateRating|ratingValue|financialAdvisor/);
    const faqs=graph.find((node:{'@type':string})=>node['@type']==='FAQPage').mainEntity;
    expect(faqs).toHaveLength(3);
    for(const faq of platformFaqs)await expect(page.locator('#platform-faq details').filter({hasText:faq.question}).locator('p')).toHaveText(faq.answer);
    const html=await (await request.get(platformPath)).text();
    const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)![1].replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ');
    const words=wordCount(main);console.log('US platform page words:',words);expect(words).toBeLessThanOrEqual(1800);
  }finally{await context.close()}
});

test("comparison filters use the documented US platform lineup and leave the URL canonical",async({page})=>{
  await page.goto(platformPath);
  const region=page.getByRole('region',{name:'US forex trading platform comparison',exact:true});
  const names=region.locator('tbody th[scope="row"]>a');
  const cases:[string,string[]][]=[
    ['MetaTrader 4',['tastyfx','OANDA','FOREX.com']],['MetaTrader 5',['tastyfx','FOREX.com','Trading.com']],
    ['TradingView',['tastyfx','OANDA','FOREX.com']],['Beginner-friendly',['tastyfx','OANDA','Trading.com']],
    ['Proprietary platforms',['tastyfx','OANDA','FOREX.com','Charles Schwab','Trading.com']],
    ['All platforms',['tastyfx','OANDA','FOREX.com','Charles Schwab','Trading.com']],
  ];
  for(const [label,expected]of cases){
    const button=page.getByRole('button',{name:label,exact:true});await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');await expect(names).toHaveText(expected);
    expect(new URL(page.url()).search).toBe('');
  }
  await page.getByRole('button',{name:'MetaTrader 5',exact:true}).focus();await page.keyboard.press('Enter');
  await expect(names).toHaveText(['tastyfx','FOREX.com','Trading.com']);
});

test("the platform finder matches both preferences without inventing a personal suitability score",async({page})=>{
  await page.goto(platformPath);const finder=page.getByRole('region',{name:'Find compatible platforms',exact:true});
  await finder.getByLabel('Experience preference',{exact:true}).selectOption('beginner');
  await finder.getByLabel('Preferred trading software',{exact:true}).selectOption('mt5');
  await expect(finder.locator('ul li a')).toHaveText(['tastyfx','Trading.com']);
  await finder.getByLabel('Experience preference',{exact:true}).selectOption('advanced');
  await finder.getByLabel('Preferred trading software',{exact:true}).selectOption('desktop');
  await expect(finder.locator('ul li a')).toHaveText(['tastyfx','Charles Schwab']);
  await expect(finder).toContainText('Software compatibility only');
});

test("internal links, image assets, sitemap entry and incoming discovery links resolve",async({page,request})=>{
  await page.goto(platformPath);
  const links=await page.locator('main a[href^="/"]').evaluateAll(nodes=>[...new Set(nodes.map(node=>node.getAttribute('href')!))]);
  expect(links.length).toBeGreaterThanOrEqual(10);
  for(const href of links)expect((await request.get(href,{maxRedirects:0})).status(),href).toBe(200);
  const anchors=await page.locator('main a[href^="#"]').evaluateAll(nodes=>[...new Set(nodes.map(node=>node.getAttribute('href')!.slice(1)))]);
  for(const anchor of anchors)expect(await page.locator(`[id="${anchor}"]`).count(),anchor).toBe(1);
  for(const img of await page.locator('main img').all()){
    await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(node=>(node as HTMLImageElement).complete&&(node as HTMLImageElement).naturalWidth>0)).toBe(true);
    await expect(img).toHaveAttribute('width',/^\d+$/);await expect(img).toHaveAttribute('height',/^\d+$/);
  }
  const sitemap=await(await request.get('/sitemap.xml')).text();expect(sitemap).toContain(`<loc>${siteOrigin}${platformPath}</loc>`);
  for(const path of ['/best-brokers','/insights'])expect(await(await request.get(path)).text()).toContain(`href="${platformPath}"`);
  const query=await request.get(platformPath+'?platform=mt5');expect(query.status()).toBe(200);expect(await query.text()).toContain(`<link rel="canonical" href="${siteOrigin}${platformPath}"`);
});

test("comparison page remains readable on phones and desktop without runtime errors",async({page})=>{
  test.setTimeout(60000);const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:1000});await page.goto(platformPath);await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width)).toBe(true);
    const main=page.locator('main');await expect(main).toHaveCSS('background-color','rgb(255, 255, 255)');
    for(const button of await page.locator('[data-us-provider-cta]').all())expect(await button.evaluate(node=>node.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
    if(width===390||width===1440){
      for(const img of await page.locator('main img').all()){
        await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(node=>(node as HTMLImageElement).complete&&(node as HTMLImageElement).naturalWidth>0)).toBe(true);
      }
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:`test-results/us-platforms-${width}.png`,fullPage:true});
    }
  }
  expect(errors).toEqual([]);
});
