import { useState } from 'react'

// Picks the CSS class that colours the number.
function getCountColor(count) {
  if (count > 0) return 'positive'
  if (count < 0) return 'negative'
  return 'zero'
}

export default function Counter() {
  const [count, setCount] = useState(0)
  // Kept as text so the user can empty the box while typing a new number.
  const [step, setStep] = useState('1')
  // Every previous count, oldest first. The current count is not in here.
  const [history, setHistory] = useState([])

  const stepNumber = Number(step)
  const isStepValid = Number.isInteger(stepNumber) && stepNumber > 0

  // All changes go through here, so the old count is always remembered.
  // The spread makes a new array instead of changing the existing one.
  function changeCount(newCount) {
    if (newCount === count) return // e.g. pressing Reset when already at 0
    setHistory([...history, count])
    setCount(newCount)
  }

  // Goes back to the last remembered count, then removes it from history.
  function undo() {
    setCount(history[history.length - 1])
    setHistory(history.slice(0, -1))
  }

  // The last 5 values, ending with the current one.
  const recentCounts = [...history, count].slice(-5)

  return (
    <section className="card">
      <h2>Counter</h2>

      <p className={`count ${getCountColor(count)}`} aria-live="polite">{count}</p>

      <div className="row centered">
        <button onClick={() => changeCount(count - stepNumber)} disabled={!isStepValid}>
          -{isStepValid ? stepNumber : ''}
        </button>
        <button onClick={() => changeCount(count + stepNumber)} disabled={!isStepValid}>
          +{isStepValid ? stepNumber : ''}
        </button>
        <button className="secondary" onClick={() => changeCount(0)}>Reset</button>
        <button className="secondary" onClick={undo} disabled={history.length === 0}>Undo</button>
      </div>

      <label className="field">
        Step
        <input type="number" min="1" value={step} onChange={(event) => setStep(event.target.value)} />
      </label>
      {!isStepValid && <p className="hint">Enter a whole number of 1 or more.</p>}

      <h3>Last 5 values</h3>
      <p className="history">{recentCounts.join(' → ')}</p>
    </section>
  )
}
