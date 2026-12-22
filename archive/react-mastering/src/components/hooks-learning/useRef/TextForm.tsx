import {useEffect, useRef} from "react";

export default function TextForm() {

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inputRef.current) {
      alert(inputRef.current.value);
      inputRef.current.value = '';
    }

  }


  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} type="text"/>
      <button type="submit">Submit</button>
    </form>
  )
}