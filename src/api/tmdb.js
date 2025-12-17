const TMDB_BASE_URL = 'https://api.themoviedb.org/3'

// Prefer env vars when available (Vite exposes only variables prefixed with VITE_)
// Fallbacks are included so the project runs for this assignment without extra setup.
const TMDB_API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || '592ee17743529dac326f295339ef0db0'

const TMDB_READ_TOKEN =
  import.meta.env.VITE_TMDB_TOKEN ||
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1OTJlZTE3NzQzNTI5ZGFjMzI2ZjI5NTMzOWVmMGRiMCIsIm5iZiI6MTc2NTk2Mjg3NC4xMDcsInN1YiI6IjY5NDI3NDdhMmJmYTk2YWJlYjRlM2U4MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.0oO-sropS5S70gIadHUrNrhjTd5cbCWfxZFktNcS7yo'

function toQueryString(params = {}) {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue
    searchParams.set(key, String(value))
  }
  return searchParams.toString()
}

export async function tmdbFetch(path, params = {}) {
  const qs = toQueryString({
    ...params,
    // Including api_key keeps compatibility if Authorization is stripped by some environments.
    api_key: TMDB_API_KEY,
  })

  const url = `${TMDB_BASE_URL}${path}${qs ? `?${qs}` : ''}`
  const res = await fetch(url, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${TMDB_READ_TOKEN}`,
    },
  })

  if (!res.ok) {
    let message = `TMDB request failed (${res.status})`
    try {
      const data = await res.json()
      if (data?.status_message) message = data.status_message
    } catch {
      // ignore
    }
    throw new Error(message)
  }

  return await res.json()
}

export function getPopularMovies({ page = 1 } = {}) {
  return tmdbFetch('/movie/popular', { page, language: 'en-US' })
}

export function searchMovies({ query, page = 1 } = {}) {
  return tmdbFetch('/search/movie', {
    query,
    page,
    language: 'en-US',
    include_adult: false,
  })
}

export function getMovieDetails(movieId) {
  return tmdbFetch(`/movie/${movieId}`, {
    language: 'en-US',
    append_to_response: 'credits',
  })
}


