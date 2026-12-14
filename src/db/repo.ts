/** Storage-agnostic repository. Native uses SQLite (index.ts); web uses key-value storage (index.web.ts). */
export interface Repo<T extends { id: string }> {
  all(): T[];
  get(id: string): T | undefined;
  upsert(row: T): void;
  remove(id: string): void;
  clear(): void;
}
export interface Doc { id: string; kind: string; payload: string; at: number }
