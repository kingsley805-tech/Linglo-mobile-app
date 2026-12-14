import { DAY, MIN, forecast, formatInterval, intervalDays, newCard, preview, retrievability, schedule } from '@/lib/srs';
import type { SRSCard } from '@/types';

const T0 = new Date(2026, 0, 10, 12).getTime();
const fresh = () => newCard({ id: 'x', kind: 'word', lang: 'ja', level: 'N5', front: '水', reading: 'みず', back: 'water' }, T0);
const mature = (): SRSCard => ({ ...fresh(), state: 'review', stability: 10, difficulty: 5, reps: 5, lastReview: T0 - 10 * DAY, due: T0 });

describe('FSRS scheduler', () => {
  it('recall probability is 100% at once and 90% at the stability interval', () => {
    expect(retrievability(0, 5)).toBe(1);
    expect(retrievability(5, 5)).toBeCloseTo(0.9, 5);
    expect(intervalDays(7)).toBe(7);
  });
  it('steps new cards through learning before long intervals', () => {
    expect(schedule(fresh(), 1, T0).due - T0).toBe(1 * MIN);
    const good = schedule(fresh(), 3, T0);
    expect(good.state).toBe('learning');
    expect(good.due - T0).toBe(10 * MIN);
    const graduated = schedule(good, 3, T0 + 10 * MIN);
    expect(graduated.state).toBe('review');
    expect(graduated.due - (T0 + 10 * MIN)).toBeGreaterThanOrEqual(DAY);
  });
  it('Easy graduates a new card immediately', () => {
    const c = schedule(fresh(), 4, T0);
    expect(c.state).toBe('review');
    expect(c.due - T0).toBeGreaterThan(7 * DAY);
  });
  it('orders intervals Again < Hard < Good < Easy', () => {
    const due = ([1, 2, 3, 4] as const).map((r) => schedule(mature(), r, T0).due);
    expect([...due].sort((a, b) => a - b)).toEqual(due);
    expect(new Set(due).size).toBe(4);
  });
  it('grows stability on success, cuts it on a lapse and counts the lapse', () => {
    expect(schedule(mature(), 3, T0).stability).toBeGreaterThan(10);
    const lapse = schedule(mature(), 1, T0);
    expect(lapse.stability).toBeLessThan(10);
    expect(lapse.lapses).toBe(1);
    expect(lapse.state).toBe('learning');
  });
  it('rewards a late successful recall more than an early one', () => {
    const late = { ...mature(), lastReview: T0 - 20 * DAY };
    expect(schedule(late, 3, T0).stability).toBeGreaterThan(schedule(mature(), 3, T0).stability);
  });
  it('keeps difficulty within 1..10', () => {
    let hard = mature();
    let easy = mature();
    for (let i = 0; i < 40; i++) {
      hard = schedule(hard, 1, T0 + i * DAY);
      easy = schedule(easy, 4, T0 + i * DAY);
    }
    expect(hard.difficulty).toBeLessThanOrEqual(10);
    expect(easy.difficulty).toBeGreaterThanOrEqual(1);
  });
  it('does not mutate its input', () => {
    const c = Object.freeze(mature());
    expect(() => schedule(c, 3, T0)).not.toThrow();
  });
  it('previews and formats intervals', () => {
    expect(preview(fresh(), T0).slice(0, 3)).toEqual(['1m', '6m', '10m']);
    expect([formatInterval(3 * DAY), formatInterval(60 * DAY), formatInterval(730 * DAY)]).toEqual(['3d', '2mo', '2.0y']);
  });
  it('forecasts overdue cards as today', () => {
    expect(forecast([{ ...mature(), due: T0 - 3 * DAY }, { ...mature(), due: T0 + DAY }], T0, 3)).toEqual([1, 1, 0]);
  });
});
