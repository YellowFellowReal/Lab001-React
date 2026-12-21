import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import './Login.css'

interface LoginLocationState {
  from?: {
    pathname?: string
  }
}

function Login() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  if (isAuthenticated) {
    return (
      <section className="page-content login-page">
        <p className="page-eyebrow">DEMO AUTHENTICATION</p>
        <h1>You are signed in</h1>
        <p className="page-description">
          Your demo session is stored in this browser.
        </p>
        <Link className="login-home-link" to="/">Go to the workspace</Link>
      </section>
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!login(username, password)) {
      setError('The demo username or password is incorrect.')
      return
    }

    const state = location.state as LoginLocationState | null
    navigate(state?.from?.pathname || '/', { replace: true })
  }

  return (
    <section className="page-content login-page">
      <p className="page-eyebrow">DEMO AUTHENTICATION</p>
      <h1>Sign in</h1>
      <p className="page-description">
        This local demo uses a fixed username and password. It demonstrates
        authentication UI and route protection, but it is not production security.
      </p>

      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="demo-username">Username</label>
        <input
          id="demo-username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <label htmlFor="demo-password">Password</label>
        <input
          id="demo-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">Sign in</button>
        {error && <p className="login-error" role="alert">{error}</p>}
      </form>

      <div className="demo-credentials">
        <strong>Demo credentials</strong>
        <span>Username: demo</span>
        <span>Password: password</span>
      </div>
    </section>
  )
}

export default Login
