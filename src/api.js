export const API_KEY = "6dc36a153b22a8122f6af5522377b578";
export const BASE_URL = "https://api.themoviedb.org/3";

export const POPULAR_MOVIES_URL = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;

export const READY_URL = `https://api.themoviedb.org/3/movie/popular?api_key=6dc36a153b22a8122f6af5522377b578&language=en-US&page=1`;

export const getMovieDetailsUrl = (id) =>
  `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`;

// Функция для получения фильмов с сортировкой и страницей
export const getMoviesUrl = (sortType = "popular", page = 1) => {
  return `${BASE_URL}/movie/${sortType}?api_key=${API_KEY}&language=en-US&page=${page}`;
};