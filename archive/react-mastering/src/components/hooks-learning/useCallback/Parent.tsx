import React, {useState} from "react";

export default function Parent() {
  const [count, setCount] = useState<number>(0);

  function handleClick() {
    setCount((prev) => prev + 1)
  }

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

function Child({onClick}: ChildProps) {
  return (
    <button onClick={onClick}>click</button>
  )
}
