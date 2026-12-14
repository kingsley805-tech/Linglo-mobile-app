import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';
import { IconButton } from '@/components/Button';
import { T } from '@/components/T';
import { Chip, ProgressBar, Row, Screen } from '@/components/ui';
import { getCourse, languages, startLanguage } from '@/data';
import { courseLevels } from '@/data/syllabus';
import { leave } from '@/lib/nav';
import { haptic } from '@/services/haptics';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';

/** Choose a language and a level. Every level is open to everyone. */
export default function Courses() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { targetLang, nativeLang, level, set } = useSettings();
  const lessons = useProgress((s) => s.lessons);
  const { units } = getCourse(targetLang);
  return (
    <Screen edges={['top', 'bottom']}>
      <Row><IconButton icon="close" label={t('Close')} onPress={() => leave(router, '/')} /><T v="title" accessibilityRole="header">{t('Courses')}</T></Row>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8 }}>
        {languages.map((l) => <Chip key={l.id} label={`${l.flag} ${t(l.name)}`} selected={l.id === targetLang} onPress={() => { if (l.id !== targetLang) set(startLanguage(l.id, nativeLang)); }} />)}
      </ScrollView>
      <T v="h3" color="inkSoft">{t('Choose your course')}</T>
      <View accessibilityRole="radiogroup" style={{ gap: 14 }}>
        {courseLevels(targetLang).map((l) => {
          const chapters = units.filter((u) => u.level === l.level);
          const all = chapters.flatMap((u) => u.lessons);
          const done = all.filter((x) => lessons[x.id]).length;
          const on = l.level === level;
          return (
            <Pressable key={l.level} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={`${t(l.name)} ${l.level}. ${t('{{n}} chapters', { n: chapters.length })}. ${t(l.about)}`}
              onPress={() => { haptic.select(); set({ level: l.level, tutorLevel: l.skill }); leave(router, '/'); }}
              style={({ pressed }) => ({ backgroundColor: c.surface, borderRadius: 24, borderWidth: 2, borderColor: on ? c.primary : c.line, padding: 18, gap: 12, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
              <Row style={{ gap: 14 }}>
                <LinearGradient colors={l.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 64, height: 64, borderRadius: 22, borderBottomLeftRadius: 6, alignItems: 'center', justifyContent: 'center' }}>
                  <T v="h2" style={{ color: '#fff' }} maxFontSizeMultiplier={1}>{l.level}</T>
                </LinearGradient>
                <View style={{ flex: 1 }}><T v="h2">{t(l.name)}</T><T v="small" color="inkSoft">{l.icon} {t('{{n}} chapters', { n: chapters.length })}</T></View>
                {on && <Ionicons name="checkmark-circle" size={28} color={c.primaryText} />}
              </Row>
              <T color="inkSoft">{t(l.about)}</T>
              {l.ai && <Row style={{ gap: 6 }}><Ionicons name="sparkles" size={14} color={c.primaryText} /><T v="small" color="primaryText">{t('Plus lessons written by AI')}</T></Row>}
              {done > 0 && <Row><View style={{ flex: 1 }}><ProgressBar value={done / all.length} height={8} label={t(l.name)} /></View><T v="label" color="inkSoft">{done}/{all.length}</T></Row>}
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
