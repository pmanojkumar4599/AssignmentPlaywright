import { test, expect } from './fixtures';
import { credentials } from '../test-data/credentials';
import { messages } from '../test-data/messages';

/**
 * - Navigate to the login page
 * - Enter required details
 * - Click the Submit button
 * - Validate that a success message is shown after login
 */
test('Basic login - navigate, submit, and validate success message', async ({ loginPage, secureAreaPage }) => {
  await loginPage.login(credentials.validUsername, credentials.validPassword);

  await expect(secureAreaPage.successMessage).toContainText(messages.loginSuccess);
});
