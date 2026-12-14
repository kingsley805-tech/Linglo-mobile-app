/** The device's speech engine on iOS and Android. tts.web.ts is the same thing for browsers. */
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import { baseLang, type Voice } from '@/lib/voices';

export interface Utterance {
  text: string;
  locale: string;
  voice: string;
  rate: number;
  onStart: () => void;
  /** Finished, or was stopped. */
  onDone: () => void;
  /** 'blocked' = the browser wants a tap before it makes any sound. */
  onError: (reason: 'failed' | 'blocked') => void;
}
export interface Tts {
  /** Android's engine can stop but not pause. */
  canPause: boolean;
  /** Voices already known, without waiting; null if they haven't been asked for yet. */
  known: () => Voice[] | null;
  voices: () => Promise<Voice[]>;
  speak: (u: Utterance) => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
}

let cache: Voice[] | null = null;

export const tts: Tts = {
  canPause: Platform.OS === 'ios',
  known: () => cache,
  async voices() {
    if (cache) return cache;
    const all = await Promise.race([
      Speech.getAvailableVoicesAsync().catch(() => []),
      new Promise<Speech.Voice[]>((r) => setTimeout(() => r([]), 5000)),
    ]);
    const list = all.map((v): Voice => ({ id: v.identifier, name: v.name, lang: v.language, enhanced: v.quality === Speech.VoiceQuality.Enhanced }));
    if (list.length) cache = list; // an engine that was still starting up gets asked again
    return list;
  },
  speak(u) {
    Speech.speak(u.text, {
      // Android accepts only the bare language here: given "ja-JP" it quietly uses the phone's own language instead.
      language: Platform.OS === 'android' ? baseLang(u.locale) : u.locale,
      voice: u.voice, rate: u.rate, onStart: u.onStart, onDone: u.onDone, onStopped: u.onDone, onError: () => u.onError('failed'),
    });
  },
  stop: () => void Speech.stop(),
  pause: () => void Speech.pause(),
  resume: () => void Speech.resume(),
};
