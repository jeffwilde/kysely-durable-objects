/**
 * Type definitions for Cloudflare Durable Object SQLite Storage API.
 *
 * These mirror the runtime types from `@cloudflare/workers-types` so that
 * this package can be used without a hard dependency on that package.
 * The shapes match that package's `SqlStorage` closely enough that
 * `ctx.storage.sql` is assignable here.
 */

export type SqlStorageValue = ArrayBuffer | string | number | null;

/** A cursor returned by `SqlStorage.exec()`. */
export interface SqlStorageCursor<T extends Record<string, SqlStorageValue>> {
  next(): IteratorResult<T, undefined>;
  toArray(): T[];
  one(): T;
  close(): void;
  raw<U extends SqlStorageValue[]>(): IterableIterator<U>;
  columnNames: string[];
  readonly rowsRead: number;
  readonly rowsWritten: number;
  [Symbol.iterator](): IterableIterator<T>;
}

/** The `ctx.storage.sql` interface on a Durable Object. */
export interface SqlStorage {
  exec<T extends Record<string, SqlStorageValue>>(
    query: string,
    ...bindings: any[]
  ): SqlStorageCursor<T>;
  readonly databaseSize: number;
}
