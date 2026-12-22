import React from "react";
// Task: Title Updater
// Write a function component `TitleUpdater` that:

import { useEffect, useState } from "react";

// 1. Uses `useState` to store an input field value.
// 2. Uses `useEffect` to:
//    - Update `document.title` to match the input value every time it changes.
// 3. Renders an <input> field bound to the state.

export default function TitleUpdater() {
  // your code
  const [title, setTitle] = useState(document.title);

  useEffect(() => {
    document.title = title;
    console.log(title);
  }, [title]);

  return (
    <div>
      <p>{title}</p>
      <input onChange={(e) => setTitle(e.target.value)} />
    </div>
  );
}
