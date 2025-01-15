import { Request, Response, NextFunction } from "express";
import HttpError from "../../errors/HttpError";
import { HttpCodes } from "../../utils/http-codes.enum";
import { IJwtService } from "../common/token-service/jwt.service.interface";
import { JwtTokenService } from "../common/token-service/jwt.service";

export const accessTokenRequired = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const jwtService: IJwtService = new JwtTokenService();
  const accessToken = req.headers.authorization?.split(" ")[1];

  if (!accessToken) {
    return next(new HttpError(HttpCodes.Unauthorized, "No access token"));
  }

  try {
    await jwtService.verify(accessToken, process.env.JWT_ACCESS_TOKEN_SECRET!);
    next();
  } catch (err) {
    next(new HttpError(HttpCodes.Unauthorized, "Invalid access token"));
  }
};
