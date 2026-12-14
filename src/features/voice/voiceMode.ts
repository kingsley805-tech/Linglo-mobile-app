/**
 * Voice mode: once on, Linglo listens, translates each finished sentence, says the translation, and listens again,
 * hands-free, until it is turned off. Made for people who can't see the screen.
 *
 * The microphone is never on while Linglo itself is talking, so it can't translate its own voice. It also waits while
 * anything else in Linglo is playing, while a screen uses the microphone itself, and while the app isn't in front.
 * Nothing here touches React Native, so the whole cycle can be tested with stand-ins (see createVoiceMode).
 */
import { create } from 'zustand';
import { SilenceDetector } from '@/lib/silence';
import { parseCommand, type Command } from '@/lib/voiceCommands';
import { MicError, type Clip, type Recorder } from '@/services/mic';

export type ModeState = 'off' | 'starting' | 'listening' | 'translating' | 'speaking' | 'waiting' | 'paused';
/** Why listening is waiting: the app is out of sight, Linglo is playing something, or a screen is using the microphone. */
export type Hold = 'app' | 'audio' | 'mic' | null;
export interface Heard { original: string; translation: string; reading: string; lang: string }

interface ModeStore {
  state: ModeState;
  hold: Hold;
  /** Why voice mode stopped by itself, while `paused`. */
  why: string;
  /** 0 to 1, how loud the microphone hears it. */
  level: number;
  last: Heard | null;
  /** What screen readers are told. `n` makes the same words count as new. */
  spoken: { text: string; n: number };
  /** Screens that use the microphone themselves, which voice mode makes way for. */
  micHolds: number;
}
export const useVoiceMode = create<ModeStore>(() => ({ state: 'off', hold: null, why: '', level: 0, last: null, spoken: { text: '', n: 0 }, micHolds: 0 }));

/** A screen that uses the microphone calls this, and the returned function when it is done with it. */
export function holdMic() {
  useVoiceMode.setState((s) => ({ micHolds: s.micHolds + 1 }));
  let held = true;
  return () => { if (held) { held = false; useVoiceMode.setState((s) => ({ micHolds: Math.max(0, s.micHolds - 1) })); } };
}

export type Failure = 'network' | 'limit' | 'declined' | 'server' | 'not-configured';
export interface VoiceDeps {
  recorder: () => Recorder | null;
  /** Throws an error that `failure` can name. */
  translate: (what: { audio: Clip } | { text: string }) => Promise<{ original: string; translation: string; reading: string }>;
  failure: (e: unknown) => Failure;
  /** The languages to use right now: they may change between sentences. */
  languages: () => { target: string };
  setTarget: (lang: string) => void;
  languageName: (lang: string) => string;
  /** Says the translation in the voice of its language; resolves when it has finished or was stopped. */
  speak: (text: string, lang: string) => Promise<void>;
  /** Tells the learner something, aloud or through their screen reader; resolves when it has been said. */
  say: (text: string) => Promise<void>;
  /** A short sound; resolves when it is over. */
  tone: (name: 'listen' | 'listened' | 'wrong') => Promise<void>;
  stopSound: () => void;
  /** What is stopping listening right now, if anything, and a way to hear when that changes. */
  hold: () => Hold;
  onHoldChange: (fn: () => void) => () => void;
  names: Record<string, string[]>;
  t: (text: string, values?: Record<string, string>) => string;
  wait?: (ms: number) => Promise<void>;
  now?: () => number;
}

/** A sentence ends after this much quiet: long enough for a breath, short enough that the translation follows quickly. */
const PAUSE_MS = 1000;
/** With nobody talking, the recording starts afresh this often, quietly, so a clip never fills up with silence. */
const IDLE_MS = 15_000;
/** Failures in a row before voice mode stops trying and says so, rather than asking the server again and again. */
const MOST_FAILURES = 3;
/**
 * Listening starts as soon as the translation ends, while the tone to speak is still playing, so there is no gap.
 * For this long the loudness doesn't count, so neither the tone nor the end of the translation still in the room
 * is taken for the start of a sentence. (It is still recorded: the server leaves such sounds out.)
 */
const SETTLE_MS = 400;

type Listened = { kind: 'clip'; clip: Clip } | { kind: 'quiet' | 'held' | 'lost' } | { kind: 'error'; error: unknown };

export function createVoiceMode(d: VoiceDeps) {
  const wait = d.wait ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const now = d.now ?? Date.now;
  const set = (s: Partial<ModeStore>) => useVoiceMode.setState(s);
  const get = () => useVoiceMode.getState();
  /** Bumped by every on and off; a cycle that sees it change gives up. */
  let gen = 0;
  /** Ends the recording in progress, if any. */
  let interrupt: (() => void) | null = null;

  function problem(e: unknown) {
    if (e instanceof MicError) return e.reason === 'denied'
      ? d.t('Linglo can\'t use the microphone. Allow it in your phone\'s settings for Linglo, then turn voice mode on again.')
      : d.t('The microphone isn\'t available. Another app or a call may be using it.');
    switch (d.failure(e)) {
      case 'network': case 'not-configured': return d.t('Linglo can\'t be reached. Check your connection.');
      case 'limit': return d.t('You\'ve used translation a lot just now. Please try again later.');
      case 'declined': return d.t('That sentence couldn\'t be translated. Try saying it another way.');
      default: return d.t('The translation didn\'t work.');
    }
  }

  /** Records until a sentence is finished, nobody has spoken for a while, or something else needs the microphone. */
  function listen(g: number): Promise<Listened> {
    const rec = d.recorder();
    if (!rec) return Promise.resolve({ kind: 'error', error: new MicError('unavailable') });
    return new Promise((resolve) => {
      const ears = new SilenceDetector({ pauseMs: PAUSE_MS, nobodyMs: IDLE_MS });
      let over = false;
      let first: number | null = null;
      const end = (kind: 'speech' | 'quiet' | 'held' | 'lost') => {
        if (over) return;
        over = true;
        interrupt = null;
        unwatch();
        set({ level: 0 });
        if (kind !== 'speech') { rec.cancel(); resolve({ kind }); return; }
        rec.stop().then((clip) => resolve(clip ? { kind: 'clip', clip } : { kind: 'lost' }), () => resolve({ kind: 'lost' }));
      };
      interrupt = () => end('held');
      const unwatch = d.onHoldChange(() => { if (d.hold()) end('held'); });
      rec.start((db) => {
        if (over) return;
        if (g !== gen) { end('held'); return; }
        set({ level: db === undefined ? 0.5 : Math.max(0, Math.min(1, (db + 55) / 45)) });
        const at = now();
        first ??= at;
        if (at - first < SETTLE_MS) return;
        const verdict = ears.feed(db, at);
        if (verdict === 'finished') end('speech');
        else if (verdict === 'nobody') end('quiet');
      }, () => end('lost')).catch((error: unknown) => {
        if (over) return;
        over = true;
        interrupt = null;
        unwatch();
        resolve({ kind: 'error', error });
      });
    });
  }

  /** Waits until nothing is in the way of listening, or voice mode is turned off. */
  function free(g: number) {
    return new Promise<void>((resolve) => {
      const check = () => { if (g !== gen || !d.hold()) { stop(); resolve(); } };
      const stop = d.onHoldChange(check);
      interrupt = () => { stop(); resolve(); };
      check();
    });
  }

  /** Stops by itself, saying why. Turning voice mode on again carries on. */
  async function pause(g: number, why: string) {
    if (g !== gen) return;
    gen++;
    interrupt?.();
    d.recorder()?.cancel();
    set({ state: 'paused', why, level: 0, hold: null });
    void d.tone('wrong');
    await d.say(`${why} ${d.t('Turn voice mode on again to carry on.')}`);
  }

  async function obey(g: number, command: Command) {
    const last = get().last;
    switch (command.type) {
      case 'off': case 'stop': turnOff(); return;
      case 'record': await d.say(d.t('I\'m already listening.')); return;
      case 'language': {
        if (!command.lang) { await d.say(d.t('Say, for example: change language to French.')); return; }
        d.setTarget(command.lang);
        await d.say(d.t('Now translating into {{lang}}.', { lang: d.languageName(command.lang) }));
        return;
      }
      case 'repeat':
        if (!last) { await d.say(d.t('There is nothing to repeat yet. Say a sentence first.')); return; }
        set({ state: 'speaking' });
        await d.speak(last.translation, last.lang);
        return;
      case 'translate':
        if (!last) { await d.say(d.t('There is nothing to translate yet. Say a sentence first.')); return; }
        await translate(g, { text: last.original });
    }
  }

  /** Returns false if voice mode should stop trying. */
  let failures = 0;
  async function translate(g: number, what: { audio: Clip } | { text: string }): Promise<boolean> {
    const lang = d.languages().target;
    set({ state: 'translating' });
    let r;
    try {
      r = await d.translate(what);
    } catch (e) {
      if (g !== gen) return true;
      const kind = d.failure(e);
      if (kind === 'declined') { void d.tone('wrong'); await d.say(problem(e)); return true; }
      failures++;
      if (kind === 'limit' || kind === 'not-configured' || failures >= MOST_FAILURES) { await pause(g, problem(e)); return false; }
      void d.tone('wrong');
      await d.say(`${problem(e)} ${d.t('Still listening: say it again.')}`);
      await wait(1500 * 2 ** (failures - 1)); // 1.5 s, then 3 s, before asking the server again
      return true;
    }
    if (g !== gen) return true;
    failures = 0;
    const command = 'audio' in what ? parseCommand(r.original, d.names) : null;
    if (command) { await obey(g, command); return true; }
    if (!r.original || !r.translation) return true; // a cough, a door, the radio: nothing to say about it
    const heard = { ...r, lang };
    set({ last: heard, state: 'speaking' });
    await d.speak(heard.translation, heard.lang);
    return true;
  }

  async function cycle(g: number) {
    let tone = true;
    let micFailures = 0;
    while (g === gen) {
      const hold = d.hold();
      if (hold) {
        set({ state: 'waiting', hold, level: 0 });
        await free(g);
        if (g !== gen) return;
        set({ hold: null });
        if (hold === 'app') await d.say(d.t('Voice mode is still on. Listening again.'));
        tone = true;
        continue;
      }
      set({ state: 'listening', hold: null });
      if (tone) {
        await d.tone('listen'); // the sign to speak
        tone = false;
        if (g !== gen) return;
        continue; // something may have started meanwhile
      }
      const got = await listen(g);
      if (g !== gen) return;
      if (got.kind !== 'clip') {
        if (got.kind === 'quiet' || got.kind === 'held') continue;
        const e = got.kind === 'error' ? got.error : new MicError('unavailable');
        if (e instanceof MicError && e.reason === 'denied') { turnOff(false); await d.say(problem(e)); return; }
        if (++micFailures >= MOST_FAILURES) { await pause(g, problem(e)); return; }
        await wait(1000 * micFailures);
        tone = true;
        continue;
      }
      micFailures = 0;
      void d.tone('listened'); // heard: now translating
      if (!(await translate(g, { audio: got.clip }))) return;
      tone = true;
    }
  }

  async function turnOn() {
    const was = get().state;
    if (was !== 'off' && was !== 'paused') return;
    const g = ++gen;
    failures = 0;
    d.stopSound();
    set({ state: 'starting', why: '', hold: null });
    const rec = d.recorder();
    try {
      if (!rec) throw new MicError('unavailable');
      await rec.ask();
    } catch (e) {
      if (g !== gen) return;
      gen++;
      set({ state: 'off' });
      void d.tone('wrong');
      await d.say(problem(e));
      return;
    }
    if (g !== gen) return;
    await d.say(was === 'paused' ? d.t('Voice mode is on again. You can start speaking.') : d.t('Voice mode is on. You can start speaking.'));
    if (g !== gen) return;
    await cycle(g);
  }

  /** Stops listening, translating and speaking at once. */
  function turnOff(announce = true) {
    if (get().state === 'off') return;
    gen++;
    interrupt?.();
    d.recorder()?.cancel();
    d.stopSound();
    set({ state: 'off', level: 0, hold: null, why: '' });
    if (announce) void d.say(d.t('Voice mode is off.'));
  }

  return {
    turnOn,
    turnOff,
    toggle: () => (get().state === 'off' || get().state === 'paused' ? turnOn() : (turnOff(), Promise.resolve())),
    /** Says the last translation again, without leaving voice mode. */
    async replay() {
      const last = get().last;
      if (!last) return;
      const listening = get().state === 'listening';
      if (listening) { interrupt?.(); }
      await d.speak(last.translation, last.lang);
    },
  };
}
export type VoiceMode = ReturnType<typeof createVoiceMode>;
