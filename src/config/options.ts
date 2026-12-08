import type { DiscoverParams, LayoutMode, SortBy } from "../types/movie";

export interface GenreOption {
  id: number | null;
  label: string;
}

export interface SortOption {
  value: SortBy;
  label: string;
  /**
   * Sorting by vote_average alone surfaces obscure titles with a handful of
   * perfect votes, so such sorts also require a minimum vote count.
   */
  minVoteCount?: number;
}

export interface LayoutOption {
  value: LayoutMode;
  label: string;
}

// Genre ids come from TMDB's /genre/movie/list. Hardcoded and Translated to avoid additional requests to an endpoint that will likely return the same information every time.
export const GENRE_OPTIONS: GenreOption[] = [
  { id: null, label: "All genres" },
  { id: 28, label: "Action" },
  { id: 12, label: "Adventure" },
  { id: 16, label: "Animation" },
  { id: 35, label: "Comedy" },
  { id: 80, label: "Crime" },
  { id: 18, label: "Drama" },
  { id: 99, label: "Documentary" },
  { id: 10751, label: "Family" },
  { id: 14, label: "Fantasy" },
  { id: 36, label: "History" },
  { id: 27, label: "Horror" },
  { id: 10402, label: "Music" },
  { id: 9648, label: "Mystery" },
  { id: 10749, label: "Romance" },
  { id: 878, label: "Science Fiction" },
  { id: 53, label: "Thriller" },
  { id: 10770, label: "TV Movie" },
  { id: 10752, label: "War" },
  { id: 37, label: "Western" },
];

export const SORT_OPTIONS: SortOption[] = [
  { value: "popularity.desc", label: "Most popular" },
  { value: "vote_average.desc", label: "Highest rated", minVoteCount: 500 },
  { value: "primary_release_date.desc", label: "Newest first" },
  { value: "title.asc", label: "Title A–Z" },
];

export const LAYOUT_OPTIONS: LayoutOption[] = [
  { value: "grid", label: "Uniform grid" },
  { value: "mosaic", label: "Rating mosaic" },
];

export const DEFAULT_PARAMS: DiscoverParams = {
  genreId: 878, // Science Fiction
  sortBy: "popularity.desc",
};

export const DEFAULT_LAYOUT: LayoutMode = "grid";
