import {useState} from "react";
import {usePrevious} from "./hooks-learning/custom-hooks/usePrevious";

export default function PreviousInputTracker() {

  const [currentValue, setCurrentValue] = useState<string>('');
  const previousValue = usePrevious(currentValue);


  return (
    <>
      <p>{previousValue}</p>
      <input onChange={(e) => setCurrentValue(e.target.value)}/>
    </>
  )
}