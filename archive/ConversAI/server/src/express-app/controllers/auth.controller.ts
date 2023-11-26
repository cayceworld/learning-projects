import { Request, Response, NextFunction } from "express";
import { AuthService } from "../resources/auth/auth.service";
import { HttpCodes } from "../../utils/http-codes.enum";
import HttpError from "../../errors/HttpError";
import { refreshTokenCookieOptions } from "../../config/cookie.config";

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  async signIn(req: Request, res: Response, next: NextFunction) {
    try {
      const { accessToken, refreshToken, user } = await this.authService.signIn(
        req.body
      );

      res
        .cookie("refreshToken", refreshToken, refreshTokenCookieOptions)
        .status(HttpCodes.Ok)
        .json({ accessToken, user });
    } catch (err) {
      next(err);
    }
  }

  async signUp(req: Request, res: Response, next: NextFunction) {
    try {
      const { accessToken, refreshToken, user } = await this.authService.signUp(
        req.body
      );

      res
        .cookie("refreshToken", refreshToken, refreshTokenCookieOptions)
        .status(HttpCodes.Created)
        .json({ accessToken, user });
    } catch (err) {
      next(err);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      // TODO CSRF Protection

      if (!req.cookies.refreshToken) {
        return next(new HttpError(HttpCodes.Unauthorized, "No refresh token"));
      }

      const { accessToken, user } = await this.authService.refresh(
        req.cookies.refreshToken
      );

      res.status(HttpCodes.Ok).json({ accessToken, user });
    } catch (err) {
      next(err);
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      // TODO CSRF Protection

      req.cookies.refreshToken &&
        (await this.authService.logout(req.cookies.refreshToken));

      return res
        .cookie("refreshToken", null, {
          ...refreshTokenCookieOptions,
          maxAge: 0
        })
        .status(HttpCodes.NoContent)
        .end();
    } catch (err) {
      next(err);
    }
  }
}
