import { Page, Locator } from '@playwright/test';

export class SecureAreaPage {
  readonly page: Page;
  readonly successMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successMessage = page.locator('.post-title');
    this.logoutButton = page.getByRole('link', { name: 'Log out' });
  }

  async getSuccessMessage(): Promise<string | null> {
    return this.successMessage.textContent();
  }

  async isLogoutButtonVisible(): Promise<boolean> {
    return this.logoutButton.isVisible();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
