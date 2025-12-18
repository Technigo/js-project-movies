# Movies

A small, responsive movie browser built with **React + Vite**.

## Features

- **Two pages** via React Router:
  - **Movie list** (`/`): popular movies + search + pagination
  - **Movie details** (`/movie/:movieId`): poster, metadata, overview, top cast
- **Responsive UI**: designed to look good from **320px → 1600px+**
- **Accessibility-minded**: landmarks, skip link, focus styles, semantic markup, image `alt`, and high contrast

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173/`.

## TMDB API

This project uses TMDB’s API. By default, the assignment credentials are included as a **fallback** so it runs without extra setup.

If you prefer environment variables, set:

- `VITE_TMDB_API_KEY`
- `VITE_TMDB_TOKEN`

Vite exposes only variables prefixed with `VITE_`.
