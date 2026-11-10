/* ==============================
FILE: Overview.tsx

FILE NOTES
- Provides an overview of the lab.
- Displays the current version of the lab.
====================================*/

import './Overview.css'

function Overview() {
  return (
    <>
    {/*SECTION: overview section */}
    {/* - provides an overview of the lab. */}
      <section className="page-content overview-page">
        <p className="page-eyebrow">REACT API LEARNING LAB</p>
        <h1>My API Lab</h1>
        <p className="page-description">
          Start with the basics, then build up to working with APIs.
        </p>
      </section>

      {/* SECTION: bottoms section */}
      {/* - Provides the version information of the lab. */}
      <section className="bottoms-section">
        <p className="page-description">
          v0.01
        </p>
      </section>
    </>
  );
}

export default Overview