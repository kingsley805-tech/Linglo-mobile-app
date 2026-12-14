/** Combines progress from two devices. Nothing a learner earned on either one is lost. */
import type { SavedWord, SRSCard, StreakDay, UserProgress } from '@/types';

export interface Snapshot {
  progress: UserProgress;
  cards: Record<string, SRSCard>;
  words: Record<string, SavedWord>;
  /** Saved words the learner deleted, and when, so another device doesn't bring them back. */
  removed: Record<string, number>;
}

function mergeMaps<T>(a: Record<string, T>, b: Record<string, T>, pick: (x: T, y: T) => T): Record<string, T> {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? pick(out[k], v) : v;
  return out;
}

const mergeDay = (a: StreakDay, b: StreakDay): StreakDay => ({
  xp: Math.max(a.xp, b.xp), minutes: Math.max(a.minutes, b.minutes), reviews: Math.max(a.reviews, b.reviews),
  tested: Math.max(a.tested, b.tested), recalled: Math.max(a.recalled, b.recalled), ...((a.frozen || b.frozen) && { frozen: true }),
});

/** The card reviewed most recently wins, so the same review never counts twice. */
const newerCard = (a: SRSCard, b: SRSCard) => {
  const [x, y] = [a.lastReview ?? 0, b.lastReview ?? 0];
  return x !== y ? (x > y ? a : b) : a.reps >= b.reps ? a : b;
};

export function mergeSnapshots(local: Snapshot, remote: Snapshot): Snapshot {
  const l = local.progress;
  const r = remote.progress;
  const days = mergeMaps(l.days, r.days, mergeDay);
  const fresh = !Object.keys(l.lessons).length && !Object.keys(l.days).length;
  const removed = mergeMaps(local.removed, remote.removed, Math.max);
  const gone = (id: string, at: number) => (removed[id] ?? -1) >= at;
  const words = Object.fromEntries(Object.entries(mergeMaps(local.words, remote.words, (a, b) => (a.createdAt >= b.createdAt ? a : b))).filter(([id, w]) => !gone(id, w.createdAt)));
  const cards = Object.fromEntries(Object.entries(mergeMaps(local.cards, remote.cards, newerCard)).filter(([id]) => !(id in removed) || id in words));
  return {
    progress: {
      xp: Math.max(l.xp, r.xp, Object.values(days).reduce((n, d) => n + d.xp, 0)),
      days,
      lessons: mergeMaps(l.lessons, r.lessons, (a, b) => ({ completedAt: Math.min(a.completedAt, b.completedAt), bestAccuracy: Math.max(a.bestAccuracy, b.bestAccuracy), times: Math.max(a.times, b.times) })),
      mastery: mergeMaps(l.mastery, r.mastery, (a, b) => (a.seen >= b.seen ? a : b)),
      achievements: mergeMaps(l.achievements, r.achievements, Math.min),
      // These shrink as well as grow, so combining them would undo a fix or a spent freeze. A new device takes the saved ones.
      mistakes: fresh ? r.mistakes : l.mistakes,
      freezes: fresh ? r.freezes : l.freezes,
    },
    cards, words, removed,
  };
}
