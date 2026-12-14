import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeInRight, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Button, IconButton } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { T } from '@/components/T';
import { Card, Chip, OptionRow, ProgressBar, Row, Screen, ToggleRow, Wrap } from '@/components/ui';
import { explainLanguages, getScripts, languageById, languages, startLanguage } from '@/data';
import { courseLevels } from '@/data/syllabus';
import { uiLanguages } from '@/i18n';
import { serverEnabled, useUser } from '@/services/api';
import { enableNotifications, rescheduleReminders } from '@/services/notifications';
import { PURCHASES_ENABLED } from '@/services/purchases';
import { REMINDER_TIMES, useSettings } from '@/stores/settings';
import { fonts, space, useTheme } from '@/theme';


/** Greeting bubbles that bob around the welcome screen. */
function Hero() {
  const { c } = useTheme();
  const words = [['こんにちは', c.primary, '#fff', 0, 20], ['안녕!', c.warning, '#3A2600', 150, 0], ['¡Hola!', c.accent, '#3A0A0A', 30, 120], ['你好', c.success, '#0B2E1A', 190, 100], ['Salut', c.primarySoft, c.primaryText, 110, 205]] as const;
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ width: 300, height: 280, alignSelf: 'center' }}>{words.map(([w, bg, fg, x, y], i) => <Bubble key={w} text={w} bg={bg} fg={fg} x={x} y={y} i={i} />)}</View>;
}
function Bubble({ text, bg, fg, x, y, i }: { text: string; bg: string; fg: string; x: number; y: number; i: number }) {
  const reduced = useReducedMotion();
  const s = useSharedValue(reduced ? 1 : 0);
  const bob = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    s.value = withDelay(i * 140, withSpring(1, { damping: 10 }));
    bob.value = withDelay(i * 260, withRepeat(withSequence(withTiming(-10, { duration: 1400 }), withTiming(0, { duration: 1400 })), -1));
  }, [i, reduced, s, bob]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: bob.value }, { scale: s.value }] }));
  return <Animated.View style={[{ position: 'absolute', left: x, top: y, backgroundColor: bg, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 24, borderBottomLeftRadius: i % 2 ? 24 : 6, borderBottomRightRadius: i % 2 ? 6 : 24 }, style]}><T style={{ color: fg, fontSize: 24, lineHeight: 34, fontFamily: i === 0 || i === 3 ? fonts.target : fonts.bold }} maxFontSizeMultiplier={1}>{text}</T></Animated.View>;
}

export default function Onboarding() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const s = useSettings();
  const [step, setStep] = useState(Number(useLocalSearchParams<{ step?: string }>().step) === 1 ? 1 : 0);
  const signedIn = useUser((x) => !!x.user);
  // Someone with an account isn't asked to make one.
  const LAST = signedIn ? 4 : 5;
  const lang = languageById(s.targetLang);

  const scripted = getScripts(lang.id).some((x) => x.id !== 'sounds');

  const finish = (paywall = true) => {
    s.set({ onboarded: true, guest: !signedIn });
    void rescheduleReminders();
    router.replace('/');
    if (paywall && PURCHASES_ENABLED) router.push('/paywall');
  };
  const pages: { title: string; body: ReactNode }[] = [
    { title: '', body: <><Logo /><Hero /><T v="title" center style={{ fontSize: 34, lineHeight: 42 }}>{t('A new language, one small day at a time')}</T><T color="inkSoft" center>{t('Start with the alphabet. End up in conversation.')}</T></> },
    { title: t('What do you want to learn?'), body: languages.map((l) => <OptionRow key={l.id} icon={l.flag} title={t(l.name)} subtitle={l.nativeName} selected={s.targetLang === l.id} onPress={() => s.set(startLanguage(l.id, s.nativeLang))} />) },
    { title: t('Which language should we explain in?'), body: explainLanguages(s.targetLang).map((l) => <OptionRow key={l.id} icon={l.flag} title={l.name} selected={s.nativeLang === l.id} onPress={() => s.set({ nativeLang: l.id, uiLang: uiLanguages.some((u) => u.id === l.id) ? l.id : 'en' })} />) },
    {
      title: t('Where are you starting from?'),
      body: <>
        <OptionRow icon="🌱" title={t('Total beginner')} subtitle={scripted ? t('We\'ll start with the alphabet') : t('We\'ll start with the sounds')} selected={!s.knowsKana && s.level === lang.levels[0]} onPress={() => s.set({ level: lang.levels[0], knowsKana: false })} />
        <OptionRow icon="📖" title={scripted ? t('I can read the alphabet') : t('I know the basics')} subtitle={t('{{level}}: start with first sentences', { level: lang.levels[0] })} selected={s.knowsKana && s.level === lang.levels[0]} onPress={() => s.set({ level: lang.levels[0], knowsKana: true })} />
        {serverEnabled && courseLevels(lang.id).slice(1).map((l) => <OptionRow key={l.level} icon={l.icon} title={`${t(l.name)} · ${l.level}`} subtitle={t(l.about)} selected={s.level === l.level} onPress={() => s.set({ level: l.level, tutorLevel: l.skill, knowsKana: true })} />)}
      </>,
    },
    {
      title: t('Pick a daily goal'),
      body: <>
        {([[5, t('Light')], [10, t('Steady')], [20, t('Serious')]] as const).map(([n, label]) => <OptionRow key={n} icon={n === 5 ? '🍃' : n === 10 ? '🔥' : '🚀'} title={t('{{n}} minutes a day', { n })} subtitle={label} selected={s.goalMinutes === n} onPress={() => s.set({ goalMinutes: n })} />)}
        <ToggleRow title={t('Remind me')} subtitle={t('One gentle nudge a day')} value={s.notifications} onChange={(v) => { if (!v) s.set({ notifications: false }); else void enableNotifications().then((ok) => s.set({ notifications: ok })); }} />
        {s.notifications && <Wrap>{REMINDER_TIMES.map((r) => <Chip key={r} label={r} selected={s.reminderTime === r} onPress={() => s.set({ reminderTime: r })} />)}</Wrap>}
      </>,
    },
    {
      title: t('Keep your progress'),
      body: <>
        <T color="inkSoft">{serverEnabled ? t('Sign in to keep your progress safe and use it on all your devices.') : t('Accounts aren\'t connected in this build, so your progress stays on this device.')}</T>
        {[['🔥', t('Keep your streak if you change phones')], ['⭐', t('Your saved words, everywhere')], ['🔒', t('Export or delete your data any time')]].map(([icon, text]) => <Card key={text}><Row><T style={{ fontSize: 26, lineHeight: 34 }}>{icon}</T><T v="h3" style={{ flex: 1 }}>{text}</T></Row></Card>)}
      </>,
    },
  ];
  const page = pages[step];
  const footer = (
    <View style={{ padding: space.lg, gap: 8, width: '100%', maxWidth: 640, alignSelf: 'center' }}>
      {step === 0 && <><Button title={t('Get started')} onPress={() => setStep(1)} />{serverEnabled && <Button title={t('I have an account')} kind="ghost" onPress={() => router.push('/auth?mode=in')} />}</>}
      {step === LAST && signedIn && <Button title={t('Start learning')} onPress={() => finish()} />}
      {step > 0 && step < LAST && <Button title={t('Continue')} onPress={() => setStep(step + 1)} />}
      {step === LAST && !signedIn && <>{serverEnabled && <Button title={t('Sign in or create an account')} onPress={() => router.push('/auth')} />}<Button title={t('Continue as guest')} kind={serverEnabled ? 'secondary' : 'primary'} onPress={() => finish()} /></>}
    </View>
  );
  return (
    <Screen edges={['top', 'bottom']} footer={footer} style={step === 0 ? { flexGrow: 1, justifyContent: 'center' } : undefined}>
      {step > 0 && <Row><IconButton icon="chevron-back" label={t('Back')} onPress={() => setStep(step - 1)} /><ProgressBar value={step / LAST} color={c.primary} label={t('Step {{n}} of {{total}}', { n: step, total: LAST })} /><Button small kind="ghost" title={t('Skip')} onPress={() => finish(false)} /></Row>}
      <Animated.View key={step} entering={FadeInRight.duration(260)} style={{ gap: 14 }}>
        {!!page.title && <T v="title" accessibilityRole="header">{page.title}</T>}
        {page.body}
      </Animated.View>
    </Screen>
  );
}
