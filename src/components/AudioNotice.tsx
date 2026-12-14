import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { languageById } from '@/data';
import { serverEnabled } from '@/services/api';
import { useAudioState } from '@/services/audio';
import { space, useTheme } from '@/theme';
import { T } from './T';

const SHOW_MS = 6000;
const close = () => useAudioState.setState({ error: null });

/** Says why a sound didn't play. Mounted once at the root. */
export function AudioNotice() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const { top } = useSafeAreaInsets();
  const error = useAudioState((s) => s.error);
  useEffect(() => {
    if (!error) return;
    const id = setTimeout(close, SHOW_MS);
    return () => clearTimeout(id);
  }, [error]);
  if (!error) return null;
  const lang = t(languageById(error.lang).name);
  return (
    <Animated.View entering={FadeInUp.duration(200)} exiting={FadeOutUp.duration(200)} accessibilityLiveRegion="polite" style={{ position: 'absolute', top: top + 8, left: space.lg, right: space.lg, alignItems: 'center' }}>
      <Pressable accessibilityRole="button" accessibilityHint={t('Close')} onPress={close} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, maxWidth: 560, backgroundColor: c.warningSoft, borderRadius: 18, borderWidth: 1, borderColor: c.warning, padding: 14 }}>
        <Ionicons name="volume-mute" size={22} color={c.warningText} />
        <T style={{ flex: 1, color: c.warningText }}>{error.reason === 'no-voice' ? serverEnabled ? t('Online audio isn\'t available right now, and this device has no {{lang}} voice. Check your connection and try again.', { lang }) : t('This device has no {{lang}} voice. Add one in its text-to-speech settings, then try again.', { lang }) : t('That sound couldn\'t be played. Check your connection and tap the speaker again.')}</T>
      </Pressable>
    </Animated.View>
  );
}
