import {useEffect, useState} from "react";


export function useWidth(): number {
  const [width, setWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    function handleWidth() {
      setWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleWidth);
    return () => window.removeEventListener('resize', handleWidth);
  }, []);


  return width;
}
