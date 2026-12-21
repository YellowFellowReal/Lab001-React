import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Test001 from '../Test001'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it('shows and sends the exact requested post URL', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => [],
  })
  vi.stubGlobal('fetch', fetchMock)

  const user = userEvent.setup()
  render(<Test001 />)

  await screen.findByText('The API returned no posts.')

  const limitInput = screen.getByLabelText('Number of posts')
  await user.clear(limitInput)
  await user.type(limitInput, '3')
  await user.click(screen.getByRole('button', { name: 'Send request' }))

  await screen.findAllByText(
    'https://jsonplaceholder.typicode.com/posts?_limit=3',
  )
  expect(fetchMock).toHaveBeenLastCalledWith(
    'https://jsonplaceholder.typicode.com/posts?_limit=3',
    expect.objectContaining({ method: 'GET' }),
  )
})
