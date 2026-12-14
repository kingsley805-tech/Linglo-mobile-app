import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { haptic } from '@/services/haptics';
import { useTheme } from '@/theme';
import { T } from './T';

export interface Bar { label: string; name: string; value: number | null }

/** Single-series bars. Tap one to read its value; null means no data for that slot. */
export function BarChart({ bars, max, format, height = 110 }: { bars: Bar[]; max: number; format: (v: number) => string; height?: number }) {
  const { c } = useTheme();
  const [sel, setSel] = useState<number | null>(null);
  const picked = sel === null ? null : bars[sel];
  return (
    <View style={{ gap: 6 }}>
      <T v="small" color="inkSoft" accessibilityLiveRegion="polite">{picked ? `${picked.name}: ${picked.value === null ? '–' : format(picked.value)}` : ' '}</T>
      <View style={{ flexDirection: 'row', height, alignItems: 'flex-end', borderBottomWidth: 1, borderColor: c.lineDeep }}>
        {bars.map((b, i) => (
          <Pressable key={b.name} accessibilityRole="button" accessibilityLabel={`${b.name}: ${b.value === null ? 'no data' : format(b.value)}`} onPress={() => { haptic.select(); setSel(i === sel ? null : i); }} style={{ flex: 1, height, justifyContent: 'flex-end', alignItems: 'center' }}>
            <View style={{ width: '62%', maxWidth: 24, height: b.value ? Math.max(4, (b.value / max) * (height - 4)) : 0, borderTopLeftRadius: 4, borderTopRightRadius: 4, backgroundColor: c.primary, opacity: sel === null || sel === i ? 1 : 0.4 }} />
          </Pressable>
        ))}
      </View>
      <View style={{ flexDirection: 'row' }}>{bars.map((b) => <T key={b.name} v="small" color="inkSoft" center maxFontSizeMultiplier={1} style={{ flex: 1, fontSize: 11 }}>{b.label}</T>)}</View>
    </View>
  );
}
