import express from "express";
import { Server } from "node:http";
import cors from "cors";
import io from "socket.io";

const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());

const httpServer = new Server(app);
const ioServer = new io.Server(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000"
  }
});

ioServer.on("connection", (socket) => {
  console.log(`${socket.id} user just connected!`);
  socket.on("disconnect", () => {
    console.log(`${socket.id} user disconnected`);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
