import React from "react";
import { Socket } from "socket.io-client";
import styles from "./ChatBar.module.scss";

const ChatBar: React.FC<{ socket: Socket }> = () => {
  return (
    <div className={styles.sidebar}>
      <h2>Open Chat</h2>
      <div>
        <h4 className={styles.header}>ACTIVE USERS</h4>
        <div className={styles.users}>
          <p>User 1</p>
          <p>User 2</p>
          <p>User 3</p>
          <p>User 4</p>
        </div>
      </div>
    </div>
  );
};

export default ChatBar;
