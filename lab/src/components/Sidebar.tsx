import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink className="brand" end to="/">
        <span className="brand-mark" aria-hidden="true">L</span>
        <span>
          <strong>Learning Lab</strong>
          <small>React + APIs</small>
        </span>
      </NavLink>

      <p className="nav-heading">WORKSPACE</p>
      <nav aria-label="Main navigation">
        <NavLink className="nav-link" end to="/">
          <span className="nav-indicator" aria-hidden="true" />
          Overview
        </NavLink>
        <NavLink className="nav-link" to="/test001">
          <span className="nav-indicator" aria-hidden="true" />
          Test001
        </NavLink>
        <NavLink className="nav-link" to="/test002">
          <span className="nav-indicator" aria-hidden="true" />
          Test002
        </NavLink>
        <NavLink className="nav-link" to="/test003">
          <span className="nav-indicator" aria-hidden="true" />
          Test003
        </NavLink>
      </nav>

      <p className="sidebar-note">lets build some shit.</p>
    </aside>
  )
}

export default Sidebar