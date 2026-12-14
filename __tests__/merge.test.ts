import { mergeSnapshots, type Snapshot } from '@/lib/merge';
import { newCard } from '@/lib/srs';
import type { SavedWord, UserProgress } from '@/types';

const day = (xp: number) => ({ xp, minutes: 1, reviews: 0, tested: 0, recalled: 0 });
const progress = (p: Partial<UserProgress> = {}): UserProgress => ({ xp: 0, lessons: {}, days: {}, mastery: {}, mistakes: [], achievements: {}, freezes: 2, ...p });
const snap = (p: Partial<Snapshot> = {}): Snapshot => ({ progress: progress(), cards: {}, words: {}, removed: {}, ...p });
const word = (id: string, createdAt: number): SavedWord => ({ id, lang: 'ja', text: id, reading: id, translation: id, createdAt });
const card = (id: string, lastReview: number | null, reps = 0) => ({ ...newCard({ id, kind: 'word', lang: 'ja', level: 'N5', front: id, reading: id, back: id }, 0), lastReview, reps });

test('days practised on two devices add up', () => {
  const m = mergeSnapshots(snap({ progress: progress({ xp: 10, days: { '2026-01-01': day(10) } }) }), snap({ progress: progress({ xp: 25, days: { '2026-01-01': day(5), '2026-01-02': day(20) } }) }));
  expect(m.progress.xp).toBe(30);
  expect(m.progress.days['2026-01-01'].xp).toBe(10);
});
test('the latest review of a card wins', () => {
  const m = mergeSnapshots(snap({ cards: { a: card('a', 5, 1), b: card('b', null) } }), snap({ cards: { a: card('a', 9, 2), c: card('c', 1) } }));
  expect(m.cards.a.lastReview).toBe(9);
  expect(Object.keys(m.cards).sort()).toEqual(['a', 'b', 'c']);
});
test('a deleted word stays deleted unless it is saved again later', () => {
  const remote = snap({ words: { w: word('w', 100) }, cards: { w: card('w', null) } });
  const gone = mergeSnapshots(snap({ removed: { w: 200 } }), remote);
  expect(gone.words).toEqual({});
  expect(gone.cards).toEqual({});
  const again = mergeSnapshots(snap({ removed: { w: 200 }, words: { w: word('w', 300) }, cards: { w: card('w', null) } }), remote);
  expect(again.words.w.createdAt).toBe(300);
  expect(again.cards.w).toBeDefined();
});
test('a new device takes saved mistakes and freezes; a used one keeps its own', () => {
  const remote = snap({ progress: progress({ freezes: 0, lessons: { x: { completedAt: 1, bestAccuracy: 1, times: 1 } } }) });
  expect(mergeSnapshots(snap(), remote).progress.freezes).toBe(0);
  expect(mergeSnapshots(snap({ progress: progress({ freezes: 1, days: { '2026-01-01': day(5) } }) }), remote).progress.freezes).toBe(1);
});
test('merging again changes nothing', () => {
  const a = snap({ progress: progress({ xp: 10, days: { '2026-01-01': day(10) } }), cards: { a: card('a', 5, 1) }, removed: { w: 4 } });
  const b = snap({ words: { v: word('v', 3) } });
  const once = mergeSnapshots(a, b);
  expect(mergeSnapshots(once, once)).toEqual(once);
});
