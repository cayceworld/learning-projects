import http from "node:http";

import socketServerOptions from "./config/socket-server.config";
import SocketServer from "./socket-server/SocketServer";
import ExpressApp from "./express-app/ExpressApp";

export interface AppOptions {
  readonly environment: string;
  readonly port: number;
  readonly host: string;
}

export default class App {
  private app: ExpressApp;
  private httpServer: http.Server;
  private ioServer: SocketServer;
  private options: AppOptions;

  constructor(options: AppOptions) {
    this.options = options;
    this.app = new ExpressApp();
    this.httpServer = http.createServer(this.app.getInstance());
    this.ioServer = new SocketServer(this.httpServer, socketServerOptions);
  }

  public start() {
    this.httpServer.listen(this.options.port, this.options.host, () => {
      console.log(`Listening on ${this.options.host}:${this.options.port}`);
    });
  }
}
