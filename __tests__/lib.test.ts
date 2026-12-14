import { dropIndex } from '@/lib/drop';
import { toRomaji, tokenRomaji } from '@/lib/kana';
import { applyFreezes, currentStreak, levelFor } from '@/lib/streak';
import { BOX, checkStroke, type Pt } from '@/lib/strokes';
import { pronunciationScore } from '@/lib/text';

const day = (xp: number) => ({ xp, minutes: 1, reviews: 0, tested: 0, recalled: 0 });

test('romaji', () => {
  expect(['がっこう', 'しゃしん', 'きょう', 'コーヒー', 'ちょっと', 'まっちゃ'].map(toRomaji)).toEqual(['gakkou', 'shashin', 'kyou', 'koohii', 'chotto', 'matcha']);
  expect(tokenRomaji('は')).toBe('wa');
  expect(tokenRomaji('学生', 'がくせい')).toBe('gakusei');
});
test('streak counts back from today or yesterday', () => {
  const days = { '2026-01-08': day(10), '2026-01-09': day(10), '2026-01-10': day(10) };
  expect(currentStreak(days, '2026-01-10')).toBe(3);
  expect(currentStreak(days, '2026-01-11')).toBe(3);
  expect(currentStreak(days, '2026-01-12')).toBe(0);
});
test('freezes cover missed days only when there are enough', () => {
  const days = { '2026-02-28': day(10) };
  const r = applyFreezes(days, 1, '2026-03-02')!;
  expect(r.freezes).toBe(0);
  expect(currentStreak(r.days, '2026-03-02')).toBe(1);
  expect(applyFreezes(days, 1, '2026-03-03')).toBeNull();
});
test('levels', () => {
  expect(levelFor(0).level).toBe(1);
  expect(levelFor(99).level).toBe(1);
  expect(levelFor(100).level).toBe(2);
});
test('stroke checking', () => {
  const ref = Array.from({ length: 16 }, (_, i): Pt => [10 + i * 5, BOX / 2]);
  const wobbly = ref.map(([x, y], i): Pt => [x + 2, y + (i % 2 ? 3 : -3)]);
  expect(checkStroke(wobbly, ref)).toBe('ok');
  expect(checkStroke([...ref].reverse(), ref)).toBe('reversed');
  expect(checkStroke(ref.map(([x, y]): Pt => [y, x]), ref)).toBe('off');
});
test('pronunciation score accepts kanji or kana', () => {
  expect(pronunciationScore('私は学生です', ['私は学生です。', 'わたしはがくせいです。'])).toBe(100);
  expect(pronunciationScore('ワタシハ', ['わたしは'])).toBe(100);
  expect(pronunciationScore('', ['はい'])).toBe(0);
  expect(pronunciationScore('こんばんは', ['こんにちは'])).toBeLessThan(80);
});

test('a dropped tile lands where it was let go', () => {
  const r = (x: number, y: number) => ({ x, y, width: 50, height: 40 });
  const rects = [r(0, 0), r(60, 0), r(0, 50)]; // two rows
  expect(dropIndex(rects, 10, 20)).toBe(0);
  expect(dropIndex(rects, 45, 20)).toBe(1);
  expect(dropIndex(rects, 200, 20)).toBe(2);
  expect(dropIndex(rects, 40, 70)).toBe(3);
  expect(dropIndex([], 5, 5)).toBe(0);
});
