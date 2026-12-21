/* ==============================
FILE: Test002.tsx

FILE NOTES
- Introduces React state and an effect that responds to state changes.
====================================*/

// Import the state and effect hooks, plus this page's styles.
import { useEffect, useState } from 'react'
import './Test002.css'

/* ==============================
SECTION: Component
====================================*/

function Test002() {
  // React remembers these state values between renders.
  const [count, setCount] = useState(0)
  const [name, setName] = useState('{your_name_here}')

  // useEffect: Keep the browser TAB TITLE in sync with the current counter value.
  useEffect(() => {
    const previousTitle = document.title
    document.title = `Counter: ${count}`

    // Restore the old title when the count changes or this page is left.
    return () => {
      document.title = previousTitle
    }
  }, [count])

  // Render component
  return (
    <section className="page-content test002-page">
      <p className="page-eyebrow">REACT BASICS · LESSON 02</p>
      <h1>State, one step at a time</h1>
      <p className="page-description">
        First, state remembers values. Then, an effect can keep something
        outside React in sync with a state value.
      </p>

      <section className="counter-lesson" aria-labelledby="counter-heading">
        <h2 id="counter-heading">Counter</h2>
        <p className="counter-value" aria-live="polite">
          {count}
        </p>
        <div className="counter-actions">
          <button type="button" onClick={() => setCount(count + 1)}>
            Increase by +1
          </button>
          <button type="button" onClick={() => setCount(count - 1)}>
            Decrease by -1
          </button>
          <button type="button" onClick={() => setCount(0)}>
            Reset to 0
          </button>
        </div>
      </section>

      <p className="counter-explanation">
        Each button tells React what the next <code>count</code> should be:
        increase it, decrease it, or set it back to <code>0</code>. React saves
        that value and renders the page again.
      </p>

      {/* SECTION: useEffect responds to the counter state */}
      <section className="effect-lesson" aria-labelledby="effect-heading">
        <h2 id="effect-heading">Next idea: an effect</h2>
        <p>
          Look at the browser tab title: it says{' '}
          <strong>Counter: {count}</strong>. The effect runs after the page
          renders, and <code>[count]</code> tells React to run it again whenever
          the count changes.
        </p>
        <pre><code>{`useEffect(() => {
  document.title = \`Counter: \${count}\`
}, [count])`}</code></pre>
        <p>
          This is useful because the tab title belongs to the browser, not the
          page React renders. The cleanup restores the previous title when the
          count changes or you leave this page.
        </p>
      </section>

      {/* SECTION: useState text input example */}
      <section className="input-lesson" aria-labelledby="input-heading">
        <h2 id="input-heading">Text input</h2>
        <label htmlFor="example-name">Type a name:</label>
        <input
          id="example-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <p className="input-greeting" aria-live="polite">
          {name ? `Hello ${name}!` : 'Your greeting will appear here.'}
        </p>
        <p className="input-explanation">
          Here, <code>{'value={name}'}</code> shows the saved state in the box.
          Typing calls <code>setName</code>, which saves the new text and
          updates both the box and greeting.
        </p>
      </section>
    </section>
  )
}

export default Test002
