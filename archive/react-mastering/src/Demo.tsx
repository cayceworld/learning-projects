import React from "react";
// Task: Understand React Element Structure

// 1. Create a simple component called <Demo> that takes one prop: `text: string`
// 2. Inside your App component:
//    - Create a JSX element: const element = <Demo text="Hello" />
//    - Log this element to the console: console.log(element)

// 3. In your browser dev tools, inspect what the logged object looks like.
//    - Does it have a `type`?
//    - Does it have a `props` object?
//    - Does it contain your original `text` value?

// Your goal is to see what JSX returns *before* it’s rendered — the same structure shown in the video.

export default function Demo({ text }: { text: string }) {
  return <div>{text}</div>;
}
