// Task: useToggle Hook
// Write a custom hook useToggle(initial: boolean)
// It should return a tuple: [value: boolean, toggle: () => void]
// toggle() should flip the boolean value

// Example Usage:
// const [on, toggle] = useToggle(false);
// toggle(); // on becomes true


import {useState} from "react";

type UseToggleType = [
  value: boolean,
  toggle: () => void
]

export function useToggle(): UseToggleType {
  const [value, setValue] = useState(false);

  function toggle() {
    setValue((prev) => !prev);
  }

  return [value, toggle];
}