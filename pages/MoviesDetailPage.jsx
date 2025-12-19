import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../src/lib/tmdb";
import { backdropUrl, posterUrl } from "../lib/images";
import { TMDBError } from "../src/lib/tmdbClient";

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (e) {
        if (controller.signal.aborted) return;
        if (e instanceof TMDBError) setError(e.message);
        else setError("Failed to fetch movie details.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="status">Loading…</p>;
  if (error) {
    return (
      <div className="status" role="alert">
        <p>{error}</p>
        <Link className="btnLink" to="/">Back</Link>
      </div>
    );
  }

  const hero = movie.backdrop_path ? backdropUrl(movie.backdrop_path, 1280) : null;
  const poster = movie.poster_path ? posterUrl(movie.poster_path, 500) : null;

  return (
    <article className="detail">
      <Link className="btnLink" to="/">← Back</Link>

      {hero && (
        <img
          className="detailHero"
          src={hero}
          alt={`Backdrop for ${movie.title}`}
          loading="lazy"
        />
      )}

      <div className="detailBody">
        <div className="detailPosterWrap">
          {poster ? (
            <img
              className="detailPoster"
              src={poster}
              alt={`Poster for ${movie.title}`}
              width="500"
              height="750"
            />
          ) : (
            <div className="detailPosterFallback">No poster</div>
          )}
        </div>

        <div className="detailText">
          <h1 className="detailTitle">{movie.title}</h1>

          <p className="detailMeta">
            {movie.release_date?.slice(0, 4) || "—"} •{" "}
            {movie.runtime ? `${movie.runtime} min` : "Runtime —"} •{" "}
            ⭐ {movie.vote_average?.toFixed?.(1) ?? movie.vote_average}
          </p>

          {movie.genres?.length ? (
            <ul className="chips" aria-label="Genres">
              {movie.genres.map((g) => (
                <li key={g.id} className="chip">{g.name}</li>
              ))}
            </ul>
          ) : null}

          <h2 className="detailSub">Overview</h2>
          <p className="detailOverview">{movie.overview || "No overview available."}</p>
        </div>
      </div>
    </article>
  );
}
