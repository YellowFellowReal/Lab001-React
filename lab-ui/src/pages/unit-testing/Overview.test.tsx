import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Overview from '../Overview'

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    }),
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

// TEST 1: Verify the Overview page's main title and introductory text.
it('shows the overview title and introduction', async () => {
  render(<Overview />)

  await screen.findByRole('button', { name: 'Which Pokémon am I?' })

  expect(
    screen.getByRole('heading', { name: 'My API Lab' }).textContent,
  ).toBe('My API Lab')
  expect(
    screen.getByText('Start with the basics, then build up to working with APIs.'),
  ).toBeTruthy()
})

// TEST 2: Verify that entering a name displays the matching greeting.
it('shows a greeting as the user types their name', async () => {
  const user = userEvent.setup()
  render(<Overview />)

  await screen.findByRole('button', { name: 'Which Pokémon am I?' })
  await user.type(screen.getByLabelText('What is your name?'), 'Casey')

  expect(screen.getByText('Hello Casey')).toBeTruthy()
})

// TEST 3: Verify that a failed Pokémon list request displays an error.
it('shows an error when the Pokémon request fails', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockRejectedValue(new Error('Network unavailable')),
  )

  render(<Overview />)

  const errorMessage = await screen.findByRole('alert')

  expect(errorMessage.textContent).toBe(
    'ERROR MESSAGE: API ERROR: Network unavailable',
  )
})

// TEST 4: Verify that choosing a Pokémon loads and displays its sprite.
it('shows the selected Pokémon and sprite', async () => {
  const spriteUrl = 'https://example.com/bulbasaur.png'
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            name: 'bulbasaur',
            url: 'https://pokeapi.co/api/v2/pokemon/1/',
          },
        ],
      }),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        sprites: { front_default: spriteUrl },
      }),
    })
  vi.stubGlobal('fetch', fetchMock)

  const user = userEvent.setup()
  render(<Overview />)

  await user.click(
    await screen.findByRole('button', { name: 'Which Pokémon am I?' }),
  )

  const sprite = await screen.findByRole('img', {
    name: 'bulbasaur sprite',
  })

  expect(screen.getByText('bulbasaur').textContent).toBe('bulbasaur')
  expect(sprite.getAttribute('src')).toBe(spriteUrl)
})
