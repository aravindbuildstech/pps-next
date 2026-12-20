import { expect, test } from "@playwright/test";

test("phone menu opens, navigates, and closes on the new page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  // The button's label switches between "Menu" and "Close", so find it by what it controls.
  const toggle = page.locator('button[aria-controls="siteNav"]');
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "About", exact: true }).first().click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("contact form shows errors when sent empty", async ({ page }) => {
  await page.goto("/contact");
  await page.locator("#formCard").getByRole("button", { name: /send|submit|request/i }).first().click();
  await expect(page).toHaveURL(/\/contact/);
  await expect(page.locator('#formCard [aria-invalid="true"]').first()).toBeVisible();
});
