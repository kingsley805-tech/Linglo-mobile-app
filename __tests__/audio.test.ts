import { useAudioState } from '@/services/audio';
import { baseLang, speechChunks, voicesFor, type Voice } from '@/lib/voices';
import { languages } from '@/data';

const mockSpoken: { text: string; locale: string; voice: string }[] = [];
let mockVoices: Voice[] = [];
let mockFail: string[] = [];
let mockHold = false;
jest.mock('@/services/tts', () => ({
  tts: {
    canPause: true, known: () => mockVoices, voices: async () => mockVoices, stop: () => {}, pause: () => {}, resume: () => {},
    speak: (u: { text: string; locale: string; voice: string; onStart: () => void; onDone: () => void; onError: (r: string) => void }) => {
      if (mockFail.includes(u.voice)) { u.onError('failed'); return; }
      mockSpoken.push({ text: u.text, locale: u.locale, voice: u.voice });
      u.onStart();
      if (!mockHold) u.onDone();
    },
  },
}));
const mockClips: { src: string; rate: number }[] = [];
let mockClipWorks = true;
jest.mock('expo-audio', () => ({
  setAudioModeAsync: async () => {},
  createAudioPlayer: (src: string) => {
    let tell: (s: object) => void = () => {};
    return {
      isLoaded: true, setPlaybackRate: (rate: number) => { mockClips.push({ src, rate }); }, remove: () => {}, pause: () => {},
      addListener: (_e: string, f: typeof tell) => { tell = f; },
      play: () => { if (!mockClipWorks) tell({ error: 'no' }); else if (!mockHold) { tell({ playing: true, isLoaded: true }); tell({ didJustFinish: true }); } else tell({ playing: true, isLoaded: true }); },
    };
  },
}));
let mockCloud: string | null = null;
const mockAsked: unknown[][] = [];
jest.mock('@/services/api', () => ({ serverEnabled: true, wakeServer: async () => true }));
jest.mock('@/services/cloudVoice', () => ({ CLOUD_CHUNK: 400, isCloudVoice: (id: string) => id.includes('Neural2'), cloudClip: async (...a: unknown[]) => { mockAsked.push(a); return mockCloud; } }));
jest.mock('expo-file-system', () => ({}));
jest.mock('@/stores/settings', () => ({ useSettings: { getState: () => ({ voiceRate: 1, voiceIds: { ja: 'ja2', es: 'ja2', en: 'en-GB-Neural2-A' }, slowAudio: false }) } }));

const { audio } = jest.requireActual<typeof import('@/services/audio')>('@/services/audio');
const v = (id: string, lang: string): Voice => ({ id, name: id, lang });
beforeEach(() => { audio.stop(); mockSpoken.length = 0; mockClips.length = 0; mockAsked.length = 0; mockCloud = null; mockClipWorks = true; mockFail = []; mockHold = false; mockVoices = [v('en', 'en-US'), v('ja', 'ja-JP'), v('ja2', 'ja-JP'), v('es', 'es-MX'), v('es2', 'es-ES'), v('hk', 'zh-HK')]; });

test('engine language codes are understood', () => {
  expect(['ja-JP', 'jpn-JPN', 'cmn_CN', 'arb', 'pt_BR'].map(baseLang)).toEqual(['ja', 'ja', 'zh', 'ar', 'pt']);
});
test('voices: right language only, exact region first, no joke voices, no Cantonese for Mandarin', () => {
  expect(voicesFor(mockVoices, 'es-ES').map((x) => x.id)).toEqual(['es2', 'es']);
  expect(voicesFor(mockVoices, 'zh-CN')).toEqual([]);
  expect(voicesFor([v('com.apple.speech.synthesis.voice.Bells', 'en-US'), v('nice', 'en-GB')], 'en-US')[0].id).toBe('nice');
  expect(voicesFor(mockVoices, 'ar-SA')).toEqual([]);
});
test('long text is split between sentences, and nothing is lost', () => {
  const text = 'One sentence here. '.repeat(30).trim();
  expect(speechChunks(text).join(' ')).toBe(text);
  expect(speechChunks(text).every((x) => x.length <= 180)).toBe(true);
});
test.each(languages.map((l) => [l.id, l.locale] as const))('%s is spoken by its own voice', async (lang, locale) => {
  mockVoices = languages.map((l) => v(`voice-${l.id}`, l.locale));
  await audio.play({ text: 'x', lang });
  expect(mockSpoken).toEqual([{ text: 'x', locale, voice: `voice-${lang}` }]);
});
test('a chosen voice is used for its own language and ignored for others', async () => {
  await audio.play({ text: 'a', lang: 'ja' });
  await audio.play({ text: 'b', lang: 'es' });
  expect(mockSpoken.map((s) => s.voice)).toEqual(['ja2', 'es2']);
});
test('with no voice for the language it stays silent and says so', async () => {
  await audio.play({ text: 'x', lang: 'ar', key: 'k' } as never, { key: 'k' });
  expect(mockSpoken).toEqual([]);
  expect(useAudioState.getState()).toMatchObject({ status: 'idle', error: { key: 'k', reason: 'no-voice', lang: 'ar' } });
});
test('with no device voice, Google is asked patiently, even if a device voice was picked once', async () => {
  mockCloud = 'file:///ar.mp3';
  await audio.play({ text: 'x', lang: 'ar' });
  expect(mockAsked.at(-1)).toEqual(['x', 'ar', '', true]);
  expect(mockClips.at(-1)?.src).toBe('file:///ar.mp3');
  expect(useAudioState.getState().error).toBeNull();
  mockVoices = [];
  await audio.play({ text: 'y', lang: 'es' }); // es has a device voice picked in settings, but the device has none now
  expect(mockAsked.at(-1)).toEqual(['y', 'es', '', true]);
});
test('with a device voice to fall back on, Google is not waited for', async () => {
  await audio.play({ text: 'x', lang: 'ja' });
  await audio.play({ text: 'z', lang: 'en' });
  expect(mockAsked.at(-1)).toEqual(['z', 'en', 'en-GB-Neural2-A', false]);
});
test('if the first voice fails the next one in the same language takes over; if all fail it says so', async () => {
  mockFail = ['es2'];
  await audio.play({ text: 'x', lang: 'es' });
  expect(mockSpoken.map((s) => s.voice)).toEqual(['es']);
  mockFail = ['es', 'es2'];
  await audio.play({ text: 'x', lang: 'es' });
  expect(useAudioState.getState().error?.reason).toBe('failed');
});
test('pause, resume, and only one sound at a time', async () => {
  mockHold = true;
  void audio.play({ text: 'one', lang: 'ja' }, { key: 'a' });
  await Promise.resolve();
  expect(useAudioState.getState()).toMatchObject({ playing: 'a', status: 'playing' });
  audio.pause();
  expect(useAudioState.getState().status).toBe('paused');
  audio.resume();
  expect(useAudioState.getState().status).toBe('playing');
  void audio.play({ text: 'two', lang: 'ja' }, { key: 'b' });
  await Promise.resolve();
  expect(useAudioState.getState().playing).toBe('b');
  audio.stop();
  expect(useAudioState.getState()).toMatchObject({ playing: null, status: 'idle' });
});

test('online, Google speaks first, in the language being learned, with the accent that was picked', async () => {
  mockCloud = 'https://x/a.mp3';
  await audio.play({ text: 'Hallo', lang: 'de' });
  await audio.play({ text: 'Hello', lang: 'en' }, { slow: true });
  expect(mockAsked).toEqual([['Hallo', 'de', '', true], ['Hello', 'en', 'en-GB-Neural2-A', false]]); // the mock device has no German voice
  expect(mockClips).toEqual([{ src: mockCloud, rate: 1 }, { src: mockCloud, rate: 0.6 }]);
  expect(mockSpoken).toEqual([]);
});
test('if Google is out of reach or its clip will not play, the device speaks instead', async () => {
  await audio.play({ text: 'x', lang: 'fr' });
  expect(useAudioState.getState().error?.reason).toBe('no-voice');
  mockVoices = [v('fr', 'fr-FR')];
  await audio.play({ text: 'x', lang: 'fr' });
  mockCloud = 'https://x/a.mp3';
  mockClipWorks = false;
  await audio.play({ text: 'y', lang: 'fr' });
  expect(mockSpoken.map((s) => [s.text, s.voice])).toEqual([['x', 'fr'], ['y', 'fr']]);
  expect(useAudioState.getState()).toMatchObject({ status: 'idle', error: null });
});
test('a device voice the learner picked is used instead of Google', async () => {
  mockCloud = 'https://x/a.mp3';
  await audio.play({ text: 'x', lang: 'ja' });
  expect(mockAsked).toEqual([]);
  expect(mockSpoken[0].voice).toBe('ja2');
});
