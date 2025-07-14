// Task: Focus vs Hover Tracker
// Build a component called `InteractionTracker` that:

// - Renders one <input> and one <div> below it
// - Tracks these interactions using useState:
//   - When the input is focused → show: "Input is focused"
//   - When the div is hovered → show: "Mouse entered box"
//   - When the mouse leaves the div → show: "Mouse left box"
//   - When the input is blurred → show: "Input is not focused"
// - Display the last triggered message in a <p> element

// Example:
// User focuses input → "Input is focused"
// User hovers box → "Mouse entered box"
// User leaves box → "Mouse left box"
// User blurs input → "Input is not focused"


import {useState} from "react";

export default function InteractionTracker() {
  const [message, setMessage] = useState("");

  function handleFocus(e: React.FocusEvent<HTMLInputElement>) {
    setMessage("Input is focused");
  };

  function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
    setMessage("Input is not focused");
  };

  function handleMouseEnter(e: React.MouseEvent<HTMLDivElement>) {
    setMessage("Mouse entered box");
  };

  function handleMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
    setMessage("Mouse left box");
  };


  return (
    <>
      <input type="text" onFocus={handleFocus} onBlur={handleBlur}/>
      <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>---------</div>
      <p>{message}</p>
    </>
  )
}