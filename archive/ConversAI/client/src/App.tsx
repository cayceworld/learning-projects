import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignInPage from "./components/pages/SignInPage/SignInPage";
import ChatPage from "./components/pages/ChatPage/ChatPage";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");

const App: React.FC = () => {
  console.log("socket:", socket);
  return (
    <BrowserRouter>
      <div className="content">
        <Routes>
          <Route
            path="/"
            element={<SignInPage /* socket={socket} */ />}
          ></Route>
          <Route path="/chat" element={<ChatPage socket={socket} />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
