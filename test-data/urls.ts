import { env } from './config';

export const urlPaths = {
  login: env('LOGIN_PATH'),
  loggedInSuccess: env('LOGGED_IN_PATH'),
};

export const urlPatterns = {
  login: new RegExp(urlPaths.login),
  loggedInSuccess: new RegExp(urlPaths.loggedInSuccess),
};
