const { env } = require('../config/env');

function baseCookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
    path: '/',
    maxAge
  };
}

function setAuthCookies(res, accessToken, refreshToken) {
  const accessMaxAge = 15 * 60 * 1000;
  const refreshMaxAge = 30 * 24 * 60 * 60 * 1000;
  res.cookie(env.ACCESS_COOKIE_NAME, accessToken, baseCookieOptions(accessMaxAge));
  res.cookie(env.REFRESH_COOKIE_NAME, refreshToken, baseCookieOptions(refreshMaxAge));
}

function clearAuthCookies(res) {
  const expired = { httpOnly: true, secure: env.COOKIE_SECURE, sameSite: env.COOKIE_SAME_SITE, path: '/' };
  res.clearCookie(env.ACCESS_COOKIE_NAME, expired);
  res.clearCookie(env.REFRESH_COOKIE_NAME, expired);
}

module.exports = {
  setAuthCookies,
  clearAuthCookies
};