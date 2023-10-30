import { ServerOptions } from "socket.io";

const socketServerOptions: Partial<ServerOptions> = {
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000"
  }
};

export default socketServerOptions;
