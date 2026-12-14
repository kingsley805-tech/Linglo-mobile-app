import { Ionicons } from '@expo/vector-icons';
/** Small building blocks shared by every screen. */
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';
import Animated, { useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { haptic } from '@/services/haptics';
import { radius, shadow, space, useTheme } from '@/theme';
import { Button } from './Button';
import { T } from './T';

export function Screen({ children, scroll = true, edges = ['top'], style, footer }: { children: ReactNode; scroll?: boolean; edges?: Edge[]; style?: StyleProp<ViewStyle>; footer?: ReactNode }) {
  const { c } = useTheme();
  const body = scroll
    ? <ScrollView contentContainerStyle={[{ padding: space.lg, paddingBottom: 48, gap: space.lg }, style]} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}><View style={styles.column}>{children}</View></ScrollView>
    : <View style={[{ flex: 1 }, style]}>{children}</View>;
  return <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: c.background }}>{body}{footer}</SafeAreaView>;
}

export function Card({ style, children, onPress, label, ...rest }: ViewProps & { onPress?: () => void; label?: string }) {
  const { c, isDark } = useTheme();
  const base = [styles.card, { backgroundColor: c.surface, borderColor: isDark ? c.line : 'transparent' }, shadow(isDark), style];
  if (!onPress) return <View {...rest} style={base}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => { haptic.tap(); onPress(); }} style={({ pressed }) => [...base, pressed && { transform: [{ scale: 0.98 }] }]}>
      {children}
    </Pressable>
  );
}

export function HeroCard({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  return <LinearGradient colors={c.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.card, { borderWidth: 0 }, style]}>{children}</LinearGradient>;
}

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: !!selected }} disabled={!onPress}
      onPress={() => { haptic.select(); onPress?.(); }}
      style={[styles.chip, { backgroundColor: selected ? c.primary : c.surface, borderColor: selected ? c.primary : c.line }]}
    >
      <T v="label" style={{ color: selected ? c.onPrimary : c.ink }}>{label}</T>
    </Pressable>
  );
}
export const Wrap = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, style]}>{children}</View>;
export const Row = ({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 10 }, style]}>{children}</View>;

export function ProgressBar({ value, color, height = 14, label = 'Progress' }: { value: number; color?: string; height?: number; label?: string }) {
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const p = useSharedValue(0);
  const v = Math.min(1, Math.max(0, value || 0));
  useEffect(() => { p.value = reduced ? v : withSpring(v, { damping: 20, stiffness: 120 }); }, [v, reduced, p]);
  const fill = useAnimatedStyle(() => ({ width: `${Math.min(100, Math.max(0, p.value * 100))}%` }));
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: Math.round(v * 100) }} style={{ height, borderRadius: height, backgroundColor: c.line, overflow: 'hidden', flexGrow: 1 }}>
      <Animated.View style={[{ height, borderRadius: height, backgroundColor: color ?? c.success }, fill]} />
    </View>
  );
}

const ACircle = Animated.createAnimatedComponent(Circle);
export function Ring({ value, size = 44, stroke = 6, color, children }: { value: number; size?: number; stroke?: number; color?: string; children?: ReactNode }) {
  const { c } = useTheme();
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  const p = useSharedValue(0);
  useEffect(() => { p.value = withTiming(Math.min(1, value || 0), { duration: 700 }); }, [value, p]);
  const props = useAnimatedProps(() => ({ strokeDashoffset: len * (1 - p.value) }));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={[StyleSheet.absoluteFill, { transform: [{ rotate: '-90deg' }] }]}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={c.line} strokeWidth={stroke} fill="none" />
        <ACircle cx={size / 2} cy={size / 2} r={r} stroke={color ?? c.accent} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={len} animatedProps={props} />
      </Svg>
      {children}
    </View>
  );
}

export function Skeleton({ width = '100%', height = 20, style }: { width?: ViewStyle['width']; height?: number; style?: StyleProp<ViewStyle> }) {
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const o = useSharedValue(1);
  useEffect(() => { if (!reduced) o.value = withRepeat(withSequence(withTiming(0.45, { duration: 650 }), withTiming(1, { duration: 650 })), -1); }, [reduced, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.value }));
  return <Animated.View accessibilityLabel="Loading" style={[{ width, height, borderRadius: 10, backgroundColor: c.skeleton }, style, anim]} />;
}

/** Empty and error states. */
export function Notice({ icon, title, body, action, onAction }: { icon: string; title: string; body: string; action?: string; onAction?: () => void }) {
  return (
    <View style={{ alignItems: 'center', gap: 8, paddingVertical: 28, paddingHorizontal: 20 }}>
      <T style={{ fontSize: 44, lineHeight: 56 }}>{icon}</T>
      <T v="h2" center>{title}</T>
      <T color="inkSoft" center style={{ maxWidth: 320 }}>{body}</T>
      {action && onAction && <Button title={action} onPress={onAction} small style={{ marginTop: 8, minWidth: 180 }} />}
    </View>
  );
}

export function Segmented<V extends string>({ options, value, onChange }: { options: { id: V; label: string }[]; value: V; onChange: (v: V) => void }) {
  const { c } = useTheme();
  return (
    <View accessibilityRole="tablist" style={[styles.seg, { backgroundColor: c.line }]}>
      {options.map((o) => {
        const on = o.id === value;
        return (
          <Pressable key={o.id} accessibilityRole="tab" accessibilityLabel={o.label} accessibilityState={{ selected: on }} onPress={() => { haptic.select(); onChange(o.id); }} style={[styles.segItem, on && { backgroundColor: c.surface }]}>
            <T v="label" color={on ? 'primaryText' : 'inkSoft'} numberOfLines={1}>{o.label}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ToggleRow({ title, subtitle, value, onChange }: { title: string; subtitle?: string; value: boolean; onChange: (v: boolean) => void }) {
  const { c } = useTheme();
  return (
    <Row style={{ minHeight: 52, justifyContent: 'space-between' }}>
      <View style={{ flex: 1 }}><T v="h3">{title}</T>{!!subtitle && <T v="small" color="inkSoft">{subtitle}</T>}</View>
      <Switch accessibilityLabel={title} value={value} onValueChange={(v) => { haptic.select(); onChange(v); }} trackColor={{ true: c.primary, false: c.lineDeep }} thumbColor="#fff" />
    </Row>
  );
}

/** Selectable row used by onboarding and settings. */
export function OptionRow({ icon, glyph, title, subtitle, selected, disabled, badge, onPress }: { icon?: string; glyph?: keyof typeof Ionicons.glyphMap; title: string; subtitle?: string; selected?: boolean; disabled?: boolean; badge?: string; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="radio" accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ''}${badge ? `, ${badge}` : ''}`} accessibilityState={{ selected: !!selected, disabled: !!disabled }} disabled={disabled}
      onPress={() => { haptic.select(); onPress(); }}
      style={[styles.option, { backgroundColor: selected ? c.primarySoft : c.surface, borderColor: selected ? c.primary : c.line, opacity: disabled ? 0.55 : 1 }]}
    >
      {!!glyph && <Ionicons name={glyph} size={24} color={c.ink} />}
      {!!icon && <T style={{ fontSize: 26, lineHeight: 34 }}>{icon}</T>}
      <View style={{ flex: 1 }}><T v="h3">{title}</T>{!!subtitle && <T v="small" color="inkSoft">{subtitle}</T>}</View>
      {!!badge && <T v="label" color="inkSoft">{badge}</T>}
    </Pressable>
  );
}

/** Shakes its children whenever `trigger` increases. */
export function Shake({ trigger, children, fill }: { trigger: number; children: ReactNode; fill?: boolean }) {
  const reduced = useReducedMotion();
  const x = useSharedValue(0);
  useEffect(() => {
    if (trigger && !reduced) x.value = withSequence(...[-10, 9, -7, 5, 0].map((v) => withTiming(v, { duration: 55 })));
  }, [trigger, reduced, x]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  return <Animated.View style={[fill && { flex: 1 }, style]}>{children}</Animated.View>;
}

/** Value that lags `delay` ms behind its input. */
export function useDebounced<V>(value: V, delay: number) {
  const [v, set] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => set(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 640, alignSelf: 'center', gap: space.lg },
  card: { borderRadius: radius.lg, padding: 20, borderWidth: 1 },
  chip: { minHeight: 44, borderRadius: radius.pill, paddingHorizontal: 18, justifyContent: 'center', borderWidth: 2 },
  seg: { flexDirection: 'row', borderRadius: radius.md, padding: 4 },
  segItem: { flex: 1, minHeight: 44, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  option: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 20, borderWidth: 2, paddingHorizontal: 18, paddingVertical: 14, minHeight: 64 },
});
