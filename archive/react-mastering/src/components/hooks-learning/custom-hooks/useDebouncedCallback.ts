import {useCallback, useRef} from "react";


export function useDebouncedCallback(fn: (arg: string) => void, delay: number): (arg: string) => void {
  const timeoutId = useRef<number | null>(null);

  return useCallback((arg:string) => {
    if (timeoutId.current) clearTimeout(timeoutId.current);

    timeoutId.current = window.setTimeout(() => {
      fn(arg);
    }, delay)
  }, [fn, delay])
}