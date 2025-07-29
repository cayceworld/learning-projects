import React from "react";


import {useToggle} from "./hooks-learning/custom-hooks/useToggle";


export default function ToggleButton() {
  const [isVisible, toggleVisible] = useToggle();

  return (
    <div>
      <button onClick={toggleVisible}>
        {isVisible ? "Hide" : "Show"}
      </button>
      {isVisible && <p>Here are some details...</p>}
    </div>
  );
}
