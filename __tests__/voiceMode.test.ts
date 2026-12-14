import { createVoiceMode, useVoiceMode, type Failure, type Hold } from '@/features/voice/voiceMode';
import { MicError, type Clip } from '@/services/mic';

class Offline extends Error { constructor(public kind: Failure) { super(kind); } }
const tick = () => new Promise<void>((r) => setImmediate(r));
async function until(what: string, ok: () => boolean) {
  for (let i = 0; i < 400; i++) { if (ok()) return; await tick(); }
  throw new Error(`never: ${what}`);
}

/** Voice mode with stand-ins for the microphone, server and voices, and a clock the test moves. */
function rig({ askFails }: { askFails?: MicError } = {}) {
  let clock = 0;
  let level: ((db: number | undefined) => void) | null = null;
  let lost: (() => void) | null = null;
  const log: string[] = [];
  const heard: string[] = []; // what the "server" will hear next, in order
  const failures: Failure[] = [];
  const holdListeners = new Set<() => void>();
  const state = { recording: false, starts: 0, target: 'de', hold: null as Hold, speaking: false, startFails: 0 };
  const recorder = {
    ask: async () => { if (askFails) throw askFails; },
    start: async (onLevel: (db: number | undefined) => void, onLost?: () => void) => {
      if (state.startFails > 0) { state.startFails--; throw new MicError('unavailable'); }
      if (state.speaking) log.push('ECHO: recording while speaking');
      state.recording = true; state.starts++; level = onLevel; lost = onLost ?? null;
    },
    stop: async (): Promise<Clip> => { state.recording = false; level = null; return { data: 'clip', mime: 'audio/wav' }; },
    cancel: () => { state.recording = false; level = null; },
  };
  const mode = createVoiceMode({
    recorder: () => recorder,
    translate: async (what) => {
      const original = 'text' in what ? what.text : heard.shift() ?? '';
      const f = failures.shift();
      if (f) throw new Offline(f);
      log.push(`translate:${state.target}:${original}`);
      return { original, translation: original ? `${original} [${state.target}]` : '', reading: '' };
    },
    failure: (e) => (e instanceof Offline ? e.kind : 'server'),
    languages: () => ({ target: state.target }),
    setTarget: (l) => { state.target = l; },
    languageName: (l) => l,
    speak: async (text, lang) => { state.speaking = true; log.push(`speak:${lang}:${text}`); await tick(); state.speaking = false; },
    say: async (text) => { log.push(`say:${text}`); },
    tone: async (name) => { log.push(`tone:${name}`); },
    stopSound: () => log.push('stopSound'),
    hold: () => state.hold,
    onHoldChange: (fn) => { holdListeners.add(fn); return () => holdListeners.delete(fn); },
    names: { de: ['German'], fr: ['French'] },
    t: (text, v) => text.replace(/\{\{(\w+)\}\}/g, (_, k: string) => v?.[k] ?? ''),
    wait: async () => {},
    now: () => clock,
  });
  /** Someone talks for `ms`, then is quiet until voice mode notices. */
  async function talk(said: string, ms = 1500) {
    await until('listening', () => state.recording && !!level);
    heard.push(said);
    for (let t = 0; t < ms; t += 100) { clock += 100; level?.(-15); }
    for (let t = 0; t < 3000 && level; t += 100) { clock += 100; level?.(-60); }
  }
  const setHold = (h: Hold) => { state.hold = h; holdListeners.forEach((f) => f()); };
  return { mode, log, state, talk, failures, setHold, quiet: (ms: number) => { for (let t = 0; t < ms && level; t += 100) { clock += 100; level?.(-60 + (t % 300) / 100); } }, lose: () => lost?.() };
}

beforeEach(() => useVoiceMode.setState({ state: 'off', last: null, micHolds: 0, hold: null, why: '' }));

test('once on, every sentence is translated and spoken, and listening starts again by itself', async () => {
  const r = rig();
  void r.mode.turnOn();
  await r.talk('Good morning');
  await until('first spoken', () => r.log.some((l) => l.startsWith('speak:de:Good morning')));
  await r.talk('How are you');
  await until('second spoken', () => r.log.includes('speak:de:How are you [de]'));
  expect(r.log.find((l) => l.startsWith('say:'))).toBe('say:Voice mode is on. You can start speaking.');
  expect(r.log.filter((l) => l.startsWith('translate'))).toEqual(['translate:de:Good morning', 'translate:de:How are you']);
  expect(r.log).not.toContain('ECHO: recording while speaking');
  await until('listening again', () => r.state.recording && r.state.starts === 3);
  expect(useVoiceMode.getState().last?.translation).toBe('How are you [de]');
  r.mode.turnOff();
});

test('a new target language is used from the next sentence on', async () => {
  const r = rig();
  void r.mode.turnOn();
  await r.talk('Hello');
  await until('spoken', () => r.log.includes('speak:de:Hello [de]'));
  r.state.target = 'fr';
  await r.talk('Thank you');
  await until('in French', () => r.log.includes('speak:fr:Thank you [fr]'));
  r.mode.turnOff();
});

test('silence and noise cost nothing: no translation is asked for and nothing is said', async () => {
  const r = rig();
  void r.mode.turnOn();
  await until('listening', () => r.state.recording);
  r.quiet(16_000); // nobody spoke: the recording quietly starts again
  await until('fresh recording', () => r.state.starts === 2 && r.state.recording);
  expect(r.log.filter((l) => l.startsWith('translate'))).toEqual([]);
  await r.talk(''); // a cough: the server hears no words
  await until('listening again', () => r.state.starts === 3 && r.state.recording);
  expect(r.log.filter((l) => l.startsWith('speak') || l.startsWith('say:') && !l.includes('Voice mode is on'))).toEqual([]);
  r.mode.turnOff();
});

test('turning it off while listening stops the microphone at once, and it stays off', async () => {
  const r = rig();
  void r.mode.turnOn();
  await until('listening', () => r.state.recording);
  r.mode.turnOff();
  expect(r.state.recording).toBe(false);
  expect(useVoiceMode.getState().state).toBe('off');
  for (let i = 0; i < 20; i++) await tick();
  expect(r.state.starts).toBe(1);
  expect(r.log).toContain('say:Voice mode is off.');
});

test('turning it off while a translation is playing stops the sound and doesn\'t listen again', async () => {
  const r = rig();
  void r.mode.turnOn();
  await r.talk('Good night');
  await until('speaking', () => r.state.speaking);
  r.mode.turnOff();
  for (let i = 0; i < 20; i++) await tick();
  expect(r.log).toContain('stopSound');
  expect(r.state.starts).toBe(1);
});

test('no connection: says so and keeps listening, but stops after three failures in a row instead of retrying for ever', async () => {
  const r = rig();
  r.failures.push('network', 'network', 'network');
  void r.mode.turnOn();
  await r.talk('One');
  await until('told', () => r.log.some((l) => l.includes('can\'t be reached') && l.includes('Still listening')));
  await r.talk('Two');
  await r.talk('Three');
  await until('paused', () => useVoiceMode.getState().state === 'paused');
  expect(r.state.recording).toBe(false);
  const starts = r.state.starts;
  for (let i = 0; i < 20; i++) await tick();
  expect(r.state.starts).toBe(starts);
  expect(r.log.at(-1)).toMatch(/Turn voice mode on again/);
  // Turning it on again carries on.
  void r.mode.turnOn();
  await r.talk('Back');
  await until('spoken', () => r.log.includes('speak:de:Back [de]'));
  r.mode.turnOff();
});

test('"turn off voice mode" and "change language to French" work hands-free', async () => {
  const r = rig();
  void r.mode.turnOn();
  await r.talk('Change language to French');
  await until('changed', () => r.state.target === 'fr');
  expect(r.log).toContain('say:Now translating into fr.');
  await r.talk('Turn off voice mode');
  await until('off', () => useVoiceMode.getState().state === 'off');
  expect(r.log.filter((l) => l.startsWith('speak'))).toEqual([]);
});

test('it waits while Linglo plays something else, or a screen uses the microphone, then listens again', async () => {
  const r = rig();
  void r.mode.turnOn();
  await until('listening', () => r.state.recording);
  r.setHold('audio');
  expect(r.state.recording).toBe(false);
  await until('waiting', () => useVoiceMode.getState().state === 'waiting');
  r.setHold(null);
  await until('listening again', () => r.state.recording && r.state.starts === 2);
  r.setHold('app');
  await until('waiting', () => useVoiceMode.getState().hold === 'app');
  r.setHold(null);
  await until('told', () => r.log.includes('say:Voice mode is still on. Listening again.'));
  r.mode.turnOff();
});

test('a microphone taken away again and again (a call) stops voice mode and says why', async () => {
  const r = rig();
  void r.mode.turnOn();
  for (let i = 1; i <= 3; i++) { await until('recording', () => r.state.recording && r.state.starts === i); r.lose(); }
  await until('paused', () => useVoiceMode.getState().state === 'paused');
  expect(useVoiceMode.getState().why).toMatch(/microphone isn't available/);
});

test('without permission it doesn\'t start, and says how to allow it', async () => {
  const r = rig({ askFails: new MicError('denied') });
  await r.mode.turnOn();
  expect(useVoiceMode.getState().state).toBe('off');
  expect(r.log.at(-1)).toMatch(/Allow it in your phone's settings/);
  expect(r.state.starts).toBe(0);
});
