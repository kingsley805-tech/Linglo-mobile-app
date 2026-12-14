import { randomUUID } from 'expo-crypto';
import { create } from 'zustand';
import { chatRepo } from '@/db';
import { dayKey } from '@/lib/streak';
import type { ChatMessage } from '@/types';

/** Tutor messages a free learner can send each day. */
export const FREE_MESSAGES = 5;

interface Chat {
  messages: ChatMessage[];
  add: (thread: string, role: ChatMessage['role'], text: string, error?: boolean) => ChatMessage;
  remove: (id: string) => void;
  clear: (thread: string) => void;
}
export const useChat = create<Chat>()((set, get) => ({
  messages: chatRepo.all().sort((a, b) => a.at - b.at),
  add: (thread, role, text, error = false) => {
    const m: ChatMessage = { id: randomUUID(), thread, role, text, at: Date.now(), error };
    if (!error) chatRepo.upsert(m); // errors are shown once, not remembered
    set((s) => ({ messages: [...s.messages, m] }));
    return m;
  },
  remove: (id) => { chatRepo.remove(id); set((s) => ({ messages: s.messages.filter((m) => m.id !== id) })); },
  clear: (thread) => {
    get().messages.filter((m) => m.thread === thread).forEach((m) => chatRepo.remove(m.id));
    set((s) => ({ messages: s.messages.filter((m) => m.thread !== thread) }));
  },
}));
export const sentToday = (ms: ChatMessage[]) => ms.filter((m) => m.role === 'user' && dayKey(m.at) === dayKey()).length;
