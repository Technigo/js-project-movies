// src/lib/tmdbClient.ts
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN as string | undefined;

export class TMDBError extends Error {
  status: number;
  url: string;
  info?: unknown;

  constructor(message: string, status: number, url: string, info?: unknown) {
    super(message);
    this.name = "TMDBError";
    this.status = status;
    this.url = url;
    this.info = info;
  }
}

function buildUrl(path: string, query?: Record<string, string | number | boolean | undefined>) {
  const url = new URL(path.startsWith("/") ? `${TMDB_BASE_URL}${path}` : `${TMDB_BASE_URL}/${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined) continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

export async function tmdbFetch<T>(
  path: string,
  options?: {
    query?: Record<string, string | number | boolean | undefined>;
    signal?: AbortSignal;
  }
): Promise<T> {
  if (!TMDB_TOKEN) {
    throw new Error("Missing VITE_TMDB_TOKEN. Add it to .env.local and restart the dev server.");
  }

  const url = buildUrl(path, options?.query);

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${TMDB_TOKEN}`,
    },
    signal: options?.signal,
  });

  // Try to parse JSON even on errors (TMDB returns useful error JSON)
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // ignore JSON parse errors
  }

  if (!res.ok) {
    const message =
      typeof data === "object" && data && "status_message" in data
        ? String((data as any).status_message)
        : `TMDB request failed (${res.status})`;

    throw new TMDBError(message, res.status, url, data);
  }

  return data as T;
}
