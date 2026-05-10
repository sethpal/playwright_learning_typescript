import { test, expect } from '@playwright/test';

test.describe('Playwright Example Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://playwright.dev');
  });

  test('should have title', async ({ page }) => {
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('should navigate to get started page', async ({ page }) => {
    await page.click('a:has-text("Get started")');
    await expect(page).toHaveURL(/.*intro/);
  });

  test('should find Playwright logo', async ({ page }) => {
    const logo = page.locator('img[alt="Playwright logo"]');
    await expect(logo).toBeVisible();
  });

  test('should verify heading text', async ({ page }) => {
    const heading = page.locator('h1');
    await expect(heading).toContainText('Playwright');
  });
});
