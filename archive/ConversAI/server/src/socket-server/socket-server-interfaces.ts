import { PublicUser } from "../express-app/resources/auth/user.entity";
import { ChatMessage } from "./chat/Chat";

export interface ServerToClientEvents {
  serverError: (description: string) => void;

  userConnected: (connectedUser: PublicUser) => void;

  userDisconnected: (disconnectedUser: PublicUser) => void;

  newMessage: (message: ChatMessage) => void;

  chatHistory: (history: ChatMessage[]) => void;

  updateMembers: (members: PublicUser[]) => void;
}

export interface ClientToServerEvents {
  userSendMessage: (message: string) => void;
}

// Internal events (server to server)
export interface InterServerEvents {}

// Data that stores in socket.data
export interface ChatSocketData {
  user: PublicUser;
}
