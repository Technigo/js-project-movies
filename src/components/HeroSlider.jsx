import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import { tmdbBackdropUrl, tmdbPosterUrl } from '../api/tmdbImages.js'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(Boolean(mq.matches))
    onChange()
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  return reduced
}

export function HeroSlider({ movies }) {
  const items = useMemo(() => {
    return Array.isArray(movies)
      ? movies
          .filter((m) => m?.id && (m?.backdrop_path || m?.poster_path))
          .slice(0, 8)
      : []
  }, [movies])

  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const pausedRef = useRef(false)

  useEffect(() => {
    setIndex(0)
  }, [items.length])

  useEffect(() => {
    if (reducedMotion) return
    if (items.length < 2) return

    function onVisibilityChange() {
      pausedRef.current = document.hidden
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    const id = window.setInterval(() => {
      if (pausedRef.current) return
      setIndex((i) => (i + 1) % items.length)
    }, 6500)

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.clearInterval(id)
    }
  }, [items.length, reducedMotion])

  const current = items[index]
  const backdrop = current?.backdrop_path ? tmdbBackdropUrl(current.backdrop_path, 'w1280') : null
  const poster = current?.poster_path ? tmdbPosterUrl(current.poster_path, 'w342') : null
  const title = current?.title || 'Popular movies'
  const year = current?.release_date ? current.release_date.slice(0, 4) : null

  return (
    <section
      className="heroSlider"
      aria-label="Featured popular movies"
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
    >
      <div className="heroSlider__bg" aria-hidden="true">
        {backdrop ? <img src={backdrop} alt="" decoding="async" loading="eager" /> : null}
        <div className="heroSlider__overlay" />
      </div>

      <div className="heroSlider__content">
        <div className="container heroSlider__inner">
          <div className="heroSlider__left">
            <p className="heroSlider__kicker">Popular</p>
            <h1 className="heroSlider__headline">
              ENJOY
              <br />
              COOL
              <br />
              MOVIES
            </h1>

            <p className="heroSlider__sub">
              {current ? (
                <>
                  <strong className="heroSlider__movieTitle">{title}</strong>
                  {year ? <span className="muted"> · {year}</span> : null}
                </>
              ) : (
                <span className="muted">Loading popular movies…</span>
              )}
            </p>

            {current ? (
              <div className="heroSlider__actions">
                <Link className="btn btn--cta" to={`/movie/${current.id}`}>
                  View details
                </Link>
                <a className="btn btn--ghost" href="#results">
                  Browse list
                </a>
              </div>
            ) : null}
          </div>

          <div className="heroSlider__right" aria-hidden="true">
            {poster ? <img className="heroSlider__poster" src={poster} alt="" width="342" height="513" /> : null}
          </div>
        </div>

        {items.length > 1 ? (
          <div className="container heroSlider__controls">
            <button
              type="button"
              className="iconBtn iconBtn--chip"
              onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous featured movie"
            >
              ‹
            </button>
            <div className="heroSlider__dots" role="group" aria-label="Featured movies">
              {items.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  className={`dot ${i === index ? 'dot--active' : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${m.title}`}
                  aria-current={i === index ? 'true' : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              className="iconBtn iconBtn--chip"
              onClick={() => setIndex((i) => (i + 1) % items.length)}
              aria-label="Next featured movie"
            >
              ›
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}


