import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useTheme } from '@/theme';
import { T } from './T';

/** Flame that flickers once today's practice is done. */
export function StreakBadge({ streak, active, size = 22 }: { streak: number; active: boolean; size?: number }) {
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const s = useSharedValue(1);
  useEffect(() => {
    if (active && !reduced) s.value = withRepeat(withSequence(withTiming(1.14, { duration: 420 }), withTiming(0.96, { duration: 380 }), withTiming(1, { duration: 300 })), -1);
    return () => { cancelAnimation(s); s.value = 1; };
  }, [active, reduced, s]);
  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: s.value }, { scaleX: 2 - s.value }] }));
  return (
    <View accessible accessibilityLabel={`${streak} day streak`} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
      <Animated.Text style={[{ fontSize: size, opacity: active ? 1 : 0.4 }, style]}>🔥</Animated.Text>
      <T v="h3" style={{ color: active ? c.warningText : c.inkSoft }}>{streak}</T>
    </View>
  );
}
