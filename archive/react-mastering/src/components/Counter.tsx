import React from "react";
// Task: Counter Component with Props
// Create a component `Counter` that:

// - Accepts two props:
//   1. `count: number`
//   2. `onIncrement: () => void`

// - Renders:
//   - Text: "Current count: {count}"
//   - A button labeled "Increment"
// - When the button is clicked, it should call `onIncrement()`

// Use this component in `App.tsx` with state managed via `useState`.

interface CounterProps {
  count: number;
  onIncrement: () => void;
}

export default function Counter({ count, onIncrement }: CounterProps) {
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => onIncrement()}> Increment </button>
    </div>
  );
}
