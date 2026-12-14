/**
 * SQLite schema (Drizzle). Holds data that grows without bound: SRS cards, saved words, chat, translations, content packs.
 * Small user state (settings, XP, streak days, lesson progress, achievements) lives in MMKV through the zustand stores.
 */
import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const srsCards = sqliteTable('srs_cards', {
  id: text('id').primaryKey(),
  kind: text('kind').notNull(),
  lang: text('lang').notNull(),
  level: text('level').notNull(),
  deck: text('deck').notNull(),
  front: text('front').notNull(),
  reading: text('reading').notNull(),
  back: text('back').notNull(),
  state: text('state').notNull(),
  due: integer('due').notNull(),
  stability: real('stability').notNull(),
  difficulty: real('difficulty').notNull(),
  reps: integer('reps').notNull(),
  lapses: integer('lapses').notNull(),
  lastReview: integer('last_review'),
});

export const savedWords = sqliteTable('saved_words', {
  id: text('id').primaryKey(),
  lang: text('lang').notNull(),
  text: text('text').notNull(),
  reading: text('reading').notNull(),
  translation: text('translation').notNull(),
  createdAt: integer('created_at').notNull(),
});

export const chatMessages = sqliteTable('chat_messages', {
  id: text('id').primaryKey(),
  thread: text('thread').notNull(),
  role: text('role').notNull(),
  text: text('text').notNull(),
  at: integer('at').notNull(),
  error: integer('error', { mode: 'boolean' }),
});

/** JSON documents by id: translation results and downloaded course content. */
export const documents = sqliteTable('documents', {
  id: text('id').primaryKey(),
  kind: text('kind').notNull(), // 'translation' | 'pack'
  payload: text('payload').notNull(),
  at: integer('at').notNull(),
});

/** Append-only. Each entry runs once; PRAGMA user_version records how many have run. */
export const migrations = [
  `CREATE TABLE srs_cards (id TEXT PRIMARY KEY NOT NULL, kind TEXT NOT NULL, lang TEXT NOT NULL, level TEXT NOT NULL, deck TEXT NOT NULL,
     front TEXT NOT NULL, reading TEXT NOT NULL, back TEXT NOT NULL, state TEXT NOT NULL, due INTEGER NOT NULL, stability REAL NOT NULL,
     difficulty REAL NOT NULL, reps INTEGER NOT NULL, lapses INTEGER NOT NULL, last_review INTEGER);
   CREATE INDEX srs_cards_due ON srs_cards (due);
   CREATE TABLE saved_words (id TEXT PRIMARY KEY NOT NULL, lang TEXT NOT NULL, text TEXT NOT NULL, reading TEXT NOT NULL, translation TEXT NOT NULL, created_at INTEGER NOT NULL);
   CREATE TABLE chat_messages (id TEXT PRIMARY KEY NOT NULL, thread TEXT NOT NULL, role TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL, error INTEGER);
   CREATE TABLE documents (id TEXT PRIMARY KEY NOT NULL, kind TEXT NOT NULL, payload TEXT NOT NULL, at INTEGER NOT NULL);`,
];
