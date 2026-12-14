import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, useWindowDimensions } from 'react-native';
import { AudioButton, AudioPair } from '@/components/AudioButton';
import { BlendCard } from '@/components/BlendCard';
import { Button, IconButton } from '@/components/Button';
import { DrawPad } from '@/components/DrawPad';
import { KanaTile } from '@/components/KanaTile';
import { StrokeAnimation } from '@/components/StrokeAnimation';
import { useAutoplay } from '@/components/useAutoplay';
import { useSheet } from '@/components/useSheet';
import { T } from '@/components/T';
import { TappableText } from '@/components/TappableText';
import { Card, Chip, Notice, ProgressBar, Row, Screen, Segmented, Wrap } from '@/components/ui';
import { getScripts, languageById, pickL10n } from '@/data';
import { leave } from '@/lib/nav';
import { audio } from '@/services/audio';
import { MASTERED, useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { space, useTheme } from '@/theme';
import type { Character } from '@/types';

const QUIZZES = [['sound', 'Sound → character', 'ear'], ['read', 'Character → romaji', 'eye'], ['find', 'Romaji → character', 'search'], ['listen', 'Listening only', 'headset'], ['draw', 'Drawing', 'brush'], ['speed', 'Speed round', 'timer'], ['mistakes', 'Mistakes only', 'bandage']] as const;

/** Remounts when the language changes, so a script or group picked for one never carries over to another. */
export default function Alphabet() {
  const lang = useSettings((s) => s.targetLang);
  return <Chart key={lang} lang={lang} />;
}

function Chart({ lang }: { lang: string }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const mastery = useProgress((s) => s.mastery);
  const scripts = getScripts(lang);
  const [scriptId, setScriptId] = useState(scripts[0]?.id ?? '');
  const [group, setGroup] = useState(scripts[0]?.groups[0]?.id ?? 'basic');
  const [openChar, setOpenChar] = useState<Character | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const { start, stop, running } = useAutoplay();
  const script = scripts.find((s) => s.id === scriptId);
  const drawable = !!script?.characters[0]?.glyphs.length;

  if (!script) return <Screen edges={['top', 'bottom']}><IconButton icon="chevron-back" label={t('Home')} onPress={() => leave(router, '/')} /><Notice icon="✍️" title={t('No alphabet needed')} body={t('{{lang}} uses letters you already know.', { lang: t(languageById(lang).name) })} /><BlendCard lang={lang} /></Screen>;
  const chars = script.characters.filter((x) => x.group === group);
  const columns = script.groups.find((g) => g.id === group)?.columns ?? 5;
  const rows = [...new Set(chars.map((x) => x.row))];
  const mastered = script.characters.filter((x) => (mastery[x.id]?.score ?? 0) >= MASTERED).length;
  const overall = script.characters.reduce((n, x) => n + (mastery[x.id]?.score ?? 0), 0) / script.characters.length;
  const say = (ch: Character) => ({ text: ch.say ?? ch.text, lang, audio_normal: ch.audio_normal });
  /** Reads the chart out in order, lighting up each tile as it is said. */
  const readAll = () => start(async (speak, rest) => {
    const order = rows.flatMap((r) => chars.filter((x) => x.row === r).sort((a, b) => a.col - b.col));
    for (const ch of order) {
      setReading(ch.id);
      if (!(await speak(say(ch))) || !(await rest(400))) break;
    }
    setReading(null);
  });
  const stopReading = () => { stop(); setReading(null); };
  const pickGroup = (g: string) => { stopReading(); setGroup(g); };
  const pickScript = (s: string) => { stopReading(); setScriptId(s); };

  return (
    <Screen edges={['top', 'bottom']}>
      <Row><IconButton icon="chevron-back" label={t('Home')} onPress={() => leave(router, '/')} /><T v="title" accessibilityRole="header">{t('Alphabet')}</T></Row>
      <Segmented options={scripts.map((s) => ({ id: s.id, label: `${s.sample}  ${t(s.name)}` }))} value={scriptId} onChange={pickScript} />
      <Card style={{ gap: 12 }}>
        <Row style={{ justifyContent: 'space-between' }}><T v="h3">{t('{{n}} of {{total}} mastered', { n: mastered, total: script.characters.length })}</T><T v="h3" color="primaryText">{Math.round(overall * 100)}%</T></Row>
        <ProgressBar value={overall} color={c.primary} label={t('Mastery')} />
        <Button title={t('Learn the next 5')} icon="school" onPress={() => router.push({ pathname: '/session', params: { mode: 'alpha-learn', script: scriptId, group } })} />
      </Card>
      <View style={{ gap: 8 }}>
        <T v="h3">{t('Quiz yourself')}</T>
        <Wrap>{QUIZZES.filter(([id]) => id !== 'draw' || drawable).map(([id, label, icon]) => <Button key={id} small kind="secondary" icon={icon} title={t(lang === 'ja' ? label : label.replace('romaji', 'reading').replace('Romaji', 'Reading'))} onPress={() => router.push({ pathname: '/session', params: { mode: 'alpha-quiz', quiz: id, script: scriptId, group } })} />)}</Wrap>
      </View>
      <Wrap>{script.groups.map((g) => <Chip key={g.id} label={t(g.label)} selected={g.id === group} onPress={() => pickGroup(g.id)} />)}</Wrap>
      <Button small kind={running ? 'secondary' : 'primary'} icon={running ? 'stop' : 'play'} title={running ? t('Stop') : t('Play all')} onPress={running ? stopReading : () => void readAll()} />
      <View style={{ gap: 8 }}>
        {rows.map((r) => (
          <View key={r} style={{ flexDirection: lang === 'ar' ? 'row-reverse' : 'row', gap: 8 }}>
            {Array.from({ length: columns }, (_, col) => {
              const ch = chars.find((x) => x.row === r && x.col === col);
              return ch ? <KanaTile key={ch.id} char={ch} mastery={mastery[ch.id]?.score ?? null} active={reading === ch.id} onPress={() => { stopReading(); void audio.play(say(ch)); setOpenChar(ch); }} /> : <View key={col} style={{ flex: 1 }} />;
            })}
          </View>
        ))}
      </View>
      <BlendCard lang={lang} />
      <CharSheet char={openChar} lang={lang} all={script.characters} onClose={() => setOpenChar(null)} onOpen={setOpenChar} />
    </Screen>
  );
}

function CharSheet({ char, lang, all, onClose, onOpen }: { char: Character | null; lang: string; all: Character[]; onClose: () => void; onOpen: (c: Character) => void }) {
  const { c } = useTheme();
  const { ref, onDismiss } = useSheet(char, onClose);
  return (
    <BottomSheetModal ref={ref} snapPoints={['92%']} enableDynamicSizing={false} onDismiss={onDismiss} enableContentPanningGesture={false}
      backdropComponent={(p) => <BottomSheetBackdrop {...p} appearsOnIndex={0} disappearsOnIndex={-1} />} backgroundStyle={{ backgroundColor: c.background, borderRadius: 28 }} handleIndicatorStyle={{ backgroundColor: c.lineDeep, width: 44 }}>
      <BottomSheetScrollView contentContainerStyle={{ padding: space.xl, paddingBottom: 60, gap: space.lg, maxWidth: 600, width: '100%', alignSelf: 'center' }}>
        {!!char && <CharDetail key={char.id} char={char} lang={lang} all={all} onOpen={onOpen} />}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}

function CharDetail({ char, lang, all, onOpen }: { char: Character; lang: string; all: Character[]; onOpen: (c: Character) => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const { width } = useWindowDimensions();
  const native = useSettings((s) => s.nativeLang);
  const m = useProgress((s) => s.mastery[char.id]);
  const answerChar = useProgress((s) => s.answerChar);
  const [run, setRun] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [tab, setTab] = useState<'watch' | 'draw'>('watch');
  const [pad, setPad] = useState(0);
  const size = Math.min(260, width - 80);
  const similar = all.filter((x) => char.similar.includes(x.text));
  return (
    <>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row><T v="target" style={{ fontSize: 64, lineHeight: 92 }}>{char.text}</T><View><T v="title">{char.romaji}</T><T v="small" color="inkSoft">{m ? t('{{n}}% mastered', { n: Math.round(m.score * 100) }) : t('Not practised yet')}</T></View></Row>
        <AudioPair text={char.say ?? char.text} lang={lang} audio_normal={char.audio_normal} audio_slow={char.audio_slow} />
      </Row>
      {char.glyphs.length > 0 && <><Segmented options={[{ id: 'watch', label: t('Stroke order') }, { id: 'draw', label: t('Draw it') }]} value={tab} onChange={setTab} />
      <View style={{ alignItems: 'center', gap: 12 }}>
        {tab === 'watch' ? (
          <>
            <View style={{ borderRadius: 24, backgroundColor: c.surface }}><StrokeAnimation glyphs={char.glyphs} size={size} run={run} speed={speed} /></View>
            <Wrap><Button small icon="refresh" kind="secondary" title={t('Replay')} onPress={() => setRun(run + 1)} />{([0.5, 1, 2] as const).map((s) => <Chip key={s} label={`${s}×`} selected={speed === s} onPress={() => { setSpeed(s); setRun(run + 1); }} />)}</Wrap>
          </>
        ) : (
          <>
            <DrawPad key={pad} glyphs={char.glyphs} size={size} onComplete={(misses) => answerChar(char.id, misses <= 1)} />
            <Button small icon="refresh" kind="secondary" title={t('Clear')} onPress={() => setPad(pad + 1)} />
          </>
        )}
      </View></>}
      <Card style={{ backgroundColor: c.warningSoft, gap: 4 }}><T v="label" color="warningText">{t('Remember it')}</T><T>{pickL10n(char.mnemonic, native)}</T></Card>
      <Card style={{ gap: 12 }}>
        <T v="h3">{t('In real words')}</T>
        {char.examples.length === 0 && <T color="inkSoft">{t(char.group === 'letters' ? 'You haven\'t met a word with this letter yet.' : 'This one is rare. You\'ll mostly meet it in names and loanwords.')}</T>}
        {char.examples.map((e) => <Row key={e.text}><View style={{ flex: 1 }}><TappableText text={e.text} lang={lang} size={26} hideReading /><T v="small" color="inkSoft">{e.romaji !== e.text ? `${e.romaji} · ` : ''}{pickL10n(e.en, native)}</T></View><AudioButton size="sm" text={e.text} lang={lang} /></Row>)}
      </Card>
      {similar.length > 0 && <Card style={{ gap: 10 }}><T v="h3">{t('Don\'t mix it up with')}</T><Wrap>{similar.map((x) => <Chip key={x.id} label={`${x.text}  ${x.romaji}`} onPress={() => { void audio.play({ text: x.say ?? x.text, lang }); onOpen(x); }} />)}</Wrap></Card>}
    </>
  );
}
