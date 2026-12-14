/**
 * Calls to the Linglo server (see proxy/). Every call carries a session: a guest one is created on first use,
 * and signing in replaces it. With no EXPO_PUBLIC_AI_BASE_URL the app stays fully offline.
 */
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { create } from 'zustand';
import { readToken, writeToken } from './token';

/** "auto" = while developing, the server on the computer running Expo, wherever that is on the network. */
function findServer() {
  const set = process.env.EXPO_PUBLIC_AI_BASE_URL?.replace(/\/$/, '');
  if (set !== 'auto') return set;
  if (!__DEV__) return undefined;
  const host = Platform.OS === 'web' ? window.location.hostname : Constants.expoConfig?.hostUri?.split(':')[0];
  return host ? `http://${host}:8787` : undefined;
}
const BASE = findServer();
export const serverUrl = BASE ?? '';
const TIMEOUT_MS = 45_000;
export const serverEnabled = !!BASE;

/** `status` is the HTTP status, or 0 when the server could not be reached. */
export class ApiError extends Error {
  /** `body` is what the server said about it, if anything. */
  constructor(public status: number, public body?: Record<string, unknown>) { super(`server: ${status}`); }
}

export interface User { id: string; email: string; name?: string; photo?: string }
interface Session { token: string; user: User | null }
/** `user` is undefined until the saved session has been read. */
export const useUser = create<{ user: User | null | undefined }>(() => ({ user: undefined }));

let session: Session | null = null;
const loaded = readToken().then((raw) => {
  try { session = raw ? (JSON.parse(raw) as Session) : null; } catch { session = null; }
  useUser.setState({ user: session?.user ?? null });
});

export async function setSession(next: Session | null) {
  await loaded;
  session = next;
  useUser.setState({ user: next?.user ?? null });
  await writeToken(next ? JSON.stringify(next) : null);
}

async function send(method: string, path: string, body?: unknown, token?: string): Promise<unknown> {
  if (!BASE) throw new ApiError(0);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE}${path}`, {
      method, signal: ctl.signal, body: body === undefined ? undefined : JSON.stringify(body),
      headers: { 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }) },
    });
    if (!res.ok) throw new ApiError(res.status, (await res.json().catch(() => undefined)) as Record<string, unknown> | undefined);
    return await res.json();
  } catch (e) {
    throw e instanceof ApiError ? e : new ApiError(0);
  } finally {
    clearTimeout(timer);
  }
}

/** For the sign-in endpoints, which come before there is a session. */
export const publicCall = async <T>(path: string, body: unknown) => (await send('POST', path, body)) as T;

let guest: Promise<void> | null = null;
const becomeGuest = () => (guest ??= publicCall<Session>('/auth/guest', {}).then(setSession).finally(() => { guest = null; }));

export async function api<T>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<T> {
  await loaded;
  if (!session) await becomeGuest();
  const used = session!;
  try {
    return (await send(method, path, body, used.token)) as T;
  } catch (e) {
    if (!(e instanceof ApiError) || e.status !== 401) throw e;
    // The session expired or was revoked. A guest just gets a new one; a signed-in learner has to sign in again.
    if (session === used) await setSession(null);
    if (used.user) throw e;
    if (!session) await becomeGuest();
    return (await send(method, path, body, session!.token)) as T;
  }
}
