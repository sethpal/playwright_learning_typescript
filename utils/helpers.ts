import { Page } from '@playwright/test';

export async function generateRandomString(length: number): Promise<string> {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function getRandomEmail(): Promise<string> {
  const randomString = await generateRandomString(8);
  return `test${randomString}@example.com`;
}

export async function takeScreenshot(page: Page, fileName: string): Promise<void> {
  await page.screenshot({ path: `reports/screenshots/${fileName}.png` });
}

export async function waitForNetworkIdle(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}
