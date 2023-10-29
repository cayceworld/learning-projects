import React, { useState } from "react";
import styles from "./ChatFooter.module.scss";

const ChatFooter: React.FC = () => {
  const [message, setMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ userName: localStorage.getItem("userName"), message });
    setMessage("");
  };
  return (
    <div className={styles.footer}>
      <form className={styles.form} onSubmit={handleSendMessage}>
        <input
          type="text"
          placeholder="Write message"
          className={styles.message}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className={styles.sendBtn}>SEND</button>
      </form>
    </div>
  );
};

export default ChatFooter;
