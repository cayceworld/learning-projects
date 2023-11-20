import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./SignInPage.module.scss";
import { Socket } from "socket.io-client";

const SignInPage: React.FC<{ socket: Socket }> = ({ socket }) => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("userName", userName);
    socket.emit("newUser", { userName, socketID: socket.id });
    navigate("/chat");
  };
  return (
    <form className={styles.container} onSubmit={handleSubmit}>
      <h2 className={styles.header}>
        Welcome to ConversAI chat. <br /> Please, type your username to
        continue.{" "}
      </h2>
      <input
        type="text"
        minLength={6}
        maxLength={12}
        name="username"
        id="username"
        placeholder="username"
        className={styles.input}
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <button className={styles.sing_cta}>Sign In</button>
    </form>
  );
};

export default SignInPage;
