// src/lib/tmdb.ts
import { tmdbFetch } from "./tmdbClient";

export type MovieSummary = {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
};

export type MoviesListResponse = {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
};

export type MovieDetails = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  runtime: number | null;
  vote_average: number;
  genres: { id: number; name: string }[];
};

export function getNowPlaying(page = 1) {
  return tmdbFetch<MoviesListResponse>("/movie/now_playing", {
    query: { page, language: "en-US", region: "US" },
  });
}

export function getPopular(page = 1) {
  return tmdbFetch<MoviesListResponse>("/movie/popular", {
    query: { page, language: "en-US" },
  });
}

export function getMovieDetails(id: string | number) {
  return tmdbFetch<MovieDetails>(`/movie/${id}`, {
    query: { language: "en-US" },
  });
}

export type TMDBConfiguration = {
  images: {
    base_url: string;
    secure_base_url: string;
    backdrop_sizes: string[];
    logo_sizes: string[];
    poster_sizes: string[];
    profile_sizes: string[];
    still_sizes: string[];
  };
  change_keys: string[];
};

export function getConfiguration() {
  return tmdbFetch<TMDBConfiguration>("/configuration");
}
