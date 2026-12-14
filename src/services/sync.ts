/** Keeps a signed-in learner's progress the same on every device: fetch, merge, save, and try again if another device saved first. */
import { AppState } from 'react-native';
import { create } from 'zustand';
import { mergeSnapshots, type Snapshot } from '@/lib/merge';
import { initialProgress, useProgress } from '@/stores/progress';
import { defaultSettings, useSettings, type Settings } from '@/stores/settings';
import { useSrs } from '@/stores/srs';
import type { UserProgress } from '@/types';
import { api, ApiError, serverEnabled, useUser } from './api';
import { kv } from './kv';

const OWNER = 'sync-owner';
const QUIET_MS = 15_000;
const ATTEMPTS = 3;

/** Choices that follow the learner to a new device. The rest (sound, theme…) belong to each device. */
const SHARED = ['targetLang', 'nativeLang', 'uiLang', 'level', 'knowsKana', 'goalMinutes'] as const satisfies (keyof Settings)[];
interface Saved extends Snapshot { v: 1; settings: Partial<Settings> }

export const useSync = create<{ state: 'idle' | 'busy' | 'error'; lastAt: number | null }>(() => ({ state: 'idle', lastAt: null }));

/** The account whose progress is on this device, even after signing out. */
export const syncOwner = () => kv.getString(OWNER);

const pick = <T extends object, K extends keyof T>(from: T, keys: readonly K[]) => Object.fromEntries(keys.map((k) => [k, from[k]])) as Pick<T, K>;
const progressKeys = Object.keys(initialProgress) as (keyof UserProgress)[];

function local(): Snapshot {
  const { cards, words, removed } = useSrs.getState();
  return { progress: pick(useProgress.getState(), progressKeys), cards, words, removed };
}

async function once(): Promise<void> {
  for (let i = 0; ; i++) {
    const { rev, data } = await api<{ rev: number; data: Saved | null }>('GET', '/sync');
    if (data && data.v !== 1) throw new ApiError(400); // saved by a newer version of the app: don't overwrite what we can't read
    if (data) {
      const merged = mergeSnapshots(local(), data);
      useProgress.setState(merged.progress);
      useSrs.getState().replace(merged.cards, merged.words, merged.removed);
      if (!useSettings.getState().onboarded) useSettings.getState().set(pick({ ...defaultSettings, ...data.settings }, SHARED));
    }
    const next: Saved = { v: 1, ...local(), settings: pick(useSettings.getState(), SHARED) };
    if (data && JSON.stringify(next) === JSON.stringify(data)) return;
    try {
      await api('PUT', '/sync', { rev, data: next });
      return;
    } catch (e) {
      if (!(e instanceof ApiError) || e.status !== 409 || i + 1 >= ATTEMPTS) throw e;
    }
  }
}

let running: Promise<boolean> | null = null;
/** Returns false if it didn't work; progress stays safe on the device and goes up next time. */
export function syncNow(): Promise<boolean> {
  const user = useUser.getState().user;
  if (!user) return Promise.resolve(false);
  return (running ??= (async () => {
    useSync.setState({ state: 'busy' });
    try {
      const owner = syncOwner();
      if (owner && owner !== user.id) { useProgress.getState().reset(); useSrs.getState().reset(); } // someone else's progress
      kv.set(OWNER, user.id);
      await once();
      useSync.setState({ state: 'idle', lastAt: Date.now() });
      return true;
    } catch {
      useSync.setState({ state: 'error' });
      return false;
    } finally {
      running = null;
    }
  })());
}

/** Syncs at launch, on returning to the app, on leaving it, and shortly after progress changes. */
export function startSync() {
  if (!serverEnabled) return () => {};
  let timer: ReturnType<typeof setTimeout> | undefined;
  const soon = () => {
    if (running || !useUser.getState().user) return; // a sync's own changes must not start another
    clearTimeout(timer);
    timer = setTimeout(() => void syncNow(), QUIET_MS);
  };
  const subs = [
    useUser.subscribe((s, p) => { if (s.user && p.user === undefined) void syncNow(); }),
    useProgress.subscribe(soon),
    useSrs.subscribe(soon),
  ];
  const app = AppState.addEventListener('change', (s) => { if (s !== 'inactive') void syncNow(); });
  if (useUser.getState().user) void syncNow();
  return () => { clearTimeout(timer); subs.forEach((off) => off()); app.remove(); };
}
