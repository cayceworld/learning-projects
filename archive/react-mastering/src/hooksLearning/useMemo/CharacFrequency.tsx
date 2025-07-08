import React from "react";
// Task: Character Frequency Counter
// Write a component `CharFrequencyCounter` that:
//
// 1. Has a <textarea> where the user types any text.
// 2. Tracks the frequency of each character (excluding spaces).
// 3. Displays a list of characters with their counts, sorted alphabetically.
// 4. Resets on submit and logs the text to the console.

import { useMemo, useState } from "react";

export default function CharFrequencyCounter() {
  const [userMessage, setUserMessage] = useState<string>("");
  const [theme, setTheme] = useState<string>("white");
  console.log(userMessage);
  const result = useMemo(() => {
    const cleaned: string = userMessage.replace(/\s/g, "");

    const chars: string[] = cleaned.split("").sort();
    const frequency: Record<string, number> = {};

    for (let char of chars) {
      frequency[char] = (frequency[char] || 0) + 1;
    }
    console.log("Memoized calculation ran");
    return JSON.stringify(frequency).slice(1, -1);
  }, [userMessage]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(result);
    setUserMessage("");
  }

  console.log("Rerender ran");

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        background: `${theme}`,
      }}
      onSubmit={handleSubmit}
    >
      <span>{!result.length ? "No data found" : result}</span>
      <textarea
        aria-label="your text goes here"
        name="carsInput"
        id="carsInput"
        onChange={(e) => setUserMessage(e.target.value)}
        value={userMessage}
      />
      <button type="submit">submit </button>
      <button
        onClick={() =>
          setTheme((prev) => (prev === "white" ? "silver" : "white"))
        }
      >
        Toggle Theme
      </button>
    </form>
  );
}
