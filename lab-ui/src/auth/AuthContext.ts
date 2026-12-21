import { createContext } from 'react'

export interface AuthContextValue {
  user: string | null
  isAuthenticated: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
