/* eslint-disable react-hooks/refs -- gesture callbacks run on touch, not during render */
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { BOX, checkStroke, type Pt } from '@/lib/strokes';
import { sfx } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { radius, useTheme } from '@/theme';
import type { Glyph } from '@/types';
import { StrokeCanvas, type CanvasPath } from './StrokeCanvas';
import { T } from './T';

const toD = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

/**
 * Write a character one stroke at a time; each stroke is checked before the next.
 * `blind` hides the guide until a stroke has been missed twice. Reports the number of missed strokes when finished.
 */
export function DrawPad({ glyphs, size, blind, onComplete }: { glyphs: Glyph[]; size: number; blind?: boolean; onComplete: (misses: number) => void }) {
  const { c } = useTheme();
  const { t } = useTranslation();
  const strokes = useMemo(() => glyphs.flatMap((g) => g.strokes.map((s) => ({ d: s.d, dx: g.dx, dy: g.dy, scale: g.scale, pts: s.pts.map(([x, y]): Pt => [x * g.scale + g.dx, y * g.scale + g.dy]) }))), [glyphs]);
  const [done, setDone] = useState(0);
  const [tries, setTries] = useState(0); // misses on the current stroke
  const [message, setMessage] = useState('');
  const [ink, setInk] = useState<Pt[]>([]);
  const points = useRef<Pt[]>([]);
  const misses = useRef(0);

  const add = (x: number, y: number) => {
    points.current.push([(x / size) * BOX, (y / size) * BOX]);
    setInk([...points.current]);
  };
  const finish = () => {
    const drawn = points.current;
    points.current = [];
    setInk([]);
    const target = strokes[done];
    if (!target || drawn.length < 2) return;
    const small = target.scale < 1; // yōon glyphs are drawn smaller, so be more forgiving relative to size
    const verdict = checkStroke(drawn, target.pts, small ? 15 : 18);
    if (verdict === 'ok') {
      haptic.select();
      setMessage('');
      setTries(0);
      setDone(done + 1);
      if (done + 1 === strokes.length) { haptic.success(); onComplete(misses.current); } else sfx('tap');
    } else {
      haptic.error();
      misses.current++;
      setTries(tries + 1);
      setMessage(verdict === 'reversed' ? t('Right shape, other direction') : t('Not quite. Try that stroke again'));
    }
  };
  const pan = Gesture.Pan().runOnJS(true).minDistance(0).shouldCancelWhenOutside(false)
    .onBegin((e) => { points.current = []; add(e.x, e.y); })
    .onUpdate((e) => add(e.x, e.y))
    .onEnd(finish);

  const paths: CanvasPath[] = [
    ...strokes.map((s, i): CanvasPath => ({ ...s, color: i < done ? c.ink : !blind || (i === done && tries >= 2) ? (i === done && tries >= 1 ? c.warning : c.line) : 'transparent', width: 6 })).filter((p) => p.color !== 'transparent'),
    ...(ink.length > 1 ? [{ d: toD(ink), color: c.primary, width: 6, dx: 0, dy: 0, scale: 1 }] : []),
  ];
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <GestureDetector gesture={pan}>
        <View accessible accessibilityLabel={t('Drawing area. Stroke {{n}} of {{total}}', { n: Math.min(done + 1, strokes.length), total: strokes.length })} style={{ width: size, height: size, borderRadius: radius.lg, backgroundColor: c.surface, borderWidth: 2, borderColor: c.line, overflow: 'hidden', touchAction: 'none' } as object}>
          <StrokeCanvas paths={paths} size={size} />
        </View>
      </GestureDetector>
      <T v="small" color={message ? 'dangerText' : 'inkSoft'} accessibilityLiveRegion="polite">
        {message || (done === strokes.length ? t('Nicely written!') : t('Stroke {{n}} of {{total}}', { n: done + 1, total: strokes.length }))}
      </T>
    </View>
  );
}
