// Task: Dynamic Input List with useRef
// Write a component that:
//
// 1. Renders a list of text inputs based on an array of strings in state (e.g., ["", "", ""]).
// 2. Each input is controlled: typing updates that array in state.
// 3. Pressing Enter in one input should focus the next input (use an array of refs instead of separate refs).
// 4. Add a button "Add field" that appends a new empty input to the list, and immediately focuses it.
//
// Example usage:
// <DynamicInputList />
//
// Expected behavior:
// - User can type in any field, values are stored in state.
// - Pressing Enter jumps focus to the next field.
// - Clicking "Add field" adds another input at the end and focuses it.


import {useEffect, useRef, useState} from "react";

export default function DynamicInputList() {

  const [fields, setFields] = useState<string[]>(["", "", ""]);
  const fieldsRefs = useRef<(HTMLInputElement | null)[]>([])
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number) {
    setFields((prev) => {
      const update = [...prev];
      update[index] = e.target.value;
      return update;
    });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>, index: number) {
    const next = fieldsRefs.current[index + 1];
    const last = (fieldsRefs.current.length - 1) === index;

    if (e.key === 'Enter') {
      e.preventDefault();
      if (next && !last) {
        next.focus();
      } else if (last) {
        buttonRef.current?.focus()
      }
    }
  }

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    setFields((prev) => [...prev, ''])
  }

  useEffect(() => {
    const lastField = fieldsRefs.current[fieldsRefs.current.length - 1];
    if (lastField) lastField.focus();
  }, [fields])

  return (
    <form>
      {fields.map((_, index) =>
        <input value={fields[index]} ref={(el) => fieldsRefs.current[index] = el} key={index}
               onChange={(e) => handleChange(e, index)} onKeyDown={(e) => handleKeyDown(e, index)}
        />)}
      <button ref={buttonRef} type='button' onClick={handleClick}>Add field</button>
    </form>
  )
}