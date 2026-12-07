function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  }
}

/* FUNCTION: Lambda handler for the API Gateway endpoint
- This function is called when the API Gateway receives a request to the /pokemon/{id} endpoint.
- It validates the ID, fetches data from the PokéAPI, and returns a JSON response.
*/
export async function handler(event) {
  const rawId = event.pathParameters?.id

  // API Gateway gives path parameters as strings, so validate before using the ID.
  if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) {
    return jsonResponse(400, {
      error: {
        code: 'INVALID_ID',
        message: 'Pokemon ID must be a positive whole number.',
      },
    })
  }

  const id = Number(rawId)
  if (!Number.isSafeInteger(id)) {
    return jsonResponse(400, {
      error: {
        code: 'INVALID_ID',
        message: 'Pokemon ID is too large.',
      },
    })
  }

  try {
    
    // The Lambda calls PokéAPI; the browser will call this Lambda instead.
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)

    if (response.status === 404) {
      return jsonResponse(404, {
        error: {
          code: 'NOT_FOUND',
          message: `No Pokemon found with ID ${id}.`,
        },
      })
    }

    if (!response.ok) {
      return jsonResponse(502, {
        error: {
          code: 'UPSTREAM_ERROR',
          message: 'The Pokemon API service returned an error.',
        },
      })
    }

    const pokemon = await response.json()

    // Return only the fields this app needs, not the entire PokéAPI response.
    return jsonResponse(200, {
      id: pokemon.id,
      name: pokemon.name,
      types: pokemon.types.map((entry) => entry.type.name),
      sprite: pokemon.sprites.front_default,
    })
  } catch {
    return jsonResponse(502, {
      error: {
        code: 'UPSTREAM_ERROR',
        message: 'Could not reach the Pokemon service.',
      },
    })
  }
}
