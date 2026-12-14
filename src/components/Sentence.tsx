import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { getSentence, pickL10n } from '@/data';
import { plain } from '@/lib/tokenizer';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';
import { AudioPair } from './AudioButton';
import { T } from './T';
import { TappableText } from './TappableText';

/** Translation line that can be hidden until tapped. */
export function Translation({ text }: { text: string }) {
  const { t } = useTranslation();
  const hide = useSettings((s) => s.hideTranslations);
  const [shown, setShown] = useState(false);
  if (!hide || shown) return <T color="inkSoft">{text}</T>;
  return <Pressable accessibilityRole="button" onPress={() => setShown(true)} style={{ minHeight: 32, justifyContent: 'center' }}><T color="primaryText" v="label">{t('Show translation')}</T></Pressable>;
}

/** Example sentence: tappable words, normal/slow audio, translation. */
export function SentenceRow({ id, lang }: { id: string; lang: string }) {
  const { c } = useTheme();
  const native = useSettings((s) => s.nativeLang);
  const s = getSentence(id);
  if (!s) return null;
  return (
    <View style={{ backgroundColor: c.surface, borderRadius: 20, padding: 16, gap: 8, borderWidth: 1, borderColor: c.line }}>
      <TappableText annotated={s.jp} lang={lang} size={24} />
      <Translation text={pickL10n(s.translations, native)} />
      <AudioPair text={plain(s.jp)} lang={lang} audio_normal={s.audio_normal} audio_slow={s.audio_slow} size="sm" />
    </View>
  );
}
