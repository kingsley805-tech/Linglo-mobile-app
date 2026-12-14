import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import type { SQLiteColumn, SQLiteTable } from 'drizzle-orm/sqlite-core';
import { openDatabaseSync } from 'expo-sqlite';
import type { ChatMessage, SavedWord, SRSCard } from '@/types';
import type { Doc, Repo } from './repo';
import * as s from './schema';

// The app's first name: renaming this would lose everyone's saved data.
const sqlite = openDatabaseSync('langify.db');
const version = sqlite.getFirstSync<{ user_version: number }>('PRAGMA user_version')?.user_version ?? 0;
for (let i = version; i < s.migrations.length; i++) {
  sqlite.withTransactionSync(() => {
    sqlite.execSync(s.migrations[i]);
    sqlite.execSync(`PRAGMA user_version = ${i + 1}`);
  });
}
const db = drizzle(sqlite);

function sqliteRepo<T extends { id: string }>(table: SQLiteTable & { id: SQLiteColumn }): Repo<T> {
  return {
    all: () => db.select().from(table).all() as T[],
    get: (id) => db.select().from(table).where(eq(table.id, id)).get() as T | undefined,
    upsert: (row) => void db.insert(table).values(row as never).onConflictDoUpdate({ target: table.id, set: row as never }).run(),
    remove: (id) => void db.delete(table).where(eq(table.id, id)).run(),
    clear: () => void db.delete(table).run(),
  };
}

export const cardRepo = sqliteRepo<SRSCard>(s.srsCards);
export const wordRepo = sqliteRepo<SavedWord>(s.savedWords);
export const chatRepo = sqliteRepo<ChatMessage>(s.chatMessages);
export const docRepo = sqliteRepo<Doc>(s.documents);
