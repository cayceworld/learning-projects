import React from "react";
import { useNavigate } from "react-router-dom";
import { AuthorRoles, ChatMessage } from "../../pages/ChatPage/ChatPage";
import { Socket } from "socket.io-client";
import styles from "./ChatBody.module.scss";
import useLogout from "../../../hooks/useLogout";
import useAuth from "../../../hooks/useAuth";

const ChatBody: React.FC<{ messages: ChatMessage[]; socket: Socket }> = ({
  messages
  // socket
}) => {
  const navigate = useNavigate();
  const logout = useLogout();
  const { auth } = useAuth();

  const handleLeaveChat = async () => {
    // Now we have only one main chat, so "leave chat" means user logout from app.
    //
    // Later, when we use multiple chats it would make sense
    // to navigate to home page with chat list without logout.
    try {
      await logout();
    } catch (err) {
      console.error("Error while logout:", err);
    } finally {
      navigate("/");
    }
  };

  const formatMessage = (message: ChatMessage) => {
    // Is chatbot
    if (message.authorRole === AuthorRoles.ChatBot) {
      return (
        <div className={styles.chats} key={message.id}>
          <p className={styles.sender_name}>ChatBot</p>
          <div className={styles.message_sender}>
            <p>{message.text}</p>
          </div>
        </div>
      );
    }

    // Is sender
    // if (message.socketId === socket.id) {
    if (message.author?.id === auth.user?.id) {
      return (
        <div className={styles.chats} key={message.id}>
          <p className={styles.sender_name}>You</p>
          <div className={styles.message_sender}>
            <p>{message.text}</p>
          </div>
        </div>
      );
    }

    // Is recipient
    return (
      <div className={styles.chats} key={message.id}>
        <p>{message.author?.username}</p>
        <div className={styles.recipient}>
          <p>{message.text}</p>
        </div>
      </div>
    );
  };

  return (
    <>
      <header className={styles.header}>
        <p>Hangout with Colleagues</p>
        <button className={styles.leaveChat_btn} onClick={handleLeaveChat}>
          Leave Chat
        </button>
      </header>

      <div className={styles.container}>
        {messages.map(formatMessage)}

        {/*This is triggered when a user is typing*/}
        <div className={styles.status}>{/* <p>Someone is typing...</p> */}</div>
      </div>
    </>
  );
};

export default ChatBody;
