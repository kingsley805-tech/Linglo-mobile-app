import { create } from 'zustand';
import { cardRepo, wordRepo } from '@/db';
import type { Repo } from '@/db/repo';
import { DAY, newCard, schedule } from '@/lib/srs';
import { kv } from '@/services/kv';
import type { Rating, SavedWord, SRSCard } from '@/types';
import { useProgress } from './progress';

export type CardInit = Parameters<typeof newCard>[0];

interface SRSState {
  cards: Record<string, SRSCard>;
  words: Record<string, SavedWord>;
  /** Deleted words and when, so syncing with another device doesn't bring them back. */
  removed: Record<string, number>;
  /** Adds cards that aren't already in the deck. */
  add: (inits: CardInit[]) => void;
  rate: (id: string, rating: Rating) => void;
  saveWord: (w: Omit<SavedWord, 'id' | 'createdAt'>) => void;
  removeWord: (id: string) => void;
  /** Swaps in the result of a sync, writing only what changed. */
  replace: (cards: Record<string, SRSCard>, words: Record<string, SavedWord>, removed: Record<string, number>) => void;
  reset: () => void;
}
const byId = <T extends { id: string }>(xs: T[]) => Object.fromEntries(xs.map((x) => [x.id, x]));
const REMOVED = 'removed-words';
export const wordId = (lang: string, text: string) => `saved:${lang}:${text}`;

export const useSrs = create<SRSState>()((set, get) => ({
  cards: byId(cardRepo.all()),
  words: byId(wordRepo.all()),
  removed: JSON.parse(kv.getString(REMOVED) ?? '{}') as Record<string, number>,
  add: (inits) => {
    const fresh = inits.filter((i) => !get().cards[i.id]).map((i) => newCard(i, Date.now()));
    if (!fresh.length) return;
    fresh.forEach(cardRepo.upsert);
    set((s) => ({ cards: { ...s.cards, ...byId(fresh) } }));
  },
  rate: (id, rating) => {
    const card = get().cards[id];
    if (!card) return;
    const now = Date.now();
    const next = schedule(card, rating, now);
    cardRepo.upsert(next);
    set((s) => ({ cards: { ...s.cards, [id]: next } }));
    // Only genuine recall tests count toward retention, not same-day learning steps.
    const tested = card.state === 'review' && now - (card.lastReview ?? now) > DAY / 2;
    useProgress.getState().track({ xp: rating === 1 ? 1 : 2, minutes: 0.15, reviews: 1, tested: tested ? 1 : 0, recalled: tested && rating > 1 ? 1 : 0 });
  },
  saveWord: (w) => {
    const id = wordId(w.lang, w.text);
    const word: SavedWord = { ...w, id, createdAt: Date.now() };
    wordRepo.upsert(word);
    set((s) => ({ words: { ...s.words, [id]: word } }));
    get().add([{ id, kind: 'word', lang: w.lang, level: '', deck: 'saved', front: w.text, reading: w.reading, back: w.translation }]);
  },
  removeWord: (id) => {
    wordRepo.remove(id);
    cardRepo.remove(id);
    const removed = { ...get().removed, [id]: Date.now() };
    kv.set(REMOVED, JSON.stringify(removed));
    set((s) => ({
      removed,
      words: Object.fromEntries(Object.entries(s.words).filter(([k]) => k !== id)),
      cards: Object.fromEntries(Object.entries(s.cards).filter(([k]) => k !== id)),
    }));
  },
  replace: (cards, words, removed) => {
    const now = get();
    const save = <T extends { id: string }>(repo: Repo<T>, before: Record<string, T>, after: Record<string, T>) => {
      for (const id of Object.keys(before)) if (!(id in after)) repo.remove(id);
      for (const row of Object.values(after)) if (JSON.stringify(row) !== JSON.stringify(before[row.id])) repo.upsert(row);
    };
    save(cardRepo, now.cards, cards);
    save(wordRepo, now.words, words);
    kv.set(REMOVED, JSON.stringify(removed));
    set({ cards, words, removed });
  },
  reset: () => {
    cardRepo.clear();
    wordRepo.clear();
    kv.remove(REMOVED);
    set({ cards: {}, words: {}, removed: {} });
  },
}));

export const dueCards = (cards: Record<string, SRSCard>, now = Date.now()) =>
  Object.values(cards).filter((c) => c.due <= now).sort((a, b) => a.due - b.due);
