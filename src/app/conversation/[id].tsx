import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, KeyboardAvoidingView, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AudioPair } from '@/components/AudioButton';
import { Button, IconButton } from '@/components/Button';
import { Composer } from '@/components/Composer';
import { Translation } from '@/components/Sentence';
import { T } from '@/components/T';
import { TappableText } from '@/components/TappableText';
import { Notice, Row, Screen, Skeleton } from '@/components/ui';
import { learnerContext, openerOf, scenarios } from '@/features/tutor/context';
import { leave } from '@/lib/nav';
import { ai, aiErrorMessage } from '@/services/ai';
import { useFullAccess } from '@/services/purchases';
import { speechAvailable, useSpeech } from '@/services/speech';
import { FREE_MESSAGES, sentToday, useChat } from '@/stores/chat';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { space, useTheme } from '@/theme';

interface Turn { role: 'user' | 'assistant'; text: string; translation?: string; correction?: string | null }

/** Role-play with spoken replies. The transcript keeps every correction next to the line it belongs to. */
export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const { targetLang: lang, nativeLang: native } = useSettings();
  const isPlus = useFullAccess();
  const used = useChat((s) => sentToday(s.messages));
  const logMessage = useChat((s) => s.add);
  const track = useProgress((s) => s.track);
  const scenario = scenarios.find((s) => s.id === id);
  const [turns, setTurns] = useState<Turn[]>(scenario ? [{ role: 'assistant', ...openerOf(scenario, lang, native) }] : []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ message: string; text: string } | null>(null);
  const list = useRef<FlatList<Turn>>(null);

  const say = async (text: string) => {
    if (!text || busy || !scenario) return;
    if (!isPlus && used >= FREE_MESSAGES) { router.push('/paywall'); return; }
    const next: Turn[] = [...turns, { role: 'user', text }];
    setTurns(next);
    setBusy(true);
    setError(null);
    try {
      const r = await ai.converse(`${scenario.title}. Learner's goal: ${scenario.goal}.`, next.map(({ role, text: x }) => ({ role, text: x })), learnerContext());
      logMessage(`roleplay:${scenario.id}`, 'user', text);
      setTurns([...next.slice(0, -1), { role: 'user', text, correction: r.correction }, { role: 'assistant', text: r.reply, translation: r.translation }]);
      track({ xp: 3, minutes: 0.5 });
    } catch (e) {
      setTurns(turns);
      setError({ message: aiErrorMessage(e), text });
    } finally {
      setBusy(false);
    }
  };
  const speech = useSpeech(lang, (heard) => void say(heard));
  const listening = speech.status === 'listening';

  if (!scenario) return <Screen><Notice icon="🧭" title={t('Scene not found')} body={t('Pick another conversation from the Tutor tab.')} action={t('Go back')} onAction={() => leave(router, '/tutor')} /></Screen>;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Row style={{ paddingHorizontal: space.md }}>
          <IconButton icon="close" label={t('Close')} onPress={() => leave(router, '/tutor')} />
          <View style={{ flex: 1 }}><T v="h2">{scenario.icon} {t(scenario.title)}</T><T v="small" color="inkSoft">{t(scenario.goal)}</T></View>
        </Row>
        <FlatList ref={list} data={turns} keyExtractor={(_, i) => String(i)} style={{ flex: 1 }} contentContainerStyle={{ padding: space.lg, gap: 14, maxWidth: 680, width: '100%', alignSelf: 'center' }} onContentSizeChange={() => list.current?.scrollToEnd({ animated: true })}
          renderItem={({ item, index }) => item.role === 'assistant' ? (
            <View style={{ alignSelf: 'flex-start', maxWidth: '90%', backgroundColor: c.surface, borderRadius: 22, borderBottomLeftRadius: 6, padding: 14, gap: 8, borderWidth: 1, borderColor: c.line }}>
              <TappableText text={item.text} lang={lang} size={24} />
              {!!item.translation && <Translation text={item.translation} />}
              <AudioPair text={item.text} lang={lang} size="sm" autoplay={index === turns.length - 1} />
            </View>
          ) : (
            <View style={{ alignSelf: 'flex-end', maxWidth: '88%', gap: 6 }}>
              <View style={{ backgroundColor: c.primary, borderRadius: 22, borderBottomRightRadius: 6, padding: 14 }}><T v="target" style={{ color: c.onPrimary, fontSize: 22, lineHeight: 34 }}>{item.text}</T></View>
              {!!item.correction && <View style={{ backgroundColor: c.warningSoft, borderRadius: 16, padding: 12 }}><T v="label" color="warningText">{t('A better way')}</T><TappableText text={item.correction} lang={lang} mixed size={20} /></View>}
            </View>
          )}
          ListFooterComponent={<View style={{ gap: 10 }}>{busy && <Skeleton width="60%" height={44} />}{!!error && <View style={{ backgroundColor: c.warningSoft, borderRadius: 18, padding: 14, gap: 8 }}><T>{t(error.message)}</T><Button small kind="secondary" title={t('Try again')} icon="refresh" onPress={() => void say(error.text)} /></View>}{!!speech.error && <T color="dangerText">{t(speech.error)}</T>}</View>}
        />
        {listening && <T center color="primaryText" style={{ padding: 8 }}>{speech.transcript || t('Listening…')}</T>}
        <Composer onSend={(x) => void say(x)} busy={busy} placeholder={t('Type your reply')} left={speechAvailable ? <IconButton icon={listening ? 'stop-circle' : 'mic'} label={listening ? t('Stop') : t('Speak')} color={listening ? c.accent : c.primary} onPress={() => { if (!isPlus) router.push('/paywall'); else if (listening) speech.stop(); else void speech.start(); }} /> : undefined} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
