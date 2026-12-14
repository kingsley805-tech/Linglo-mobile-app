import { useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useRef, type ComponentRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, Share, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';
import { Button, IconButton } from '@/components/Button';
import { BarChart } from '@/components/BarChart';
import { StreakCalendar } from '@/components/StreakCalendar';
import { T } from '@/components/T';
import { Card, HeroCard, ProgressBar, Row, Screen } from '@/components/ui';
import { addDays, dayKey, levelFor } from '@/lib/streak';
import { useUser } from '@/services/api';
import { PURCHASES_ENABLED, useFullAccess } from '@/services/purchases';
import { achievements, useProgress, useStreak } from '@/stores/progress';
import { useSrs } from '@/stores/srs';
import { useTheme } from '@/theme';

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { xp, days, lessons, achievements: won, freezes } = useProgress();
  const words = useSrs((s) => Object.keys(s.words).length);
  const user = useUser((s) => s.user);
  const isPlus = useFullAccess();
  const streak = useStreak();
  const lv = levelFor(xp);
  const card = useRef<ComponentRef<typeof View>>(null);
  const today = dayKey();
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).map((k) => { const [y, m, d] = k.split('-').map(Number); const date = new Date(y, m - 1, d); return { label: date.toLocaleDateString(i18n.language, { weekday: 'narrow' }), name: date.toLocaleDateString(i18n.language, { weekday: 'long' }), value: days[k]?.xp ?? 0 }; });

  const share = async () => {
    const message = t('I\'m on a {{n}}-day streak in Linglo!', { n: streak });
    try {
      if (Platform.OS === 'web') await Share.share({ message });
      else await Sharing.shareAsync(await captureRef(card, { format: 'png', quality: 1 }), { dialogTitle: message });
    } catch {
      // dismissed, or sharing isn't supported here
    }
  };

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}><T v="title" accessibilityRole="header">{t('Profile')}</T><IconButton icon="settings-outline" label={t('Settings')} onPress={() => router.push('/settings')} /></Row>
      <View ref={card} collapsable={false}>
        <HeroCard style={{ gap: 12 }}>
          <Row style={{ justifyContent: 'space-between' }}><T v="h3" style={{ color: '#fff' }}>{user ? user.email || t('Signed in with Apple') : t('Guest learner')}</T><T v="label" style={{ color: '#fff' }}>{PURCHASES_ENABLED && isPlus ? 'Linglo Plus' : 'Linglo'}</T></Row>
          <Row style={{ justifyContent: 'space-between' }}>
            {[[`🔥 ${streak}`, t('day streak')], [String(xp), 'XP'], [String(Object.keys(lessons).length), t('lessons')]].map(([v, l]) => <View key={l} style={{ alignItems: 'center' }}><T v="title" style={{ color: '#fff' }}>{v}</T><T v="small" style={{ color: '#fff' }}>{l}</T></View>)}
          </Row>
          <Row><T v="label" style={{ color: '#fff' }}>{t('Level {{n}}', { n: lv.level })}</T><ProgressBar value={lv.progress} height={10} label={t('Level progress')} /><T v="label" style={{ color: '#fff' }}>{t('{{n}} XP to go', { n: lv.toNext })}</T></Row>
        </HeroCard>
      </View>
      <Button title={t('Share my progress')} kind="secondary" icon="share-social-outline" onPress={() => void share()} />
      {!isPlus && <Button title={t('Get Linglo Plus')} icon="sparkles" onPress={() => router.push('/paywall')} />}
      <Card style={{ gap: 4 }}><T v="h3">{t('XP this week')}</T><BarChart bars={week} max={Math.max(1, ...week.map((w) => w.value))} format={(v) => `${v} XP`} /></Card>
      <Card style={{ gap: 8 }}><StreakCalendar /><T v="small" color="inkSoft" center>❄️ {t('{{n}} streak freezes ready', { n: freezes })}</T></Card>
      <Card onPress={() => router.push('/saved')} label={t('Saved words')}><Row style={{ justifyContent: 'space-between' }}><T v="h3">⭐ {t('Saved words')}</T><T v="h3" color="primaryText">{words}</T></Row></Card>
      <T v="h2">{t('Achievements')}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {achievements.map((a) => {
          const on = !!won[a.id];
          return <View key={a.id} accessible accessibilityLabel={`${t(a.title)}. ${t(a.description)}. ${on ? t('Unlocked') : t('Locked')}`} style={{ width: '47%', flexGrow: 1, backgroundColor: on ? c.warningSoft : c.surface, borderWidth: 1, borderColor: c.line, borderRadius: 20, padding: 16, gap: 2, alignItems: 'center' }}><T style={{ fontSize: 34, lineHeight: 44, opacity: on ? 1 : 0.3 }}>{a.icon}</T><T v="h3" center>{t(a.title)}</T><T v="small" color="inkSoft" center>{t(a.description)}</T></View>;
        })}
      </View>
    </Screen>
  );
}
