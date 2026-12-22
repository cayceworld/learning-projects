// Task 2: Stale Closure Trap
// Create a <Counter> component with a state `count`
// Pass a `handleClick` function to a button that logs `count`
// Use `useCallback` incorrectly (empty deps) and see how it logs stale values
// Fix it by adding correct dependencies

// in a real world case, using of a useCallback for this component doesn't make sence,
// but we use it here, to show, that without propper dependece, function will memoize and log
// stale value, every time we use handleClick function

import {useCallback, useState} from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);


  function increment() {
    setCount((prev) => {
      console.log(count)
      return prev + 1
    })
  }

  const handleClick = useCallback(increment, []);

  return (
    <>
      {count}
      <button onClick={handleClick}>click</button>
    </>
  )
}