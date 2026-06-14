export const defaults = {
  BASE_URL: 'https://practicetestautomation.com',
  LOGIN_PATH: '/practice-test-login/',
  LOGGED_IN_PATH: '/logged-in-successfully/',
  VALID_USERNAME: 'student',
  VALID_PASSWORD: 'Password123',
  INVALID_USERNAME: 'incorrectUser',
  INVALID_PASSWORD: 'incorrectPassword',
  MSG_LOGIN_SUCCESS: 'Logged In Successfully',
  MSG_INVALID_USERNAME: 'Your username is invalid!',
  MSG_INVALID_PASSWORD: 'Your password is invalid!',
};

export function env(key: keyof typeof defaults): string {
  return process.env[key] ?? defaults[key];
}
