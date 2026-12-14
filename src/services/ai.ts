/** Client for the AI endpoints of the Linglo server (see proxy/), which holds the API keys and the prompts. */
import type { ChatMessage, LessonPack, TranslationResult } from '@/types';
import { useSettings, type TutorLevel } from '@/stores/settings';
import type { Clip } from './mic';
import { api, ApiError, serverEnabled } from './api';

export const aiEnabled = serverEnabled;

export class AIUnavailable extends Error {
  constructor(public reason: 'not-configured' | 'network' | 'server' | 'declined' | 'limit') {
    super(`AI unavailable: ${reason}`);
  }
}

async function post<T>(path: string, body: unknown): Promise<T> {
  if (!serverEnabled) throw new AIUnavailable('not-configured');
  try {
    return await api<T>('POST', path, body);
  } catch (e) {
    const status = e instanceof ApiError ? e.status : -1;
    throw new AIUnavailable(status === 0 ? 'network' : status === 422 ? 'declined' : status === 429 || status === 503 ? 'limit' : 'server');
  }
}

export interface LearnerContext {
  targetLang: string;
  nativeLang: string;
  level: string;
  currentLesson?: string;
  recentMistakes?: string[];
}
/** Adds how advanced the learner says they are, which every explanation adapts to. */
const full = (ctx: LearnerContext): LearnerContext & { skill: TutorLevel } => ({ ...ctx, skill: useSettings.getState().tutorLevel });
type Turn = Pick<ChatMessage, 'role' | 'text'>;

export const ai = {
  translate: (text: string, sentence: string, targetLang: string, nativeLang: string) =>
    post<Omit<TranslationResult, 'source'>>('/translate', { text, sentence, targetLang, nativeLang }),
  /** Short grammar breakdown of a phrase in context. */
  explain: (text: string, sentence: string, ctx: LearnerContext) => post<{ text: string }>('/explain', { text, sentence, ctx: full(ctx) }),
  /** Translates lesson copy into the learner's explanation language. */
  localize: (text: string, nativeLang: string) => post<{ text: string }>('/localize', { text, nativeLang }),
  /** A whole lesson on a topic. The server keeps it, so everyone on that course gets the same one. */
  lesson: (targetLang: string, nativeLang: string, level: string, topic: string) => post<LessonPack>('/lesson', { targetLang, nativeLang, level, topic }),
  /** What was said, and how to say it in the language being learned. */
  /** `voice` is the Google voice that will read the translation, so the server can start making it at once. */
  voice: (targetLang: string, from: string, what: { audio: Clip } | { text: string }, voice = '') => post<{ original: string; translation: string; reading: string }>('/voice', { targetLang, from, voice, ...what }),
  chat: (messages: Turn[], ctx: LearnerContext) => post<{ text: string }>('/chat', { messages, ctx: full(ctx) }),
  /** Role-play turn: the partner's reply plus a correction of what the learner just said. */
  converse: (scenario: string, messages: Turn[], ctx: LearnerContext) =>
    post<{ reply: string; translation: string; correction: string | null }>('/converse', { scenario, messages, ctx: full(ctx) }),
};

export function aiErrorMessage(e: unknown): string {
  const reason = e instanceof AIUnavailable ? e.reason : 'server';
  return {
    'not-configured': 'The AI tutor isn\'t connected in this build.',
    network: 'You seem to be offline. Check your connection and try again.',
    server: 'The tutor couldn\'t answer just now. Please try again.',
    declined: 'The tutor can\'t help with that one. Try asking another way.',
    limit: 'You\'ve asked a lot just now. Please try again later.',
  }[reason];
}
