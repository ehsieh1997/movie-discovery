/** Raw movie shape returned by TMDB's /discover/movie (only the fields we use). */
export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date?: string;
  vote_average: number;
  vote_count: number;
}

export interface TmdbDiscoverResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
}

/** App-level movie shape. The UI never touches the raw TMDB fields. */
export interface Movie {
  id: number;
  title: string;
  overview: string;
  posterPath: string | null;
  releaseYear: string | null;
  rating: number;
}

/** TMDB `sort_by` values we expose in the UI (subset of the documented enum). */
export type SortBy =
  | "popularity.desc"
  | "vote_average.desc"
  | "primary_release_date.desc"
  | "title.asc";

export interface DiscoverParams {
  /** TMDB genre id; null means "no genre filter". */
  genreId: number | null;
  sortBy: SortBy;
}

export type LayoutMode = "grid" | "mosaic";

export type FetchStatus = "loading" | "success" | "error";
