import { useEffect, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming, type SharedValue } from 'react-native-reanimated';

const COLORS = ['#6C5CE7', '#FF6B6B', '#2ED573', '#FFB020', '#4FC3F7'];
interface Bit { x: number; drift: number; delay: number; spin: number; color: string; w: number; h: number }

function Piece({ b, p, height }: { b: Bit; p: SharedValue<number>; height: number }) {
  const style = useAnimatedStyle(() => {
    const t = Math.min(1, Math.max(0, (p.value - b.delay) / (1 - b.delay)));
    return {
      opacity: t === 0 ? 0 : t > 0.85 ? (1 - t) / 0.15 : 1,
      transform: [{ translateX: b.x + b.drift * t }, { translateY: -40 + (height + 80) * t }, { rotate: `${b.spin * t}deg` }, { scaleX: Math.cos(t * 18 + b.x) }],
    };
  });
  return <Animated.View style={[{ position: 'absolute', width: b.w, height: b.h, borderRadius: 2, backgroundColor: b.color }, style]} />;
}

/** One burst of confetti on mount. Renders nothing when reduce-motion is on. */
export function Confetti({ count = 60 }: { count?: number }) {
  const { width, height } = useWindowDimensions();
  const reduced = useReducedMotion();
  const p = useSharedValue(0);
  const [bits] = useState<Bit[]>(() => Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width, drift: (Math.random() - 0.5) * 160, delay: Math.random() * 0.4, spin: 360 + Math.random() * 720,
    color: COLORS[i % COLORS.length], w: 7 + Math.random() * 6, h: 10 + Math.random() * 8,
  })));
  useEffect(() => { p.value = withDelay(120, withTiming(1, { duration: 2800, easing: Easing.out(Easing.quad) })); }, [p]);
  if (reduced) return null;
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>{bits.map((b, i) => <Piece key={i} b={b} p={p} height={height} />)}</View>;
}
