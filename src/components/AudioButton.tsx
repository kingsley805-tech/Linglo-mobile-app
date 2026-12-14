import { Ionicons } from '@expo/vector-icons';
import { useEffect, useId, useRef } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { audio, useAudioState, type Speakable } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';

function Bar({ color, delay, height }: { color: string; delay: number; height: number }) {
  const s = useSharedValue(0.35);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!reduced) s.value = withDelay(delay, withRepeat(withSequence(withTiming(1, { duration: 260 }), withTiming(0.35, { duration: 260 })), -1));
    return () => cancelAnimation(s);
  }, [delay, reduced, s]);
  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: s.value }] }));
  return <Animated.View style={[{ width: 3, height, borderRadius: 2, backgroundColor: color }, style]} />;
}

export interface AudioButtonProps extends Speakable {
  size?: 'sm' | 'md' | 'lg';
  slow?: boolean;
  /** Speak as soon as it appears, if the learner allows autoplay. */
  autoplay?: boolean;
  tone?: 'soft' | 'solid';
}

/** Speaker button. Tap to play, tap again to pause or carry on; long-press repeats three times. Its icon shows loading, playing, paused and failed. */
export function AudioButton({ size = 'md', slow, autoplay, tone = 'soft', ...item }: AudioButtonProps) {
  const { c } = useTheme();
  const key = useId();
  const { t } = useTranslation();
  const status = useAudioState((s) => (s.playing === key ? s.status : s.error?.key === key ? 'error' : 'idle'));
  const px = { sm: 44, md: 48, lg: 88 }[size];
  const ic = { sm: 18, md: 22, lg: 40 }[size];
  const fg = tone === 'solid' ? c.onPrimary : c.primaryText;
  const latest = useRef(item);
  useEffect(() => { latest.current = item; });

  useEffect(() => {
    if (!autoplay || !useSettings.getState().autoplay) return;
    const id = setTimeout(() => void audio.play(latest.current, { key, auto: true }), 350);
    return () => clearTimeout(id);
  }, [autoplay, key, item.text]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${status === 'playing' ? t('Pause') : status === 'paused' ? t('Resume') : slow ? t('Play slowly') : t('Play')}: ${item.text}`}
      accessibilityState={{ busy: status === 'loading' }}
      accessibilityHint={t('Long press to repeat')}
      onPress={() => {
        haptic.tap();
        if (status === 'playing' || status === 'loading') audio.pause();
        else if (status === 'paused') audio.resume();
        else void audio.play(item, { key, slow });
      }}
      onLongPress={() => void audio.play(item, { key, slow, repeat: 3 })}
      style={({ pressed }) => [styles.btn, { width: px, height: px, borderRadius: px / 2, backgroundColor: tone === 'solid' ? c.primary : c.primarySoft, transform: [{ scale: pressed ? 0.92 : 1 }] }]}
    >
      {status === 'loading' ? <ActivityIndicator size="small" color={fg} /> : status === 'playing'
        ? <View style={styles.wave}>{[0, 110, 220].map((d) => <Bar key={d} color={fg} delay={d} height={ic} />)}</View>
        : <Ionicons name={status === 'paused' ? 'play' : status === 'error' ? 'volume-mute' : slow ? 'speedometer-outline' : 'volume-high'} size={ic} color={fg} />}
    </Pressable>
  );
}

/** Normal and slow side by side. */
export function AudioPair(p: Omit<AudioButtonProps, 'slow'>) {
  return <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}><AudioButton {...p} /><AudioButton {...p} size="sm" autoplay={false} tone="soft" slow /></View>;
}
const styles = StyleSheet.create({ btn: { alignItems: 'center', justifyContent: 'center' }, wave: { flexDirection: 'row', gap: 3, alignItems: 'center' } });
