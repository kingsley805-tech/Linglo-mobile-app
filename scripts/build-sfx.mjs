// Synthesises Linglo's sound effects (original, no samples). Run with: npm run build:sfx
import fs from 'node:fs';

const SR = 22050;
fs.mkdirSync('assets/sfx', { recursive: true });

/** notes: [frequency, start, duration, gain, 'soft'?] */
function wav(name, notes) {
  const total = Math.max(...notes.map((n) => n[1] + n[2])) + 0.05;
  const N = Math.floor(total * SR);
  const a = new Float32Array(N);
  for (const [f, s, d, g, soft] of notes) {
    for (let i = 0; i < d * SR; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.005) * Math.exp((-4 * t) / d);
      const p = 2 * Math.PI * f * t;
      a[Math.floor(s * SR) + i] += g * env * (soft ? Math.sin(p) : Math.sin(p) + 0.35 * Math.sin(2 * p) + 0.12 * Math.sin(3 * p));
    }
  }
  const b = Buffer.alloc(44 + N * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + N * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(N * 2, 40);
  a.forEach((v, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32000), 44 + i * 2));
  fs.writeFileSync(`assets/sfx/${name}.wav`, b);
}

wav('tap', [[900, 0, 0.05, 0.25, 'soft']]);
wav('correct', [[659, 0, 0.18, 0.35], [988, 0.09, 0.35, 0.35]]);
wav('wrong', [[220, 0, 0.18, 0.35, 'soft'], [185, 0.12, 0.3, 0.35, 'soft']]);
wav('levelup', [[523, 0, 0.2, 0.3], [659, 0.11, 0.2, 0.3], [784, 0.22, 0.2, 0.3], [1047, 0.33, 0.6, 0.35]]);
wav('listen', [[587, 0, 0.14, 0.4, 'soft'], [880, 0.12, 0.22, 0.4, 'soft']]); // the microphone is on: rising
wav('listened', [[880, 0, 0.14, 0.4, 'soft'], [587, 0.12, 0.22, 0.4, 'soft']]); // the microphone is off: falling
wav('streak', [[440, 0, 0.15, 0.3], [554, 0.08, 0.15, 0.3], [880, 0.16, 0.45, 0.3]]);
