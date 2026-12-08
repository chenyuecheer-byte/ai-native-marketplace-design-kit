import { test, expect } from "@playwright/test";

test.describe("Design-system contract", () => {
  test("semantic tokens and typographic roles are loaded", async ({ page }) => {
    await page.goto("/");
    const tokens = await page.evaluate(() => {
      const styles = getComputedStyle(document.documentElement);
      const heading = document.querySelector("h1");
      const body = document.querySelector("body");
      return {
        paper: styles.getPropertyValue("--color-paper").trim(),
        ink: styles.getPropertyValue("--color-ink").trim(),
        lime: styles.getPropertyValue("--color-lime").trim(),
        headingFont: heading ? getComputedStyle(heading).fontFamily : "",
        bodyFont: body ? getComputedStyle(body).fontFamily : "",
      };
    });

    expect(tokens.paper).toBe("#f6f2e9");
    expect(tokens.ink).toBe("#172019");
    expect(tokens.lime).toBe("#d7ff77");
    expect(tokens.headingFont).toContain("Fraunces");
    expect(tokens.bodyFont).toContain("DM Sans");
  });

  test("product cards preserve marketplace information hierarchy", async ({ page }) => {
    await page.goto("/");
    const card = page.getByTestId("product-card").first();
    await expect(card.locator(".condition-badge")).toBeVisible();
    await expect(card.getByTestId("favorite-button")).toBeVisible();
    await expect(card.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(card.getByText(/^S\$/)).toBeVisible();
    await expect(card.getByText("Mika Tan")).toBeVisible();
    await expect(card.getByText("Tiong Bahru")).toBeVisible();
  });

  test("design-system page exposes component and state variants", async ({ page }) => {
    await page.goto("/design-system");
    await expect(page.getByRole("heading", { name: "A small kit, used consistently." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Every state has a next step." })).toBeVisible();
    await expect(page.getByRole("button", { name: "Primary", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Accent", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Disabled", exact: true })).toBeDisabled();
    await expect(page.getByRole("heading", { name: "No good things here yet", level: 3 }).first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Could not load finds", level: 3 }).first()).toBeVisible();
  });
});
