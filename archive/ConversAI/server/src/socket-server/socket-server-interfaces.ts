export interface ServerToClientEvents {
  serverError: (description: string) => void;
}

export interface ClientToServerEvents {
  requestTestError: () => void; // only for debugging
}

// Internal events (server to server)
export interface InterServerEvents {}

export interface SocketData {
  // TODO user: User;
}
