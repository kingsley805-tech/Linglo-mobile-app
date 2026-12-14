import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { AudioButton } from '@/components/AudioButton';
import { Button, IconButton } from '@/components/Button';
import { T } from '@/components/T';
import { Card, Notice, Row, Screen } from '@/components/ui';
import { leave } from '@/lib/nav';
import { useSettings } from '@/stores/settings';
import { useSrs } from '@/stores/srs';

export default function Saved() {
  const { t } = useTranslation();
  const router = useRouter();
  const { words, removeWord } = useSrs();
  const lang = useSettings((s) => s.targetLang);
  const list = Object.values(words).filter((w) => w.lang === lang).sort((a, b) => b.createdAt - a.createdAt);
  return (
    <Screen>
      <Row><IconButton icon="chevron-back" label={t('Back')} onPress={() => leave(router, '/profile')} /><T v="title">{t('Saved words')}</T></Row>
      {!list.length && <Notice icon="⭐" title={t('No saved words yet')} body={t('Tap any word in a lesson, then tap Save.')} />}
      {list.length > 0 && <Button title={t('Review these')} icon="albums" onPress={() => router.push({ pathname: '/review', params: { filter: 'saved' } })} />}
      {list.map((w) => <Card key={w.id} style={{ padding: 14 }}><Row><View style={{ flex: 1 }}><T v="target" style={{ fontSize: 24, lineHeight: 36 }}>{w.text}</T><T v="small" color="inkSoft">{[w.reading !== w.text && w.reading, w.translation].filter(Boolean).join(' · ')}</T></View><AudioButton size="sm" text={w.text} lang={w.lang} /><IconButton icon="trash-outline" label={t('Remove {{word}}', { word: w.text })} onPress={() => removeWord(w.id)} /></Row></Card>)}
    </Screen>
  );
}
