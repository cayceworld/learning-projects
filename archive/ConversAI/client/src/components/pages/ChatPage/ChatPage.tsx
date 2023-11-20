import React, { useState, useEffect } from "react";
import ChatBar from "../../views/ChatBar/ChatBar";
import ChatBody from "../../views/ChatBody/ChatBody";
import ChatFooter from "../../views/ChatFooter/ChatFooter";
import { Socket } from "socket.io-client";
import styles from "./ChatPage.module.scss";

export type ChatMessage = {
  text: string;
  sender: string;
  name: string;
  id: string;
  socketId: string;
};

const ChatPage: React.FC<{ socket: Socket }> = ({ socket }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    socket.on("messageResponse", (data) => setMessages([...messages, data]));
  }, [socket, messages]);

  return (
    <div className={styles.chat}>
      <ChatBar socket={socket} />
      <div className={styles.main}>
        <ChatBody messages={messages} socket={socket} />
        <ChatFooter socket={socket} />
      </div>
    </div>
  );
};

export default ChatPage;
