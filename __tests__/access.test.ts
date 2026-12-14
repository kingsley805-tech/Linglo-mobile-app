import { getCourse, languages } from '@/data';
import { lessonStatus, pathStatus } from '@/features/learn/path';
import { buyPlus, initPurchases, PURCHASES_ENABLED, restorePlus, usePlus } from '@/services/purchases';

const mockConfigure = jest.fn();
jest.mock('react-native-purchases', () => ({ default: { configure: mockConfigure } }));
jest.mock('@/services/kv', () => ({ kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} } }));

test('nothing can be bought while purchases are off', async () => {
  expect(PURCHASES_ENABLED).toBe(false);
  await initPurchases();
  expect([await buyPlus('monthly'), await buyPlus('yearly'), await restorePlus()]).toEqual(['error', 'error', false]);
  expect(mockConfigure).not.toHaveBeenCalled();
  expect(usePlus.getState().isPlus).toBe(false); // access doesn't come from pretending someone paid
});
test.each(languages.map((l) => l.id))('every %s lesson is open to a brand-new learner', (lang) => {
  const { units } = getCourse(lang);
  for (const knowsKana of [false, true]) {
    const status = Object.values(pathStatus(units, {}, true, knowsKana));
    expect(status.filter((s) => s === 'current')).toHaveLength(1);
    expect(status.every((s) => s === 'current' || s === 'open')).toBe(true);
  }
  expect(lessonStatus(units.at(-1)!.lessons.at(-1)!.id, {}, true, false)).toBe('open');
});
