import io from "socket.io";
import http from "node:http";
import {
  ClientToServerEvents,
  InterServerEvents,
  ServerToClientEvents,
  SocketData
} from "./socket-server-interfaces";

export default class SocketServer {
  private ioServer: io.Server<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents,
    SocketData
  >;

  constructor(httpServer: http.Server, socketServerOptions?: Partial<io.ServerOptions>) {
    this.ioServer = new io.Server(httpServer, socketServerOptions);

    this.initSockets();
  }

  private initSockets() {
    let users: SocketData[] = [];
    this.ioServer.on("connection", (socket) => {
      console.log(socket.id, "Socket connected");

      socket.on("message", (data) => {
        this.ioServer.emit("messageResponse", data);
      });

      socket.on("newUser", (data) => {
        users.push(data);
        console.log("users", users);
        socket.emit("newUserResponse", users);
      });

      socket.on("disconnect", () => {
        console.log(socket.id, "Socket disconnected");
      });

      socket.on("requestTestError", () => {
        socket.emit("serverError", "Test error description");
      });
    });
  }

  getInstance() {
    return this.ioServer;
  }
}
