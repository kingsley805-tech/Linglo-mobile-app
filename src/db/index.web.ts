import { kv } from '@/services/kv';
import type { ChatMessage, SavedWord, SRSCard } from '@/types';
import type { Doc, Repo } from './repo';

function kvRepo<T extends { id: string }>(name: string): Repo<T> {
  const load = (): Record<string, T> => JSON.parse(kv.getString(`db:${name}`) ?? '{}');
  const save = (d: Record<string, T>) => kv.set(`db:${name}`, JSON.stringify(d));
  return {
    all: () => Object.values(load()),
    get: (id) => load()[id],
    upsert: (row) => save({ ...load(), [row.id]: row }),
    remove: (id) => {
      const { [id]: _removed, ...rest } = load();
      save(rest);
    },
    clear: () => kv.remove(`db:${name}`),
  };
}
export const cardRepo = kvRepo<SRSCard>('cards');
export const wordRepo = kvRepo<SavedWord>('words');
export const chatRepo = kvRepo<ChatMessage>('chat');
export const docRepo = kvRepo<Doc>('docs');
