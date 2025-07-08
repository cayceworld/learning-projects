import React from "react";
// Task: Add a Function Prop to Existing Greeting Component
// Update your existing `Greeting` component to:

// - Accept a new prop: `onClickGreet: () => void`
// - Add a button with the label "Greet"
// - Call `onClickGreet()` when the button is clicked

interface GreetingProps {
  name?: string;
  age: number;
  onClickGreat: () => void;
}

export default function Greeting({ name, age, onClickGreat }: GreetingProps) {
  return (
    <div>
      <h1>
        Hello, {name ?? "Guest"}, I'm {age} years old.{" "}
      </h1>
      <button onClick={() => onClickGreat()}> hi </button>
    </div>
  );
}
