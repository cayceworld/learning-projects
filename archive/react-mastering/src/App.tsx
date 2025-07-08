import React from "react";
import PageVisibilityTracker from "./hooksLearning/useEffect/PageVisibilityTracker";
import TitleUpdater from "./hooksLearning/useEffect/TitleUpdater";
import WindowWidthTracker from "./hooksLearning/useEffect/WindowWidth";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!!</h2>
      <PageVisibilityTracker />
    </div>
  );
}
