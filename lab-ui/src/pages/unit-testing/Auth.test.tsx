import { afterEach, beforeEach, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../../auth/AuthProvider'
import { ProtectedRoute } from '../../auth/ProtectedRoute'
import Login from '../Login'

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  cleanup()
})

it('redirects to login and returns to the protected page after sign-in', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/test001']}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/test001"
            element={<ProtectedRoute><p>Protected page</p></ProtectedRoute>}
          />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  )

  await user.type(screen.getByLabelText('Username'), 'demo')
  await user.type(screen.getByLabelText('Password'), 'password')
  await user.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByText('Protected page')).toBeTruthy()
})

it('shows an error for incorrect demo credentials', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={['/login']}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  )

  await user.type(screen.getByLabelText('Username'), 'wrong')
  await user.type(screen.getByLabelText('Password'), 'wrong')
  await user.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByRole('alert')).toHaveProperty(
    'textContent',
    'The demo username or password is incorrect.',
  )
})
