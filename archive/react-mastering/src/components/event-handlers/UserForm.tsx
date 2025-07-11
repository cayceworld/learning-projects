// Task: Basic Event Handling
// Write a React component named `UserForm` that:

// - Renders a form with:
//   - an input field for the user's name
//   - a submit button
// - Stores the input in a `useState` variable
// - Logs "Submitted: [name]" when the form is submitted
// - Prevents the default form submission behavior

// Example usage:
// <UserForm />


import {useState} from "react";

export default function UserForm() {
  const [name, setName] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log('Submitted:', name)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
      <button type="submit" disabled={!name.trim()}>submit</button>
    </form>
  )
}