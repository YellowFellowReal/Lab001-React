import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import './Sidebar.css'

function Sidebar() {
  const { isAuthenticated, logout, user } = useAuth()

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
          T001 - Fetch from API
        </NavLink>
        <NavLink className="nav-link" to="/test002">
          <span className="nav-indicator" aria-hidden="true" />
          T002 - State Management
        </NavLink>
        <NavLink className="nav-link" to="/test003">
          <span className="nav-indicator" aria-hidden="true" />
          T003 - Pokemon API GET
        </NavLink>
      </nav>

      <div className="sidebar-auth">
        {isAuthenticated ? (
          <>
            <span>Signed in as <strong>{user}</strong></span>
            <button type="button" onClick={logout}>Sign out</button>
          </>
        ) : (
          <NavLink className="nav-link" to="/login">
            <span className="nav-indicator" aria-hidden="true" />
            Sign in
          </NavLink>
        )}
      </div>

      <p className="sidebar-note">lets build some shit.</p>
    </aside>
  )
}

export default Sidebar