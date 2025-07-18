import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import {Theme, ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import App from "./App";
import {LoginArgs, Role, User, UserContext} from "./components/hooks-learning/useContext/UserContext";
import {Language, LanguageContext} from "./components/hooks-learning/useContext/LanguageContext";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

function Root() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme') as Theme | null;
    return saved ?? Theme.WHITE;
  });

  function toggleTheme() {
    setTheme((prev) => {
      const next = prev === Theme.WHITE ? Theme.GREY : Theme.WHITE
      localStorage.setItem('theme', next)
      return next;
    });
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


  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language') as Language | null;
    return saved ?? Language.UA;
  })

  function switchLanguage(lang: Language) {
    setLanguage(() => {
      localStorage.setItem('language', lang);
      return lang
    })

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
