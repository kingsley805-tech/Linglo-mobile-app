/** Counts what the paid APIs are used for each month, in proxy/data/usage.json, and stops at a monthly limit. Holds no personal data. */
import fs from 'node:fs';
import path from 'node:path';
import { HttpError } from './auth.mjs';
import { writeAtomic } from './store.mjs';

const WARN_AT = 0.8;
const month = () => new Date().toISOString().slice(0, 7);

/** Keeps the totals in `usage.json` in `dir`. */
function fileKeeper(dir) {
  const file = path.join(dir, 'usage.json');
  return {
    load() {
      try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') console.error('usage.json could not be read; counting from zero', e.message); return {}; }
    },
    save(all) { try { writeAtomic(file, JSON.stringify(all, null, 1)); } catch (e) { console.error('usage.json could not be saved', e.code); } },
  };
}

/** `limits` caps counters per month, e.g. { ttsChars: 900_000 }. `keeper` loads and saves the totals elsewhere, such as a database. */
export function openUsage(dir, limits, keeper = fileKeeper(dir)) {
  const all = keeper.load() ?? {};
  // The count in memory stays right if a save fails, and the next one catches up: never fail a learner's request over it.
  const save = () => keeper.save(all);
  const now = () => (all[month()] ??= {});

  function add(counter, n = 1) {
    const m = now();
    const before = m[counter] ?? 0;
    m[counter] = Math.max(0, before + n);
    const warn = limits[counter] * WARN_AT;
    if (before < warn && m[counter] >= warn) console.warn(`Usage: ${counter} has reached ${Math.round(WARN_AT * 100)}% of this month's limit of ${limits[counter]}`);
    save();
  }
  return {
    add,
    /** Counts `n` before a call is made, or refuses if that would pass the limit. Nothing here waits, so calls can't race past it. */
    reserve(counter, n = 1) {
      if ((now()[counter] ?? 0) + n > limits[counter]) throw new HttpError(503, 'monthly limit reached');
      add(counter, n);
    },
    report: () => ({ month: month(), limits, used: { ...now() }, history: all }),
  };
}
