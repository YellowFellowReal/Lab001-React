/* ==============================
FILE: Overview.tsx

FILE NOTES
- Provides an overview of the lab.
- Displays the current version of the lab.
====================================*/

import { useState } from 'react'
import './Overview.css'

function Overview() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState<string | null>(null)

  return (
    <>
    {/*SECTION: overview section */}
    {/* - provides an overview of the lab. */}
      <section className="page-content overview-page">
        <p className="page-eyebrow">REACT API LEARNING LAB</p>
        <h1>My API Lab</h1>
        <form
          className="name-prompt"
          onSubmit={(event) => {
            event.preventDefault()
            const trimmedName = name.trim()
            if (trimmedName) setSubmittedName(trimmedName)
          }}
        >
          <label htmlFor="visitor-name">What is your name?</label>
          <input
            id="visitor-name"
            name="name"
            type="text"
            autoComplete="given-name"
            value={name}
            disabled={submittedName !== null}
            onChange={(event) => setName(event.target.value)}
          />
          {name.trim() && submittedName === null && (
            <button type="submit">Submit</button>
          )}
          {submittedName !== null && (
            <p className="name-greeting">Hello {submittedName}</p>
          )}
        </form>
        <p className="page-description">
          Start with the basics, then build up to working with APIs.
        </p>
      </section>

      {/* SECTION: bottoms section */}
      {/* - Provides the version information of the lab. */}
      <section className="bottoms-section">
        <p className="page-description">
          v0.02
        </p>
      </section>
    </>
  );
}

export default Overview