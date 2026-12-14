import { LONGEST_MS, SilenceDetector } from '@/lib/silence';
import { parseCommand } from '@/lib/voiceCommands';

const NAMES = { de: ['German', 'Alemán'], fr: ['French', 'Francés'] };

/** Feeds [level, ms] stretches, with a little wobble, and returns the first verdict and when it came. */
function listen(stretches: [number | undefined, number][]) {
  const d = new SilenceDetector();
  let now = 0;
  for (const [level, ms] of stretches) {
    for (const end = now + ms; now < end; now += 100) {
      const v = d.feed(level === undefined ? undefined : level + (now % 300) / 300, now);
      if (v) return [v, now] as const;
    }
  }
  return null;
}

test('listening ends soon after the speaker does, and not at a short pause', () => {
  const [verdict, at] = listen([[-60, 600], [-20, 1500], [-60, 900], [-20, 1000], [-60, 5000]])!;
  expect(verdict).toBe('finished');
  expect(at).toBeGreaterThan(5000);
  expect(at).toBeLessThan(5500);
});
test('someone who starts talking at once is heard', () => expect(listen([[-20, 1500], [-60, 4000]])?.[0]).toBe('finished'));
test('steady noise is not a voice', () => expect(listen([[-35, 20_000]])?.[0]).toBe('nobody'));
test('a voice is heard over steady noise', () => expect(listen([[-35, 1000], [-15, 1500], [-35, 4000]])?.[0]).toBe('finished'));
test('a voice over a fan still ends when Android reads silence between readings', () => {
  const d = new SilenceDetector();
  const at = (i: number, loud: boolean) => (i % 4 === 0 ? -160 : loud ? -18 : -44 + (i % 3));
  let verdict = null;
  let i = 0;
  for (; i < 300 && !verdict; i++) verdict = d.feed(at(i, i >= 10 && i < 30), i * 100);
  expect(verdict).toBe('finished');
  expect(i * 100).toBeLessThan(5000);
});
test('without a working meter only the time limit ends it', () => {
  expect(listen([[undefined, LONGEST_MS - 500]])).toBeNull();
  expect(listen([[undefined, LONGEST_MS + 500]])).toEqual(['finished', LONGEST_MS]);
});

test.each([
  ['Repeat translation.', { type: 'repeat' }], ['Translate this', { type: 'translate' }], ['Stop speaking!', { type: 'stop' }], ['Start recording, please.', { type: 'record' }],
  ['Change language.', { type: 'language' }], ['Change language to German.', { type: 'language', lang: 'de' }], ['Cambia el idioma a francés', { type: 'language', lang: 'fr' }], ['Change language to Klingon', { type: 'language' }],
  ['Good morning, how are you?', null], ['Please tell him to stop speaking.', null], ['I want to translate this letter', null], ['', null],
])('"%s"', (said, expected) => expect(parseCommand(said, NAMES)).toEqual(expected));
