import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignInPage from "./components/pages/SignInPage/SignInPage";
import { Socket, io } from "socket.io-client";
import ChatPage, {
  ChatMessage,
  User
} from "./components/pages/ChatPage/ChatPage";
import PersistLogin from "./components/wrappers/PersistLogin";

export interface ServerToClientEvents {
  serverError: (description: string) => void;
  userConnected: (connectedUser: User) => void;
  userDisconnected: (disconnectedUser: User) => void;
  newMessage: (message: ChatMessage) => void;
  updateMembers: (members: User[]) => void;
}

export interface ClientToServerEvents {
  userSendMessage: (message: string) => void;
}

export type ChatSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

// Initialize socket on "/chat" namespace
const chatSocket: ChatSocket = io(
  `${process.env.REACT_APP_API_BASE_URL}/chat`,
  {
    // Send cookies on socket handshake
    withCredentials: true,
    autoConnect: false
  }
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="content">
        <Routes>
          {/* Later, we probably need home page with chat list for authenticated user */}

          {/* TODO sign up */}
          <Route path="/" element={<SignInPage />}></Route>

          {/* Wrap into PersistLogin to refresh auth state on page reload */}
          <Route element={<PersistLogin />}>
            <Route
              path="/chat"
              element={<ChatPage chatSocket={chatSocket} />}
            ></Route>
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
