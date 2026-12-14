/** Speech recognition. Not part of Expo Go, so it is loaded only when the native module is present. */
import { requireOptionalNativeModule } from 'expo';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { languageById } from '@/data';
import { holdMic } from '@/features/voice/voiceMode';
import { audio } from './audio';

type Mod = typeof import('expo-speech-recognition')['ExpoSpeechRecognitionModule'];
let mod: Mod | null = null;
const present = Platform.OS === 'web' ? typeof window !== 'undefined' && 'webkitSpeechRecognition' in window : !!requireOptionalNativeModule('ExpoSpeechRecognition');
if (present) mod = (require('expo-speech-recognition') as typeof import('expo-speech-recognition')).ExpoSpeechRecognitionModule;

export const speechAvailable = mod !== null;

export interface SpeechState {
  status: 'idle' | 'listening' | 'error';
  transcript: string;
  /** Local file with the learner's recording, when the platform can save one. */
  recording: string | null;
  error: string | null;
}

/** `onFinal` fires once per attempt with the best transcript ('' if nothing was heard). */
export function useSpeech(lang: string, onFinal: (transcript: string) => void) {
  const [state, setState] = useState<SpeechState>({ status: 'idle', transcript: '', recording: null, error: null });
  const latest = useRef('');
  const active = useRef(false);
  const cb = useRef(onFinal);
  useEffect(() => { cb.current = onFinal; });

  useEffect(() => {
    if (!mod) return;
    const release = holdMic(); // voice mode makes way while this screen has the microphone
    const subs = [
      mod.addListener('result', (e) => {
        if (!active.current) return;
        latest.current = e.results[0]?.transcript ?? '';
        setState((s) => ({ ...s, transcript: latest.current }));
      }),
      mod.addListener('audioend', (e) => setState((s) => ({ ...s, recording: e.uri ?? s.recording }))),
      mod.addListener('error', (e) => {
        if (active.current && e.error !== 'no-speech' && e.error !== 'aborted') {
          active.current = false;
          setState((s) => ({ ...s, status: 'error', error: e.message }));
        }
      }),
      mod.addListener('end', () => {
        if (!active.current) return;
        active.current = false;
        setState((s) => ({ ...s, status: 'idle' }));
        void audio.configure(); // recognition changes the audio session; restore ours
        cb.current(latest.current);
      }),
    ];
    return () => {
      release();
      subs.forEach((s) => s.remove());
      if (active.current) mod?.abort();
      active.current = false;
    };
  }, []);

  const start = useCallback(async () => {
    if (!mod) return;
    audio.stop();
    const perm = await mod.requestPermissionsAsync();
    if (!perm.granted) {
      setState((s) => ({ ...s, status: 'error', error: 'Microphone access is off. You can turn it on in your device settings.' }));
      return;
    }
    latest.current = '';
    active.current = true;
    setState({ status: 'listening', transcript: '', recording: null, error: null });
    mod.start({ lang: languageById(lang).locale, interimResults: true, recordingOptions: Platform.OS === 'web' ? undefined : { persist: true } });
  }, [lang]);
  const stop = useCallback(() => mod?.stop(), []);

  return { ...state, start, stop };
}
