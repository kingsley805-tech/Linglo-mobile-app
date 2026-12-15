/**
 * The only place Linglo plays sound. Lookup order: recorded clip (bundled, on disk, or CDN), Google's voice, then the device's own voice.
 * Starting a clip always stops the previous one, so callers never need to coordinate.
 */
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { Directory, File, Paths } from 'expo-file-system';
import { AppState, Platform } from 'react-native';
import { create } from 'zustand';
import { getCourse, getScripts, kanjiItems, languageById } from '@/data';
import { speechChunks, voicesFor } from '@/lib/voices';
import { plain } from '@/lib/tokenizer';
import { useSettings } from '@/stores/settings';
import { CLOUD_CHUNK, cloudClip, isCloudVoice } from './cloudVoice';
import { serverEnabled, wakeServer } from './api';
import { tts } from './tts';

/** Clips shipped inside the app: { 'ja/kana/hiragana_a.mp3': require('@assets/audio/ja/kana/hiragana_a.mp3') } */
const bundled: Record<string, number> = {};
const CDN = process.env.EXPO_PUBLIC_AUDIO_BASE_URL?.replace(/\/$/, '');
const SLOW = 0.6;
/** A voice that hasn't started by now isn't going to. */
const START_MS = 8000;
/** A clip that hasn't moved for this long isn't going to. */
const STUCK_MS = 5000;

export interface Speakable { text: string; lang: string; audio_normal?: string | null; audio_slow?: string | null }
export interface AudioError { key: string; reason: 'no-voice' | 'failed'; lang: string }
interface AudioState {
  /** Which AudioButton is currently sounding, by its key. */
  playing: string | null;
  status: 'idle' | 'loading' | 'playing' | 'paused';
  error: AudioError | null;
}
export const useAudioState = create<AudioState>(() => ({ playing: null, status: 'idle', error: null }));

class AudioService {
  private player: AudioPlayer | null = null;
  /** Bumped by every play/stop; async work from an older play checks it and gives up. */
  private turn = 0;
  /** Languages the learner has already been told have no voice, so autoplay doesn't repeat it on every card. */
  private told = new Set<string>();

  async configure() {
    void tts.voices(); // browsers load these in the background: ask early
    void wakeServer(); // a sleeping server takes a while to wake: start it now, not on the first tap
    await setAudioModeAsync({ playsInSilentMode: useSettings.getState().playInSilentMode, interruptionMode: 'duckOthers', allowsRecording: false }).catch(() => {});
  }

  stop() {
    this.turn++;
    this.release();
    tts.stop();
    useAudioState.setState({ playing: null, status: 'idle' });
  }

  /** Holds the current sound where it is. Android speech can't pause, so there it stops and the next play starts over. */
  pause() {
    if (useAudioState.getState().status !== 'playing') { this.stop(); return; }
    if (this.player) this.player.pause();
    else if (tts.canPause) tts.pause();
    else { this.stop(); return; }
    useAudioState.setState({ status: 'paused' });
  }
  resume() {
    if (useAudioState.getState().status !== 'paused') return;
    if (this.player) this.player.play();
    else tts.resume();
    useAudioState.setState({ status: 'playing' });
  }

  /** Resolves when playback finishes or is interrupted. `auto` = the app started it, so a browser refusing to play isn't an error. */
  async play(item: Speakable, opts: { slow?: boolean; repeat?: number; key?: string; auto?: boolean } = {}) {
    if (!item.text) return;
    this.stop();
    const turn = this.turn;
    const key = opts.key ?? item.text;
    useAudioState.setState({ playing: key, status: 'loading', error: null });
    for (let i = 0; i < (opts.repeat ?? 1) && turn === this.turn; i++) {
      const problem = await this.once(item, opts.slow ?? useSettings.getState().slowAudio, turn);
      if (turn !== this.turn) return;
      if (!problem) continue;
      if (problem === 'blocked' && opts.auto) break;
      if (problem === 'no-voice' && opts.auto && this.told.has(item.lang)) break;
      if (problem === 'no-voice') this.told.add(item.lang);
      useAudioState.setState({ error: { key, reason: problem === 'no-voice' ? 'no-voice' : 'failed', lang: item.lang } });
      break;
    }
    if (turn === this.turn) useAudioState.setState({ playing: null, status: 'idle' });
  }

  /** Plays a local file, e.g. the learner's own recording. */
  async playFile(uri: string) {
    this.stop();
    const turn = this.turn;
    useAudioState.setState({ playing: uri, status: 'loading', error: null });
    await this.clip(uri, 1, turn);
    if (turn === this.turn) useAudioState.setState({ playing: null, status: 'idle' });
  }

  /** Plays items one after another until finished or interrupted. */
  async queue(items: Speakable[]) {
    for (const item of items) {
      const before = this.turn + 1;
      await this.play(item);
      if (this.turn !== before) return;
    }
  }

  /** Downloads every clip of a course for offline use. Returns how many are on disk, or null when no CDN is configured. */
  async downloadPack(lang: string, onProgress?: (done: number, total: number) => void) {
    if (Platform.OS === 'web') return null;
    if (!CDN) return this.downloadSpeech(lang, onProgress);
    const course = getCourse(lang);
    const items = [...course.vocab, ...course.sentences, ...kanjiItems, ...getScripts(lang).flatMap((s) => s.characters)];
    const paths = items.flatMap((i) => [i.audio_normal, i.audio_slow]).filter((p): p is string => !!p);
    let ok = 0;
    for (const [i, p] of paths.entries()) {
      if (await this.cached(p)) ok++;
      onProgress?.(i + 1, paths.length);
    }
    return ok;
  }

  /** The same from Google's voice: every word and sentence, for a phone that will be offline. */
  private async downloadSpeech(lang: string, onProgress?: (done: number, total: number) => void) {
    if (!serverEnabled) return null;
    const course = getCourse(lang);
    const texts = [...new Set([...course.vocab.map((v) => plain(v.text)), ...course.sentences.map((s) => plain(s.jp)), ...getScripts(lang).flatMap((s) => s.characters.map((c) => c.say ?? c.text))])];
    const voice = useSettings.getState().voiceIds?.[lang] ?? '';
    let ok = 0;
    for (const [i, text] of texts.entries()) {
      if (await cloudClip(text, lang, isCloudVoice(voice) ? voice : '')) ok++;
      else if (!ok && i > 4) break; // not reachable: no point in asking hundreds of times
      onProgress?.(i + 1, texts.length);
    }
    return ok;
  }

  /** Warms the cache for items about to be shown. */
  preload(items: Speakable[]) {
    for (const i of items) if (i.audio_normal) void this.source(i.audio_normal);
  }

  private release() {
    this.player?.remove();
    this.player = null;
  }

  /** Returns what went wrong, or null. */
  private async once(item: Speakable, slow: boolean, turn: number): Promise<'no-voice' | 'failed' | 'blocked' | null> {
    const path = slow ? (item.audio_slow ?? item.audio_normal) : item.audio_normal;
    const src = path ? await this.source(path) : null;
    if (turn !== this.turn) return null;
    if (src !== null) {
      const rate = slow && path === item.audio_normal ? SLOW : 1;
      if (await this.clip(src, rate, turn)) return null;
      if (turn !== this.turn) return null;
    }
    const { voiceRate, voiceIds } = useSettings.getState();
    const voice = voiceIds?.[item.lang] ?? '';
    const { locale } = languageById(item.lang);
    // Without waiting if possible: some browsers only allow sound in the same instant as the tap.
    const usable = voicesFor(tts.known() ?? (await tts.voices()), locale);
    if (turn !== this.turn) return null;
    // Someone who picked one of their device's voices gets that one. With none to fall back on, Google's is worth waiting for.
    if (!voice || isCloudVoice(voice) || !usable.length) {
      const said = await this.cloud(item, isCloudVoice(voice) ? voice : '', voiceRate * (slow ? SLOW : 1), turn, !usable.length);
      if (turn !== this.turn || said) return null;
    }
    if (!usable.length) return 'no-voice';
    const chosen = usable.find((v) => v.id === voice);
    const rate = voiceRate * (slow ? SLOW : 0.95);
    for (const text of speechChunks(item.text)) {
      // If the first choice fails, e.g. an online voice with no connection, try the next one in the same language.
      const tries = [...new Set([...(chosen ? [chosen] : []), ...usable])].slice(0, 2);
      for (const [i, v] of tries.entries()) {
        const problem = await this.speak(text, locale, v.id, rate, turn);
        if (turn !== this.turn) return null;
        if (!problem) break;
        if (problem === 'blocked' || i === tries.length - 1) return problem;
      }
    }
    return null;
  }

  /** Speaks with Google's voice. Returns false if it couldn't start, so that the device can do it instead. */
  private async cloud(item: Speakable, voice: string, rate: number, turn: number, patient: boolean) {
    if (!serverEnabled) return false;
    const chunks = speechChunks(item.text, CLOUD_CHUNK);
    for (const [i, text] of chunks.entries()) {
      const uri = await cloudClip(text, item.lang, voice, patient);
      if (turn !== this.turn) return true;
      // Once part of it has been said, starting again in another voice would only confuse.
      if (!uri || !(await this.clip(uri, rate, turn))) return i > 0;
      if (turn !== this.turn) return true;
    }
    return true;
  }

  private async source(path: string): Promise<number | string | null> {
    if (bundled[path]) return bundled[path];
    if (!CDN) return null;
    return Platform.OS === 'web' ? `${CDN}/${path}` : this.cached(path);
  }

  private async cached(path: string): Promise<string | null> {
    try {
      const file = new File(Paths.document, 'audio', path.replace(/\//g, '_'));
      if (file.exists) return file.uri;
      const dir = new Directory(Paths.document, 'audio');
      if (!dir.exists) dir.create({ intermediates: true });
      return (await File.downloadFileAsync(`${CDN}/${path}`, file)).uri;
    } catch {
      return null; // offline or no such clip: the caller falls back to TTS
    }
  }

  /** Returns false when the clip could not be played. */
  private clip(src: number | string, rate: number, turn: number) {
    return new Promise<boolean>((resolve) => {
      try {
        const p = createAudioPlayer(src);
        this.player = p;
        p.shouldCorrectPitch = true;
        p.setPlaybackRate(rate, 'high'); // slower, not deeper
        let started = false;
        let at = 0;
        let movedAt = Date.now();
        const poll = setInterval(() => {
          if (turn !== this.turn) { done(true); return; }
          if (p.currentTime !== at || useAudioState.getState().status === 'paused') { at = p.currentTime; movedAt = Date.now(); }
          // Not loading, or frozen part-way: without this the button would stay lit for good.
          if (Date.now() - movedAt > STUCK_MS) done(at > 1);
        }, 200);
        const done = (ok: boolean) => {
          clearInterval(poll);
          if (this.player === p) this.release();
          resolve(ok);
        };
        p.addListener('playbackStatusUpdate', (s) => {
          if (s.didJustFinish) done(true);
          else if (s.error) done(started); // e.g. the browser wants a tap first
          else if (s.playing && s.isLoaded) { started = true; if (turn === this.turn) useAudioState.setState({ status: 'playing' }); }
        });
        p.play();
      } catch {
        resolve(false);
      }
    });
  }

  private speak(text: string, locale: string, voice: string, rate: number, turn: number) {
    return new Promise<'failed' | 'blocked' | null>((resolve) => {
      const late = setTimeout(() => { if (turn === this.turn) tts.stop(); resolve('failed'); }, START_MS);
      const end = (problem: 'failed' | 'blocked' | null) => { clearTimeout(late); resolve(problem); };
      tts.speak({
        text, locale, voice, rate,
        onStart: () => { clearTimeout(late); if (turn === this.turn && useAudioState.getState().status === 'loading') useAudioState.setState({ status: 'playing' }); },
        onDone: () => end(null), onError: end,
      });
    });
  }
}
export const audio = new AudioService();
// Back from another app after a while: the server may have gone to sleep meanwhile.
AppState.addEventListener('change', (s) => { if (s === 'active') void wakeServer(); });

// ---------- Sound effects ----------
const files = {
  tap: require('@assets/sfx/tap.wav'),
  correct: require('@assets/sfx/correct.wav'),
  wrong: require('@assets/sfx/wrong.wav'),
  levelup: require('@assets/sfx/levelup.wav'),
  streak: require('@assets/sfx/streak.wav'),
  listen: require('@assets/sfx/listen.wav'),
  listened: require('@assets/sfx/listened.wav'),
};
export type Sfx = keyof typeof files;
const players: Partial<Record<Sfx, AudioPlayer>> = {};

/** `always`: the sound carries meaning, e.g. that the microphone is on, so it plays even with sound effects off. */
export function sfx(name: Sfx, always = false) {
  if (!always && !useSettings.getState().sfx) return;
  try {
    const p = (players[name] ??= createAudioPlayer(files[name]));
    void p.seekTo(0);
    p.play();
  } catch {
    // a missing sound effect must never break the UI
  }
}
