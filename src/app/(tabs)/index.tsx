import { Ionicons } from '@expo/vector-icons';
import { useRouter, type Href } from 'expo-router';
import { useEffect, useRef, type ComponentRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CourseButton } from '@/components/CourseButton';
import { StreakBadge } from '@/components/StreakBadge';
import { T } from '@/components/T';
import { ProgressBar, Ring, Row } from '@/components/ui';
import { getCourse, getVocab, languageById } from '@/data';
import { courseLevels } from '@/data/syllabus';
import { lessonIcons, lessonTypeNames, pathStatus, type LessonStatus } from '@/features/learn/path';
import { VoiceBar } from '@/features/voice/VoiceBar';
import { serverEnabled } from '@/services/api';
import { haptic } from '@/services/haptics';
import { useFullAccess } from '@/services/purchases';
import { useProgress, useStreak, useToday } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { dueCards, useSrs } from '@/stores/srs';
import { space, useTheme } from '@/theme';
import type { Lesson } from '@/types';

const DISC = 84;
/** Approximate height of one lesson row with its connector. */
const ROW = 138;

/** Where the app opens: the chosen course, chapter by chapter. */
export default function Home() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { targetLang, knowsKana, level: picked } = useSettings();
  const { lessons, xp } = useProgress();
  const cards = useSrs((s) => s.cards);
  const isPlus = useFullAccess();
  const streak = useStreak();
  const today = useToday();
  const lang = languageById(targetLang);
  const course = courseLevels(targetLang).find((l) => l.level === picked) ?? courseLevels(targetLang)[0];
  const units = getCourse(targetLang).units.filter((u) => u.level === course.level);
  const status = pathStatus(units, lessons, isPlus, knowsKana);
  const all = units.flatMap((u) => u.lessons);
  const done = all.filter((l) => lessons[l.id]).length;
  const due = dueCards(cards).filter((x) => x.lang === targetLang).length;

  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrolled = useRef(false);
  useEffect(() => { scrolled.current = false; scroll.current?.scrollTo({ y: 0, animated: false }); }, [targetLang, course.level]);
  const scrollToCurrent = (index: number, y: number) => {
    const i = units[index].lessons.findIndex((l) => status[l.id] === 'current');
    if (scrolled.current || i < 0) return;
    scrolled.current = true;
    if (index || i > 2) scroll.current?.scrollTo({ y: y + Math.max(0, i - 1) * ROW, animated: false });
  };

  const shortcuts: { icon: keyof typeof Ionicons.glyphMap; label: string; to: Href }[] = [
    { icon: 'text', label: t('Alphabet'), to: '/alphabet' },
    { icon: 'albums', label: due ? `${t('Review')} · ${due}` : t('Review'), to: due ? '/review' : '/practice' },
    { icon: 'star', label: t('Saved words'), to: '/saved' },
    { icon: 'videocam', label: t('Video call'), to: '/call' },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingHorizontal: space.lg, paddingTop: 8, paddingBottom: 10, gap: 10, maxWidth: 640, width: '100%', alignSelf: 'center' }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <CourseButton />
          <Row style={{ gap: 18 }}>
            <StreakBadge streak={streak} active={today.xp > 0} />
            <Row style={{ gap: 4 }}><Ionicons name="flash" size={18} color={c.warningDeep} /><T v="h3">{xp}</T></Row>
          </Row>
        </Row>
        <Pressable accessibilityRole="button" accessibilityLabel={`${t('Change course')}: ${t(course.name)}`} onPress={() => router.push('/courses')}>
          <Row style={{ gap: 8 }}>
            <T v="h3" style={{ flexShrink: 1 }}>{t(lang.name)} · {t(course.name)}</T><Ionicons name="chevron-down" size={18} color={c.ink} />
            <View style={{ flex: 1, minWidth: 60 }}><ProgressBar value={all.length ? done / all.length : 0} height={8} color={c.success} label={t('{{n}}/{{total}} lessons completed', { n: done, total: all.length })} /></View>
          </Row>
        </Pressable>
        {serverEnabled && <VoiceBar />}
      </View>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: space.lg, paddingBottom: 10, flexGrow: 1 }}>
          {shortcuts.map((x) => (
            <Pressable key={x.icon} accessibilityRole="button" accessibilityLabel={x.label} onPress={() => { haptic.tap(); router.navigate(x.to); }}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 44, paddingHorizontal: 14, borderRadius: 16, backgroundColor: c.surface, borderWidth: 1, borderColor: c.line, opacity: pressed ? 0.7 : 1 })}>
              <Ionicons name={x.icon} size={18} color={c.primaryText} /><T v="label">{x.label}</T>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={{ padding: space.lg, paddingBottom: 60, gap: 30, maxWidth: 640, width: '100%', alignSelf: 'center' }} showsVerticalScrollIndicator={false}>
        {units.map((u, index) => {
          const n = u.lessons.filter((l) => lessons[l.id]).length;
          return (
            <View key={u.id} onLayout={(e) => scrollToCurrent(index, e.nativeEvent.layout.y)}>
              <T v="label" color="primaryText">{t('Chapter {{n}}', { n: u.day })}</T>
              <T v="title" accessibilityRole="header">{t(u.title)}</T>
              <T color="inkSoft" style={{ marginBottom: 14 }}>{t('{{n}}/{{total}} lessons completed', { n, total: u.lessons.length })}{u.lessons[0].topic ? ` · ${t('Lessons written by AI')}` : ''}</T>
              {u.lessons.map((l, i) => (
                <View key={l.id}>
                  {i > 0 && <Connector on={status[u.lessons[i - 1].id] === 'done'} />}
                  <LessonRow lesson={l} status={status[l.id]} onPress={() => router.push(status[l.id] === 'plus' ? '/paywall' : `/lesson/${l.id}`)} />
                </View>
              ))}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

function Connector({ on }: { on: boolean }) {
  const { c } = useTheme();
  return <View style={{ marginLeft: 10 + DISC / 2, gap: 4, paddingVertical: 4 }}>{[0, 1, 2].map((i) => <View key={i} style={{ width: 4, height: 6, borderRadius: 2, backgroundColor: on ? c.success : c.lineDeep }} />)}</View>;
}

function LessonRow({ lesson: l, status, onPress }: { lesson: Lesson; status: LessonStatus; onPress: () => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const done = status === 'done';
  const current = status === 'current';
  const checkpoint = l.type === 'review';
  // A vocabulary lesson is named by what's in it.
  const words = l.vocab?.slice(0, 4).flatMap((id) => getVocab(id)?.text ?? []).join(', ');
  const title = words || t(l.title);
  const sub = checkpoint ? t('Test your skills before the next chapter') : words ? t(l.title) : t(lessonTypeNames[l.type]);
  const state = done ? t('Completed') : current ? t('Next lesson') : status === 'plus' ? t('Needs Linglo Plus') : t('Open');
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${title}. ${sub}. ${state}`} onPress={() => { haptic.tap(); onPress(); }}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 10, borderRadius: 28, borderWidth: 2, borderColor: current ? c.primary : 'transparent', backgroundColor: current ? c.primarySoft : checkpoint ? c.warningSoft : 'transparent', opacity: pressed ? 0.75 : 1 })}>
      <View>
        <Ring value={done ? 1 : 0} size={DISC} stroke={6} color={c.success}>
          <View style={{ width: DISC - 20, height: DISC - 20, borderRadius: DISC / 2, backgroundColor: current ? c.primary : c.surface, alignItems: 'center', justifyContent: 'center' }}>
            {l.icon ? <T style={{ fontSize: 30, lineHeight: 40 }} maxFontSizeMultiplier={1}>{l.icon}</T> : <Ionicons name={lessonIcons[l.type] as 'text'} size={28} color={current ? c.onPrimary : checkpoint ? c.warningDeep : c.primaryText} />}
          </View>
        </Ring>
        {done && <View style={{ position: 'absolute', bottom: -4, alignSelf: 'center', width: 26, height: 26, borderRadius: 13, backgroundColor: c.successDeep, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: c.background }}><Ionicons name="checkmark" size={15} color="#fff" /></View>}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <T v="h3">{title}</T>
        <T v="small" color="inkSoft">{sub} · {t('{{n}} min', { n: l.minutes })}</T>
      </View>
      {current && <View style={{ backgroundColor: c.primary, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8 }}><T v="label" style={{ color: c.onPrimary }}>{t('Start')}</T></View>}
      {status === 'plus' && <Ionicons name="lock-closed" size={18} color={c.inkFaint} />}
    </Pressable>
  );
}
