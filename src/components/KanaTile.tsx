import { Pressable, View } from 'react-native';
import { haptic } from '@/services/haptics';
import { useTheme } from '@/theme';
import type { Character } from '@/types';
import { T } from './T';

/** A letter in both cases, "Aa". The capital ẞ is rare, so ß stands alone. */
const bothCases = (text: string) => (text === 'ẞ' ? 'ß' : text.length === 1 && text.toLowerCase() !== text ? text + text.toLowerCase() : text);

/**
 * Chart tile. The fill rises with mastery, so the whole grid reads as a heatmap.
 * A Latin letter shows both cases and how its name is said, "[beː]". `active` marks the one being read out.
 */
export function KanaTile({ char, mastery, onPress, active = false }: { char: Character; mastery: number | null; onPress: () => void; active?: boolean }) {
  const { c } = useTheme();
  const pct = mastery === null ? null : Math.round(mastery * 100);
  const tint = pct === null ? c.line : pct >= 80 ? c.success : pct >= 40 ? c.warning : c.accent;
  const letter = !!char.ipa;
  const shown = letter ? bothCases(char.text) : char.text;
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={`${char.text}, ${char.romaji}${pct === null ? '' : `, ${pct}% mastered`}`} accessibilityState={{ selected: active }}
      onPress={() => { haptic.tap(); onPress(); }}
      style={({ pressed }) => ({
        flex: 1, minHeight: letter ? 88 : 68, paddingVertical: letter ? 8 : 0, paddingHorizontal: 2, borderRadius: 18, backgroundColor: active ? c.warningSoft : c.surface,
        borderWidth: 2, borderColor: active ? c.warning : pct === null ? c.line : tint, alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
        transform: [{ scale: pressed ? 0.94 : active ? 1.06 : 1 }],
      })}
    >
      {pct !== null && <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${pct}%`, backgroundColor: tint, opacity: 0.16 }} />}
      <T v="target" style={{ fontSize: shown.length > 2 ? 22 : shown.length > 1 ? 26 : 28, lineHeight: 36 }} maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit>{shown}</T>
      {letter && <View style={{ width: '46%', height: 3, borderRadius: 2, backgroundColor: c.warning, marginVertical: 3 }} />}
      <T v="small" color="inkSoft" maxFontSizeMultiplier={1.2} center>{letter ? `[${char.ipa}]` : char.romaji}</T>
    </Pressable>
  );
}
