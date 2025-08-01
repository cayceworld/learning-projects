import {useCallback, useRef, useState} from "react";

export function useThrottledCallback(fn: () => void, delay: number): () => void {
  const lastCallTime = useRef<number>(0);


  return useCallback(() => {
    const now = Date.now();

    if (now - lastCallTime.current > delay) {
      lastCallTime.current = now;
      fn();
    } else if (now - lastCallTime.current < delay) {
      console.log('please wait a moment until you will able to call it again');
    }

  }, [fn, delay])
}