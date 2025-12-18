import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { getMovieDetails } from '../api/tmdb.js'
import { tmdbBackdropUrl, tmdbPosterUrl } from '../api/tmdbImages.js'
import { ErrorState, LoadingState } from '../components/Status.jsx'

function formatRuntime(minutes) {
  if (!minutes || minutes < 1) return null
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h && m) return `${h}h ${m}m`
  if (h) return `${h}h`
  return `${m}m`
}

function formatDate(iso) {
  if (!iso) return null
  try {
    return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(
      new Date(iso)
    )
  } catch {
    return iso
  }
}

export function MovieDetails() {
  const { movieId } = useParams()

  const [state, setState] = useState({
    status: 'idle',
    data: null,
    error: null,
  })

  const load = useCallback(() => {
    let cancelled = false
    setState({ status: 'loading', data: null, error: null })

    getMovieDetails(movieId)
      .then((data) => {
        if (cancelled) return
        setState({ status: 'success', data, error: null })
      })
      .catch((err) => {
        if (cancelled) return
        setState({ status: 'error', data: null, error: err })
      })

    return () => {
      cancelled = true
    }
  }, [movieId])

  useEffect(() => {
    return load()
  }, [load])

  useEffect(() => {
    if (state.data?.title) document.title = `Movies — ${state.data.title}`
    return () => {
      document.title = 'Movies'
    }
  }, [state.data?.title])

  if (state.status === 'loading') return <LoadingState label="Loading details…" />
  if (state.status === 'error')
    return (
      <ErrorState
        message={state.error?.message || 'Please try again.'}
        onRetry={load}
      />
    )

  if (state.status !== 'success' || !state.data) return null

  const movie = state.data
  const title = movie.title || 'Untitled'
  const poster = tmdbPosterUrl(movie.poster_path, 'w500')
  const backdrop = tmdbBackdropUrl(movie.backdrop_path, 'w1280')
  const runtime = formatRuntime(movie.runtime)
  const release = formatDate(movie.release_date)
  const genres = Array.isArray(movie.genres) ? movie.genres.map((g) => g.name).filter(Boolean) : []
  const cast =
    movie?.credits?.cast?.slice(0, 8)?.map((c) => ({ id: c.id, name: c.name, character: c.character })) ??
    []

  return (
    <section className="details">
      <div className="details__backdrop" aria-hidden="true">
        {backdrop ? <img src={backdrop} alt="" loading="lazy" decoding="async" /> : null}
        <div className="details__shade" />
      </div>

      <div className="container details__content">
        <Link className="btn btn--ghost details__back" to="/">
          ← Back to list
        </Link>

        <div className="details__grid">
          <div className="details__poster">
            {poster ? (
              <img
                className="poster"
                src={poster}
                alt={`${title} poster`}
                loading="eager"
                decoding="async"
                width="500"
                height="750"
                sizes="(max-width: 900px) 60vw, 320px"
              />
            ) : (
              <div className="poster poster--placeholder" role="img" aria-label={`No poster available for ${title}`}>
                <span className="card__placeholderText">No poster</span>
              </div>
            )}
          </div>

          <div className="details__info">
            <h1 className="details__title">{title}</h1>

            <ul className="details__meta" aria-label="Movie info">
              {release ? (
                <li>
                  <span className="muted">Release</span>
                  <span>{release}</span>
                </li>
              ) : null}
              {runtime ? (
                <li>
                  <span className="muted">Runtime</span>
                  <span>{runtime}</span>
                </li>
              ) : null}
              {typeof movie.vote_average === 'number' ? (
                <li>
                  <span className="muted">Rating</span>
                  <span>★ {movie.vote_average.toFixed(1)} / 10</span>
                </li>
              ) : null}
            </ul>

            {genres.length ? (
              <div className="details__chips" aria-label="Genres">
                {genres.map((g) => (
                  <span className="chip chip--solid" key={g}>
                    {g}
                  </span>
                ))}
              </div>
            ) : null}

            {movie.overview ? (
              <div className="details__overview">
                <h2 className="details__subtitle">Overview</h2>
                <p>{movie.overview}</p>
              </div>
            ) : null}

            {cast.length ? (
              <div className="details__cast">
                <h2 className="details__subtitle">Top cast</h2>
                <ul className="cast" aria-label="Top cast">
                  {cast.map((c) => (
                    <li className="cast__item" key={c.id}>
                      <span className="cast__name">{c.name}</span>
                      {c.character ? <span className="cast__role muted">as {c.character}</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}


