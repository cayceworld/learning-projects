import io from "socket.io";
import http from "node:http";

import {
  ClientToServerEvents,
  InterServerEvents,
  ServerToClientEvents
} from "./socket-server-interfaces";

export class SocketServer {
  private ioServer: io.Server<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents
  >;

  constructor(
    httpServer: http.Server,
    socketServerOptions?: Partial<io.ServerOptions>
  ) {
    this.ioServer = new io.Server(httpServer, socketServerOptions);
    this.initMiddlewares();
  }

  private initMiddlewares() {}

  getInstance() {
    return this.ioServer;
  }
}
