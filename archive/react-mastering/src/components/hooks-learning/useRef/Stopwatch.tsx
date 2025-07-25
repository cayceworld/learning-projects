import {useEffect, useRef, useState} from "react";

function formatTime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const TIME_LIMIT = 86400; //one day

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(55);
  const id = useRef<number | null>(null);

  function start() {
    if (id.current !== null) return
    if (elapsed === TIME_LIMIT) return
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

  useEffect(() => {
    return (() => {
      if (id.current) clearInterval(id.current)
    })
  }, []);

  useEffect(() => {
    if (elapsed === TIME_LIMIT) stop();
  }, [elapsed]);

  return (
    <div>
      <div style={{
        border: '1px solid green',
        backgroundColor: id.current !== null ? '#e0ffe0' : 'transparent'
      }}>{formatTime(elapsed)}</div>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}