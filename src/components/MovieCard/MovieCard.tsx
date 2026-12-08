import { buildPosterUrl } from "../../api/tmdb";
import { getRatingTier } from "../../lib/ratingTier";
import type { LayoutMode, Movie } from "../../types/movie";
import styles from "./MovieCard.module.css";

interface MovieCardProps {
  movie: Movie;
  layout: LayoutMode;
}

export default function MovieCard({ movie, layout }: MovieCardProps) {
  // Tier only changes size in the mosaic layout; the grid keeps every card equal.
  const tier = layout === "mosaic" ? getRatingTier(movie.rating) : "standard";
  const ratingLabel = movie.rating > 0 ? movie.rating.toFixed(1) : "NR";
  const posterSize = tier === "featured" ? "w500" : "w342";

  return (
    <li className={styles.card} data-tier={tier} tabIndex={0}>
      {movie.posterPath ? (
        <img
          className={styles.poster}
          src={buildPosterUrl(movie.posterPath, posterSize)}
          alt={`Poster for ${movie.title}`}
          loading="lazy"
        />
      ) : (
        <div className={styles.posterFallback}>No poster</div>
      )}

      <span className={styles.rating} aria-label={`Rating ${ratingLabel} out of 10`}>
        ★ {ratingLabel}
      </span>

      <div className={styles.details}>
        <h2 className={styles.title}>{movie.title}</h2>
        {movie.releaseYear && <p className={styles.year}>{movie.releaseYear}</p>}
        {movie.overview && <p className={styles.overview}>{movie.overview}</p>}
      </div>
    </li>
  );
}
