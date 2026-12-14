import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, type ComponentRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useReveal } from '@/components/LessonReveal';
import { StreakBadge } from '@/components/StreakBadge';
import { T } from '@/components/T';
import { CourseButton } from '@/components/CourseButton';
import { HeroCard, ProgressBar, Ring, Row } from '@/components/ui';
import { getCourse, languageById } from '@/data';
import { lessonIcons, lessonTypeNames, pathStatus, type LessonStatus } from '@/features/learn/path';
import { levelFor } from '@/lib/streak';
import { haptic } from '@/services/haptics';
import { useFullAccess } from '@/services/purchases';
import { useProgress, useStreak, useToday } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { space, useTheme } from '@/theme';
import type { Lesson, Unit } from '@/types';

export default function Learn() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { targetLang, goalMinutes, knowsKana, level: picked } = useSettings();
  const { lessons, xp } = useProgress();
  const isPlus = useFullAccess();
  const streak = useStreak();
  const today = useToday();
  const lang = languageById(targetLang);
  const level = lang.levels.includes(picked) ? picked : lang.levels[0];
  const course = getCourse(targetLang);
  const units = course.units.filter((u) => u.level === level);
  const status = pathStatus(units, lessons, isPlus, knowsKana);

  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrolled = useRef(false);
  useEffect(() => { scrolled.current = false; }, [targetLang, level]);
  /** Opens the path at the next lesson instead of always at Day 1. */
  const scrollToCurrent = (u: Unit, y: number) => {
    const i = u.lessons.findIndex((l) => status[l.id] === 'current');
    if (scrolled.current || i < 0) return;
    scrolled.current = true;
    if (u !== units[0] || i > 1) scroll.current?.scrollTo({ y: y + i * NODE_HEIGHT, animated: false });
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.background }}>
      <Row style={{ paddingHorizontal: space.lg, paddingVertical: 8, justifyContent: 'space-between', maxWidth: 640, width: '100%', alignSelf: 'center' }}>
        <StreakBadge streak={streak} active={today.xp > 0} />
        <View accessible accessibilityLabel={t('{{xp}} XP, level {{level}}', { xp, level: levelFor(xp).level })}><Row style={{ gap: 5 }}><Ionicons name="flash" size={18} color={c.warningDeep} /><T v="h3">{xp}</T></Row></View>
        <View accessible accessibilityLabel={t('Daily goal: {{done}} of {{goal}} minutes', { done: Math.floor(today.minutes), goal: goalMinutes })}><Ring value={today.minutes / goalMinutes} size={46}><T v="label" maxFontSizeMultiplier={1}>{Math.floor(today.minutes)}</T></Ring></View>
        <CourseButton />
      </Row>
      <ScrollView ref={scroll} contentContainerStyle={{ padding: space.lg, paddingBottom: 60, gap: space.lg, maxWidth: 640, width: '100%', alignSelf: 'center' }} showsVerticalScrollIndicator={false}>
        {units.map((u) => {
          const n = u.lessons.filter((l) => lessons[l.id]).length;
          return (
            <View key={u.id} onLayout={(e) => scrollToCurrent(u, e.nativeEvent.layout.y)} style={{ gap: space.lg }}>
              <HeroCard style={{ gap: 8 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <T v="label" style={{ color: '#fff' }}>{t('Chapter {{n}}', { n: u.day })}{u.lessons[0].topic ? ` · ${t('Lessons written by AI')}` : ''}</T>
                  {!u.free && !isPlus && <Row style={{ gap: 4 }}><Ionicons name="lock-closed" size={14} color="#fff" /><T v="label" style={{ color: '#fff' }}>Plus</T></Row>}
                </Row>
                <T v="title" style={{ color: '#fff' }}>{t(u.title)}</T>
                <T style={{ color: '#fff' }}>{t(u.subtitle)}</T>
                <Row><ProgressBar value={n / u.lessons.length} height={10} label={t('Chapter {{n}}', { n: u.day })} /><T v="label" style={{ color: '#fff' }}>{n}/{u.lessons.length}</T></Row>
              </HeroCard>
              <View style={{ alignItems: 'center', gap: 18, paddingVertical: 8 }}>
                {u.lessons.map((l, i) => (
                  <View key={l.id} style={{ transform: [{ translateX: Math.sin((i * Math.PI) / 3) * 78 }] }}>
                    <Node lesson={l} status={status[l.id]} onPress={() => router.push(status[l.id] === 'plus' ? '/paywall' : `/lesson/${l.id}`)} />
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

/** Approximate height of one lesson on the path, including the gap. */
const NODE_HEIGHT = 139;

function Node({ lesson, status, onPress }: { lesson: Lesson; status: LessonStatus; onPress: () => void }) {
  const { c } = useTheme();
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const pulse = useSharedValue(0);
  useEffect(() => {
    if (status === 'current' && !reduced) pulse.value = withRepeat(withTiming(1, { duration: 1500 }), -1);
    return () => { cancelAnimation(pulse); pulse.value = 0; };
  }, [status, reduced, pulse]);
  const ring = useAnimatedStyle(() => ({ opacity: 0.5 * (1 - pulse.value), transform: [{ scale: 1 + pulse.value * 0.4 }] }));
  const [bg, base, fg] = { done: [c.success, c.successDeep, '#0B2E1A'], current: [c.primary, c.primaryDeep, '#fff'], open: [c.primarySoft, c.lineDeep, c.primaryText], plus: [c.warningSoft, c.warning, c.warningText] }[status];
  const icon = status === 'done' ? 'checkmark' : status === 'plus' ? 'lock-closed' : lessonIcons[lesson.type];
  const state = { done: t('Completed'), current: t('Next lesson'), open: t('Open'), plus: t('Needs Linglo Plus') }[status];
  const disc = useRef<ComponentRef<typeof View>>(null);
  const press = () => {
    haptic.tap();
    const node = disc.current;
    if (status === 'plus' || reduced || !node) { onPress(); return; }
    // Measure before leaving: once the next screen opens, this one may be hidden and has no position.
    node.measureInWindow((x, y, size) => {
      if (size) useReveal.setState({ origin: { x, y, size, icon: lessonIcons[lesson.type] as 'text' } });
      onPress();
    });
  };
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={`${t(lessonTypeNames[lesson.type])}: ${t(lesson.title)}. ${state}`}
      onPress={press} style={({ pressed }) => ({ alignItems: 'center', gap: 6, transform: [{ translateY: pressed ? 3 : 0 }] })}
    >
      <View ref={disc} collapsable={false}>
        {status === 'current' && <Animated.View style={[{ position: 'absolute', inset: 0, borderRadius: 40, backgroundColor: c.primary }, ring]} />}
        <View style={{ width: 78, height: 78, borderRadius: 39, backgroundColor: base, paddingBottom: 6 }}>
          <View style={{ flex: 1, borderRadius: 39, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon as 'text'} size={30} color={fg} /></View>
        </View>
      </View>
      <T v="label" center style={{ maxWidth: 150 }}>{t(lesson.title)}</T>
      <T v="small" color="inkSoft" style={{ marginTop: -6 }}>{t(lessonTypeNames[lesson.type])} · {t('{{n}} min', { n: lesson.minutes })}</T>
    </Pressable>
  );
}
