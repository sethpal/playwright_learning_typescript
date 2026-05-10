import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly getStartedButton: Locator;
  readonly heading: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedButton = page.locator('a:has-text("Get started")');
    this.heading = page.locator('h1');
    this.logo = page.locator('[data-test="logo"]');
  }

  async navigateToHome(): Promise<void> {
    await this.navigateTo('https://playwright.dev');
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedButton.click();
  }

  async getHeadingText(): Promise<string | null> {
    return await this.heading.textContent();
  }

  async isLogoVisible(): Promise<boolean> {
    return await this.logo.isVisible();
  }
}
