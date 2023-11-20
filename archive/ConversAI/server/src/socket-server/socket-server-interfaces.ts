import { Socket } from "socket.io";

export interface ServerToClientEvents {
  serverError: (description: string) => void;
  messageResponse: (data: Socket) => void;
  newUserResponse: (data: Socket) => void;
}

export interface ClientToServerEvents {
  requestTestError: () => void; // only for debugging
  message: (data: Socket) => void;
  newUser: (data: Socket) => void;
}

// Internal events (server to server)
export interface InterServerEvents {}

export interface SocketData {
  // TODO user: User;
  id: string;
}
