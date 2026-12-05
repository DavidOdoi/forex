import { test, expect } from "@playwright/test";
import { productionAliasRedirects, siteOrigin } from "../src/lib/site";
import { reviewHref } from "../src/lib/reviews/urls";
import { getReview } from "../src/lib/reviews/catalog";
import { reviewContentModifiedAt, reviewSitemapEntries, reviewUrl } from "../src/lib/reviews/seo";

test("production aliases consolidate without redirecting previews or a Vercel canonical origin", () => {
  const rules = productionAliasRedirects("production");
  expect(rules).toHaveLength(1);
  expect(rules[0].destination).toBe(`${siteOrigin}/:path*`);
  expect(rules[0].permanent).toBe(true);
  const host = new RegExp(`^(?:${rules[0].has[0].value})$`);
  expect(host.test("devinforex-five.vercel.app")).toBe(true);
  expect(host.test(new URL(siteOrigin).hostname)).toBe(false);
  expect(productionAliasRedirects("preview")).toEqual([]);
  expect(productionAliasRedirects("development")).toEqual([]);
  expect(productionAliasRedirects(undefined)).toEqual([]);
  expect(productionAliasRedirects("production", "https://devinforex-five.vercel.app")).toEqual([]);
});

test("internal scope links, canonicals and sitemap encoding agree without Global duplicates", () => {
  for (const country of ["Global", "United Kingdom", "British Virgin Islands", "Curaçao"]) {
    const slug = country === "United Kingdom" ? "etoro" : "exness";
    const review = getReview(slug, country)!.review;
    expect(new URL(reviewHref(slug, country), siteOrigin).href).toBe(reviewUrl(review));
  }
  expect(reviewHref("exness", "Global")).toBe("/reviews/exness");
  expect(reviewHref("exness", "British Virgin Islands")).toBe("/reviews/exness?country=British+Virgin+Islands");
  const review = getReview("xm")!.review;
  const originalSourceDates = review.sources.map(source => source.checkedAt);
  expect(reviewContentModifiedAt(review)).toBe("2026-11-29");
  expect(reviewSitemapEntries([review])[0].lastModified).toBe("2026-11-29");
  expect(review.sources.map(source => source.checkedAt)).toEqual(originalSourceDates);
  expect(reviewContentModifiedAt({ ...review, publication: { ...review.publication!, updatedAt: "2026-12-02" } })).toBe("2026-12-02");
});

test("deployed-host redirects preserve article paths and queries", async ({ request }) => {
  for (const path of ["/", "/insights/how-to-send-usdc", "/reviews/ig?country=Global&utm_source=test", "/sitemap.xml"]) {
    const response = await request.get(path, { headers:{ host:"devinforex-five.vercel.app" }, maxRedirects:0 });
    expect(response.status(), path).toBe(308);
    expect(new URL(response.headers().location).href).toBe(new URL(path, siteOrigin).href);
  }
});

test("redundant Global URLs redirect while regional facts and data endpoints retain their scope", async ({ request, page }) => {
  const global = await request.get("/reviews/exness?country=Global&utm_source=test", { maxRedirects:0 });
  expect(global.status()).toBe(308);
  const destination = new URL(global.headers().location, global.url());
  expect(destination.pathname).toBe("/reviews/exness");
  expect(destination.search).toBe("?utm_source=test");
  expect((await request.get("/reviews/xm?country=", { maxRedirects:0 })).status()).toBe(308);
  const data = await request.get("/reviews/exness/data?country=Global", { maxRedirects:0 });
  expect(data.status()).toBe(200);
  expect(data.headers()["x-robots-tag"]).toContain("noindex");
  expect((await request.get("/reviews/exness?country=Unknown", { maxRedirects:0 })).status()).toBe(404);
  await page.goto("/reviews/exness");
  await expect(page.locator('.br-scope-links a[href="/reviews/exness?country=British+Virgin+Islands"]')).toHaveCount(1);
  for (const country of ["British Virgin Islands", "Global", "Seychelles", "British Virgin Islands"]) {
    await page.getByLabel("Review scope", { exact:true }).selectOption(country);
    await expect(page).toHaveURL(new URL(reviewHref("exness", country), page.url()).href);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new URL(reviewHref("exness", country), siteOrigin).href);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    if (country !== "Global") await expect(page).toHaveTitle(new RegExp(country));
  }
  await page.locator(".br-scope-links summary").click();
  await page.locator(".br-scope-links").getByRole("link", { name: "Global overview", exact: true }).click();
  await expect(page).toHaveURL(/\/reviews\/exness$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${siteOrigin}/reviews/exness`);
});

test("the nine historical noindex examples are currently indexable primary pages", async ({ request }) => {
  for (const path of ["/reviews/pepperstone", "/authors/david-odoi", "/forex-brokers", "/reviews", "/best-brokers", "/reviews/ic-markets", "/find-my-broker", "/reviews/xm", "/reviews/exness"]) {
    const response = await request.get(path, { maxRedirects:0 });
    expect(response.status(), path).toBe(200);
    expect(response.headers()["x-robots-tag"]??"").not.toMatch(/noindex/);
    expect(await response.text()).toContain('name="robots" content="index, follow"');
  }
});
