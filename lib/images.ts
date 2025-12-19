// lib/images.ts
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export function posterUrl(path: string | null, width: number = 500): string {
  if (!path) {
    return `https://via.placeholder.com/${width}x${width * 1.5}?text=No+Poster`;
  }
  return `${TMDB_IMAGE_BASE_URL}/w${width}${path}`;
}

export function backdropUrl(path: string | null, width: number = 1280): string {
  if (!path) {
    return `https://via.placeholder.com/${width}x${width * 0.5625}?text=No+Backdrop`;
  }
  return `${TMDB_IMAGE_BASE_URL}/w${width}${path}`;
}

