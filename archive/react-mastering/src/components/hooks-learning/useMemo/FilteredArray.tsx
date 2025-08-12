// Task 2: Prevent unnecessary re-renders with memoized props
// Write a parent component that:
// - maintains a state array of numbers
// - passes a filtered version of this array as prop to a memoized child component
// - memoizes the filtered array with useMemo, so child only re-renders when relevant filter or array changes

import {useState} from "react";

export default function FilteredArray() {
  const numbers = [1, 2, 3, 4, 4, 4, 2, 4, 6, 2, 5, 6, 7, 3, 4, 5, 7, 6];
  const [filterBy, setFilterBy] = useState<number | null>(null);

  const [filteredNumbers, setFilteredNumbers] = useState<number[]>([]);

  function filter() {
    if (filterBy !== null) {
      setFilteredNumbers(() => numbers.filter((num) => num === filterBy));
    } else alert('Please set the number to filter an array')
  }

  return (
    <>
      <div>{filteredNumbers.map((num, index) => <Child key={index} num={num}/>)}</div>
      <input type="number" onChange={(e) => setFilterBy(Number(e.target.value))}/>
      <button onClick={filter}>filter</button>
    </>
  )
}

type ChildProps = {
  num: number
}

function Child({num}: ChildProps) {
  console.log(`Child component ${num} rendered`
  )
  return (
    <p>{num}</p>
  )
}