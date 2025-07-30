import {useCallback, useRef} from "react";


export function useDebouncedCallback(fn: () => void, delay: number): () => void {
  const timeoutId = useRef<number | null>(null);

  const callback = useCallback(() => {
    if (timeoutId.current) clearTimeout(timeoutId.current);

    timeoutId.current = window.setTimeout(() => {
      fn();
    }, delay)
  }, [fn, delay])


  return callback;
}