import React from "react";
import { io } from 'socket.io-client';
import "./App.css";

const socket = io('http://localhost:4000');

function App() {
  return <div className="App">Hello World!</div>;
}

export default App;
