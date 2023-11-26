import { ServerOptions } from "socket.io";
import { corsOptions } from "./cors.config";

const socketServerOptions: Partial<ServerOptions> = {
  cors: corsOptions
};

export default socketServerOptions;
