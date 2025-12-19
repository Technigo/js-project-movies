import { Link } from "react-router-dom";
import { posterUrl } from "../lib/images";

export default function MovieCard({ movie }) {
  const src = posterUrl(movie.poster_path, 500);

  return (
    <article className="movieCard">
      <Link
        className="posterLink"
        to={`/movie/${movie.id}`}
        aria-label={`Open details for ${movie.title}`}
      >
        {src ? (
          <img
            className="poster"
            src={src}
            alt={`Poster for ${movie.title}`}
            loading="lazy"
            width="500"
            height="750"
          />
        ) : (
          <div className="posterFallback" aria-label={`No poster for ${movie.title}`}>
            <span>{movie.title}</span>
          </div>
        )}
      </Link>
    </article>
  );
}
