import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Test003 from '../Test003'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

// TEST 1: A submitted ID calls the local API and displays the Pokemon result.
it('shows a Pokémon returned by the API', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      id: 25,
      name: 'pikachu',
      types: ['electric'],
      sprite: 'https://example.com/pikachu.png',
    }),
  })
  vi.stubGlobal('fetch', fetchMock)

  const user = userEvent.setup()
  render(<Test003 />)

  await user.type(screen.getByLabelText('Pokémon ID'), '25')
  await user.click(screen.getByRole('button', { name: 'Search' }))

  expect(fetchMock).toHaveBeenCalledWith(
    'http://127.0.0.1:3001/pokemon/25',
  )
  expect(await screen.findByRole('heading', { name: /#25: pikachu/i }))
    .toBeTruthy()
  expect(screen.getByRole('img', { name: 'pikachu sprite' }).getAttribute('src'))
    .toBe('https://example.com/pikachu.png')
})

// TEST 2: An API error is shown to the user.
it('shows an error when the API does not find the requested Pokémon', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({
        error: {
          code: 'NOT_FOUND',
          message: 'No Pokemon found with ID 999999.',
        },
      }),
    }),
  )

  const user = userEvent.setup()
  render(<Test003 />)

  await user.type(screen.getByLabelText('Pokémon ID'), '999999')
  await user.click(screen.getByRole('button', { name: 'Search' }))

  expect(await screen.findByRole('alert')).toHaveProperty(
    'textContent',
    'No Pokemon found with ID 999999.',
  )
})
