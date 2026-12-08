import { SORT_OPTIONS } from "../config/options";
import type {
  DiscoverParams,
  Movie,
  TmdbDiscoverResponse,
  TmdbMovie,
} from "../types/movie";

const API_BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export type PosterSize = "w342" | "w500";

/** Formats a Date as YYYY-MM-DD, the format TMDB expects for date filters. */
function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Builds the /discover/movie URL for the given params.
 */
export function buildDiscoverUrl(
  params: DiscoverParams,
  apiKey: string,
  today: Date = new Date(),
): string {
  const query = new URLSearchParams({
    api_key: apiKey,
    language: "en-US",
    page: "1",
    include_adult: "false",
    sort_by: params.sortBy,
    // Without an upper bound, "newest first" is dominated by unreleased titles with no posters.
    "primary_release_date.lte": toIsoDate(today),
  });

  if (params.genreId !== null) {
    query.set("with_genres", String(params.genreId));
  }

  const minVoteCount = SORT_OPTIONS.find(
    (option) => option.value === params.sortBy,
  )?.minVoteCount;
  if (minVoteCount !== undefined) {
    query.set("vote_count.gte", String(minVoteCount));
  }

  return `${API_BASE_URL}/discover/movie?${query.toString()}`;
}

export function buildPosterUrl(
  posterPath: string,
  size: PosterSize = "w342",
): string {
  return `${IMAGE_BASE_URL}/${size}${posterPath}`;
}

function toMovie(raw: TmdbMovie): Movie {
  return {
    id: raw.id,
    title: raw.title,
    overview: raw.overview,
    posterPath: raw.poster_path,
    releaseYear: raw.release_date ? raw.release_date.slice(0, 4) : null,
    rating: raw.vote_average,
  };
}

export async function fetchMovies(
  params: DiscoverParams,
  signal?: AbortSignal,
): Promise<Movie[]> {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_TMDB_API_KEY");
  }

  const response = await fetch(buildDiscoverUrl(params, apiKey), { signal });
  if (!response.ok) {
    throw new Error(`TMDB request failed (HTTP ${response.status}).`);
  }

  const data: TmdbDiscoverResponse = await response.json();
  return data.results.map(toMovie);
}
