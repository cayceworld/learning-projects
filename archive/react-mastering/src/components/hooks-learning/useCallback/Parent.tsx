// Task 1: Stable Callback with Memoized Child
// Create a component <Parent> that:
//  - Has a state `count`
//  - Renders a memoized <Child> that accepts an `onClick` prop
//  - Without `useCallback`, clicking a button in Parent should cause Child to re-render
//  - With `useCallback`, Child should stop re-rendering unless needed

import React, {useCallback, useState} from "react";

export default function Parent() {
  const [count, setCount] = useState<number>(0);

  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1)
  }, [])

  return (
    <>
      <p>{count}</p>
      <Child onClick={handleClick}/>
    </>
  )
}

interface ChildProps {
  onClick: () => void;
}

const Child = React.memo(function Child({onClick}: ChildProps) {
  return (
    <button onClick={onClick}>click</button>
  )
})
