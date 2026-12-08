import { useState } from "react";
import Controls from "./components/Controls/Controls";
import MovieGrid from "./components/MovieGrid/MovieGrid";
import StatusMessage from "./components/StatusMessage/StatusMessage";
import { DEFAULT_LAYOUT, DEFAULT_PARAMS } from "./config/options";
import { useMovies } from "./hooks/useMovies";
import type { DiscoverParams, LayoutMode } from "./types/movie";
import styles from "./App.module.css";

export default function App() {
  const [params, setParams] = useState<DiscoverParams>(DEFAULT_PARAMS);
  const [layout, setLayout] = useState<LayoutMode>(DEFAULT_LAYOUT);
  const { movies, status, error } = useMovies(params);

  const updateParams = (changes: Partial<DiscoverParams>) =>
    setParams((current) => ({ ...current, ...changes }));

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Movie Discovery</h1>
        <Controls
          params={params}
          layout={layout}
          onParamsChange={updateParams}
          onLayoutChange={setLayout}
        />
      </header>

      <main>
        {status === "success" && movies.length > 0 ? (
          <MovieGrid movies={movies} layout={layout} />
        ) : (
          <StatusMessage
            status={status}
            error={error}
            isEmpty={status === "success" && movies.length === 0}
          />
        )}
      </main>
    </div>
  );
}
