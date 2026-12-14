import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getCourse, languages } from '@/data';
import { applyFreezes, currentStreak, dayKey, levelFor } from '@/lib/streak';
import { kvStorage } from '@/services/kv';
import type { Achievement, Exercise, StreakDay, UserProgress } from '@/types';

export const achievements: Achievement[] = [
  { id: 'first-lesson', icon: '🌱', title: 'First steps', description: 'Finish your first lesson' },
  { id: 'streak-3', icon: '🔥', title: 'Warming up', description: 'Reach a 3-day streak' },
  { id: 'streak-7', icon: '☄️', title: 'On fire', description: 'Reach a 7-day streak' },
  { id: 'perfect', icon: '🎯', title: 'Bullseye', description: 'Finish a lesson with no mistakes' },
  { id: 'kana-46', icon: '🖌️', title: 'Kana collector', description: 'Master 46 characters' },
  { id: 'day-1', icon: '🗻', title: 'Summit one', description: 'Finish every lesson of Day 1' },
  { id: 'reviews-100', icon: '🧠', title: 'Steel memory', description: 'Review 100 cards' },
  { id: 'level-5', icon: '⭐', title: 'Rising star', description: 'Reach level 5' },
];

const emptyDay: StreakDay = { xp: 0, minutes: 0, reviews: 0, tested: 0, recalled: 0 };
export const initialProgress: UserProgress = { xp: 0, lessons: {}, days: {}, mastery: {}, mistakes: [], achievements: {}, freezes: 2 };
const MAX_MISTAKES = 50;
/** A character counts as mastered at this score. */
export const MASTERED = 0.8;

interface Actions {
  /** Adds activity to today and unlocks any achievements it earns. */
  track: (p: Partial<StreakDay>) => void;
  completeLesson: (id: string, accuracy: number, xp: number, minutes: number) => void;
  answerChar: (id: string, correct: boolean) => void;
  addMistakes: (xs: Exercise[]) => void;
  clearMistake: (x: Exercise) => void;
  useFreezes: () => void;
  reset: () => void;
}

function unlocked(s: UserProgress): Record<string, number> {
  const streak = currentStreak(s.days);
  const reviews = Object.values(s.days).reduce((n, d) => n + d.reviews, 0);
  const mastered = Object.values(s.mastery).filter((m) => m.score >= MASTERED).length;
  const rules: Record<string, boolean> = {
    'first-lesson': Object.keys(s.lessons).length > 0,
    'streak-3': streak >= 3,
    'streak-7': streak >= 7,
    perfect: Object.values(s.lessons).some((l) => l.bestAccuracy === 1),
    'kana-46': mastered >= 46,
    'day-1': languages.some((x) => getCourse(x.id).units[0].lessons.every((l) => s.lessons[l.id])),
    'reviews-100': reviews >= 100,
    'level-5': levelFor(s.xp).level >= 5,
  };
  const out = { ...s.achievements };
  for (const [id, ok] of Object.entries(rules)) if (ok && !out[id]) out[id] = Date.now();
  return out;
}

const key = (x: Exercise) => JSON.stringify(x);

export const useProgress = create<UserProgress & Actions>()(
  persist(
    (set) => ({
      ...initialProgress,
      track: (p) => set((s) => {
        const k = dayKey();
        const d = s.days[k] ?? emptyDay;
        const day: StreakDay = {
          xp: d.xp + (p.xp ?? 0), minutes: d.minutes + (p.minutes ?? 0),
          reviews: d.reviews + (p.reviews ?? 0), tested: d.tested + (p.tested ?? 0), recalled: d.recalled + (p.recalled ?? 0),
        };
        const next = { ...s, xp: s.xp + (p.xp ?? 0), days: { ...s.days, [k]: day } };
        // A freeze is earned back at every 7-day mark, up to two.
        const before = currentStreak(s.days);
        const after = currentStreak(next.days);
        if (after > before && after % 7 === 0) next.freezes = Math.min(2, s.freezes + 1);
        return { ...next, achievements: unlocked(next) };
      }),
      completeLesson: (id, accuracy, xp, minutes) => {
        set((s) => {
          const prev = s.lessons[id];
          return { lessons: { ...s.lessons, [id]: { completedAt: Date.now(), bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, accuracy), times: (prev?.times ?? 0) + 1 } } };
        });
        useProgress.getState().track({ xp, minutes });
      },
      answerChar: (id, correct) => set((s) => {
        const m = s.mastery[id] ?? { seen: 0, score: 0 };
        return { mastery: { ...s.mastery, [id]: { seen: m.seen + 1, score: m.score + 0.35 * ((correct ? 1 : 0) - m.score) } } };
      }),
      addMistakes: (xs) => set((s) => {
        const have = new Set(s.mistakes.map(key));
        return { mistakes: [...xs.filter((x) => !have.has(key(x))), ...s.mistakes].slice(0, MAX_MISTAKES) };
      }),
      clearMistake: (x) => set((s) => ({ mistakes: s.mistakes.filter((m) => key(m) !== key(x)) })),
      useFreezes: () => set((s) => applyFreezes(s.days, s.freezes) ?? {}),
      reset: () => set(initialProgress),
    }),
    { name: 'progress', storage: createJSONStorage(() => kvStorage) },
  ),
);

export const useStreak = () => useProgress((s) => currentStreak(s.days));
export const useToday = () => useProgress((s) => s.days[dayKey()]) ?? emptyDay;
