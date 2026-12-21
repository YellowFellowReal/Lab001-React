/* ==============================
FILE: Overview.tsx

FILE NOTES
- Provides an overview of the lab.
- Provides a Pokémon picker that allows the user to discover a random Pokémon from the PokéAPI.
- Displays the current version of the lab.
====================================*/

//Import
import { useEffect, useState } from 'react'
import './Overview.css'


/* ==============================
SECTION: Global Types
====================================*/

interface Pokemon {
  name: string
  url: string
}

interface PokemonResponse {
  results: Pokemon[]
}

interface PokemonDetails {
  sprites: {
    front_default: string | null
  }
}

/* ==============================
SECTION: Component
====================================*/

// Function: Overview component logic and rendering
function Overview() {
  const [name, setName] = useState('')
  const [pokemon, setPokemon] = useState<Pokemon[]>([])
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)
  const [pokemonSprite, setPokemonSprite] = useState<string | null>(null)
  const [isLoadingSprite, setIsLoadingSprite] = useState(false)
  const [spriteError, setSpriteError] = useState<string | null>(null)
  const [isLoadingPokemon, setIsLoadingPokemon] = useState(true)
  const [pokemonError, setPokemonError] = useState<string | null>(null)

  // useEffect: to load the list of Pokémon from the PokéAPI
  useEffect(() => {
    const controller = new AbortController()

    // function (async) to load the list of Pokémon from the PokéAPI
    async function loadPokemon() {
      try {
        const response = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=2000',
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data: PokemonResponse = await response.json()
        setPokemon(data.results)
      } 
      catch (requestError) {
        if (controller.signal.aborted) return

        // Set the error message based on the type of error
        setPokemonError(
          `API ERROR: ${
            requestError instanceof Error
              ? requestError.message
              : 'Could not load Pokémon.'
          }`,
        )
      } 
      finally {
        if (!controller.signal.aborted) setIsLoadingPokemon(false)
      }
    }

    // Call the async function to load Pokémon
    void loadPokemon()
    return () => controller.abort()
  }, [])

  // useEffect: to load the sprite of the selected Pokémon
  useEffect(() => {
    if (!selectedPokemon) return
    const pokemonToLoad = selectedPokemon

    const controller = new AbortController()

    async function loadSprite() {
      setPokemonSprite(null)
      setSpriteError(null)
      setIsLoadingSprite(true)

      try {
        const response = await fetch(pokemonToLoad.url, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const details: PokemonDetails = await response.json()
        setPokemonSprite(details.sprites.front_default)
      } catch (requestError) {
        if (controller.signal.aborted) return

        setSpriteError(
          requestError instanceof Error
            ? requestError.message
            : 'Could not load the Pokémon sprite.',
        )
      } finally {
        if (!controller.signal.aborted) setIsLoadingSprite(false)
      }
    }
    
    // Call the async function to load the sprite
    void loadSprite()
    return () => controller.abort()
  }, [selectedPokemon])

  // Function to choose a random Pokémon, optionally excluding a specific Pokémon by name
  function choosePokemon(excludeName?: string) {
    const choices =
      excludeName && pokemon.length > 1
        ? pokemon.filter((entry) => entry.name !== excludeName)
        : pokemon
    const randomIndex = Math.floor(Math.random() * choices.length)
    setSelectedPokemon(choices[randomIndex])
  }

  // Render component
  return (
    <>
    {/*SECTION: overview section */}
    {/* 
    - Provides an overview of the lab. 
    - Takes in the USER's name and displays a greeting if the name is not empty.
    */}
      <section className="page-content overview-page">
        <p className="page-eyebrow">REACT API LEARNING LAB</p>
        <h1>My API Lab</h1>
        <div className="name-prompt">
          <label htmlFor="visitor-name">What is your name?</label>
          <input
            id="visitor-name"
            name="name"
            type="text"
            autoComplete="given-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          {name.trim() && <p className="name-greeting">Hello {name.trim()}</p>}
        </div>
        <p className="page-description">
          Start with the basics, then build up to working with APIs.
        </p>
      </section>
      {/* SECTION: Pokémon picker */}
      {/* 
      - Provides a Pokémon picker that allows the user to discover a random Pokémon. 
      */}
      <section className="page-content pokemon-picker" aria-labelledby="pokemon-heading">
        <h2 id="pokemon-heading">Discover your Pokémon</h2>
        {isLoadingPokemon && (
          <p role="status">Loading Pokémon...</p>
        )}
        {pokemonError && (
          <p className="pokemon-error" role="alert">
            ERROR MESSAGE: {pokemonError}
          </p>
        )}
        {!isLoadingPokemon && !pokemonError && (
          <>
            <div className="pokemon-actions">
              <button
                type="button"
                onClick={() => choosePokemon()}
                disabled={pokemon.length === 0}
              >
                Which Pokémon am I?
              </button>
              {selectedPokemon && (
                <button
                  type="button"
                  className="pokemon-reload"
                  onClick={() => choosePokemon(selectedPokemon.name)}
                >
                  Pick another Pokémon
                </button>
              )}
            </div>
            {selectedPokemon && (
              <div className="pokemon-result" aria-live="polite">
                <p>You are <strong>{selectedPokemon.name}</strong>!</p>
                {isLoadingSprite && <p role="status">Loading sprite...</p>}
                {spriteError && (
                  <p className="pokemon-error" role="alert">
                    Could not load the sprite: {spriteError}
                  </p>
                )}
                {!isLoadingSprite && !spriteError && pokemonSprite && (
                  <img
                    className="pokemon-sprite"
                    src={pokemonSprite}
                    alt={`${selectedPokemon.name} sprite`}
                  />
                )}
                {!isLoadingSprite && !spriteError && !pokemonSprite && (
                  <p>Sprite unavailable for this Pokémon.</p>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* SECTION: bottoms section */}
      {/* 
      - Provides the version information of the lab. 
      */}
      <section className="bottoms-section">
        <p className="page-description">
          v0.03
        </p>
      </section>
    </>
  );
}

export default Overview