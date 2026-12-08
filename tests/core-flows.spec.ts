import { test, expect } from "@playwright/test";
import path from "node:path";

test.describe("Marketplace core flows", () => {
  test("discovery filters products and persists a saved find", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Good things");
    await expect(page.getByTestId("product-card")).toHaveCount(10);

    await page.getByRole("button", { name: "Electronics", exact: true }).click();
    await expect(page.getByTestId("product-card")).toHaveCount(2);

    await page.getByRole("button", { name: "Well used", exact: true }).click();
    await expect(page.getByTestId("product-card")).toHaveCount(1);
    await expect(page.getByTestId("product-card")).toContainText("mechanical keyboard");

    await page.getByTestId("favorite-button").click();
    await expect(page.getByTestId("favorite-button")).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("link", { name: /Saved finds, 1 items/ })).toBeVisible();

    await page.goto("/saved");
    await expect(page.getByRole("heading", { name: "Saved finds" })).toBeVisible();
    await expect(page.getByTestId("product-card")).toHaveCount(1);
    await expect(page.getByTestId("product-card")).toContainText("mechanical keyboard");
  });

  test("listing detail supports gallery, save, share feedback and accessible chat", async ({ page }) => {
    await page.goto("/listing/olympus-mju-ii-film-camera");
    await expect(page.getByRole("heading", { level: 1, name: "Olympus Mju II film camera" }).first()).toBeVisible();
    await expect(page.locator(".condition-badge:visible").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mika Tan" })).toBeVisible();
    await expect(page.getByText("Usually replies in 1 hour")).toBeVisible();

    await page.getByRole("button", { name: "Show detail view" }).click();
    await expect(page.getByRole("button", { name: "Show detail view" })).toHaveAttribute("aria-pressed", "true");

    const saveButton = page.getByRole("button", { name: "Save find" }).first();
    await saveButton.click();
    await expect(page.getByRole("button", { name: "Remove from saved finds" }).first()).toHaveAttribute("aria-pressed", "true");

    const chatTrigger = page.getByRole("button", { name: "Chat with seller" });
    await chatTrigger.click();
    const dialog = page.getByRole("dialog", { name: "Ask Mika a question" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Close chat" })).toBeFocused();
    await expect(dialog.getByText("Olympus Mju II film camera")).toBeVisible();
    await dialog.getByRole("button", { name: "Is this still available?" }).click();
    await expect(dialog.getByRole("textbox", { name: "Message" })).toHaveValue("Is this still available?");
    await dialog.getByRole("button", { name: "Close chat" }).focus();
    await page.keyboard.press("Shift+Tab");
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]')))).toBe(true);
    await dialog.getByRole("button", { name: "Close chat" }).focus();
    for (let index = 0; index < 10; index += 1) {
      await page.keyboard.press("Tab");
      const focusInsideDialog = await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]')));
      expect(focusInsideDialog).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(chatTrigger).toBeFocused();
  });

  test("three-step publishing flow creates a local listing", async ({ page }) => {
    await page.goto("/sell");
    const continueButton = page.getByRole("button", { name: "Continue" });
    await expect(continueButton).toBeDisabled();

    await page.getByTestId("photo-input").first().setInputFiles(path.resolve("tests/fixtures/listing-photo.svg"));
    await page.getByLabel("Listing title").fill("Vintage film camera kit");
    await page.getByLabel("Description").fill("A complete vintage camera kit with a clean lens, working flash and original strap. Everything is tested and ready for its next roll of film.");
    await expect(continueButton).toBeEnabled();
    await continueButton.click();

    await page.getByLabel("Asking price").fill("165");
    await page.getByLabel("Collection area").selectOption("Queenstown");
    await page.getByText("SingPost", { exact: true }).click();
    await expect(page.getByRole("heading", { name: "Set a fair exchange." })).toBeVisible();
    await continueButton.click();

    await expect(page.getByRole("heading", { name: "One last look." })).toBeVisible();
    await page.getByRole("button", { name: "Publish listing" }).click();
    await expect(page.getByRole("heading", { name: /Your good thing is/ })).toBeVisible();
    await expect(page.getByText("Vintage film camera kit", { exact: false })).toBeVisible();

    await page.getByRole("link", { name: "View listing" }).click();
    await page.waitForURL(/\/listing\/vintage-film-camera-kit/);
    await expect(page.getByRole("heading", { level: 1, name: "Vintage film camera kit" }).first()).toBeVisible();
    await expect(page.getByText("S$165").filter({ visible: true }).first()).toBeVisible();
    await expect(page.getByTestId("product-photo").first()).toBeVisible();
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1, name: "Vintage film camera kit" }).first()).toBeVisible();
    await expect(page.getByTestId("product-photo").first()).toBeVisible();
  });

  test("empty and disabled states are present and actionable", async ({ page }) => {
    await page.goto("/saved");
    await expect(page.getByRole("heading", { name: "A little space for good things" })).toBeVisible();
    await expect(page.locator("#main-content").getByRole("link", { name: /Explore finds/ })).toBeVisible();

    await page.goto("/?q=objet-that-does-not-exist");
    await expect(page.getByRole("heading", { name: "No good things here yet" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Clear filters" })).toBeVisible();
  });
});
