import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { kvStorage } from '@/services/kv';

export type TutorLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Settings {
  onboarded: boolean;
  /** Chose to look around without an account. */
  guest: boolean;
  targetLang: string;
  nativeLang: string;
  uiLang: string;
  level: string;
  /** How advanced the tutor's explanations are. */
  tutorLevel: TutorLevel;
  /** Skips the Day 1 gate on the path. */
  knowsKana: boolean;
  goalMinutes: number;
  notifications: boolean;
  reminderTime: string; // HH:mm
  streakRiskTime: string; // HH:mm
  showReading: boolean;
  showRomaji: boolean;
  hideTranslations: boolean;
  slowAudio: boolean;
  voiceRate: number;
  /** Chosen voice for each language; a Japanese voice can't read Spanish. */
  voiceIds: Record<string, string>;
  autoplay: boolean;
  playInSilentMode: boolean;
  sfx: boolean;
  haptics: boolean;
  theme: 'system' | 'light' | 'dark';
  leagues: boolean;
  /** Language spoken into the voice translator, or 'auto'. Empty = nativeLang. */
  voiceFrom: string;
  voiceAutoplay: boolean;
  /** Linglo says what the voice translator is doing. */
  voiceGuide: boolean;
}

export const REMINDER_TIMES = ['08:00', '12:30', '19:00', '21:00'];

export const defaultSettings: Settings = {
  onboarded: false,
  guest: false,
  targetLang: 'ja',
  nativeLang: 'en',
  uiLang: 'en',
  level: 'N5',
  tutorLevel: 'beginner',
  knowsKana: false,
  goalMinutes: 10,
  notifications: false,
  reminderTime: '19:00',
  streakRiskTime: '21:00',
  showReading: true,
  showRomaji: true,
  hideTranslations: false,
  slowAudio: false,
  voiceRate: 1,
  voiceIds: {},
  autoplay: true,
  playInSilentMode: true,
  sfx: true,
  haptics: true,
  theme: 'system',
  leagues: false,
  voiceFrom: '',
  voiceAutoplay: true,
  voiceGuide: true,
};

export const useSettings = create<Settings & { set: (p: Partial<Settings>) => void }>()(
  persist((set) => ({ ...defaultSettings, set: (p) => set(p) }), { name: 'settings', storage: createJSONStorage(() => kvStorage) }),
);
