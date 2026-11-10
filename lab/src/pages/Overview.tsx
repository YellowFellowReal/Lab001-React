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

  return (
    <>
    {/*SECTION: overview section */}
    {/* 
    - Provides an overview of the lab. 
    - Takes in the USER's name and displays a greeting if the name is not empty.
    */}
      <section className="page-content overview-page">
        <p className="page-eyebrow">REACT API LEARNING LAB</p>
        <h1>My API Lab</h1>
        <div className="name-prompt">
          <label htmlFor="visitor-name">What is your name?</label>
          <input
            id="visitor-name"
            name="name"
            type="text"
            autoComplete="given-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          {name.trim() && <p className="name-greeting">Hello {name.trim()}</p>}
        </div>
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