import { test, expect } from "@playwright/test";

test.describe("Pokemon Library - pages", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/");
  });

  test("Home page shows library heading and navigates to a pokemon detail", async ({
    page,
  }) => {
    await expect(page.locator("text=Pokemon Library")).toBeVisible();

    // Wait for at least one card to load (image + View Stats button)
    const firstImg = page.locator("img[alt]").first();
    await expect(firstImg).toBeVisible({ timeout: 10000 });

    const name = (await firstImg.getAttribute("alt")) || "";
    const viewButton = firstImg
      .locator(
        `xpath=ancestor::div[contains(@class,'group')]//button[normalize-space()="View Stats"]`
      )
      .first();
    await expect(viewButton).toBeVisible();
    await viewButton.click();

    // wait for navigation to detail and then go back to the home page
    await page.waitForURL(/\/pokemon\/.+/, { timeout: 10000 });
    await page.goBack();
    await expect(page.locator("text=Pokemon Library")).toBeVisible();
  });

  test("Home page loads second API section and has cards", async ({ page }) => {
    // Wait for the Second Api heading to appear
    const secondHeading = page.locator("text=Second Api").first();
    await expect(secondHeading).toBeVisible({ timeout: 10000 });

    // Find the section container immediately following the heading and then the first image inside it
    const secondContainer = secondHeading.locator(
      "xpath=following-sibling::div[1]"
    );
    const secondImg = secondContainer.locator("img[alt]").first();
    await expect(secondImg).toBeVisible({ timeout: 10000 });

    const alt = (await secondImg.getAttribute("alt")) || "";
    const secondButton = secondImg
      .locator(
        `xpath=ancestor::div[contains(@class,'group')]//button[normalize-space()="View Stats"]`
      )
      .first();
    await expect(secondButton).toBeVisible();
  });
});
