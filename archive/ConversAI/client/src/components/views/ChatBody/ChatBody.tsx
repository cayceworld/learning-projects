import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ChatBody.module.scss";

const ChatBody: React.FC = () => {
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

      {/*This shows messages sent from you*/}
      <div className={styles.container}>
        <div className={styles.chats}>
          <p className={styles.sender_name}>You</p>
          <div className={styles.message_sender}>
            <p>Hello there</p>
          </div>
        </div>

        {/*This shows messages received by you*/}
        <div className={styles.chats}>
          <p>Other</p>
          <div className={styles.recipient}>
            <p>Hey, I&apos;m good, you? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum architecto dolorum, quas optio molestiae facilis adipisci repellat doloremque cum nemo quaerat voluptates voluptatem, officia sunt quis ducimus accusantium vitae laborum.</p>
          </div>
        </div>

        {/*This is triggered when a user is typing*/}
        <div className={styles.status}>{/* <p>Someone is typing...</p> */}</div>
      </div>
    </>
  );
};

export default ChatBody;
