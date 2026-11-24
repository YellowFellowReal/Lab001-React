/* ==============================
FUNCTION: API-Get-Pokemon

API CONTRACT
- Request: GET /pokemon/{id}
- Success: PokemonResponse
- Failure: ApiErrorResponse
====================================*/

// A URL path parameter arrives as text, so the Lambda validates and parses it.
export interface GetPokemonRequest {
  id: string | undefined
}

// Return only the Pokemon fields the UI needs.
export interface PokemonResponse {
  id: number
  name: string
  types: string[]
  sprite: string | null
}

// Keep error responses consistent so the UI can show a useful message.
export interface ApiErrorResponse {
  error: {
    code: 'INVALID_ID' | 'NOT_FOUND' | 'UPSTREAM_ERROR'
    message: string
  }
}
