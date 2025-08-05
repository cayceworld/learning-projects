import {useRef} from "react";

export function useDebouncedCallback(fn: () => void, delay: number): () => void {
  const timeId = useRef<number | null>(null);

  return () => {
    if (timeId.current) {
      window.clearTimeout(timeId.current);
    }
    timeId.current = window.setTimeout(() => {
      fn()
    }, delay);
  }
}