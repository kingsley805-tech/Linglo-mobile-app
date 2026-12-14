/** Decides when someone has finished speaking, from how loud the microphone is (decibels, 0 = loudest). */
const ABOVE_NOISE = 10;
const FAINTEST_VOICE = -52;
/** Louder than this is a voice even before there has been any quiet to compare it with. */
const SURELY_VOICE = -28;
const SPEECH_MS = 250;
/** Quieter than any room: a reading of no sound at all. */
const EMPTY = -100;
const PAUSE_MS = 1200;
const NOBODY_MS = 6000;
export const LONGEST_MS = 30_000;

export type Verdict = 'finished' | 'nobody' | null;

/** `pauseMs`: how long a silence ends what was said. `nobodyMs`: how long to wait for anyone to start. */
export interface Ears { pauseMs?: number; nobodyMs?: number }

export class SilenceDetector {
  private readonly pauseMs: number;
  private readonly nobodyMs: number;
  constructor({ pauseMs = PAUSE_MS, nobodyMs = NOBODY_MS }: Ears = {}) { this.pauseMs = pauseMs; this.nobodyMs = nobodyMs; }
  private begin: number | null = null;
  private noise = SURELY_VOICE - ABOVE_NOISE;
  private last = 0;
  private spokenMs = 0;
  private loudAt = 0;
  private seen = new Set<number>();

  /** `level` is undefined where the device doesn't report one; then only the time limit counts. */
  feed(level: number | undefined, now: number): Verdict {
    if (this.begin === null) { this.begin = now; this.last = now; }
    const step = now - this.last;
    this.last = now;
    if (now - this.begin >= LONGEST_MS) return 'finished';
    if (level === undefined || !Number.isFinite(level)) return null;
    if (this.seen.size < 3) this.seen.add(level);
    // Falls quickly to the quiet moments and rises slowly, so a fan that comes on stops counting as a voice.
    // Android reads "nothing at all" now and then between real readings: those would make any noise look like talking.
    if (level > EMPTY) this.noise = level < this.noise ? this.noise + (level - this.noise) * 0.35 : this.noise + Math.min(level - this.noise, (step / 1000) * 1.5);
    if (level > Math.max(this.noise + ABOVE_NOISE, FAINTEST_VOICE)) { this.spokenMs += step; this.loudAt = now; }
    if (this.spokenMs >= SPEECH_MS) return now - this.loudAt >= this.pauseMs ? 'finished' : null;
    // A meter that never moves is broken, so it can't say that nobody spoke.
    return this.seen.size >= 3 && now - this.begin >= this.nobodyMs ? 'nobody' : null;
  }
}
