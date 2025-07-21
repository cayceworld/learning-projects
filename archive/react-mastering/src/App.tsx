import "./styles.css";
import ThemeButton, {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import {useContext} from "react";
import UserPanel from "./components/hooks-learning/useContext/UserContext";
import LanguageSwitcher, {
  WelcomeMessage
} from "./components/hooks-learning/useContext/LanguageContext";
import CounterReducer from "./components/hooks-learning/useReducer/Counter";


export default function App() {
  const {theme} = useContext(ThemeContext);

  return (
    <div className="App" style={{background: `${theme}`}}>
      <ThemeButton/>
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!!</h2>

      <UserPanel/>
      <LanguageSwitcher/>
      <WelcomeMessage/>
      <CounterReducer/>
    </div>
  )
}
