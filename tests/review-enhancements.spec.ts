import { test, expect } from "@playwright/test";
import { getReview } from "../src/lib/reviews/catalog";
import { selectedReviewBrokers } from "../src/lib/reviews/selection";
import { additionalCostFields, reviewComparisonRows, reviewFeatureTables } from "../src/lib/reviews/enhancements";
import { fieldValue } from "../src/lib/reviews/template";

test("new feature tables require matching source, entity, date and review scope", () => {
  const review = getReview("ig")!.review;
  expect(reviewFeatureTables(review, "platforms")[0].fields).toHaveLength(4);
  expect(reviewFeatureTables(review, "research")[0].fields).toHaveLength(2);
  for (const table of review.featureTables!) for (const field of table.fields) expect(fieldValue(field, review)).toBe(field.value);
  const missing = structuredClone(review);
  missing.sources = missing.sources.filter(source => source.id !== "ig-mobile-2026");
  expect(reviewFeatureTables(missing, "platforms")[0].fields.map(field => field.id)).not.toContain("ig-mobile-risk-tools");
  missing.sources = [];
  expect(reviewFeatureTables(missing, "research")).toEqual([]);
  const wrongDate = structuredClone(review);
  wrongDate.featureTables!.forEach(table => table.fields.forEach(field => field.checkedAt = "2026-11-01"));
  expect(reviewFeatureTables(wrongDate, "platforms")).toEqual([]);
  const wrongScope = structuredClone(review);
  wrongScope.jurisdiction = "Australia";
  expect(reviewFeatureTables(wrongScope, "platforms")).toEqual([]);
});

test("additional fees and comparison accounts retain their evidence and never recommend warning-listed brokers", () => {
  const ig = getReview("ig")!.review;
  expect(additionalCostFields(ig, []).find(field => field.id === "currency-conversion-fee")?.value).toContain("1.0%");
  expect(additionalCostFields(ig, ["currency-conversion-fee"])).toEqual([]);
  const missing = structuredClone(ig); missing.sources = [];
  expect(additionalCostFields(missing, [])).toEqual([]);
  for (const broker of selectedReviewBrokers) {
    const rows = reviewComparisonRows(getReview(broker.slug)!.review);
    expect(rows, broker.slug).toHaveLength(2);
    for (const row of rows) {
      expect(row.slug).not.toBe(broker.slug);
      expect(["aafx-trading", "z-forex"]).not.toContain(row.slug);
      const peer = getReview(row.slug)!.review;
      expect(peer.sources.some(source => row.account.sourceIds.includes(source.id) && source.url === row.sourceUrl)).toBe(true);
    }
  }
  const country = structuredClone(ig); country.jurisdiction = "Kenya";
  expect(reviewComparisonRows(country)).toEqual([]);
});

test("IG exposes scoped tools, education and hidden fees with usable mobile comparison links", async ({ page }) => {
  await page.goto("/reviews/ig");
  await expect(page.locator("#platforms")).toContainText("UK examples");
  await expect(page.locator("#platforms")).toContainText("Android and iOS");
  await expect(page.locator("#platforms")).toContainText("premium if triggered");
  await expect(page.locator("#research-education")).toContainText("IG Academy");
  await expect(page.locator("#research-education")).toContainText("PIA-First");
  await expect(page.locator("#fees")).toContainText("1.0% CFD currency-conversion");
  await expect(page.locator("#alternatives tbody tr")).toHaveCount(2);
  await expect(page.locator('#alternatives a[href="/reviews/cmc-markets"]')).toBeVisible();
  await expect(page.locator('#alternatives a[href="/reviews/oanda"]')).toBeVisible();
  await expect(page.locator("[data-review-method]")).toContainText("Independent approval pending");
  await expect(page.locator("[data-review-method]")).toContainText("Not tested");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height:1000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator("#alternatives .br-comparison").evaluate(table => table.scrollWidth <= table.clientWidth)).toBe(true);
  }
});
