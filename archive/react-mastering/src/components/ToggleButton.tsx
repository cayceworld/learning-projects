import React from "react";
// Task: Toggle Button
// Write a component `ToggleButton` that:

import { useState } from "react";

// - Uses `useState` to track whether a flag is ON or OFF (boolean)
// - Renders a button with text "ON" or "OFF" based on the current state
// - On button click, toggle the state between ON and OFF

// Example usage:
// <ToggleButton />

export default function ToggleButton() {
  const [isOn, setIsOn] = useState<boolean>(true);

  return (
    <button onClick={() => setIsOn((prev) => !prev)}>
      {isOn ? "ON" : "OFF"}
    </button>
  );
}
