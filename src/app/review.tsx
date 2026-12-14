import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AudioPair } from '@/components/AudioButton';
import { Button, IconButton } from '@/components/Button';
import { Confetti } from '@/components/Confetti';
import { T } from '@/components/T';
import { TappableText } from '@/components/TappableText';
import { Notice, ProgressBar, Row } from '@/components/ui';
import { spoken } from '@/data';
import { FlipCard } from '@/features/lesson/exercises';
import { toRomaji } from '@/lib/kana';
import { leave } from '@/lib/nav';
import { preview } from '@/lib/srs';
import { audio, sfx } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { rescheduleReminders } from '@/services/notifications';
import { useSettings } from '@/stores/settings';
import { dueCards, useSrs } from '@/stores/srs';
import { radius, space, useTheme } from '@/theme';
import type { Rating } from '@/types';

const SESSION = 30;

export default function Review() {
  const { filter, level } = useLocalSearchParams<{ filter?: 'saved' | 'level'; level?: string }>();
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const lang = useSettings((s) => s.targetLang);
  const { cards, rate } = useSrs();
  const [queue, setQueue] = useState(() => {
    const all = Object.values(cards).filter((x) => x.lang === lang);
    const pick = filter === 'saved' ? all.filter((x) => x.deck === 'saved') : filter === 'level' ? all.filter((x) => x.kind === 'word' && x.level === level) : dueCards(cards).filter((x) => x.lang === lang);
    return pick.sort((a, b) => a.due - b.due).slice(0, SESSION).map((x) => x.id);
  });
  const [now] = useState(() => Date.now());
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const exit = () => { audio.stop(); leave(router, '/practice'); };
  const card = cards[queue[i]];

  if (!card) {
    const finished = i > 0;
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: c.background, justifyContent: 'center' }}>
        <Notice icon={finished ? '🎉' : '🌱'} title={finished ? t('Review complete') : t('Nothing here yet')} body={finished ? t('{{n}} cards reviewed. They\'ll come back right before you forget them.', { n: i }) : t('Save words or finish lessons to fill this deck.')} action={t('Done')} onAction={exit} />
        {finished && <Confetti />}
      </SafeAreaView>
    );
  }

  const answer = (r: Rating) => {
    if (r === 1) { haptic.error(); sfx('wrong'); } else { haptic.success(); sfx('tap'); }
    rate(card.id, r);
    if (r === 1) setQueue([...queue, card.id]);
    setFlipped(false);
    if (i + 1 >= queue.length && r !== 1) void rescheduleReminders();
    setI(i + 1);
  };
  const next = preview(card, now);
  const ratings = [[1, t('Again'), c.accentSoft, c.dangerText], [2, t('Hard'), c.warningSoft, c.warningText], [3, t('Good'), c.successSoft, c.successText], [4, t('Easy'), c.primarySoft, c.primaryText]] as const;
  // Grammar titles contain placeholders like 〜, which speech engines can't read.
  const speak = card.kind === 'grammar' ? card.front.replace(/[〜…]/g, '') : card.kind === 'char' ? spoken(card.id.slice(5), card.front) : card.front;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.background }}>
      <Row style={{ paddingHorizontal: space.md, maxWidth: 680, width: '100%', alignSelf: 'center' }}>
        <IconButton icon="close" label={t('Close')} onPress={exit} />
        <ProgressBar value={i / queue.length} label={t('Review progress')} />
        <T v="label" color="inkSoft">{queue.length - i}</T>
      </Row>
      <View style={{ flex: 1, justifyContent: 'center', padding: space.xl, width: '100%', maxWidth: 560, alignSelf: 'center' }}>
        <FlipCard key={`${card.id}-${i}`} flipped={flipped} onFlip={() => setFlipped(!flipped)}
          front={<><TappableText text={card.front} lang={lang} size={card.front.length > 6 ? 30 : 48} align="center" hideReading /><AudioPair text={speak} lang={lang} autoplay={card.kind !== 'char'} /><T v="small" color="inkFaint">{t('Tap to flip')}</T></>}
          back={<><T v="target" style={{ fontSize: 34, lineHeight: 50 }} center>{card.front}</T><T v="title" center>{card.back}</T>{!!card.reading && card.kind !== 'char' && (lang === 'ja' || card.reading !== card.front) && <T color="inkSoft" center>{card.reading}{card.kind === 'word' && lang === 'ja' ? ` · ${toRomaji(card.reading)}` : ''}</T>}<AudioPair text={speak} lang={lang} /></>}
        />
      </View>
      <View style={{ padding: space.lg, width: '100%', maxWidth: 560, alignSelf: 'center' }}>
        {!flipped ? <Button title={t('Show answer')} onPress={() => { setFlipped(true); void audio.play({ text: speak, lang }); }} /> : (
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {ratings.map(([r, label, bg, fg], k) => (
              <Pressable key={r} accessibilityRole="button" accessibilityLabel={`${label}, ${t('next in {{time}}', { time: next[k] })}`} onPress={() => answer(r)} style={({ pressed }) => ({ flex: 1, minHeight: 64, borderRadius: radius.md + 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', transform: [{ scale: pressed ? 0.95 : 1 }] })}>
                <T v="h3" style={{ color: fg }} maxFontSizeMultiplier={1.2}>{label}</T><T v="small" style={{ color: fg }} maxFontSizeMultiplier={1.2}>{next[k]}</T>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
