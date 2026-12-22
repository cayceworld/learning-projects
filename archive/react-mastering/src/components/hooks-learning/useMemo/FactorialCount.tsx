// Task 1: Memoize expensive calculation
// Write a component that:
// - accepts a number `count` as prop
// - computes factorial of `count` inside the component (simulate expensive calc)
// - uses useMemo to memoize factorial computation, recalculating only when `count` changes
// - renders the factorial result

import {useMemo} from "react";

type FactorialCountProps = {
  count: number;
}

export default function FactorialCount({count}: FactorialCountProps) {
  const providedNumber = count;


  const result = useMemo(() => {
    console.log('calculation')
    let res = count;
    let n = count;

    while (n > 1) {
      n = n - 1;
      res = res * n;
    }
    return res;
  }, [count])

  console.log('re-render FactorialCount')

  return (
    <>
      <p>Provided number: {providedNumber}</p>
      <p>Factorial number: {result}</p>
    </>
  )
}