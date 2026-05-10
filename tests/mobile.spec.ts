import { test, expect, devices } from '@playwright/test';

test.describe('Mobile Testing', () => {
  test.use({ ...devices['iPhone 12'] });

  test('should render mobile layout', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const viewport = page.viewportSize();
    expect(viewport?.width).toBeLessThanOrEqual(390);
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.goto('https://playwright.dev');
    await expect(page).toHaveTitle(/Playwright/);
  });
});

test.describe('Pixel 5 Testing', () => {
  test.use({ ...devices['Pixel 5'] });

  test('should render on Android device', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    const isMobileDevice = await page.evaluate(() => {
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    });
    
    expect(isMobileDevice).toBeTruthy();
  });
});
