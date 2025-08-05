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
