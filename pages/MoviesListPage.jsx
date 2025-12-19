import { useEffect, useState } from "react";
import { getPopular } from "../src/lib/tmdb";
import { TMDBError } from "../src/lib/tmdbClient";
import MovieCard from "../components/MovieCard";

export default function MoviesListPage() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  async function load(p = 1, mode = "replace") {
    const controller = new AbortController();
    try {
      mode === "append" ? setLoadingMore(true) : setLoading(true);
      setError(null);

      const data = await getPopular(p);
      setTotalPages(data.total_pages || 1);

      if (mode === "append") setMovies((prev) => [...prev, ...data.results]);
      else setMovies(data.results);

      setPage(p);
    } catch (e) {
      if (e instanceof TMDBError) setError(e.message);
      else setError("Failed to fetch movies.");
    } finally {
      mode === "append" ? setLoadingMore(false) : setLoading(false);
    }

    return () => controller.abort();
  }

  useEffect(() => {
    load(1, "replace");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section aria-labelledby="movies-title">
      <h1 id="movies-title" className="srOnly">
        Popular Movies
      </h1>

      {loading && <p className="status">Loading…</p>}

      {error && (
        <div className="status" role="alert">
          <p>{error}</p>
          <button className="btn" onClick={() => load(1, "replace")}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="movieGrid">
            {movies.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>

          <div className="loadMoreWrap">
            <button
              className="btn"
              onClick={() => load(page + 1, "append")}
              disabled={loadingMore || page >= totalPages}
            >
              {page >= totalPages ? "No more movies" : loadingMore ? "Loading…" : "Load more"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
