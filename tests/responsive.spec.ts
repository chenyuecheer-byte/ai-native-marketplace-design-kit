import { test, expect } from "@playwright/test";

const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "foldable", width: 717, height: 900 },
  { name: "tablet", width: 834, height: 1112 },
  { name: "wide", width: 1440, height: 1000 },
];

const routes = ["/", "/listing/olympus-mju-ii-film-camera", "/sell", "/saved", "/design-system"];

test.describe("Responsive layout matrix", () => {
  for (const viewport of viewports) {
    test(`${viewport.name} has no horizontal overflow across core routes`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      for (const route of routes) {
        await page.goto(route, { waitUntil: "networkidle" });
        const dimensions = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(dimensions.scrollWidth, `${route} overflowed at ${viewport.width}px`).toBeLessThanOrEqual(dimensions.clientWidth);
        await expect(page.locator("#main-content")).toBeVisible();
      }
    });
  }

  test("product grid adapts from mobile to wide layouts", async ({ page }) => {
    const expectedColumns = [
      { width: 390, columns: 2 },
      { width: 717, columns: 2 },
      { width: 834, columns: 2 },
      { width: 1440, columns: 4 },
    ];

    for (const item of expectedColumns) {
      await page.setViewportSize({ width: item.width, height: 1000 });
      await page.goto("/", { waitUntil: "networkidle" });
      await expect(page.getByTestId("product-card").first()).toBeVisible();
      const columnCount = await page.getByTestId("product-grid").evaluate((element) => {
        return getComputedStyle(element).gridTemplateColumns.split(" ").filter(Boolean).length;
      });
      expect(columnCount, `unexpected grid at ${item.width}px`).toBe(item.columns);
    }
  });

  test("mobile primary navigation and listing CTA remain reachable", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/listing/olympus-mju-ii-film-camera");
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
    await expect(page.locator(".mobile-listing-bar")).toBeVisible();

    const tabbarBox = await page.getByRole("navigation", { name: "Mobile navigation" }).boundingBox();
    expect(tabbarBox?.height).toBeGreaterThanOrEqual(45);
    await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Sell", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Tell its next story." })).toBeVisible();
  });
});
