import React, {useState} from "react";
import {Theme, ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import {LoginArgs, Role, User, UserContext} from "./components/hooks-learning/useContext/UserContext";
import {Language, LanguageContext} from "./components/hooks-learning/useContext/LanguageContext";

export default function Providers({children}: { children: React.ReactNode }) {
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


  const [language, setLanguage] = useState<Language>(() => {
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
    <ThemeContext.Provider value={themeContextValue}>
      <LanguageContext.Provider value={languageContextValue}>
        <UserContext.Provider value={userContextValue}>
          {children}
        </UserContext.Provider>
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  )
}