// Task 2: Prevent unnecessary re-renders with memoized props
// Write a parent component that:
// - maintains a state array of numbers
// - passes a filtered version of this array as prop to a memoized child component
// - memoizes the filtered array with useMemo, so child only re-renders when relevant filter or array changes

import React, {useMemo, useState} from "react";

export default function FilteredArray() {
  const [numbers, setNumbers] = useState<number[]>([1, 2, 3, 4, 4, 4, 2, 4, 6, 2, 5, 6, 7, 3, 4, 5, 7, 6]);
  const [filterBy, setFilterBy] = useState<number | null>(null);

  const [newNumber, setNewNumber] = useState<string>('');
  console.log('Parent component rendered')

  const filteredNumbers = useMemo(() => {
    console.log('Filtered numbers calculated')
    return numbers.filter((num) => num === filterBy);
  }, [filterBy, numbers])


  return (
    <>
      <div>
        <h5>Filter</h5>
        <div>{filteredNumbers.map((num, index) => <Child key={index} num={num}/>)}</div>
        <input type="number" onChange={(e) => setFilterBy(Number(e.target.value))}/>
      </div>


      <div>
        <h5>Add number</h5>
        <input type="number" value={newNumber} onChange={(e) => setNewNumber(e.target.value)}/>
        <button onClick={() => setNumbers((prev) => {
          const num = Number(newNumber)
          if (!Number.isNaN(num)) {
            setNewNumber('');
            return [...prev, Number(newNumber)]
          }
          return prev;
        })}>add number
        </button>
      </div>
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