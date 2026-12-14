import { useEffect } from 'react';
import { useSharedValue, withTiming, Easing, cancelAnimation, useAnimatedProps, useReducedMotion, type SharedValue } from 'react-native-reanimated';
import Animated from 'react-native-reanimated';
import Svg, { G, Line, Path } from 'react-native-svg';
import { BOX } from '@/lib/strokes';
import { useTheme } from '@/theme';
import type { Glyph } from '@/types';

const APath = Animated.createAnimatedComponent(Path);
const UNITS_PER_SEC = 90;

function DrawnStroke({ d, len, start, pos, color }: { d: string; len: number; start: number; pos: SharedValue<number>; color: string }) {
  const props = useAnimatedProps(() => {
    const t = Math.min(1, Math.max(0, (pos.value - start) / len));
    return { strokeDashoffset: len * (1 - t), opacity: t > 0 ? 1 : 0 };
  });
  return <APath d={d} stroke={color} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray={`${len} ${len + 10}`} animatedProps={props} />;
}

const GAP = 18; // pause between strokes, in path units

/** Gives every stroke its start position along one continuous drawing. */
function timeline(glyphs: Glyph[]) {
  let total = 0;
  const groups = glyphs.map((g) => ({ ...g, strokes: g.strokes.map((s) => { const start = total; total += s.len + GAP; return { ...s, start }; }) }));
  return { groups, total };
}

/** Draws a character stroke by stroke. Change `run` to replay. */
export function StrokeAnimation({ glyphs, size, run, speed = 1 }: { glyphs: Glyph[]; size: number; run: number; speed?: number }) {
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const pos = useSharedValue(0);
  const { groups, total } = timeline(glyphs);
  useEffect(() => {
    pos.value = reduced ? total : 0;
    if (!reduced) pos.value = withTiming(total, { duration: (total / (UNITS_PER_SEC * speed)) * 1000, easing: Easing.linear });
    return () => cancelAnimation(pos);
  }, [run, speed, total, reduced, pos]);
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${BOX} ${BOX}`} accessibilityLabel="Stroke order animation">
      <Line x1={BOX / 2} y1={4} x2={BOX / 2} y2={BOX - 4} stroke={c.line} strokeDasharray="3 4" />
      <Line x1={4} y1={BOX / 2} x2={BOX - 4} y2={BOX / 2} stroke={c.line} strokeDasharray="3 4" />
      {groups.map((g, gi) => (
        <G key={gi} transform={`translate(${g.dx} ${g.dy}) scale(${g.scale})`}>
          {g.strokes.map((s, i) => <Path key={`b${i}`} d={s.d} stroke={c.line} strokeWidth={5.5} strokeLinecap="round" fill="none" />)}
          {g.strokes.map((s, i) => <DrawnStroke key={i} d={s.d} len={s.len} start={s.start} pos={pos} color={c.primary} />)}
        </G>
      ))}
    </Svg>
  );
}
