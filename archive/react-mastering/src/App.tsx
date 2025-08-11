import "./styles.css";
import ThemeButton, {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import {useContext} from "react";
import UserPanel from "./components/hooks-learning/useContext/UserContext";
import LanguageSwitcher, {
  WelcomeMessage
} from "./components/hooks-learning/useContext/LanguageContext";


export default function App() {
  const {theme} = useContext(ThemeContext);


  return (
    <div className="App" style={{background: `${theme}`}}>

      <ThemeButton/>
      <h1 style={{color: 'rgb(255, 210, 215)'}}>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!!</h2>

      <UserPanel/>
      <LanguageSwitcher/>
      <WelcomeMessage/>

    </div>
  )
}