import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import App from "./App";
import {User, UserContext} from "./components/hooks-learning/useContext/UserContext";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);


function Root() {
  const [theme, setTheme] = useState<'white' | 'grey'>('white');

  function toggleTheme() {
    setTheme(prev => prev === 'white' ? 'grey' : 'white');
  }

  const themeContextValue = {theme, toggleTheme};

  const [user, setUser] = useState<User>({name: '', isLoggedIn: false});
  console.log(user);

  function login(name: string) {
    setUser({name, isLoggedIn: true});
  }

  function logout() {
    setUser({name: '', isLoggedIn: false})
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
