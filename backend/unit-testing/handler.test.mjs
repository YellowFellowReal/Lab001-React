import assert from 'node:assert/strict'
import { afterEach, it } from 'node:test'
import { handler } from '../src/functions/api-get-pokemon/handler.mjs'

const originalFetch = globalThis.fetch

afterEach(() => {
  globalThis.fetch = originalFetch
})

// A successful API Gateway-style request returns the small response our UI needs.
it('returns Pokemon data for a valid ID', async () => {
  globalThis.fetch = async (url) => {
    assert.equal(url, 'https://pokeapi.co/api/v2/pokemon/25')
    return new Response(
      JSON.stringify({
        id: 25,
        name: 'pikachu',
        types: [{ type: { name: 'electric' } }],
        sprites: { front_default: 'https://example.com/pikachu.png' },
      }),
      { status: 200 },
    )
  }

  const result = await handler({ pathParameters: { id: '25' } })

  assert.equal(result.statusCode, 200)
  assert.deepEqual(JSON.parse(result.body), {
    id: 25,
    name: 'pikachu',
    types: ['electric'],
    sprite: 'https://example.com/pikachu.png',
  })
})

// Invalid input is rejected before the Lambda makes an upstream request.
it('returns an invalid-ID error for non-numeric input', async () => {
  globalThis.fetch = async () => {
    assert.fail('fetch should not be called for an invalid ID')
  }

  const result = await handler({ pathParameters: { id: 'pikachu' } })

  assert.equal(result.statusCode, 400)
  assert.deepEqual(JSON.parse(result.body), {
    error: {
      code: 'INVALID_ID',
      message: 'Pokemon ID must be a positive whole number.',
    },
  })
})

// A syntactically valid ID can still be absent from the upstream Pokemon API.
it('returns a not-found error when PokéAPI has no matching ID', async () => {
  globalThis.fetch = async () => new Response(null, { status: 404 })

  const result = await handler({ pathParameters: { id: '999999' } })

  assert.equal(result.statusCode, 404)
  assert.deepEqual(JSON.parse(result.body), {
    error: {
      code: 'NOT_FOUND',
      message: 'No Pokemon found with ID 999999.',
    },
  })
})
