import express from "express";
import cors from "cors";

import corsOptions from "../config/cors.config";

export default class ExpressApp {
  app: express.Express;

  constructor() {
    this.app = express();

    this.initMiddleware();
    this.initRoutes();
  }

  private initMiddleware() {
    this.app.use(cors(corsOptions));
  }

  private initRoutes() {}

  public getInstance() {
    return this.app;
  }
}
