import {
  GENRE_OPTIONS,
  LAYOUT_OPTIONS,
  SORT_OPTIONS,
} from "../../config/options";
import type { DiscoverParams, LayoutMode, SortBy } from "../../types/movie";
import styles from "./Controls.module.css";

interface ControlsProps {
  params: DiscoverParams;
  layout: LayoutMode;
  onParamsChange: (changes: Partial<DiscoverParams>) => void;
  onLayoutChange: (layout: LayoutMode) => void;
}

// `<select>` values are strings, so the "no genre" option uses an empty string.
const NO_GENRE_VALUE = "";

export default function Controls({
  params,
  layout,
  onParamsChange,
  onLayoutChange,
}: ControlsProps) {
  return (
    <div className={styles.controls}>
      <label className={styles.field}>
        <span>Genre</span>
        <select
          value={params.genreId === null ? NO_GENRE_VALUE : params.genreId}
          onChange={(event) =>
            onParamsChange({
              genreId:
                event.target.value === NO_GENRE_VALUE
                  ? null
                  : Number(event.target.value),
            })
          }
        >
          {GENRE_OPTIONS.map((genre) => (
            <option key={genre.label} value={genre.id ?? NO_GENRE_VALUE}>
              {genre.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Sort by</span>
        <select
          value={params.sortBy}
          onChange={(event) =>
            onParamsChange({ sortBy: event.target.value as SortBy })
          }
        >
          {SORT_OPTIONS.map((sort) => (
            <option key={sort.value} value={sort.value}>
              {sort.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Layout</span>
        <select
          value={layout}
          onChange={(event) => onLayoutChange(event.target.value as LayoutMode)}
        >
          {LAYOUT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
