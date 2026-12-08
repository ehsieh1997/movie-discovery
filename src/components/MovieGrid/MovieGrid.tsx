import type { LayoutMode, Movie } from "../../types/movie";
import MovieCard from "../MovieCard/MovieCard";
import styles from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  layout: LayoutMode;
}

export default function MovieGrid({ movies, layout }: MovieGridProps) {
  return (
    <ul className={`${styles.grid} ${styles[layout]}`}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} layout={layout} />
      ))}
    </ul>
  );
}
