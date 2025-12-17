import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { getPopularMovies, searchMovies } from '../api/tmdb.js'
import { HeroSlider } from '../components/HeroSlider.jsx'
import { MovieCard } from '../components/MovieCard.jsx'
import { Pagination } from '../components/Pagination.jsx'
import { ErrorState, LoadingState } from '../components/Status.jsx'

const MAX_PAGES = 500 // TMDB hard limit

export function MovieList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const page = Math.max(1, Number(searchParams.get('page') || 1))

  const [state, setState] = useState({
    status: 'idle',
    data: null,
    error: null,
  })

  const title = query ? `Search results for “${query}”` : 'Popular movies'

  const fetchFn = useMemo(() => {
    if (query) return () => searchMovies({ query, page })
    return () => getPopularMovies({ page })
  }, [query, page])

  const load = useCallback(() => {
    let cancelled = false
    setState({ status: 'loading', data: null, error: null })

    fetchFn()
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
  }, [fetchFn])

  useEffect(() => {
    return load()
  }, [load])

  useEffect(() => {
    document.title = query ? `Movies — ${query}` : 'Movies — Popular'
  }, [query])

  function onPageChange(nextPage) {
    const next = new URLSearchParams(searchParams)
    next.set('page', String(nextPage))
    setSearchParams(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const movies = state.data?.results ?? []
  const totalPages = Math.min(MAX_PAGES, Number(state.data?.total_pages || 1))

  return (
    <>
      {!query ? <HeroSlider movies={movies} /> : null}

      <section className="container" id="results">
        <div className="sectionHeader">
          <h2 className="sectionHeader__title">{title}</h2>
          {query ? (
            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => setSearchParams({ page: '1' })}
            >
              Clear search
            </button>
          ) : null}
        </div>

        {state.status === 'loading' ? <LoadingState label="Loading movies…" /> : null}
        {state.status === 'error' ? (
          <ErrorState message={state.error?.message || 'Please try again.'} onRetry={load} />
        ) : null}

        {state.status === 'success' ? (
          <>
            {movies.length ? (
              <div className="grid" role="list" aria-label="Movie results">
                {movies.map((movie) => (
                  <div role="listitem" key={movie.id}>
                    <MovieCard movie={movie} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty" role="status">
                No movies found.
              </p>
            )}

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={onPageChange}
              disabled={state.status !== 'success'}
            />
          </>
        ) : null}
      </section>
    </>
  )
}


