import { test, expect } from './fixtures';
import { credentials } from '../test-data/credentials';
import { messages } from '../test-data/messages';
import { urlPatterns } from '../test-data/urls';

test.describe('Practice Test Automation - Login Page', () => {
  test('TC01 - Successful login with valid credentials', { tag: ['@positive', '@smoke'] }, async ({ page, loginPage, secureAreaPage }) => {
    await loginPage.login(credentials.validUsername, credentials.validPassword);

    await expect(page).toHaveURL(urlPatterns.loggedInSuccess);
    await expect(secureAreaPage.successMessage).toContainText(messages.loginSuccess);
    await expect(secureAreaPage.logoutButton).toBeVisible();
  });

  test('TC02 - Username field accepts valid input', { tag: '@positive' }, async ({ loginPage }) => {
    await loginPage.fillUsername(credentials.validUsername);

    await expect(loginPage.usernameInput).toHaveValue(credentials.validUsername);
  });

  test('TC03 - Password field masks input', { tag: '@positive' }, async ({ loginPage }) => {
    await loginPage.fillPassword(credentials.validPassword);

    await expect(loginPage.passwordInput).toHaveValue(credentials.validPassword);
    expect(await loginPage.getPasswordFieldType()).toBe('password');
  });

  test('TC04 - Logout returns user to the login page', { tag: '@positive' }, async ({ page, loginPage, secureAreaPage }) => {
    await loginPage.login(credentials.validUsername, credentials.validPassword);
    await expect(page).toHaveURL(urlPatterns.loggedInSuccess);

    await secureAreaPage.logout();

    await expect(page).toHaveURL(urlPatterns.login);
    await expect(loginPage.usernameInput).toBeVisible();
  });

  test('TC05 - Submit button is enabled with both fields filled', { tag: '@positive' }, async ({ loginPage }) => {
    await loginPage.fillUsername(credentials.validUsername);
    await loginPage.fillPassword(credentials.validPassword);

    await expect(loginPage.submitButton).toBeEnabled();
  });

  test('TC06 - Login fails with invalid username', { tag: '@negative' }, async ({ loginPage }) => {
    await loginPage.login(credentials.invalidUsername, credentials.validPassword);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(messages.invalidUsername);
  });

  test('TC07 - Login fails with invalid password', { tag: '@negative' }, async ({ loginPage }) => {
    await loginPage.login(credentials.validUsername, credentials.invalidPassword);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(messages.invalidPassword);
  });

  test('TC08 - Login fails with empty username and password', { tag: '@negative' }, async ({ loginPage }) => {
    await loginPage.login('', '');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(messages.invalidUsername);
  });

  test('TC09 - Login fails with empty username and valid password', { tag: '@negative' }, async ({ loginPage }) => {
    await loginPage.login('', credentials.validPassword);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(messages.invalidUsername);
  });

  test('TC10 - Login fails with valid username and empty password', { tag: '@negative' }, async ({ loginPage }) => {
    await loginPage.login(credentials.validUsername, '');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(messages.invalidPassword);
  });
});
