import "./styles.css";
import ThemeButton, {ThemeContext} from "./components/hooks-learning/useContext/ThemeContext";
import {useContext} from "react";


export default function App() {
  const {theme} = useContext(ThemeContext);

  return (
    <div className="App" style={{background: `${theme}`}}>
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!!</h2>
      <ThemeButton/>
    </div>
  )
}
