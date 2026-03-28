import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { getMovieDetails, getPosterUrl } from '../api/tmdb'
import './MovieDetails.css'

export default function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function run() {
      if (!id) return
      setIsLoading(true)
      setError('')
      try {
        const data = await getMovieDetails(id, { language: 'en-US' })
        if (cancelled) return
        setMovie(data)
      } catch (e) {
        if (cancelled) return
        setError(e instanceof Error ? e.message : 'Failed to load movie details')
        setMovie(null)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [id])

  // Lock background scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') navigate(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  const posterUrl = movie?.poster_path ? getPosterUrl(movie.poster_path, 'w500') : ''
  const bgUrl = movie?.poster_path ? getPosterUrl(movie.poster_path, 'w1280') : ''

  return (
    <div className="movie-modal-overlay" onClick={() => navigate(-1)}>
      <div className="movie-modal" onClick={(e) => e.stopPropagation()}>
        {bgUrl && (
          <div className="movie-modal__bg" style={{ backgroundImage: `url(${bgUrl})` }} />
        )}
        <div className="movie-modal__scrim" />

        <button className="movie-modal__close" type="button" onClick={() => navigate(-1)}>
          ✕
        </button>

        <div className="movie-modal__body">
          {isLoading && <p className="movie-modal__status">Loading…</p>}
          {error && <p className="movie-modal__error">{error}</p>}

          {!isLoading && !error && movie && (
            <div className="movie-modal__content">
              {posterUrl && (
                <img className="movie-modal__poster" src={posterUrl} alt={movie.title} />
              )}

              <div className="movie-modal__meta">
                <h2 className="movie-modal__title">{movie.title}</h2>
                {movie.tagline && <p className="movie-modal__tagline">{movie.tagline}</p>}

                <div className="movie-modal__facts">
                  <span>
                    <strong>Release:</strong> {movie.release_date || '—'}
                  </span>
                  <span>
                    <strong>Rating:</strong> {movie.vote_average?.toFixed?.(1) ?? movie.vote_average ?? '—'}
                  </span>
                  <span>
                    <strong>Runtime:</strong> {movie.runtime ? `${movie.runtime} min` : '—'}
                  </span>
                </div>

                {movie.genres?.length ? (
                  <div className="movie-modal__genres">
                    {movie.genres.map((g) => (
                      <span key={g.id} className="movie-modal__genre">
                        {g.name}
                      </span>
                    ))}
                  </div>
                ) : null}

                {movie.overview && <p className="movie-modal__overview">{movie.overview}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
