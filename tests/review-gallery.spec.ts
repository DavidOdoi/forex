import { test, expect } from "@playwright/test";
import { selectedReviewBrokers } from "../src/lib/reviews/selection";
import logos from "../src/data/reviews/broker-logos.json";

test("all reviewed brokers have crawlable branded cards without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/reviews");
    await expect(page.locator("h1")).toHaveText("Forex broker reviews");
    await expect(page.locator("[data-review-gallery] article")).toHaveCount(selectedReviewBrokers.length);
    for (const broker of selectedReviewBrokers) {
      const card = page.locator(`[data-review-gallery] a[href="/reviews/${broker.slug}"]`);
      await expect(card).toHaveCount(1);
      await expect(card.locator("h2")).toHaveText(`${broker.name} Review`);
      await expect(card.locator("[data-review-cover]")).toContainText("2026 Review");
      await expect(card.locator("[data-review-cover]")).toContainText("DEVIN FOREX");
      const logo = logos.find(asset => asset.slug === broker.slug);
      if (logo) {
        await card.locator("img").scrollIntoViewIfNeeded();
        await expect(card.locator("img")).toHaveAttribute("src", logo.src);
        await expect.poll(() => card.locator("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      }
    }
    await expect(page.locator("[data-review-gallery]")).not.toContainText("Not rated");
    await expect(page.locator("[data-review-gallery]")).not.toContainText("ForexBrokers.com");
  } finally { await context.close(); }
});

test("broker search, clearing, country search and alphabetical sorting work", async ({ page }) => {
  await page.goto("/reviews");
  const search = page.getByRole("searchbox", { name: "Search broker reviews" });
  await search.fill("xm");
  await expect(page.locator("[data-review-gallery] article")).toHaveCount(1);
  await expect(page.locator("[data-review-gallery] h2")).toHaveText("XM Review");
  await search.fill("no broker with this name");
  await expect(page.getByRole("heading", { name: "No matching broker reviews" })).toBeVisible();
  await page.getByRole("button", { name: "Show all broker reviews" }).click();
  await page.getByLabel("Sort broker reviews").selectOption("az");
  await expect(page.locator("[data-review-gallery] h2").first()).toHaveText("AAFX Trading Review");
  await page.getByLabel("Sort broker reviews").selectOption("za");
  await expect(page.locator("[data-review-gallery] h2").first()).toHaveText("ZForex Review");
  await search.fill("Cyprus");
  await expect(page.locator('[data-review-gallery] a[href="/reviews/xm"]')).toBeVisible();
  await page.getByRole("button", { name: "Clear broker search" }).click();
  await expect(page.locator("[data-review-gallery] article")).toHaveCount(selectedReviewBrokers.length);
});

test("review covers and long broker names fit desktop, tablet and phone grids", async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/reviews");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px page fits`).toBe(true);
    const layout = await page.locator("[data-review-cover]").evaluateAll(covers => covers.map(cover => {
      const box = cover.getBoundingClientRect();
      const name = cover.querySelector("[data-review-cover-name]")!.getBoundingClientRect();
      const brand = cover.querySelector("[data-review-cover-brand]")!.getBoundingClientRect();
      return { name: cover.querySelector("[data-review-cover-name]")!.textContent, x: box.x, y: box.y, right: box.right, bottom: box.bottom, nameBottom: name.bottom, nameRight: name.right, brandTop: brand.top, brandBottom: brand.bottom };
    }));
    for (const cover of layout) {
      expect(cover.nameBottom, `${cover.name}/${width}px clears site branding`).toBeLessThanOrEqual(cover.brandTop - 2);
      expect(cover.nameRight).toBeLessThanOrEqual(cover.right);
      expect(cover.brandBottom).toBeLessThanOrEqual(cover.bottom);
    }
    if (width < 640) expect(layout[1].y).toBeGreaterThan(layout[0].y);
    else if (width < 1024) { expect(layout[1].y).toBe(layout[0].y); expect(layout[2].y).toBeGreaterThan(layout[0].y); }
    else expect(layout[2].y).toBe(layout[0].y);
  }
});
