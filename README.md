# Movies

A simple “movie poster wall” app. It shows a grid of popular movie posters, and you can click any poster to see a details page with a big backdrop image, the poster, and the movie overview.

## What you can do in the app

- **Browse popular movies**: a poster wall (gallery) layout.
- **Open movie details**: click a poster to see more info and a backdrop image.
- **Use it on mobile**: the layout adapts to small screens (down to ~375px wide).

## How we built it (in plain English)

- **We created the app “shell”**: the basic page the browser loads.
- **We added the UI framework**: React is what renders the pages and updates the screen.
- **We added fast development tools**: Vite helps the app refresh instantly while you work.
- **We added navigation**: clicking a poster takes you to a detail page (like a mini website inside the app).
- **We connected to the movie database (TMDB)**:
  - The app asks TMDB for popular movies and for details about one movie.
  - We store the TMDB access token in a local environment file so it isn’t hard-coded into the app.
- **We fixed poster + backdrop images**: TMDB images need a specific URL format, so we built the correct image URLs.
- **We styled the poster wall**: spacing and layout were tuned to match a “tight poster grid” look and work on mobile.
- **We debugged and cleaned up**: fixed missing imports, routing setup, and ensured the main stylesheet loads.

## Setup (first time only)

### 1) Install the app’s packages

In the project folder, run:

```bash
npm install
```

### 2) Add your TMDB Read Access Token

Create a file named `.env.local` in the project root and add:

```bash
VITE_TMDB_TOKEN=YOUR_TMDB_V4_READ_ACCESS_TOKEN
```

Notes:
- **Keep this token private** (don’t share it publicly).
- If you change `.env.local`, you usually need to **restart the dev server** to reload it.

## Run the app

Start the development server:

```bash
npm run dev
```

Then open the “Local” link it prints (usually `http://localhost:5173/`).

## Troubleshooting

- **Blank screen / errors about routing**:
  - Make sure you ran `npm install`.
  - Make sure `react-router-dom` is installed (it is included in this project’s dependencies).

- **Movies load but images don’t show**:
  - Check your `.env.local` token is valid.
  - Open the browser’s developer tools → Network tab, and look for failed image requests to `image.tmdb.org`.

- **Movies don’t load (loading forever / error message)**:
  - Check your `.env.local` token is present and correct.
  - TMDB may reject requests if the token is missing/invalid.

## Project layout (high level)

- `pages/` — the main screens (movie list + movie detail)
- `components/` — reusable UI pieces (like a movie card)
- `src/lib/` — TMDB API client (fetching data)
- `lib/` — helper utilities (image URL helpers)
- `styles/` — global styling used by the app