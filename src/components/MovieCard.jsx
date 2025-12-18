import { Link } from 'react-router-dom'
import { tmdbPosterUrl } from '../api/tmdbImages.js'

export function MovieCard({ movie }) {
  const title = movie?.title || movie?.name || 'Untitled'
  const year = movie?.release_date ? movie.release_date.slice(0, 4) : null
  const poster = tmdbPosterUrl(movie?.poster_path, 'w342')

  return (
    <article className="card">
      <Link className="card__link" to={`/movie/${movie.id}`} aria-label={title}>
        <div className="card__media">
          {poster ? (
            <img
              className="card__img"
              src={poster}
              alt={`${title} poster`}
              loading="lazy"
              decoding="async"
              width="342"
              height="513"
              sizes="(max-width: 600px) 45vw, (max-width: 1024px) 30vw, 230px"
            />
          ) : (
            <div
              className="card__img card__img--placeholder"
              role="img"
              aria-label={`No poster available for ${title}`}
            >
              <span className="card__placeholderText">No poster</span>
            </div>
          )}

          <div className="card__overlay" aria-hidden="true" />
          <div className="card__body">
            <h2 className="card__title">{title}</h2>
            <p className="card__meta">
              {year ? <span className="card__year">{year}</span> : <span className="muted">—</span>}
              {typeof movie?.vote_average === 'number' ? (
                <span className="chip" aria-label={`Rating ${movie.vote_average.toFixed(1)} out of 10`}>
                  ★ {movie.vote_average.toFixed(1)}
                </span>
              ) : null}
            </p>
          </div>
        </div>
      </Link>
    </article>
  )
}


