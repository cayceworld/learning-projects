import { CorsOptions } from "cors";

export const corsOptions: CorsOptions = {
  credentials: true,
  origin: process.env.CORS_ORIGIN || "http://localhost:3000"
};
