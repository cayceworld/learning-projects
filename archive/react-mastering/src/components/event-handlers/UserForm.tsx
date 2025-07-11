// Task: Basic Event Handling
// Write a React component named `UserForm` that:

// - Renders a form with:
//   - an input field for the user's name
//   - a submit button
// - Stores the input in a `useState` variable
// - Logs "Submitted: [name]" when the form is submitted
// - Prevents the default form submission behavior
// - Pressing "Enter" while typing in the input submits the form
// - You must still prevent default form behavior
// - The form must not submit if the input is empty or only spaces

// Example usage:
// User types "Alice" → presses Enter → logs "Submitted: Alice"


import {useState} from "react";

export default function UserForm() {
  const [name, setName] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log('Submitted:', name)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && name.trim()) {
      e.preventDefault();
      console.log('Submitted:', name)
    }
    // Note: This bypasses the form's onSubmit.
    // If more inputs are added later, it's safer to handle submission in onSubmit.
    // Use onKeyDown for supportive behavior (e.g. Enter, Escape, navigation).
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}
             onKeyDown={handleKeyDown}/>
      <button type="submit" disabled={!name.trim()}>submit</button>
    </form>
  )
}