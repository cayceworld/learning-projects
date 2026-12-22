import React from "react";
// Task: Lifting State Up
// Create a parent component <CounterPanel> that contains two child components:
// 1. <Display /> — shows the current count
// 2. <Controls /> — has two buttons: “+” and “-” to modify the count

import { useState } from "react";

// Requirements:
// - The count state must be lifted to <CounterPanel>
// - Pass the current value to <Display> via props
// - Pass increment/decrement handlers to <Controls> via props

// Your goal: Implement all three components and ensure state flows correctly.

export default function CounterPanel() {
  const [count, setCount] = useState<number>(10);

  return (
    <div>
      <Display count={count} />
      <Controls
        increase={() => setCount((prev) => prev + 1)}
        decrease={() => setCount((prev) => prev - 1)}
      />
    </div>
  );
}

function Display({ count }: { count: number }) {
  return <p>{count}</p>;
}

interface ControlsProps {
  increase: () => void;
  decrease: () => void;
}

function Controls({ increase, decrease }: ControlsProps) {
  return (
    <>
      <button onClick={increase}>Increase</button>
      <button onClick={() => decrease()}>Decrease</button>
    </>
  );
}
