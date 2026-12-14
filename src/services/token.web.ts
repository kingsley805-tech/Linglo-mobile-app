import { kv } from './kv';

const KEY = 'session';
export const readToken = async () => kv.getString(KEY) ?? null;
export const writeToken = async (value: string | null) => { if (value) kv.set(KEY, value); else kv.remove(KEY); };
