/** Fast synchronous key-value storage: MMKV in a development/production build, SQLite-backed in Expo Go. */
import { TurboModuleRegistry } from 'react-native';

export interface KV {
  getString(key: string): string | undefined;
  set(key: string, value: string): void;
  remove(key: string): void;
  clearAll(): void;
}

function open(): KV {
  if (TurboModuleRegistry.get('NitroModules')) {
    const { createMMKV } = require('react-native-mmkv') as typeof import('react-native-mmkv');
    // The app's first name: renaming this would lose everyone's saved data.
    const m = createMMKV({ id: 'langify' });
    return { getString: (k) => m.getString(k), set: (k, v) => m.set(k, v), remove: (k) => void m.remove(k), clearAll: () => m.clearAll() };
  }
  const { Storage } = require('expo-sqlite/kv-store') as typeof import('expo-sqlite/kv-store');
  return {
    getString: (k) => Storage.getItemSync(k) ?? undefined,
    set: (k, v) => Storage.setItemSync(k, v),
    remove: (k) => void Storage.removeItemSync(k),
    clearAll: () => void Storage.clearSync(),
  };
}
export const kv: KV = open();

/** Adapter for zustand's persist middleware. */
export const kvStorage = {
  getItem: (k: string) => kv.getString(k) ?? null,
  setItem: (k: string, v: string) => kv.set(k, v),
  removeItem: (k: string) => kv.remove(k),
};
