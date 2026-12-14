import type { StreakDay } from '@/types';

/** Local-time YYYY-MM-DD. */
export function dayKey(d: Date | number = new Date()) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}
export function addDays(key: string, n: number) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

const active = (d?: StreakDay) => !!d && (d.xp > 0 || !!d.frozen);

/** Consecutive active days ending today, or yesterday if today has no activity yet. Frozen days keep the chain but add nothing. */
export function currentStreak(days: Record<string, StreakDay>, today = dayKey()) {
  let k = active(days[today]) ? today : addDays(today, -1);
  let n = 0;
  while (active(days[k])) {
    if (days[k].xp > 0) n++;
    k = addDays(k, -1);
  }
  return n;
}

/** Spends freezes to cover the missed days since the last active one. Returns the patch, or null if nothing changes. */
export function applyFreezes(days: Record<string, StreakDay>, freezes: number, today = dayKey()) {
  const last = Object.keys(days).filter((k) => k < today && active(days[k])).sort().at(-1);
  if (!last) return null;
  const missed: string[] = [];
  for (let k = addDays(last, 1); k < today; k = addDays(k, 1)) missed.push(k);
  if (!missed.length || missed.length > freezes) return null;
  const patch = { ...days };
  for (const k of missed) patch[k] = { xp: 0, minutes: 0, reviews: 0, tested: 0, recalled: 0, frozen: true };
  return { days: patch, freezes: freezes - missed.length };
}

/** Level curve: level n starts at 50·n·(n−1) XP. */
export function levelFor(xp: number) {
  const level = Math.floor((1 + Math.sqrt(1 + (4 * xp) / 50)) / 2);
  const start = 50 * level * (level - 1);
  const end = 50 * level * (level + 1);
  return { level, progress: (xp - start) / (end - start), toNext: end - xp };
}
