import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, { FadeIn, LinearTransition, useReducedMotion } from 'react-native-reanimated';
import { pickL10n } from '@/data';
import { getBlends } from '@/data/blends';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';
import { Button, IconButton } from './Button';
import { T } from './T';
import { Card, Row } from './ui';
import { useAutoplay } from './useAutoplay';

/**
 * Sounding out: each part of a word lights up and is said slowly, then the parts slide together and the whole word is said.
 * Shows nothing for a language without blending words.
 */
export function BlendCard({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const native = useSettings((s) => s.nativeLang);
  const words = getBlends(lang);
  const [index, setIndex] = useState(0);
  /** Which part is being said; `parts.length` once they are joined; -1 before the first run. */
  const [step, setStep] = useState(-1);
  const { start, stop, running } = useAutoplay();
  if (!words.length) return null;

  const word = words[index];
  const whole = word.parts.join('');
  const joined = step >= word.parts.length;
  const layout = reduced ? undefined : LinearTransition.springify().damping(18);

  const blend = () => start(async (say, rest) => {
    for (let i = 0; i < word.parts.length; i++) {
      setStep(i);
      if (!(await say({ text: word.parts[i], lang }, { slow: true })) || !(await rest(250))) return;
    }
    setStep(word.parts.length);
    if (!(await rest(reduced ? 150 : 450))) return;
    if (!(await say({ text: whole, lang }, { slow: true })) || !(await rest(300))) return;
    await say({ text: whole, lang });
  });
  const go = (by: number) => { stop(); setStep(-1); setIndex((index + by + words.length) % words.length); };

  return (
    <Card style={{ gap: 14 }}>
      <View style={{ gap: 2 }}>
        <T v="h3">{t('Blend sounds into words')}</T>
        <T v="small" color="inkSoft">{t('Say each part slowly, then run them together without stopping.')}</T>
      </View>
      <View accessible accessibilityLabel={`${word.parts.join(', ')}: ${whole}`} style={{ minHeight: 120, alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <Animated.View layout={layout} style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: joined ? 0 : 8 }}>
          {word.parts.map((part, i) => {
            const now = !joined && step === i;
            const said = joined || step > i;
            return (
              <Animated.View key={`${index}-${i}`} layout={layout} entering={reduced ? undefined : FadeIn.duration(250)} style={{
                alignItems: 'center', paddingHorizontal: joined ? 1 : 12, paddingVertical: 6, borderRadius: 14, borderWidth: 2,
                borderColor: joined ? 'transparent' : now ? c.warning : c.line, backgroundColor: joined ? 'transparent' : now ? c.warningSoft : c.surface,
                opacity: step === -1 || said || now ? 1 : 0.45, transform: [{ scale: now ? 1.08 : 1 }],
              }}>
                <T v="target" style={{ fontSize: 30, lineHeight: 42 }} maxFontSizeMultiplier={1.3}>{part}</T>
                {!!word.readings && !joined && <T v="small" color="inkSoft">{word.readings[i]}</T>}
              </Animated.View>
            );
          })}
        </Animated.View>
        {joined && <Animated.View entering={reduced ? undefined : FadeIn.duration(300)} style={{ alignItems: 'center' }}>
          {!!word.readings && <T color="inkSoft">{word.readings.join('')}</T>}
          <T v="small" color="inkSoft">{pickL10n(word.meaning, native)}</T>
        </Animated.View>}
      </View>
      <Row style={{ justifyContent: 'space-between' }}>
        <IconButton icon="chevron-back" label={t('Previous word')} onPress={() => go(-1)} />
        <View style={{ flex: 1 }}>
          <Button small kind={running ? 'secondary' : 'primary'} icon={running ? 'stop' : 'play'} title={running ? t('Stop') : joined ? t('Blend it again') : t('Blend it')} onPress={running ? stop : () => void blend()} />
        </View>
        <IconButton icon="chevron-forward" label={t('Next word')} onPress={() => go(1)} />
      </Row>
      <T v="small" color="inkSoft" center>{t('{{n}} of {{total}}', { n: index + 1, total: words.length })}</T>
    </Card>
  );
}
