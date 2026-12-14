/** Linglo's owl tutor: blinks, bobs, tilts its head to listen, and moves its beak while it speaks. */
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

export type AvatarMood = 'idle' | 'speaking' | 'listening' | 'thinking';
const SIZE = 240;

export function Avatar({ mood, label }: { mood: AvatarMood; label: string }) {
  const reduced = useReducedMotion();
  const bob = useSharedValue(0);
  const lid = useSharedValue(1);
  const beak = useSharedValue(0);
  const tilt = useSharedValue(0);

  useEffect(() => {
    if (reduced) return;
    bob.set(withRepeat(withSequence(withTiming(-5, { duration: 1500 }), withTiming(0, { duration: 1500 })), -1));
    lid.set(withRepeat(withSequence(withDelay(3200, withTiming(0.06, { duration: 80 })), withTiming(1, { duration: 120 })), -1));
    return () => { cancelAnimation(bob); cancelAnimation(lid); };
  }, [reduced, bob, lid]);
  useEffect(() => {
    if (mood === 'speaking') beak.set(reduced ? 8 : withRepeat(withSequence(withTiming(13, { duration: 110 }), withTiming(3, { duration: 90 }), withTiming(9, { duration: 120 }), withTiming(1, { duration: 100 })), -1));
    else beak.set(withTiming(0, { duration: 120 }));
    if (!reduced) tilt.set(withSpring(mood === 'listening' ? 7 : mood === 'thinking' ? -6 : 0, { damping: 12 }));
  }, [mood, reduced, beak, tilt]);

  const head = useAnimatedStyle(() => ({ transform: [{ translateY: bob.value }, { rotate: `${tilt.value}deg` }] }));
  const eyes = useAnimatedStyle(() => ({ transform: [{ scaleY: lid.value }] }));
  const jaw = useAnimatedStyle(() => ({ transform: [{ translateY: beak.value }] }));
  return (
    <Animated.View accessible accessibilityRole="image" accessibilityLabel={label} style={[{ width: SIZE, height: SIZE }, head]}>
      <Svg width={SIZE} height={SIZE} viewBox="0 0 240 240" style={{ position: 'absolute' }}>
        <Path d="M44 84 L36 20 Q62 32 86 50 Z M196 84 L204 20 Q178 32 154 50 Z" fill="#4B3BC4" />
        <Ellipse cx={120} cy={134} rx={98} ry={98} fill="#6C5CE7" />
        <Ellipse cx={120} cy={194} rx={58} ry={38} fill="#A99FF5" />
        <Path d="M100 186 q10 9 20 0 q10 9 20 0 M110 204 q10 9 20 0" stroke="#6C5CE7" strokeWidth={4} strokeLinecap="round" fill="none" />
        <Circle cx={80} cy={112} r={44} fill="#fff" />
        <Circle cx={160} cy={112} r={44} fill="#fff" />
        <Ellipse cx={46} cy={160} rx={13} ry={8} fill="#FF6B6B" opacity={0.75} />
        <Ellipse cx={194} cy={160} rx={13} ry={8} fill="#FF6B6B" opacity={0.75} />
      </Svg>
      <Animated.View style={[{ position: 'absolute', left: 0, right: 0, top: 88, height: 48 }, eyes]}>
        {[60, 140].map((left) => (
          <View key={left} style={{ position: 'absolute', left, width: 40, height: 48, borderRadius: 24, backgroundColor: '#1B1B2F' }}>
            <View style={{ position: 'absolute', left: 8, top: 8, width: 13, height: 13, borderRadius: 7, backgroundColor: '#fff' }} />
          </View>
        ))}
      </Animated.View>
      <Animated.View style={[{ position: 'absolute', left: 104, top: 146 }, jaw]}><Svg width={32} height={26}><Path d="M3 2 L29 2 Q27 24 16 25 Q5 24 3 2 Z" fill="#D98A00" /></Svg></Animated.View>
      <Svg width={44} height={34} style={{ position: 'absolute', left: 98, top: 130 }}><Path d="M22 0 Q42 4 40 17 Q36 26 22 34 Q8 26 4 17 Q2 4 22 0 Z" fill="#FFB020" /></Svg>
    </Animated.View>
  );
}
