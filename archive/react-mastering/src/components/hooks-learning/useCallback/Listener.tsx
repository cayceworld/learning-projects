// Task 3: Event Listener Optimization
// Create a component that attaches a `resize` event listener
// The listener should be stable across re-renders using `useCallback`
// Demonstrate that without `useCallback`, the listener is removed & re-added on every render

import {useCallback, useEffect, useState} from "react";

export function Listener() {
  const [width, setWidth] = useState<number>(window.innerWidth);

  const logWidth = useCallback(() => {
    console.log(window.innerWidth)
    setWidth(window.innerWidth)
  }, []);

  useEffect(() => {
    window.addEventListener('resize', logWidth)
    console.log('listener added')

    return () => {
      window.removeEventListener('resize', logWidth)
      console.log('listener removed')
    }
  }, [logWidth]);

  return (
    <div>
      {width}
    </div>
  )
}