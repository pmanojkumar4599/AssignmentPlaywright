import { env } from './config';

export const messages = {
  loginSuccess: env('MSG_LOGIN_SUCCESS'),
  invalidUsername: env('MSG_INVALID_USERNAME'),
  invalidPassword: env('MSG_INVALID_PASSWORD'),
};
