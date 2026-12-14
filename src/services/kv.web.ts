import type { KV } from './kv';

// The app's first name: renaming this would lose everyone's saved data.
const P = 'langify:';
export const kv: KV = {
  getString: (k) => localStorage.getItem(P + k) ?? undefined,
  set: (k, v) => localStorage.setItem(P + k, v),
  remove: (k) => localStorage.removeItem(P + k),
  clearAll: () => Object.keys(localStorage).filter((k) => k.startsWith(P)).forEach((k) => localStorage.removeItem(k)),
};
export const kvStorage = {
  getItem: (k: string) => kv.getString(k) ?? null,
  setItem: (k: string, v: string) => kv.set(k, v),
  removeItem: (k: string) => kv.remove(k),
};
