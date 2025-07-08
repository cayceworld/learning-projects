import React from "react";
// Task: useState Counter
// Write a functional component `Counter` that:

import { useState } from "react";

// - Initializes a state variable `count` to 0
// - Renders a button with text "Count: [current count]"
// - When the button is clicked, increment the count by 1

// Example usage:
// <Counter />

export default function NewCounter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((prev) => prev + 1)}>
      Count: [{count}]
    </button>
  );
}
