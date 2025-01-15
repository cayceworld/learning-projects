import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { corsOptions } from "../config/cors.config";
import { AuthRouter } from "./routers/auth.router";

import { AuthService } from "./resources/auth/auth.service";
import { BcryptHashService } from "./common/hash-service/bcrypt-hash.service";
import { IHashService } from "./common/hash-service/hash.service.interface";
import { UsersMockRepository } from "../database/repositories/user.in-memory-repository";
import { IUsersRepository } from "../database/repositories/user.repository.interface";
import { JwtTokenService } from "./common/token-service/jwt.service";
import { IJwtService } from "./common/token-service/jwt.service.interface";
import { AuthController } from "./controllers/auth.controller";
import { errorHandler } from "./middleware/error-handler.middleware";

export class ExpressApp {
  app: express.Express;

  constructor() {
    this.app = express();

    this.initMiddleware();
    this.initRoutes();
    this.app.use(errorHandler);
  }

  private initMiddleware() {
    this.app.use(cors(corsOptions));
    this.app.use(express.json());
    this.app.use(cookieParser());
    // TODO CSRF Protection
  }

  private initRoutes() {
    // TODO dependency injection
    const jwtService: IJwtService = new JwtTokenService();
    const hashService: IHashService = new BcryptHashService();
    const usersRepository: IUsersRepository = new UsersMockRepository();
    const authService = new AuthService(
      usersRepository,
      hashService,
      jwtService
    );
    const authController = new AuthController(authService);

    this.app.use("/auth", new AuthRouter(authController).router);
  }

  public getInstance() {
    return this.app;
  }
}
