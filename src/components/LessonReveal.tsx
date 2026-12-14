/** The tapped lesson on the path grows to fill the screen, then clears to show the lesson. */
import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { create } from 'zustand';
import { useTheme } from '@/theme';

interface Origin { x: number; y: number; size: number; icon: keyof typeof Ionicons.glyphMap }
export const useReveal = create<{ origin: Origin | null }>(() => ({ origin: null }));

const GROW = 340;
const HOLD = 120;
const FADE = 260;

export function LessonReveal() {
  const origin = useReveal((s) => s.origin);
  return origin && <Reveal key={`${origin.x},${origin.y}`} {...origin} />;
}

function Reveal({ x, y, size, icon }: Origin) {
  const { c } = useTheme();
  const { width, height } = useWindowDimensions();
  const p = useSharedValue(0);
  const fade = useSharedValue(1);
  useEffect(() => {
    p.set(withTiming(1, { duration: GROW, easing: Easing.out(Easing.cubic) }));
    fade.set(withDelay(GROW + HOLD, withTiming(0, { duration: FADE })));
    const done = setTimeout(() => useReveal.setState({ origin: null }), GROW + HOLD + FADE + 60);
    return () => clearTimeout(done);
  }, [p, fade]);

  const cover = (2 * Math.hypot(width, height)) / size;
  const layer = useAnimatedStyle(() => ({ opacity: fade.value }));
  const circle = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(p.value, [0, 1], [1, cover]) }] }));
  const badge = useAnimatedStyle(() => ({
    transform: [{ translateX: p.value * (width / 2 - x - size / 2) }, { translateY: p.value * (height / 2 - y - size / 2) }, { scale: 1 + p.value * 1.6 }],
  }));
  const at = { position: 'absolute', left: x, top: y, width: size, height: size, alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <Animated.View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }, layer]}>
      <Animated.View style={[at, { borderRadius: size / 2, backgroundColor: c.primary }, circle]} />
      <Animated.View style={[at, badge]}><View><Ionicons name={icon} size={32} color="#fff" /></View></Animated.View>
    </Animated.View>
  );
}
