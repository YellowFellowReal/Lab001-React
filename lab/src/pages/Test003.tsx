import { useState, type FormEvent } from 'react'
import './Test003.css'


/* ==============================
SECTION: Global Types
- Interfaces describe the JSON shapes the UI expects
====================================*/


// Interface: Pokémon data returned from the local API
interface Pokemon {
  id: number
  name: string
  types: string[]
  sprite: string | null
}

// Interface: Error response returned from the local API
interface ApiErrorResponse {
  error?: {
    code: string
    message: string
  }
}

// Constant: Base URL for the local API, with a fallback to localhost
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:3001'


// Function: Test003 component logic and rendering
function Test003() {
  const [pokemonId, setPokemonId] = useState('')
  const [pokemon, setPokemon] = useState<Pokemon | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  /* Function: Handle form submission to fetch Pokémon data from the local API
  - async because it uses await to fetch data from the API
  */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const id = Number(pokemonId)
    if (!Number.isSafeInteger(id) || id < 1) {
      setPokemon(null)
      setError('Enter a positive whole-number Pokémon ID.')
      return
    }

    setIsLoading(true)
    setPokemon(null)
    setError(null)

    try {

      // API Call: Fetch Pokémon data from the local API using the provided ID
      const response = await fetch(`${API_BASE_URL}/pokemon/${id}`)
      const data: Pokemon | ApiErrorResponse = await response.json()

      if (!response.ok) {
        const message =
          'error' in data && data.error
            ? data.error.message
            : `Request failed with status ${response.status}.`
        throw new Error(message)
      }

      if (!('id' in data) || !('name' in data)) {
        throw new Error('The API returned an unexpected response.')
      }

      setPokemon(data)
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Could not load Pokémon. Check that the local API is running.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  // Render component
  return (
    <section className="page-content test003-page">
      <p className="page-eyebrow">SERVERLESS API · LESSON 03</p>
      <h1>Find a Pokémon by ID</h1>
      <p className="page-description">
        This page sends your ID to the local API. The API calls PokéAPI and
        returns the Pokémon details for this page to display.
      </p>

      <form className="pokemon-search" onSubmit={handleSubmit}>
        <label htmlFor="pokemon-id">Pokémon ID</label>
        <div className="pokemon-search-controls">
          <input
            id="pokemon-id"
            name="pokemonId"
            type="number"
            min="1"
            step="1"
            required
            value={pokemonId}
            onChange={(event) => setPokemonId(event.target.value)}
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {isLoading && <p role="status">Loading Pokémon...</p>}
      {error && <p className="pokemon-search-error" role="alert">{error}</p>}

      {pokemon && (
        <section
          className="pokemon-search-result"
          aria-label="Pokémon search result"
          aria-live="polite"
        >
          <h2>
            #{pokemon.id}: <span className="pokemon-name">{pokemon.name}</span>
          </h2>
          <p>Type{pokemon.types.length === 1 ? '' : 's'}: {pokemon.types.join(', ')}</p>
          {pokemon.sprite ? (
            <img src={pokemon.sprite} alt={`${pokemon.name} sprite`} />
          ) : (
            <p>No sprite is available for this Pokémon.</p>
          )}
        </section>
      )}
    </section>
  )
}

export default Test003
