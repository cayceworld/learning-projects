import React from "react";
import ChatBar from "../../views/ChatBar/ChatBar";
import ChatBody from "../../views/ChatBody/ChatBody";
import ChatFooter from "../../views/ChatFooter/ChatFooter";
import styles from "./ChatPage.module.scss";

const ChatPage: React.FC = () => {
  return (
    <div className={styles.chat}>
      <ChatBar />
      <div className={styles.main}>
        <ChatBody />
        <ChatFooter />
      </div>
    </div>
  );
};

export default ChatPage;
