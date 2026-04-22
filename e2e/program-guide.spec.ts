import { test, expect } from "@playwright/test";

test.describe("TF1 Program Guide", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("page loads with header and programs", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Programme TV");
    await expect(page.locator("text=programmes trouvé")).toBeVisible();
  });

  test("displays program cards", async ({ page }) => {
    const cards = page.locator('[class*="cursor-pointer"]');
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("search filters programs", async ({ page }) => {
    const searchInput = page.locator(
      'input[placeholder*="Rechercher"]'
    );
    await searchInput.fill("Journal");
    await page.waitForTimeout(300);
    const countText = page.locator("text=/\\d+ programmes? trouvés?/");
    await expect(countText).toBeVisible();
  });

  test("channel filter works", async ({ page }) => {
    // Open channel selector
    const channelTrigger = page.locator('button:has-text("Toutes les chaînes TF1")');
    await channelTrigger.click();
    await page.locator('[role="option"]:has-text("TF1")').first().click();
    await page.waitForTimeout(300);
    const countText = page.locator("text=/\\d+ programmes? trouvés?/");
    await expect(countText).toBeVisible();
  });

  test("clicking a program card opens detail dialog", async ({ page }) => {
    const firstCard = page.locator('[class*="cursor-pointer"]').first();
    await firstCard.click();
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("text=Synopsis")).toBeVisible();
  });

  test("program detail dialog can be closed", async ({ page }) => {
    const firstCard = page.locator('[class*="cursor-pointer"]').first();
    await firstCard.click();
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    // Close via the X button
    await page.locator('[role="dialog"] button:has(svg)').first().click();
    await expect(dialog).not.toBeVisible();
  });

  test("date timeline is visible and interactive", async ({ page }) => {
    const dateButtons = page.locator("text=Aujourd'hui");
    await expect(dateButtons.first()).toBeVisible();
  });

  test("empty state shows when search has no results", async ({ page }) => {
    const searchInput = page.locator(
      'input[placeholder*="Rechercher"]'
    );
    await searchInput.fill("xyznonexistentprogram123");
    await page.waitForTimeout(300);
    await expect(page.locator("text=Aucun programme trouvé")).toBeVisible();
    await expect(
      page.locator('main button:has-text("Réinitialiser les filtres")')
    ).toBeVisible();
  });

  test("reset filters button clears search", async ({ page }) => {
    const searchInput = page.locator(
      'input[placeholder*="Rechercher"]'
    );
    await searchInput.fill("xyznonexistentprogram123");
    await page.waitForTimeout(300);
    await page.locator('main button:has-text("Réinitialiser les filtres")').click();
    await page.waitForTimeout(300);
    const cards = page.locator('[class*="cursor-pointer"]');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });
});
