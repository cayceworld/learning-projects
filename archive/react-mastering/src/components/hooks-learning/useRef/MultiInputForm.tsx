import {useRef, useState} from "react";

export default function MultiInputForm() {

  const [user, setUser] = useState({firstName: '', lastName: '', email: ''})
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);


  const formFullfilled =
    user.firstName.trim().length > 0 ||
    user.lastName.trim().length > 0 ||
    user.email.trim().length > 0;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert(`${user.firstName} ${user.lastName} ${user.email}`);
    setUser({firstName: '', lastName: '', email: ''})
    firstNameRef.current?.focus();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setUser((prev) => ({...prev, [e.target.name]: e.target.value}));
  }


  function handleFocus(e: React.KeyboardEvent<HTMLInputElement>, nextRef: React.RefObject<HTMLInputElement> | React.RefObject<HTMLButtonElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      nextRef.current?.focus();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={user.firstName} name='firstName' onChange={handleChange} ref={firstNameRef}
             onKeyDown={(e) => handleFocus(e, lastNameRef)}/>
      <input type="text" value={user.lastName} name='lastName' onChange={handleChange} ref={lastNameRef}
             onKeyDown={(e) => handleFocus(e, emailRef)}/>
      <input type="text" value={user.email} name='email' onChange={handleChange} ref={emailRef}
             onKeyDown={(e) => handleFocus(e, buttonRef)}/>
      <button type='submit' ref={buttonRef} disabled={!formFullfilled}>Submit</button>
    </form>
  )
}

// Alternative versions of handleChange function syntax:
// setUser({...user, [e.target.name]: e.target.value});
// setUser((prev) => {
//   return {...prev, [e.target.name]: e.target.value}
// });