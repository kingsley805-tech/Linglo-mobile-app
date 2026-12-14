import { StyleSheet, Text, type TextProps } from 'react-native';
import { fonts, useTargetFont, useTheme, type Colors } from '@/theme';

const variants = StyleSheet.create({
  title: { fontFamily: fonts.heavy, fontSize: 28, lineHeight: 36, letterSpacing: -0.5 },
  h2: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 28, letterSpacing: -0.2 },
  h3: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 23 },
  body: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 23 },
  small: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 19 },
  label: { fontFamily: fonts.bold, fontSize: 13, lineHeight: 18 },
  target: { fontFamily: fonts.target, fontSize: 28, lineHeight: 42 },
});
export interface TProps extends TextProps { v?: keyof typeof variants; color?: keyof Omit<Colors, 'hero'>; center?: boolean }

/** App text. Scales with the system font size, up to 1.6x. */
export function T({ v = 'body', color = 'ink', center, style, ...rest }: TProps) {
  const { c } = useTheme();
  const face = useTargetFont();
  return <Text maxFontSizeMultiplier={1.6} {...rest} style={[variants[v], v === 'target' && { fontFamily: face }, { color: c[color] }, center && { textAlign: 'center' }, style]} />;
}
