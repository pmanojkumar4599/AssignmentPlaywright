import { env } from './config';

export const credentials = {
  validUsername: env('VALID_USERNAME'),
  validPassword: env('VALID_PASSWORD'),
  invalidUsername: env('INVALID_USERNAME'),
  invalidPassword: env('INVALID_PASSWORD'),
};
