import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import {Theme, ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import App from "./App";
import {LoginArgs, Role, User, UserContext} from "./components/hooks-learning/useContext/UserContext";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

function Root() {
  const [theme, setTheme] = useState<Theme>(Theme.WHITE);

  function toggleTheme() {
    setTheme(prev => prev === Theme.WHITE ? Theme.GREY : Theme.WHITE);
  }

  const themeContextValue = {theme, toggleTheme};

  const [user, setUser] = useState<User>({name: '', isLoggedIn: false, role: Role.USER});
  console.log(user);

  function login({name, role}: LoginArgs) {
    setUser({name, isLoggedIn: true, role});
  }

  function logout() {
    setUser({
      name: '', isLoggedIn: false, role: Role.USER
    })
  }

  const userContextValue = {user, login, logout}

  return (

    <React.StrictMode>
      <ThemeContext.Provider value={themeContextValue}>
        <UserContext.Provider value={userContextValue}>
          <App/>
        </UserContext.Provider>
      </ThemeContext.Provider>
    </React.StrictMode>
  )
}


root.render(<Root/>);
