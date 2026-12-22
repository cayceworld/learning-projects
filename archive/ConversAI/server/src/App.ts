import http from "node:http";

import socketServerOptions from "./config/socket-server.config";
import { SocketServer } from "./socket-server/SocketServer";
import { ExpressApp } from "./express-app/ExpressApp";
import { Chat } from "./socket-server/chat/Chat";

export interface AppOptions {
  readonly environment: string;
  readonly port: number;
  readonly host: string;
}

export default class App {
  private app: ExpressApp;
  private httpServer: http.Server;
  private ioChatServer: SocketServer;
  private options: AppOptions;
  private chat: Chat;

  constructor(options: AppOptions) {
    this.options = options;
    this.app = new ExpressApp();
    this.httpServer = http.createServer(this.app.getInstance());
    this.ioChatServer = new SocketServer(this.httpServer, socketServerOptions);
    this.chat = new Chat(this.ioChatServer.getInstance());
  }

  public start() {
    this.httpServer.listen(this.options.port, this.options.host, () => {
      console.log(`Listening on ${this.options.host}:${this.options.port}`);
    });
  }
}
