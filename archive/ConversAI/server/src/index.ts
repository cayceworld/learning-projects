import "dotenv/config";
import App, { AppOptions } from "./App";

const appOptions: AppOptions = {
  environment: process.env.NODE_ENV ?? "development",
  port: process.env.PORT ? parseInt(process.env.PORT) : 4000,
  host: process.env.HOST ?? "localhost"
};

const app = new App(appOptions);
app.start();
