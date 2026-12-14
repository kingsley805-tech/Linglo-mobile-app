import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { AudioButton } from '@/components/AudioButton';
import { BarChart } from '@/components/BarChart';
import { Button } from '@/components/Button';
import { StreakCalendar } from '@/components/StreakCalendar';
import { T } from '@/components/T';
import { Card, Chip, HeroCard, Row, Screen, Wrap } from '@/components/ui';
import { languageById } from '@/data';
import { forecast } from '@/lib/srs';
import { addDays, dayKey } from '@/lib/streak';
import { useFullAccess } from '@/services/purchases';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { dueCards, useSrs } from '@/stores/srs';
import { useTheme } from '@/theme';

export default function Practice() {
  const { t, i18n } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { cards, words } = useSrs();
  const { mistakes: every, days } = useProgress();
  const isPlus = useFullAccess();
  const lang = useSettings((s) => s.targetLang);
  const [now] = useState(() => Date.now());
  const mistakes = every.filter((m) => (m.lang ?? 'ja') === lang);
  const list = useMemo(() => Object.values(cards).filter((x) => x.lang === lang), [cards, lang]);
  const due = dueCards(cards).filter((x) => x.lang === lang).length;
  const levels = languageById(lang).levels;
  const [picked, setLevel] = useState(levels[0]);
  const level = levels.includes(picked) ? picked : levels[0];
  const inLevel = list.filter((x) => x.kind === 'word' && x.level === level).length;

  const today = dayKey();
  const short = (key: string, opts: Intl.DateTimeFormatOptions) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(i18n.language, opts); };
  const retention = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13)).map((k) => { const d = days[k]; return { label: short(k, { day: 'numeric' }), name: short(k, { month: 'short', day: 'numeric' }), value: d?.tested ? Math.round((100 * d.recalled) / d.tested) : null }; });
  const upcoming = forecast(list, now).map((value, i) => { const k = addDays(today, i); return { label: i ? short(k, { weekday: 'narrow' }) : t('Now'), name: i ? short(k, { weekday: 'long' }) : t('Today'), value }; });
  const weakest = list.filter((x) => x.reps > 0).sort((a, b) => b.lapses - a.lapses || b.difficulty - a.difficulty).slice(0, 5);

  const modes = [
    { icon: 'bandage', title: t('Mistakes'), sub: t('{{n}} to fix', { n: mistakes.length }), go: () => router.push({ pathname: '/session', params: { mode: 'mistakes' } }) },
    { icon: 'headset', title: t('Listening'), sub: t('Hear it, find it'), go: () => router.push({ pathname: '/session', params: { mode: 'listening' } }) },
    { icon: 'mic', title: t('Speaking'), sub: isPlus ? t('Say it out loud') : 'Plus', go: () => router.push(isPlus ? { pathname: '/session', params: { mode: 'speaking' } } : '/paywall') },
    { icon: 'star', title: t('Saved words'), sub: t('{{n}} cards', { n: Object.values(words).filter((w) => w.lang === lang).length }), go: () => router.push({ pathname: '/review', params: { filter: 'saved' } }) },
  ] as const;

  return (
    <Screen>
      <T v="title" accessibilityRole="header">{t('Practice')}</T>
      <HeroCard style={{ gap: 10 }}>
        <T style={{ fontFamily: 'Jakarta800', fontSize: 48, lineHeight: 58, color: '#fff' }} maxFontSizeMultiplier={1.2}>{due}</T>
        <T v="h3" style={{ color: '#fff' }}>{due ? t('cards ready to review') : list.length ? t('All caught up. Nice work!') : t('Finish a lesson to start your deck')}</T>
        <Button title={due ? t('Start review') : t('Nothing due')} kind="secondary" disabled={!due} icon="albums" onPress={() => router.push('/review')} />
      </HeroCard>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {modes.map((m) => (
          <Card key={m.title} onPress={m.go} label={`${m.title}. ${m.sub}`} style={{ width: '47%', flexGrow: 1, gap: 4 }}>
            <Ionicons name={m.icon} size={26} color={c.primaryText} /><T v="h3">{m.title}</T><T v="small" color="inkSoft">{m.sub}</T>
          </Card>
        ))}
      </View>

      <Card style={{ gap: 12 }}>
        <T v="h3">{t('Vocabulary by level')}</T>
        <Wrap>{levels.map((l) => <Chip key={l} label={l} selected={l === level} onPress={() => setLevel(l)} />)}</Wrap>
        <Button small kind="secondary" disabled={!inLevel} title={inLevel ? t('Review {{n}} words', { n: inLevel }) : t('No words learned at this level yet')} onPress={() => router.push({ pathname: '/review', params: { filter: 'level', level } })} />
      </Card>

      <Card style={{ gap: 4 }}>
        <T v="h3">{t('Recall rate, last 14 days')}</T>
        {retention.some((r) => r.value !== null) ? <BarChart bars={retention} max={100} format={(v) => `${v}%`} /> : <T color="inkSoft">{t('Review cards on a later day to see how well they stick.')}</T>}
      </Card>
      <Card style={{ gap: 4 }}>
        <T v="h3">{t('Reviews coming up')}</T>
        {list.length ? <BarChart bars={upcoming} max={Math.max(1, ...upcoming.map((u) => u.value))} format={(v) => t('{{n}} cards', { n: v })} /> : <T color="inkSoft">{t('Your schedule appears once you have cards.')}</T>}
      </Card>
      <Card><StreakCalendar /></Card>
      {weakest.length > 0 && (
        <Card style={{ gap: 10 }}>
          <T v="h3">{t('Needs the most work')}</T>
          {weakest.map((w) => <Row key={w.id}><T v="target" style={{ fontSize: 24, lineHeight: 36 }}>{w.front}</T><T color="inkSoft" style={{ flex: 1 }} numberOfLines={1}>{w.back}</T><T v="small" color="inkSoft">{t('{{n}} misses', { n: w.lapses })}</T><AudioButton size="sm" text={w.front} lang={w.lang} /></Row>)}
        </Card>
      )}
    </Screen>
  );
}
