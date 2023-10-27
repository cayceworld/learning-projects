import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignIn from "./components/SignIn/SignIn";
import { io } from "socket.io-client";

const socket = io("http://localhost:4000");

const App: React.FC = () => {
  console.log(socket);
  return (
    <BrowserRouter>
      <div className="content">
        <Routes>
          <Route path="/" element={<SignIn /* socket={socket} */ />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
