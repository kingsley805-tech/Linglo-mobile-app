/** Say something, hear it in the language being learned. Made to be used without looking at the screen. */
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AccessibilityInfo, AppState, Platform } from 'react-native';
import { languageById, languages, startLanguage } from '@/data';
import es from '@/i18n/es.json';
import { SilenceDetector } from '@/lib/silence';
import { parseCommand, type Command } from '@/lib/voiceCommands';
import { ai, AIUnavailable } from '@/services/ai';
import { audio, sfx, useAudioState } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { isCloudVoice } from '@/services/cloudVoice';
import { MicError, type Clip } from '@/services/mic';
import { useRecorder } from '@/services/recorder';
import { useSettings } from '@/stores/settings';
import { useVoiceMode } from './voiceMode';

export type Phase = 'idle' | 'starting' | 'listening' | 'thinking';
export interface Translated { original: string; translation: string; reading: string; lang: string }
/** AudioState keys: the translation, and Linglo's own spoken messages. */
export const VOICE = 'voice-translation';
const GUIDE = 'voice-guide';
const NOTHING_HEARD = 'I didn\'t hear any words. Move somewhere quieter or closer to the microphone, then try again.';

const spanish = es as Record<string, string>;
export const NAMES: Record<string, string[]> = Object.fromEntries(languages.map((l) => [l.id, [l.name, l.nativeName, spanish[l.name] ?? l.name]]));
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const TONE_MS = 320;
/** "Listening" is said aloud the first time only; after that the tone is enough, and quicker. */
let guided = false;

function problem(e: unknown) {
  if (e instanceof MicError) return e.reason === 'denied' ? 'Linglo can\'t use the microphone. Allow it in your settings, then try again.' : 'No microphone could be used. Check that one is connected, then try again.';
  switch (e instanceof AIUnavailable ? e.reason : 'server') {
    case 'network': case 'not-configured': return 'Linglo can\'t be reached. Check your connection and try again.';
    case 'limit': return 'You\'ve used translation a lot just now. Please try again later.';
    case 'declined': return 'That sentence couldn\'t be translated. Try saying it another way.';
    default: return 'The translation didn\'t work. Please try again.';
  }
}

/** The Google voice the learner chose for a language, so the server can get it ready; '' for the usual one. */
export const cloudVoiceFor = (lang: string) => {
  const v = useSettings.getState().voiceIds?.[lang] ?? '';
  return isCloudVoice(v) ? v : '';
};

/** The language spoken into the microphone. Never the one being learned. */
export const speakingLanguage = ({ voiceFrom, targetLang, nativeLang }: { voiceFrom: string; targetLang: string; nativeLang: string }) => (voiceFrom && voiceFrom !== targetLang ? voiceFrom : nativeLang);

export function useVoice() {
  const { t, i18n } = useTranslation();
  const rec = useRecorder();
  const targetLang = useSettings((s) => s.targetLang);
  const [phase, setPhase] = useState<Phase>('idle');
  const [result, setResult] = useState<Translated | null>(null);
  const [error, setError] = useState('');
  const [level, setLevel] = useState(0);
  const [options, setOptions] = useState(false);
  const [focused, setFocused] = useState(false);
  /** What screen readers are told. `n` makes the same words count as new. */
  const [message, setMessage] = useState({ text: '', n: 0 });
  /** Bumped by every new action; older ones notice and give up. */
  const run = useRef(0);
  const finish = useRef<() => Promise<void>>(async () => {});

  /**
   * Tells the learner something: always to their screen reader, and aloud, unless the screen reader is already talking.
   * 'say' waits until it has been said. 'brief' skips Linglo's own voice, for something a sound follows at once; a screen reader still gets to finish. 'quiet' doesn't wait.
   */
  const announce = useCallback(async (text: string, how: 'say' | 'brief' | 'quiet' = 'say') => {
    setMessage((m) => ({ text, n: m.n + 1 }));
    const reader = Platform.OS !== 'web' && (await AccessibilityInfo.isScreenReaderEnabled().catch(() => false)); // browsers won't say
    if (reader) {
      AccessibilityInfo.announceForAccessibility(text);
      if (how !== 'quiet') await wait(500 + text.length * 65); // so nothing talks over it, and the microphone doesn't hear it
    } else if (how === 'say' && useSettings.getState().voiceGuide) await audio.play({ text, lang: i18n.language.slice(0, 2) }, { key: GUIDE, auto: true, slow: false });
  }, [i18n]);

  const fail = useCallback((e: unknown) => {
    const id = ++run.current;
    const text = t(typeof e === 'string' ? e : problem(e));
    setPhase('idle');
    setLevel(0);
    setError(text);
    haptic.error();
    sfx('wrong', true);
    void wait(TONE_MS).then(() => { if (id === run.current) void announce(text); });
  }, [announce, t]);

  const play = useCallback((r: Translated) => audio.play({ text: r.translation, lang: r.lang }, { key: VOICE }), []);

  const cancel = useCallback(() => {
    run.current++;
    rec.cancel();
    setPhase('idle');
    setLevel(0);
  }, [rec]);

  /** Sends what was said, or typed, and reads the answer out. If it turns out to be a command, returns that instead. */
  const interpret = useCallback(async (id: number, what: { audio: Clip } | { text: string }): Promise<Command | null> => {
    const s = useSettings.getState();
    const lang = s.targetLang;
    setPhase('thinking');
    void announce(t('Translating…'), 'quiet');
    const r = await ai.voice(lang, 'text' in what ? 'auto' : speakingLanguage(s), what, cloudVoiceFor(lang));
    if (id !== run.current) return null;
    setPhase('idle');
    const command = 'audio' in what ? parseCommand(r.original, NAMES) : null;
    if (command) return command;
    if (!r.original || !r.translation) { fail(NOTHING_HEARD); return null; }
    const next = { ...r, lang };
    setResult(next);
    haptic.success();
    // Straight into the translation: the voice starting is the sign it is ready.
    if (s.voiceAutoplay) {
      await announce(t('Translation ready.'), 'brief');
      if (id === run.current) await play(next);
    } else await announce(t('Translation ready. Activate Listen to hear it.'));
    return null;
  }, [announce, fail, play, t]);

  const start = useCallback(async () => {
    const id = ++run.current;
    const stale = () => id !== run.current;
    audio.stop();
    setError('');
    setOptions(false);
    setPhase('starting');
    try {
      await rec.ask();
      if (stale()) return;
      await announce(t('Listening. Speak after the tone.'), guided ? 'brief' : 'say');
      guided = true;
      if (stale()) return;
      sfx('listen', true);
      haptic.tap();
      await wait(TONE_MS); // or the microphone would hear it
      if (stale()) return;
      const ears = new SilenceDetector();
      let ended = false;
      await rec.start((db) => {
        if (ended || stale()) return;
        setLevel(db === undefined ? 0.5 : Math.max(0, Math.min(1, (db + 55) / 45)));
        const verdict = ears.feed(db, Date.now());
        if (!verdict) return;
        ended = true;
        if (verdict === 'nobody') { rec.cancel(); fail(NOTHING_HEARD); } else void finish.current();
      });
      if (stale()) rec.cancel();
      else setPhase('listening');
    } catch (e) {
      if (!stale()) { rec.cancel(); fail(e); }
    }
  }, [announce, fail, rec, t]);

  const obey = async (command: Command) => {
    if (command.type === 'stop') { audio.stop(); return; }
    if (command.type === 'record') { await start(); return; }
    if (command.type === 'language') {
      const { lang } = command;
      if (!lang) { setOptions(true); await announce(t('Choose a language from the list, or say: change language to French.')); return; }
      const s = useSettings.getState();
      if (lang !== s.targetLang) s.set(startLanguage(lang, s.nativeLang)); // a translation on screen then follows: see below
      if (!result || lang === s.targetLang) await announce(t('Now translating into {{lang}}.', { lang: t(languageById(lang).name) }));
      return;
    }
    if (!result) { fail('There is nothing to repeat yet. Activate Speak and say something first.'); return; }
    if (command.type === 'repeat') await play(result);
    else await interpret(++run.current, { text: result.original });
  };

  const finishNow = async () => {
    const id = ++run.current;
    setPhase('thinking');
    setLevel(0);
    try {
      const clip = await rec.stop();
      if (id !== run.current) return;
      sfx('listened', true);
      haptic.tap();
      if (!clip) throw new MicError('unavailable');
      const command = await interpret(id, { audio: clip });
      if (command && id === run.current) await obey(command);
    } catch (e) {
      if (id === run.current) fail(e);
    }
  };
  useEffect(() => { finish.current = finishNow; });

  /** The Speak button. */
  const speak = () => {
    if (phase === 'listening') void finishNow();
    else if (phase === 'idle') void start();
    else { cancel(); audio.stop(); void announce(t('Cancelled.')); }
  };
  /** The Listen button: play, pause, carry on. */
  const listen = () => {
    const { playing, status } = useAudioState.getState();
    if (phase !== 'idle') cancel();
    if (!result) { fail('There is nothing to play yet. Activate Speak and say something first.'); return; }
    if (playing !== VOICE || status === 'idle') { run.current++; void play(result); }
    else if (status === 'paused') audio.resume();
    else audio.pause();
  };
  const clear = () => {
    cancel();
    audio.stop();
    setResult(null);
    setError('');
    setOptions(false);
    void announce(t('Cleared.'), 'quiet');
  };

  // Choosing another language to learn carries the translation over to it.
  const said = result?.original;
  const inLang = result?.lang;
  useEffect(() => {
    if (!focused || !said || inLang === targetLang || useVoiceMode.getState().state !== 'off') return;
    const timer = setTimeout(() => {
      const id = ++run.current;
      audio.stop();
      interpret(id, { text: said }).catch((e: unknown) => { if (id === run.current) { setResult(null); fail(e); } });
    }, 600);
    return () => clearTimeout(timer);
  }, [fail, focused, inLang, interpret, said, targetLang]);

  // The microphone is never left on: not on another screen, and not behind another app.
  useFocusEffect(useCallback(() => {
    setFocused(true);
    const app = AppState.addEventListener('change', (s) => { if (s === 'background') cancel(); });
    return () => { setFocused(false); app.remove(); cancel(); };
  }, [cancel]));

  return { phase, result, error, level, message, options, focused, setOptions, speak, listen, clear, cancel, replay: () => { if (result) { run.current++; void play(result); } } };
}
