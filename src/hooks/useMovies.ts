import { useEffect, useState } from "react";
import { fetchMovies } from "../api/tmdb";
import type { DiscoverParams, FetchStatus, Movie } from "../types/movie";

interface UseMoviesResult {
  movies: Movie[];
  status: FetchStatus;
  error: string | null;
}

/** Fetches movies whenever params change, cancelling any in-flight request. */
export function useMovies(params: DiscoverParams): UseMoviesResult {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<FetchStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  const { genreId, sortBy } = params;

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setError(null);

    fetchMovies({ genreId, sortBy }, controller.signal)
      .then((result) => {
        setMovies(result);
        setStatus("success");
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return; // superseded by a newer request
        setError(err instanceof Error ? err.message : "Something went wrong.");
        setStatus("error");
      });

    return () => controller.abort();
  }, [genreId, sortBy]);

  return { movies, status, error };
}
