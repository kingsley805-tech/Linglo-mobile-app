import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable } from 'react-native';
import { languageById } from '@/data';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';
import { T } from './T';

/** The language and level being learned. Opens the list to choose another. */
export function CourseButton() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { targetLang, level } = useSettings();
  const lang = languageById(targetLang);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${t('Change course')}: ${t(lang.name)} ${level}`} onPress={() => router.push('/courses')} hitSlop={8}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40, backgroundColor: c.primarySoft, borderRadius: 99, paddingHorizontal: 14, opacity: pressed ? 0.7 : 1 })}>
      <T v="label" color="primaryText">{lang.flag} {level}</T>
      <Ionicons name="chevron-down" size={16} color={c.primaryText} />
    </Pressable>
  );
}
