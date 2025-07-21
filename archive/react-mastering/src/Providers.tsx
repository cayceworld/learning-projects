import React, {useReducer, useState} from "react";
import {Theme, ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import {LoginArgs, Role, User, userActions, UserContext} from "./components/hooks-learning/useContext/UserContext";
import {Language, LanguageContext} from "./components/hooks-learning/useContext/LanguageContext";

function userReducer(state: User, action: userActions): User {
  switch (action.type) {
    case 'LOGIN':
      return {name: action.payload.name, isLoggedIn: true, role: action.payload.role};
    case 'LOGOUT':
      return {name: '', isLoggedIn: false, role: Role.USER};
    case 'UPDATE_ROLE':
      return {...state, role: action.payload.role}
    default:
      return state;
  }
}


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


  const [user, dispatch] = useReducer(userReducer, {name: '', isLoggedIn: false, role: Role.USER});


  function login({name, role}: LoginArgs) {
    dispatch({
      type: 'LOGIN',
      payload: {
        name, role
      }
    })
  }

  function logout() {
    dispatch({type: 'LOGOUT'})
  }

  function updateRole(role: Role) {
    dispatch({type: 'UPDATE_ROLE', payload: {role}})
  }

  const userContextValue = {user, login, logout, updateRole}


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