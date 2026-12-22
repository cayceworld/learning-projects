import io from "socket.io";
import { randomUUID } from "node:crypto";

import {
  ClientToServerEvents,
  InterServerEvents,
  ServerToClientEvents,
  ChatSocketData
} from "../socket-server-interfaces";
import { PublicUser } from "../../express-app/resources/auth/user.entity";
import { jwtAuthMiddleware } from "../middleware/jwt-auth.middleware";

export enum AuthorRoles {
  ChatBot,
  User
}

export type ChatMessage = {
  id: string;
  socketId: string;
  createdAt: number; // Unix time
  text: string;
  authorRole: AuthorRoles;
  author: PublicUser | null;
};

export type ChatSocket = io.Socket<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  ChatSocketData
>;

export class Chat {
  private chatNamespace: io.Namespace<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents,
    ChatSocketData
  >;
  private chatHistory: ChatMessage[];

  // Allows to track if user logged in from multiple sockets
  private userSocketsCountMap: Record<string, number>;

  // TODO private chatBot: unknown;

  constructor(ioServer: io.Server) {
    this.chatNamespace = ioServer.of("/chat");
    this.chatHistory = [];
    this.userSocketsCountMap = {};

    this.initMiddlewares();
    this.initHandlers();
  }

  private initMiddlewares() {
    // Check access token before connect
    this.chatNamespace.use(jwtAuthMiddleware);
  }

  private initHandlers() {
    this.chatNamespace.on("connection", (currentSocket) => {
      const userId = currentSocket.data.user.id;

      // Send members list to connected socket
      // TODO send message history
      currentSocket.emit("updateMembers", this.getMembers());

      // Init or increment sockets counter for current user
      if (this.userSocketsCountMap[userId] === undefined) {
        this.userSocketsCountMap[userId] = 1;
      } else {
        this.userSocketsCountMap[userId]++;
      }

      // Handle user connection only if there are no sockets
      // to which the user is already connected.
      if (this.isTheOnlySocket(currentSocket)) {
        this.handleUserConnected(currentSocket);
      }

      // When user sends a new message to the chat
      currentSocket.on("userSendMessage", (message) => {
        this.postMessage({
          id: randomUUID({ disableEntropyCache: true }),
          socketId: currentSocket.id,
          createdAt: Date.now(),
          authorRole: AuthorRoles.User,
          author: currentSocket.data.user,
          text: message
        });
      });

      currentSocket.on("disconnect", () => {
        // Handle user disconnect only if there are no other open sockets left
        if (this.isTheOnlySocket(currentSocket)) {
          this.handleUserDisconnected(currentSocket);
        }

        // Delete or decrement sockets counter for current user
        if (--this.userSocketsCountMap[userId] <= 0) {
          delete this.userSocketsCountMap[userId];
        }
      });
    });
  }

  // Emit new message to all sockets
  private postMessage(message: ChatMessage) {
    // TODO Save to database
    this.chatHistory.push(message);

    // TODO Send messages history to ChatGPT

    this.chatNamespace.emit("newMessage", message);
  }

  private handleUserConnected(currentSocket: ChatSocket) {
    currentSocket.broadcast.emit("userConnected", currentSocket.data.user);
  }

  private handleUserDisconnected(currentSocket: ChatSocket) {
    currentSocket.broadcast.emit("userDisconnected", currentSocket.data.user);
  }

  private getMembers(): PublicUser[] {
    const uniques: {
      [userId: string]: PublicUser;
    } = {};

    for (let socket of this.chatNamespace.sockets.values()) {
      if (!uniques[socket.data.user.id]) {
        uniques[socket.data.user.id] = socket.data.user;
      }
    }

    return Object.values(uniques);
  }

  private isTheOnlySocket(currentSocket: ChatSocket) {
    return this.userSocketsCountMap[currentSocket.data.user.id] == 1;
  }
}
