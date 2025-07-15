import React, {useState} from "react";
import ReactDOM from "react-dom/client";
import {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import App from "./App";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);


function Root() {
  const [theme, setTheme] = useState<'white' | 'grey'>('white');

  function toggleTheme() {
    setTheme(prev => prev === 'white' ? 'grey' : 'white');
  }

  const contextValue = {theme, toggleTheme};

  return (

    <React.StrictMode>
      <ThemeContext.Provider value={contextValue}>
        <App/>
      </ThemeContext.Provider>
    </React.StrictMode>
  )

}


root.render(<Root/>);
