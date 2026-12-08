import { test } from "@playwright/test";
import path from "node:path";

const screenshots = [
  { name: "home-mobile", route: "/", width: 390, height: 844 },
  { name: "home-foldable", route: "/", width: 717, height: 900 },
  { name: "home-tablet", route: "/", width: 834, height: 1112 },
  { name: "home-wide", route: "/", width: 1440, height: 1000 },
  { name: "listing-wide", route: "/listing/olympus-mju-ii-film-camera", width: 1440, height: 1000 },
  { name: "sell-foldable", route: "/sell", width: 717, height: 900 },
  { name: "design-system-wide", route: "/design-system", width: 1440, height: 1000 },
  { name: "portfolio-mobile", route: "/portfolio", width: 390, height: 844 },
  { name: "portfolio-tablet", route: "/portfolio", width: 834, height: 1112 },
  { name: "portfolio-wide", route: "/portfolio", width: 1440, height: 1000 },
];

test.describe("Portfolio captures", () => {
  for (const item of screenshots) {
    test(`capture ${item.name}`, async ({ page }) => {
      await page.setViewportSize({ width: item.width, height: item.height });
      await page.goto(item.route, { waitUntil: "networkidle" });
      if (item.route === "/portfolio") {
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < height; y += 900) {
          await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
          await page.waitForTimeout(80);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(250);
      }
      await page.screenshot({
        path: path.resolve(`docs/screenshots/final-${item.name}.png`),
        fullPage: item.route !== "/portfolio",
      });
    });
  }
});
