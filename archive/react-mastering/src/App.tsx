import React, {useState} from "react";
import "./styles.css";
import ThemeButton, {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";

export default function App() {
  const [theme, setTheme] = useState<'white' | 'grey'>('white');
  console.log("re-render", theme)

  function toggleTheme() {
    setTheme(prev => prev === 'white' ? 'grey' : 'white');
  }

  console.log(theme)

  const contextValue = {theme, toggleTheme};


  return (

    <ThemeContext.Provider value={contextValue}>
      <div className="App" style={{background: `${theme}`}}>
        <h1>Hello CodeSandbox</h1>
        <h2>Start editing to see some magic happen!!</h2>
        <ThemeButton/>
      </div>
    </ThemeContext.Provider>
  )
}
