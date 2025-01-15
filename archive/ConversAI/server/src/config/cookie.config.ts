import { CookieOptions } from "express";

export const refreshTokenCookieOptions: CookieOptions = {
  maxAge: +process.env.REFRESH_TOKEN_COOKIE_EXPIRES_IN!,
  httpOnly: true,
  secure: process.env.NODE_ENV === "production"
};
