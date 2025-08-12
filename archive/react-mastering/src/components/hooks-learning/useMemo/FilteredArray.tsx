// Task 2: Prevent unnecessary re-renders with memoized props
// Write a parent component that:
// - maintains a state array of numbers
// - passes a filtered version of this array as prop to a memoized child component
// - memoizes the filtered array with useMemo, so child only re-renders when relevant filter or array changes

import React, {useMemo, useState} from "react";

export default function FilteredArray() {
  const numbers = [1, 2, 3, 4, 4, 4, 2, 4, 6, 2, 5, 6, 7, 3, 4, 5, 7, 6];
  const [filterBy, setFilterBy] = useState<number | null>(null);

  const [message, setMesage] = useState(0);

  console.log('Parent component rendered')

  const filteredNumbers = useMemo(() => {
    console.log('Filtered numbers calculated')
    return numbers.filter((num) => num === filterBy);
  }, [filterBy])

  return (
    <>
      <div>{filteredNumbers.map((num, index) => <Child key={index} num={num}/>)}</div>
      <input type="number" onChange={(e) => setFilterBy(Number(e.target.value))}/>
      <button onClick={() => setMesage(Date.now())}>trigger re-render</button>
    </>
  )
}

type ChildProps = {
  num: number
}

function Child({num}: ChildProps) {
  console.log('Child rendered')
  return (
    <p>{num}</p>
  )
}