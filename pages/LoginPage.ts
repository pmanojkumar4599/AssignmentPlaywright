import { Page, Locator } from '@playwright/test';
import { env } from '../test-data/config';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly pageTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#submit');
    this.errorMessage = page.locator('#error');
    this.pageTitle = page.locator('.post-title');
  }

  async goto(path: string = env('LOGIN_PATH')): Promise<void> {
    const baseURL = env('BASE_URL').replace(/\/$/, '');
    const url = `${baseURL}${path.startsWith('/') ? path : `/${path}`}`;
    await this.page.goto(url);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async getUsernameValue(): Promise<string> {
    return this.usernameInput.inputValue();
  }

  async getPasswordFieldType(): Promise<string | null> {
    return this.passwordInput.getAttribute('type');
  }

  async isSubmitButtonEnabled(): Promise<boolean> {
    return this.submitButton.isEnabled();
  }

  async getErrorMessage(): Promise<string | null> {
    return this.errorMessage.textContent();
  }

  async isErrorMessageVisible(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }
}
