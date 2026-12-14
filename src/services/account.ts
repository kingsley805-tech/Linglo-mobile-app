import { chatRepo, docRepo } from '@/db';
import { initialProgress, useProgress } from '@/stores/progress';
import { defaultSettings, useSettings } from '@/stores/settings';
import { useSrs } from '@/stores/srs';
import { api, setSession, useUser } from './api';
import { rescheduleReminders } from './notifications';
import { kv } from './kv';
import { usePlus } from './purchases';

/** Everything Linglo stores about the learner, as JSON. */
export function exportData() {
  const { set: _set, ...settings } = useSettings.getState();
  const progress = Object.fromEntries(Object.keys(initialProgress).map((k) => [k, useProgress.getState()[k as keyof typeof initialProgress]]));
  const { cards, words } = useSrs.getState();
  return JSON.stringify({ app: 'Linglo', exportedAt: new Date().toISOString(), settings, progress, cards: Object.values(cards), words: Object.values(words), chat: chatRepo.all() }, null, 2);
}

/** Erases the learner's account and everything on this device. A store subscription is billed by the store and is not affected. */
export async function deleteAccount() {
  // The server copy goes first: if that fails the error reaches the learner and nothing is half-deleted.
  if (useUser.getState().user) await api('DELETE', '/account');
  await setSession(null);
  useSrs.getState().reset();
  useProgress.getState().reset();
  chatRepo.clear();
  docRepo.clear();
  kv.clearAll();
  usePlus.setState({ isPlus: false });
  useSettings.getState().set(defaultSettings);
  void rescheduleReminders();
}
