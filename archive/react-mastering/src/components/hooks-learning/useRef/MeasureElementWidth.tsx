import {useLayoutEffect, useRef, useState} from "react";

export default function MeasureElementWidth() {

  const [content, setContent] = useState('');

  const divRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);


  useLayoutEffect(() => {
    const div = divRef.current;
    const input = inputRef.current;
    if (div && input) {
      const rawWidth = div.getBoundingClientRect().width;
      const clamped = Math.max(60, Math.min(300, rawWidth))
      input.style.width = `${clamped}px`;
    }
  }, [content]);


  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <input type="text" onChange={(e) => setContent(e.target.value)} style={{alignSelf: 'center'}} ref={inputRef}/>
      <div style={{alignSelf: 'center', opacity: '0'}} ref={divRef}>
        {content}
      </div>
    </div>
  )
}