export const API_KEY = "6dc36a153b22a8122f6af5522377b578";
export const BASE_URL = "https://api.themoviedb.org/3";

export const POPULAR_MOVIES_URL = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;

export const READY_URL = `https://api.themoviedb.org/3/movie/popular?api_key=6dc36a153b22a8122f6af5522377b578&language=en-US&page=1`;

export const getMovieDetailsUrl = (id) =>
  `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`;

// Функция для получения фильмов с сортировкой, жанром и страницей
export const getMoviesUrl = (sortType = "popular", page = 1, genreId = null) => {
  let url = `${BASE_URL}/movie/${sortType}?api_key=${API_KEY}&language=en-US&page=${page}`;
  if (genreId) {
    url += `&with_genres=${genreId}`;
  }
  return url;
};

// Получение списка жанров
export const GENRES_URL = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=en-US`;