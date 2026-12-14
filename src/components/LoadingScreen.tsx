import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/theme';
import { T } from './T';

const SIZE = 184;
const STROKE = 7;
const R = (SIZE - STROKE) / 2;
const LENGTH = 2 * Math.PI * R;
const MARK = 104;

/** The logo inside a turning ring. At start-up it has no text, because the fonts may still be loading. */
export function LoadingScreen({ message, note }: { message?: string; note?: string }) {
  const { t } = useTranslation();
  const { c, isDark } = useTheme();
  const turn = useSharedValue(0);
  const breath = useSharedValue(1);
  useEffect(() => {
    turn.value = withRepeat(withTiming(360, { duration: 1100, easing: Easing.linear }), -1);
    breath.value = withRepeat(withSequence(withTiming(1.05, { duration: 700 }), withTiming(1, { duration: 700 })), -1);
    return () => { cancelAnimation(turn); cancelAnimation(breath); };
  }, [turn, breath]);
  const ring = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.value}deg` }] }));
  const mark = useAnimatedStyle(() => ({ transform: [{ scale: breath.value }] }));
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={`Linglo. ${t('Loading')}`} style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center', gap: 30, backgroundColor: c.background }]}>
      <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={[StyleSheet.absoluteFill, ring]}>
          <Svg width={SIZE} height={SIZE}>
            <Defs><LinearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#8F7BFE" /><Stop offset="1" stopColor="#FF6B6B" /></LinearGradient></Defs>
            <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke={c.line} strokeWidth={STROKE} fill="none" />
            <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke="url(#ring)" strokeWidth={STROKE} fill="none" strokeLinecap="round" strokeDasharray={[LENGTH * 0.3, LENGTH * 0.7]} />
          </Svg>
        </Animated.View>
        <Animated.Image source={require('@assets/logo-mark.png')} resizeMode="contain" style={[{ width: MARK, height: MARK }, mark]} />
      </View>
      {message ? <View style={{ gap: 6, paddingHorizontal: 32 }}><T v="h2" center>{message}</T>{!!note && <T color="inkSoft" center>{note}</T>}</View> : <Image source={isDark ? require('@assets/wordmark-dark.png') : require('@assets/wordmark.png')} resizeMode="contain" style={{ width: 170, height: (170 * 310) / 654 }} />}
    </View>
  );
}
