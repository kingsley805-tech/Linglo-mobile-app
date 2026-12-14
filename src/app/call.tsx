/**
 * A face-to-face call with the owl tutor. Course dialogues work offline from their script; with a server connected,
 * the role-play scenes are open conversations.
 */
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AudioButton } from '@/components/AudioButton';
import { Avatar, type AvatarMood } from '@/components/Avatar';
import { Button, IconButton } from '@/components/Button';
import { Composer } from '@/components/Composer';
import { Confetti } from '@/components/Confetti';
import { Translation } from '@/components/Sentence';
import { T } from '@/components/T';
import { TappableText } from '@/components/TappableText';
import { Card, OptionRow, Row, Screen } from '@/components/ui';
import { getCourse, getDialogue, getSentence, pickL10n } from '@/data';
import { learnerContext, openerOf, scenarios, type Scenario } from '@/features/tutor/context';
import { leave } from '@/lib/nav';
import { pronunciationScore } from '@/lib/text';
import { plain, readingOf } from '@/lib/tokenizer';
import { ai, aiEnabled, aiErrorMessage } from '@/services/ai';
import { audio, sfx, useAudioState } from '@/services/audio';
import { useFullAccess } from '@/services/purchases';
import { speechAvailable, useSpeech } from '@/services/speech';
import { FREE_MESSAGES, sentToday, useChat } from '@/stores/chat';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { space, useTheme } from '@/theme';
import type { Dialogue } from '@/types';

type Scene = { dialogue: Dialogue } | { scenario: Scenario };
interface Done { seconds: number; lines: number }
const VOICE = 'call';
const PASS = 60;

export default function Call() {
  const [scene, setScene] = useState<Scene | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const track = useProgress((s) => s.track);
  if (done) return <Ended done={done} again={() => { setDone(null); setScene(null); }} />;
  if (!scene) return <Lobby onPick={setScene} />;
  return (
    <InCall scene={scene} onEnd={(d) => {
      if (!d.lines) { setScene(null); return; }
      track({ xp: 5 + d.lines * 2, minutes: Math.min(15, d.seconds / 60) });
      setDone(d);
    }} />
  );
}

function Lobby({ onPick }: { onPick: (s: Scene) => void }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { targetLang, nativeLang } = useSettings();
  const isPlus = useFullAccess();
  const calls = getCourse(targetLang).units.flatMap((u) => u.lessons.flatMap((l) => (l.dialogue && getDialogue(l.dialogue) ? [{ d: getDialogue(l.dialogue)!, day: u.day, open: u.free || isPlus }] : [])));
  return (
    <Screen edges={['top', 'bottom']}>
      <Row><IconButton icon="chevron-back" label={t('Back')} onPress={() => leave(router, '/tutor')} /><T v="title" accessibilityRole="header">{t('Video call')}</T></Row>
      <View style={{ alignItems: 'center' }}><Avatar mood="idle" label={t('Your owl tutor')} /></View>
      <T color="inkSoft" center>{t('Pick a scene and talk it through, face to face.')}</T>
      {aiEnabled && <><T v="h3">{t('Open conversation')}</T>{scenarios.map((s) => <OptionRow key={s.id} icon={s.icon} title={t(s.title)} subtitle={t(s.goal)} onPress={() => onPick({ scenario: s })} />)}</>}
      <T v="h3">{t('From your lessons')}</T>
      {calls.map(({ d, day, open }) => <OptionRow key={d.id} icon="📞" title={pickL10n(d.title, nativeLang)} subtitle={t('Day {{n}}', { n: day })} badge={open ? undefined : 'Plus'} onPress={() => { if (open) onPick({ dialogue: d }); else router.push('/paywall'); }} />)}
    </Screen>
  );
}

function InCall({ scene, onEnd }: { scene: Scene; onEnd: (d: Done) => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const { targetLang, nativeLang } = useSettings();
  const [seconds, setSeconds] = useState(0);
  const lines = useRef(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => { clearInterval(id); audio.stop(); };
  }, []);
  const title = 'dialogue' in scene ? pickL10n(scene.dialogue.title, nativeLang) : t(scene.scenario.title);
  const end = () => onEnd({ seconds, lines: lines.current });
  const spoke = () => { lines.current++; };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.primarySoft }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Row style={{ paddingHorizontal: space.lg, paddingVertical: 6, justifyContent: 'space-between' }}>
          <View style={{ flex: 1 }}><T v="h3">{title}</T><T v="small" color="inkSoft">{`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`}</T></View>
          <Button small kind="accent" icon="call" title={t('End call')} onPress={end} silent />
        </Row>
        {'dialogue' in scene ? <Scripted dialogue={scene.dialogue} lang={targetLang} native={nativeLang} onSpoke={spoke} onEnd={end} /> : <Open scenario={scene.scenario} lang={targetLang} native={nativeLang} onSpoke={spoke} />}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/** The avatar with a caption under it. */
function Stage({ mood, children }: { mood: AvatarMood; children: React.ReactNode }) {
  const { t } = useTranslation();
  const speaking = useAudioState((s) => s.playing === VOICE && s.status === 'playing');
  const now: AvatarMood = mood === 'listening' ? mood : speaking ? 'speaking' : mood;
  const label = { idle: t('Your owl tutor'), speaking: t('Your tutor is speaking'), listening: t('Your tutor is listening'), thinking: t('Your tutor is thinking') }[now];
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: space.lg, padding: space.lg }} keyboardShouldPersistTaps="handled">
      <Avatar mood={now} label={label} />
      <View style={{ width: '100%', maxWidth: 520, gap: 12 }}>{children}</View>
    </ScrollView>
  );
}

const Caption = ({ text, annotated, translation, lang }: { text: string; annotated?: string; translation?: string; lang: string }) => (
  <Card style={{ gap: 8, alignItems: 'center' }}>
    <TappableText {...(annotated ? { annotated } : { text })} lang={lang} size={24} align="center" />
    {!!translation && <Translation text={translation} />}
    <AudioButton text={text} lang={lang} size="sm" />
  </Card>
);

function Mic({ listening, onPress, title }: { listening: boolean; onPress: () => void; title?: string }) {
  const { t } = useTranslation();
  return <Button icon={listening ? 'stop' : 'mic'} kind={listening ? 'accent' : 'primary'} title={listening ? t('Listening… tap to stop') : title ?? t('Tap and speak')} onPress={onPress} silent />;
}

function Scripted({ dialogue, lang, native, onSpoke, onEnd }: { dialogue: Dialogue; lang: string; native: string; onSpoke: () => void; onEnd: () => void }) {
  const { t } = useTranslation();
  const isPlus = useFullAccess();
  const [i, setI] = useState(0);
  const [tries, setTries] = useState(0);
  const [said, setSaid] = useState(false);
  const line = dialogue.lines[i];
  const s = getSentence(line.sentence)!;
  const text = plain(s.jp);
  const mine = !!line.yourTurn;
  const last = i + 1 >= dialogue.lines.length;

  useEffect(() => { if (!mine) void audio.play({ text, lang }, { key: VOICE, auto: true }); }, [i, mine, text, lang]);

  const succeed = () => { setSaid(true); onSpoke(); sfx('correct'); };
  const speech = useSpeech(lang, (heard) => { if (pronunciationScore(heard, [text, readingOf(s.jp)]) >= PASS) succeed(); else setTries((n) => n + 1); });
  const listening = speech.status === 'listening';
  const canSpeak = speechAvailable && isPlus;
  const next = () => { speech.stop(); if (last) { onEnd(); return; } setSaid(false); setTries(0); setI(i + 1); };
  const reveal = said || tries > 0;

  return (
    <>
      <Stage mood={listening ? 'listening' : 'idle'}>
        {mine && <T v="label" color="primaryText" center>{said ? t('Nicely said!') : t('Your turn')}</T>}
        {!mine || reveal ? <Caption key={i} text={text} annotated={s.jp} translation={pickL10n(s.translations, native)} lang={lang} />
          : <Card><T v="h3" center>{t('Say')}: {pickL10n(s.translations, native)}</T></Card>}
        {mine && !said && tries > 0 && <T color="warningText" center>{speech.transcript ? `${t('I heard')}: ${speech.transcript}` : t('I didn\'t catch that. Try once more.')}</T>}
        {!!speech.error && <T color="dangerText" center>{t(speech.error)}</T>}
      </Stage>
      <View style={{ padding: space.lg, gap: 8, width: '100%', maxWidth: 560, alignSelf: 'center' }}>
        {mine && !said ? <>
          {canSpeak && <Mic listening={listening} onPress={() => (listening ? speech.stop() : void speech.start())} title={tries ? t('Try again') : undefined} />}
          <Button title={t('I said it')} kind={canSpeak ? 'ghost' : 'primary'} onPress={() => { speech.stop(); succeed(); }} silent />
        </> : <Button title={last ? t('Finish call') : t('Continue')} onPress={next} />}
      </View>
    </>
  );
}

function Open({ scenario, lang, native, onSpoke }: { scenario: Scenario; lang: string; native: string; onSpoke: () => void }) {
  const { t } = useTranslation();
  const router = useRouter();
  const isPlus = useFullAccess();
  const used = useChat((s) => sentToday(s.messages));
  const log = useChat((s) => s.add);
  const [turns, setTurns] = useState<{ role: 'user' | 'assistant'; text: string; translation?: string }[]>([{ role: 'assistant', ...openerOf(scenario, lang, native) }]);
  const [tip, setTip] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const partner = turns.filter((x) => x.role === 'assistant').at(-1)!;
  useEffect(() => { void audio.play({ text: partner.text, lang }, { key: VOICE, auto: true }); }, [partner, lang]);

  const say = async (text: string) => {
    if (!text.trim() || busy) return;
    if (!isPlus && used >= FREE_MESSAGES) { router.push('/paywall'); return; }
    const next = [...turns, { role: 'user' as const, text }];
    setBusy(true);
    setError('');
    try {
      const r = await ai.converse(`A video call. ${scenario.title}. Learner's goal: ${scenario.goal}.`, next.map(({ role, text: x }) => ({ role, text: x })), learnerContext());
      log(`call:${scenario.id}`, 'user', text);
      onSpoke();
      setTip(r.correction);
      setTurns([...next, { role: 'assistant', text: r.reply, translation: r.translation }]);
    } catch (e) {
      setError(aiErrorMessage(e));
    } finally {
      setBusy(false);
    }
  };
  const speech = useSpeech(lang, (heard) => void say(heard));
  const listening = speech.status === 'listening';
  return (
    <>
      <Stage mood={listening ? 'listening' : busy ? 'thinking' : 'idle'}>
        <Caption text={partner.text} translation={partner.translation} lang={lang} />
        {!!tip && <Card style={{ gap: 4 }}><T v="label" color="warningText">{t('A better way')}</T><TappableText text={tip} lang={lang} mixed size={20} /></Card>}
        {(listening || busy) && <T color="inkSoft" center>{listening ? speech.transcript || t('Listening…') : t('Your tutor is thinking')}</T>}
        {!!(error || speech.error) && <T color="dangerText" center>{t(error || speech.error!)}</T>}
      </Stage>
      {speechAvailable && <View style={{ paddingHorizontal: space.lg, paddingBottom: 8, width: '100%', maxWidth: 560, alignSelf: 'center' }}><Mic listening={listening} onPress={() => { if (!isPlus) router.push('/paywall'); else if (listening) speech.stop(); else if (!busy) void speech.start(); }} /></View>}
      <Composer onSend={(x) => void say(x)} busy={busy} placeholder={t('Type your reply')} />
    </>
  );
}

function Ended({ done, again }: { done: Done; again: () => void }) {
  const { t } = useTranslation();
  const router = useRouter();
  useEffect(() => { sfx('levelup'); }, []);
  return (
    <Screen edges={['top', 'bottom']} style={{ flexGrow: 1, justifyContent: 'center' }}>
      <View style={{ alignItems: 'center', gap: 12 }}>
        <Avatar mood="idle" label={t('Your owl tutor')} />
        <T v="title" center>{t('Great talking with you!')}</T>
        <T color="inkSoft" center>{t('Lines spoken: {{n}}', { n: done.lines })} · +{5 + done.lines * 2} XP</T>
      </View>
      <Button title={t('Call again')} kind="secondary" onPress={again} />
      <Button title={t('Done')} onPress={() => leave(router, '/tutor')} />
      <Confetti />
    </Screen>
  );
}
