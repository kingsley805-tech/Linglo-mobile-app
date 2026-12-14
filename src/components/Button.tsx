import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { haptic } from '@/services/haptics';
import { sfx } from '@/services/audio';
import { radius, useTheme } from '@/theme';
import { T } from './T';

type Icon = keyof typeof Ionicons.glyphMap;
export interface ButtonProps {
  title: string;
  onPress: () => void;
  kind?: 'primary' | 'success' | 'accent' | 'secondary' | 'ghost';
  icon?: Icon;
  disabled?: boolean;
  loading?: boolean;
  small?: boolean;
  style?: ViewStyle;
  silent?: boolean;
}
const LIP = 5;

/** Chunky button: the face sits on a darker base and sinks into it when pressed. */
export function Button({ title, onPress, kind = 'primary', icon, disabled, loading, small, style, silent }: ButtonProps) {
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const y = useSharedValue(0);
  const face = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const off = disabled || loading;
  const palette = {
    primary: [c.primary, c.primaryDeep, c.onPrimary],
    success: [c.success, c.successDeep, '#0B2E1A'],
    accent: [c.accent, c.accentDeep, '#3A0A0A'],
    secondary: [c.surface, c.lineDeep, c.primaryText],
    ghost: ['transparent', 'transparent', c.primaryText],
  }[kind];
  const [bg, base, fg] = disabled && kind !== 'ghost' ? [c.line, c.lineDeep, c.inkFaint] : palette;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      disabled={off}
      onPressIn={() => { if (!reduced) y.set(withTiming(LIP, { duration: 60 })); }}
      onPressOut={() => { y.set(withSpring(0, { damping: 14, stiffness: 400 })); }}
      onPress={() => { haptic.tap(); if (!silent) sfx('tap'); onPress(); }}
      style={[{ borderRadius: radius.md + 2, backgroundColor: base, paddingBottom: kind === 'ghost' ? 0 : LIP }, style]}
    >
      <Animated.View style={[styles.face, { backgroundColor: bg, minHeight: small ? 44 : 54 }, kind === 'secondary' && { borderWidth: 2, borderColor: c.lineDeep }, face]}>
        {loading ? <ActivityIndicator color={fg} /> : (
          <View style={styles.row}>
            {icon && <Ionicons name={icon} size={small ? 18 : 20} color={fg} />}
            <T v={small ? 'label' : 'h3'} style={{ color: fg, flexShrink: 1 }} center>{title}</T>
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

/** Round icon-only button with a 44pt target. */
export function IconButton({ icon, label, onPress, color, size = 24, active }: { icon: Icon; label: string; onPress: () => void; color?: string; size?: number; active?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: active }}
      onPress={() => { haptic.tap(); onPress(); }}
      style={({ pressed }) => [styles.icon, { backgroundColor: active || pressed ? c.primarySoft : 'transparent' }]}
    >
      <Ionicons name={icon} size={size} color={color ?? (active ? c.primaryText : c.inkSoft)} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  face: { borderRadius: radius.md + 2, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  icon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
