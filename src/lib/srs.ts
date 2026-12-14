import type { Rating, SRSCard } from '@/types';

/**
 * FSRS-5 scheduler (https://github.com/open-spaced-repetition). Pure: pass `now` in, get a new card out.
 * New and lapsed cards go through short minute-scale learning steps before FSRS intervals take over.
 */
const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const DECAY = -0.5;
const FACTOR = 19 / 81;
const TARGET_RETENTION = 0.9;
const MAX_INTERVAL_DAYS = 365 * 5;
export const MIN = 60_000;
export const DAY = 86_400_000;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Probability of recall after `days` with the given stability. */
export const retrievability = (days: number, stability: number) =>
  stability <= 0 ? 0 : Math.pow(1 + (FACTOR * Math.max(0, days)) / stability, DECAY);

export const intervalDays = (stability: number) =>
  clamp(Math.round((stability / FACTOR) * (Math.pow(TARGET_RETENTION, 1 / DECAY) - 1)), 1, MAX_INTERVAL_DAYS);

const initDifficulty = (g: Rating) => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);

function nextDifficulty(d: number, g: Rating) {
  const damped = d + (-W[6] * (g - 3) * (10 - d)) / 9;
  return clamp(W[7] * initDifficulty(4) + (1 - W[7]) * damped, 1, 10);
}

function nextStability(c: SRSCard, g: Rating, elapsed: number) {
  const { stability: s, difficulty: d } = c;
  if (elapsed < 1) return s * Math.exp(W[17] * (g - 3 + W[18])); // same-day review
  const r = retrievability(elapsed, s);
  if (g === 1) {
    const forgot = W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
    return Math.min(forgot, s);
  }
  const bonus = g === 2 ? W[15] : g === 4 ? W[16] : 1;
  return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * bonus);
}

export function schedule(card: SRSCard, rating: Rating, now: number): SRSCard {
  const elapsed = card.lastReview ? (now - card.lastReview) / DAY : 0;
  const isNew = card.state === 'new';
  const stability = Math.max(0.1, isNew ? W[rating - 1] : nextStability(card, rating, elapsed));
  const difficulty = isNew ? initDifficulty(rating) : nextDifficulty(card.difficulty, rating);
  const lapses = card.lapses + (rating === 1 && card.state === 'review' ? 1 : 0);

  let state: SRSCard['state'] = 'review';
  let wait = intervalDays(stability) * DAY;
  if (rating === 1) [state, wait] = ['learning', 1 * MIN];
  else if (card.state !== 'review' && rating === 2) [state, wait] = ['learning', 6 * MIN];
  else if (isNew && rating === 3) [state, wait] = ['learning', 10 * MIN];
  return { ...card, state, stability, difficulty, lapses, reps: card.reps + 1, lastReview: now, due: now + wait };
}

/** "10m", "3d", "2mo" */
export function formatInterval(ms: number) {
  if (ms < 60 * MIN) return `${Math.max(1, Math.round(ms / MIN))}m`;
  if (ms < DAY) return `${Math.round(ms / (60 * MIN))}h`;
  const d = Math.round(ms / DAY);
  return d < 30 ? `${d}d` : d < 365 ? `${Math.round(d / 30)}mo` : `${(d / 365).toFixed(1)}y`;
}

/** Next-interval label for each rating button. */
export const preview = (card: SRSCard, now: number) =>
  ([1, 2, 3, 4] as Rating[]).map((r) => formatInterval(schedule(card, r, now).due - now));

/** Number of cards coming due on each of the next `n` days; overdue cards count as today. */
export function forecast(cards: SRSCard[], now: number, n = 7) {
  const start = new Date(now).setHours(0, 0, 0, 0);
  const out = Array<number>(n).fill(0);
  for (const c of cards) {
    const i = Math.max(0, Math.floor((c.due - start) / DAY));
    if (i < n) out[i]++;
  }
  return out;
}

export function newCard(init: Pick<SRSCard, 'id' | 'kind' | 'lang' | 'level' | 'front' | 'reading' | 'back'> & { deck?: SRSCard['deck'] }, now: number): SRSCard {
  return { deck: 'course', ...init, state: 'new', due: now, stability: 0, difficulty: 0, reps: 0, lapses: 0, lastReview: null };
}
