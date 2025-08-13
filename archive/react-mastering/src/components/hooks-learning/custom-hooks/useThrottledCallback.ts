import {useCallback, useRef} from "react";

export function useThrottledCallback(fn: () => void, delay: number): () => void {
  const callTime = useRef<number>(Date.now());
  const fnRef = useRef(fn);

  // Always keep the latest fn
  fnRef.current = fn;

  return useCallback(() => {
    if ((Date.now() - callTime.current) > delay) {
      callTime.current = Date.now();
      fnRef.current();

    } else {
      console.log('sorry, you should wait for delay');
    }

  }, [ delay])
}