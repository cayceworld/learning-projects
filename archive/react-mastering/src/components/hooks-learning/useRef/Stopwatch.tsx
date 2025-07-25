import {useRef, useState} from "react";

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const id = useRef<number | null>(null);

  function start() {
    if (id.current !== null) return
    id.current = window.setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)
  }

  function stop() {
    if (id.current) {
      window.clearInterval(id.current)
      id.current = null;
    }
  }

  function reset() {
    stop();
    setElapsed(0)
  }

  return (
    <div>
      <div style={{border: '1px solid green'}}>{elapsed}</div>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}