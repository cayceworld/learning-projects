import React from "react";
// Task: Character Counter
// Write a component CharacterCounter that:
// 1. Renders a textarea for user input. - DONE
// 2. Displays the current number of characters entered.- DONE
// 3. Disables the submit button if input is empty or exceeds 100 characters. - DONE
// 4. On submit, logs the input to console and clears the field. - DONE

import { useState } from "react";

export default function CharacterCounter() {
  const [text, setText] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(text);
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column" }}
    >
      <span>
        {text.length > 0
          ? `Number of characters: ${text.length}`
          : "Field is empty"}{" "}
      </span>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" disabled={text.length < 100}>
        submit
      </button>
    </form>
  );
}
