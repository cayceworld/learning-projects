import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./SignInPage.module.scss";
import { signIn } from "../../../utils/api";
import useAuth from "../../../hooks/useAuth";

const SignInPage: React.FC = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { user, accessToken } = await signIn(userName, password);

      setAuth({
        user,
        accessToken
      });
      navigate("/chat");
    } catch (err) {
      console.error("Error while signing in:", err);
    }
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit}>
      <h2 className={styles.header}>
        Welcome to ConversAI chat. <br /> Please, sign in to continue.{" "}
      </h2>
      <input
        type="text"
        minLength={6}
        maxLength={12}
        name="username"
        id="username"
        placeholder="username"
        className={styles.username_input}
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <input
        type="text"
        minLength={8}
        maxLength={32}
        name="password"
        id="password"
        placeholder="password"
        className={styles.password_input}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className={styles.sing_cta}>Sign In</button>
    </form>
  );
};

export default SignInPage;
