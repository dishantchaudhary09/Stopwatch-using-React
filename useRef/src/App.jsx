import { useState, useRef} from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  function handleStart() {
    if (counterRef.current)
      return;
    counterRef.current = setInterval(() => {
      setCount((count) => count + 1);
    }, 1000);
  }

  function handleStop() {
    clearInterval(counterRef.current);
    counterRef.current = null;
  }

  function handleRestart() {
    clearInterval(counterRef.current);
    setCount(0);
  }

  return (
    <main className="app-shell">
      <section className="hud-panel">
        <div className="status-bar">DISHANT'S TIMER | READY</div>
        <h1 className="counter-display">Stopwatch Timer</h1>
        <div className="count-value">{count}</div>
        <div className="button-grid">
          <button className="neon-button" onClick={handleStart}>Start</button>
          <button className="neon-button" onClick={handleStop}>Stop</button>
          <button className="neon-button" onClick={handleRestart}>Restart</button>
        </div>
      </section>
    </main>
  )
}

export default App
