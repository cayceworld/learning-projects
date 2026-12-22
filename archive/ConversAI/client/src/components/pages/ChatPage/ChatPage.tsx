import React, { useEffect, useState } from "react";
import ChatBar from "../../views/ChatBar/ChatBar";
import ChatBody from "../../views/ChatBody/ChatBody";
import ChatFooter from "../../views/ChatFooter/ChatFooter";
import styles from "./ChatPage.module.scss";
import { Navigate, useNavigate } from "react-router-dom";
import { ChatSocket } from "../../../App";
import useAuth from "../../../hooks/useAuth";
import useRefreshToken from "../../../hooks/useRefreshToken";

export enum AuthorRoles {
  ChatBot,
  User
}

export type User = {
  id: string;
  username: string;
  usernameColor: string;
};

export type ChatMessage = {
  id: string;
  socketId: string;
  createdAt: number; // Unix time
  text: string;
  authorRole: AuthorRoles;
  author: User | null;
};

const ChatPage: React.FC<{ chatSocket: ChatSocket }> = ({ chatSocket }) => {
  const { auth } = useAuth();
  const refreshToken = useRefreshToken();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [members, setMembers] = useState<User[]>([]);
  const navigate = useNavigate();

  // Register event handlers on component mount
  useEffect(() => {
    console.log({ ...auth });
    if (!auth?.accessToken) return;

    chatSocket.auth = { accessToken: auth.accessToken };
    chatSocket.connect();
    console.log("Connect socket");

    chatSocket.on("connect", () => {
      chatSocket.on("newMessage", (message) =>
        setMessages((prevMessages) => [...prevMessages, message])
      );

      chatSocket.on("userConnected", (connectedUser) => {
        console.log("[USER CONNECTED]:", connectedUser);
        setMembers((prevMembers) => [...prevMembers, connectedUser]);
      });

      chatSocket.on("userDisconnected", (disconnectedUser) => {
        console.log("[USER DISCONNECTED]:", disconnectedUser);
        setMembers((prevMembers) =>
          prevMembers.filter((m) => m.id !== disconnectedUser.id)
        );
      });

      chatSocket.on("updateMembers", (newMembers) => {
        setMembers(newMembers);
      });

      chatSocket.on("serverError", (description) => {
        console.log("[SOCKET SERVER ERROR]:", description);
        // TODO notify user about some error
      });
    });

    chatSocket.on("connect_error", async (error) => {
      console.log("[SOCKET CONNECT ERROR]:", error);
      if (error.message === "tokenExpired") {
        try {
          const newAccessToken = await refreshToken();
          console.log("Got new access token");
          chatSocket.auth = { accessToken: newAccessToken };
          chatSocket.connect();
        } catch (err) {
          // Refresh token is invalid or expired
          navigate("/");
        }
      } else {
        // TODO notify user about some error
        navigate("/");
      }
    });

    // Clear event handlers and disconnect socket on component unmount
    return () => {
      console.log("Disconnect socket");
      chatSocket.removeAllListeners();
      chatSocket.disconnect();
    };
  }, []);

  // Move to sign in page if no user in context
  if (!auth?.user) {
    return <Navigate to="/" />;
  }

  return (
    <div className={styles.chat}>
      <ChatBar members={members} />
      <div className={styles.main}>
        <ChatBody messages={messages} socket={chatSocket} />
        <ChatFooter socket={chatSocket} />
      </div>
    </div>
  );
};

export default ChatPage;
