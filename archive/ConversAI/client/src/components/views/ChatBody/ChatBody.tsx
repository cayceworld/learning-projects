import React from "react";
import { useNavigate } from "react-router-dom";
import { ChatMessage } from "../../pages/ChatPage/ChatPage";
import { Socket } from "socket.io-client";
import styles from "./ChatBody.module.scss";

const ChatBody: React.FC<{ messages: ChatMessage[]; socket: Socket }> = ({
  messages,
  socket,
}) => {
  const navigate = useNavigate();

  const handleLeaveChat = () => {
    localStorage.removeItem("userName");
    navigate("/");
    window.location.reload();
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
        {messages.map((message) =>
          message.socketId === socket.id ? (
            <div className={styles.chats} key={message.id}>
              <p className={styles.sender_name}>You</p>
              <div className={styles.message_sender}>
                <p>{message.text}</p>
              </div>
            </div>
          ) : (
            <div className={styles.chats} key={message.id}>
              <p>{message.name}</p>
              <div className={styles.recipient}>
                <p>{message.text}</p>
              </div>
            </div>
          )
        )}

        {/*This is triggered when a user is typing*/}
        <div className={styles.status}>{/* <p>Someone is typing...</p> */}</div>
      </div>
    </>
  );
};

export default ChatBody;
