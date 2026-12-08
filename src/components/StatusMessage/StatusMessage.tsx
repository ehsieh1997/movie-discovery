import type { FetchStatus } from "../../types/movie";
import styles from "./StatusMessage.module.css";

interface StatusMessageProps {
  status: FetchStatus;
  error: string | null;
  isEmpty: boolean;
}

export default function StatusMessage({ status, error, isEmpty }: StatusMessageProps) {
  if (status === "loading") {
    return <p className={styles.message} role="status">Loading movies…</p>;
  }
  if (status === "error") {
    return (
      <p className={styles.message} role="alert">
        Couldn’t load movies. {error} Check your connection and try again.
      </p>
    );
  }
  if (isEmpty) {
    return <p className={styles.message}>No movies match these filters. Try another genre.</p>;
  }
  return null;
}
