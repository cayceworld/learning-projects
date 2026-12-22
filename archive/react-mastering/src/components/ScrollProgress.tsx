import {useEffect, useRef, useState} from "react";

export default function ScrollProgress() {
  const divRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    function handleScroll() {
      if (divRef.current) {
        const {scrollTop, scrollHeight, clientHeight} = divRef.current;
        const percent = ((scrollTop / (scrollHeight - clientHeight)) * 100);

        setScrollProgress(percent);
      }
    }

    divRef.current?.addEventListener('scroll', handleScroll)

    return () => divRef.current?.removeEventListener('scroll', handleScroll)
  }, []);


  return (
    <>
      <p>{`Scroll Progress: ${scrollProgress.toFixed(0)}%`} </p>
      <div ref={divRef}
           style={{width: '100px', border: '1px solid black', margin: '0 auto', height: '60px', overflowY: 'scroll'}}>
        // - Listens to window 'scroll' events
        // - Calculates scroll progress as percentage of page scrolled
        // - Stores progress in state
        // - Displays "Scroll progress: XX%" in a 'p' tag
        // - Updates progress on every scroll event (no throttling yet)
        // - Listens to window 'scroll' events
        // - Calculates scroll progress as percentage of page scrolled
        // - Stores progress in state
        // - Displays "Scroll progress: XX%" in a 'p' tag
        // - Updates progress on every scroll event (no throttling yet)
        // - Listens to window 'scroll' events
        // - Calculates scroll progress as percentage of page scrolled
        // - Stores progress in state
        // - Displays "Scroll progress: XX%" in a 'p' tag
        // - Updates progress on every scroll event (no throttling yet)
      </div>
    </>
  )
}