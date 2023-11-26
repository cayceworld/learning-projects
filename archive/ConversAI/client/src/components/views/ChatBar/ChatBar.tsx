import React from "react";
import styles from "./ChatBar.module.scss";
import { User } from "../../pages/ChatPage/ChatPage";

const ChatBar: React.FC<{ members: User[] }> = ({ members }) => {
  return (
    <div className={styles.sidebar}>
      <h2>Open Chat</h2>
      <div>
        <h4 className={styles.header}>ACTIVE USERS</h4>
        <div className={styles.users}>
          {members.map((user) => (
            <p style={{ color: user.usernameColor }} key={user.id}>
              {user.username}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatBar;
