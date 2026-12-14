import { create } from 'zustand';

/** What the global TranslateSheet is showing. `sentence` is the text the selection came from. */
export interface TranslateRequest { text: string; sentence: string; lang: string; reading?: string; sourceId: string }

export const useTranslateSheet = create<{ request: TranslateRequest | null; open: (r: TranslateRequest) => void; close: () => void }>()((set) => ({
  request: null,
  open: (request) => set({ request }),
  close: () => set({ request: null }),
}));

/** A question handed to the tutor from elsewhere ("Why?", "Ask tutor"). The Tutor tab picks it up once. */
export const useTutorDraft = create<{ draft: string | null; setDraft: (d: string | null) => void }>()((set) => ({
  draft: null,
  setDraft: (draft) => set({ draft }),
}));
