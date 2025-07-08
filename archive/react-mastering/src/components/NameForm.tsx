import React from "react";
// Task: Lifting State Up
// Create a component `NameForm` that contains an input field.
// When the user types, the input value should be lifted to the parent `App` component.
// The `App` component should display a greeting using that name.

// Requirements:
// 1. Create a `NameForm` component that accepts `name` and `onNameChange` as props.
// 2. The parent (`App`) should hold the `name` state.
// 3. Typing in the input should update the state in `App`.
// 4. Display "Hello, {name}!" in `App` when a name is entered.

interface NameFormProps {
  onNameChange: (arg: string) => void;
}

export default function NameForm({ onNameChange }: NameFormProps) {
  return <input type="text" onChange={(e) => onNameChange(e.target.value)} />;
}
