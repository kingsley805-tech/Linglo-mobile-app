import { Platform, useColorScheme } from 'react-native';
import { useSettings } from '@/stores/settings';

const light = {
  primary: '#6C5CE7', primaryDeep: '#4B3CC4', primarySoft: '#ECE9FF', onPrimary: '#FFFFFF',
  accent: '#FF6B6B', accentDeep: '#D94848', accentSoft: '#FFE9E9',
  success: '#2ED573', successDeep: '#1FA956', successSoft: '#E0F9EA', successText: '#0E6B36',
  warning: '#FFB020', warningDeep: '#D18A00', warningSoft: '#FFF3DC', warningText: '#8A5A00',
  dangerText: '#B3261E',
  ink: '#1B1B2F', inkSoft: '#5D5B78', inkFaint: '#8583A0',
  surface: '#FFFFFF', background: '#F6F5FF', line: '#E5E2F5', lineDeep: '#CFCAE8', skeleton: '#E9E6F8',
  primaryText: '#5646D6',
  hero: ['#6C5CE7', '#9B7BFF'] as [string, string],
};
const dark: typeof light = {
  primary: '#7F70F5', primaryDeep: '#5546C9', primarySoft: '#2A2650', onPrimary: '#FFFFFF',
  accent: '#FF7B7B', accentDeep: '#C94F4F', accentSoft: '#3D2230',
  success: '#2ED573', successDeep: '#1B9A4E', successSoft: '#143526', successText: '#6BEBA0',
  warning: '#FFB020', warningDeep: '#B87D0E', warningSoft: '#3A2D14', warningText: '#FFD07A',
  dangerText: '#FF9C94',
  ink: '#F4F2FF', inkSoft: '#B7B4D1', inkFaint: '#8E8BAA',
  surface: '#1E1D33', background: '#131223', line: '#2F2D4A', lineDeep: '#403D63', skeleton: '#292843',
  primaryText: '#B3A8FF',
  hero: ['#4B3CC4', '#7A5AE0'],
};
export type Colors = typeof light;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 12, md: 16, lg: 24, pill: 999 };
export const fonts = {
  regular: 'Jakarta400', medium: 'Jakarta500', semi: 'Jakarta600', bold: 'Jakarta700', heavy: 'Jakarta800',
  /** Japanese. See useTargetFont for the other languages. */
  target: 'NotoJP',
};

/** Face for the language being learned. Chinese, Korean and Arabic use the system's own, which have every character in the right regional form. */
export function useTargetFont(): string | undefined {
  const lang = useSettings((s) => s.targetLang);
  return lang === 'ja' ? fonts.target : ['zh', 'ko', 'ar'].includes(lang) ? undefined : fonts.medium;
}

export function useTheme() {
  const pref = useSettings((s) => s.theme);
  const system = useColorScheme();
  const isDark = pref === 'system' ? system === 'dark' : pref === 'dark';
  return { c: isDark ? dark : light, isDark };
}

export const shadow = (isDark: boolean) =>
  isDark
    ? {}
    : Platform.select({
        android: { elevation: 2 },
        default: { boxShadow: '0px 6px 18px rgba(76, 60, 196, 0.08)' },
      })!;
