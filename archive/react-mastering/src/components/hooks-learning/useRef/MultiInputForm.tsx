// Task: Multi-field Form with useRef and Controlled Inputs
// Write a component that:

// 1. Has three controlled inputs: firstName, lastName, and email.
// 2. When the user presses Enter in an input, automatically focus the next input.
// 3. When the user submits the form:
//    - Show an alert with all three values
//    - Clear all inputs
//    - Focus back on the first input.

// Example usage:
// <MultiForm />

// Expected behavior:
// - Typing in inputs updates their state
// - Press Enter in first → focus second
// - Press Enter in second → focus third
// - Submit → alert values, clear inputs, focus first


import {useRef, useState} from "react";

export default function MultiInputForm() {

  const [user, setUser] = useState({firstName: '', lastName: '', email: ''})
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);


  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert(`${user.firstName}, ${user.lastName}, ${user.email}`);
    setUser({firstName: '', lastName: '', email: ''})
    firstNameRef.current?.focus();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setUser((prev) => ({...prev, [e.target.name]: e.target.value}));
    //setUser({...user, [e.target.name]: e.target.value});
    //setUser((prev) => {
    //   return {...prev, [e.target.name]: e.target.value}
    // });
  }


  function focusToLastName(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      lastNameRef.current?.focus();
    }
  }

  function focusToEmail(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      emailRef.current?.focus();
    }
  }


  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={user.firstName} name='firstName' onChange={handleChange} ref={firstNameRef}
             onKeyDown={focusToLastName}/>
      <input type="text" value={user.lastName} name='lastName' onChange={handleChange} ref={lastNameRef}
             onKeyDown={focusToEmail}/>
      <input type="text" value={user.email} name='email' onChange={handleChange} ref={emailRef}/>
      <button type='submit'>Submit</button>
    </form>
  )
}