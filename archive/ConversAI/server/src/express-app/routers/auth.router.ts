import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { accessTokenRequired } from "../middleware/access-token-required.middleware";

export class AuthRouter {
  router: Router;

  constructor(private readonly authController: AuthController) {
    this.router = Router();
    this.initRoutes();
  }

  private initRoutes() {
    this.router.post(
      "/sign-in",
      // validateSignInDto, // TODO
      this.authController.signIn.bind(this.authController)
    );

    this.router.post(
      "/sign-up",
      // validateSignUpDto, // TODO
      this.authController.signUp.bind(this.authController)
    );

    this.router.get(
      "/refresh",
      this.authController.refresh.bind(this.authController)
    );

    this.router.get(
      "/logout",
      this.authController.logout.bind(this.authController)
    );
  }
}
