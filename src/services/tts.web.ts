/** The browser's Web Speech API. expo-speech's web version loses track of speech once it is paused, so this talks to it directly. */
import type { Voice } from '@/lib/voices';
import type { Tts } from './tts';

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
const read = (): Voice[] => (synth?.getVoices() ?? []).map((v) => ({ id: v.voiceURI, name: v.name, lang: v.lang }));

/** Kept alive here: Chrome stops firing events for utterances that have been garbage-collected. */
let current: SpeechSynthesisUtterance | null = null;
/** Chrome drops speech queued right after a cancel, so it waits out this gap. */
const GAP_MS = 60;
let cancelledAt = 0;
const cancel = () => { if (synth?.speaking || synth?.pending) cancelledAt = Date.now(); synth?.resume(); synth?.cancel(); };

export const tts: Tts = {
  canPause: true,
  known: () => { const v = read(); return v.length ? v : null; },
  voices() {
    const now = read();
    if (now.length || !synth) return Promise.resolve(now);
    // Browsers load their voices in the background.
    return new Promise((resolve) => {
      const finish = () => { synth.removeEventListener('voiceschanged', check); clearTimeout(limit); resolve(read()); };
      const check = () => { if (read().length) finish(); };
      const limit = setTimeout(finish, 4000);
      synth.addEventListener('voiceschanged', check);
    });
  },
  speak(u) {
    const voice = synth?.getVoices().find((v) => v.voiceURI === u.voice);
    if (!synth || !voice) { u.onError('failed'); return; }
    const x = new SpeechSynthesisUtterance(u.text);
    x.voice = voice;
    x.lang = voice.lang;
    x.rate = u.rate;
    x.onstart = u.onStart;
    x.onend = u.onDone;
    x.onerror = (e) => {
      if (e.error === 'interrupted' || e.error === 'canceled') u.onDone();
      else u.onError(e.error === 'not-allowed' ? 'blocked' : 'failed');
    };
    cancel();
    current = x;
    const wait = cancelledAt + GAP_MS - Date.now();
    // Straight away when nothing was playing: Safari only allows sound in the same instant as the tap.
    if (wait <= 0) synth.speak(x);
    else setTimeout(() => { if (current === x) synth.speak(x); else u.onDone(); }, wait);
  },
  stop() { current = null; cancel(); },
  pause: () => synth?.pause(),
  resume: () => synth?.resume(),
};
