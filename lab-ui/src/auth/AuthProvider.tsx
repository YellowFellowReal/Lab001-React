import { useState, type ReactNode } from 'react'
import { AuthContext } from './AuthContext'

const DEMO_USERNAME = 'demo'
const DEMO_PASSWORD = 'password'
const AUTH_STORAGE_KEY = 'lab-ui-demo-user'

function readStoredUser() {
  return window.localStorage.getItem(AUTH_STORAGE_KEY) || null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(readStoredUser)

  function login(username: string, password: string) {
    if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      return false
    }

    window.localStorage.setItem(AUTH_STORAGE_KEY, username)
    setUser(username)
    return true
  }

  function logout() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
