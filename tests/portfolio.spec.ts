import { test, expect } from "@playwright/test";

test.describe("Portfolio case study", () => {
  test("presents the complete evidence-backed case study", async ({ page }) => {
    await page.goto("/portfolio", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: /A marketplace system that explains itself/ })).toBeVisible();
    await expect(page.locator("main section[id]")).toHaveCount(10);
    await expect(page.getByRole("heading", { name: "12 independent sessions. Two conditions. Three tasks." })).toBeVisible();
    await expect(page.getByText("Neutral result, actionable lesson")).toBeVisible();
    await expect(page.locator(".portfolio-eval-table tbody tr")).toHaveCount(12);

    const heroImage = page.locator(".portfolio-hero__desktop img");
    await expect(heroImage).toBeVisible();
    expect(await heroImage.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);

    await expect(page.getByRole("link", { name: /Open live demo/ })).toHaveAttribute(
      "href",
      "https://ai-native-marketplace-design-kit.vercel.app",
    );
    await expect(page.getByRole("link", { name: "GitHub" }).first()).toHaveAttribute(
      "href",
      "https://github.com/chenyuecheer-byte/ai-native-marketplace-design-kit",
    );
    await expect(page.getByRole("link", { name: /Evaluation report/ }).first()).toHaveAttribute(
      "href",
      /evaluation\/reports\/phase2-evaluation\.md/,
    );
  });

  test("Portfolio is discoverable across desktop, tablet and mobile navigation", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");
    await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Portfolio" })).toBeVisible();

    await page.setViewportSize({ width: 834, height: 1112 });
    await page.reload();
    await expect(page.getByRole("banner").getByRole("link", { name: "Case study" })).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Portfolio" })).toBeVisible();
  });
});
