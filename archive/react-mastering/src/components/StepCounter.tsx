import React from "react";
// Task: Counter with Decrement
// Create a component called `StepCounter` that:
// - Uses state to keep track of a number (initial value: 10)
// - Has two buttons: "Increase" and "Decrease"
// - Updates the number accordingly

import { useState } from "react";

// Your component must:
// - Use useState properly
// - Render the number
// - Handle both increment and decrement

export default function StepCounter() {
  const [count, setCount] = useState<number>(10);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increase</button>
      <button onClick={() => setCount((prev) => prev - 1)}>Decrease</button>
    </div>
  );
}
