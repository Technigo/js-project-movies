const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/'

export function tmdbPosterUrl(path, size = 'w342') {
  if (!path) return null
  return `${TMDB_IMAGE_BASE}${size}${path}`
}

export function tmdbBackdropUrl(path, size = 'w780') {
  if (!path) return null
  return `${TMDB_IMAGE_BASE}${size}${path}`
}


