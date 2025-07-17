import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import {Theme, ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import App from "./App";
import {LoginArgs, Role, User, UserContext} from "./components/hooks-learning/useContext/UserContext";
import {Language, LanguageContext} from "./components/hooks-learning/useContext/LanguageContext";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

function Root() {
  const [theme, setTheme] = useState<Theme>(Theme.WHITE);

  function toggleTheme() {
    setTheme(prev => prev === Theme.WHITE ? Theme.GREY : Theme.WHITE);
  }

  const themeContextValue = {theme, toggleTheme};


  const [user, setUser] = useState<User>({name: '', isLoggedIn: false, role: Role.USER});

  function login({name, role}: LoginArgs) {
    setUser({name, isLoggedIn: true, role});
  }

  function logout() {
    setUser({
      name: '', isLoggedIn: false, role: Role.USER
    })
  }

  const userContextValue = {user, login, logout}


  const [language, setLanguage] = useState(Language.UA)

  function switchLanguage(lang: Language) {
    setLanguage(lang)
  }

  const languageContextValue = {language, switchLanguage}

  return (

    <React.StrictMode>
      <ThemeContext.Provider value={themeContextValue}>
        <UserContext.Provider value={userContextValue}>
          <LanguageContext.Provider value={languageContextValue}>
            <App/>
          </LanguageContext.Provider>
        </UserContext.Provider>
      </ThemeContext.Provider>
    </React.StrictMode>
  )
}


root.render(<Root/>);
