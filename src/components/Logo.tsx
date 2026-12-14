import { Image } from 'react-native';
import { useTheme } from '@/theme';

/** The Linglo logo, in the colours that read on the current theme. */
export function Logo({ width = 220 }: { width?: number }) {
  const { isDark } = useTheme();
  return <Image source={isDark ? require('@assets/logo-dark.png') : require('@assets/logo.png')} accessibilityLabel="Linglo" resizeMode="contain" style={{ width, height: (width * 322) / 1050, alignSelf: 'center' }} />;
}
