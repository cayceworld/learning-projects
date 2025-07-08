import React from "react";
// Task: Track Window Width
// Write a function component `WindowWidthTracker` that:

import { useEffect, useState } from "react";

// 1. Uses `useState` to store current `window.innerWidth`.
// 2. Uses `useEffect` to:
//    - Attach a 'resize' event listener to the `window` on mount
//    - Update state on every resize
//    - Clean up the event listener on unmount
// 3. Renders the current width as a paragraph.

export default function WindowWidthTracker() {
  const [width, setWidth] = useState<number>(window.innerWidth);
  console.log(width);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <p> {width} </p>;
}
