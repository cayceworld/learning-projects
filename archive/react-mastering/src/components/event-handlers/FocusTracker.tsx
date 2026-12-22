// Task: Input Focus and Blur
// Write a component called `FocusTracker` that:

// - Renders a text input and a small <p> element below it
// - Shows "Input is focused" when the input is focused
// - Shows "Input is not focused" when it’s blurred
// - Uses useState to manage the message

// Example:
// User clicks input → "Input is focused"
// User clicks outside → "Input is not focused"

import {useState} from "react";

export default function FocusTracker() {
  const [message, setMessage] = useState("Click the input to focus");

  function handleBlur() {
    setMessage("Input is not focused");
  }

  function handleFocus() {
    setMessage("Input is focused")
  }

  return (
    <div>
      <input type="text" onBlur={handleBlur} onFocus={handleFocus}/>
      <p>{message}</p>
    </div>
  )
}