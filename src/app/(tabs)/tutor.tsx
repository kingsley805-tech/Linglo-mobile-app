import { useIsFocused, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AudioButton } from '@/components/AudioButton';
import { Button, IconButton } from '@/components/Button';
import { Composer } from '@/components/Composer';
import { T } from '@/components/T';
import { TappableText } from '@/components/TappableText';
import { Card, Chip, Notice, Row, Skeleton } from '@/components/ui';
import { learnerContext, scenarios } from '@/features/tutor/context';
import { ai, aiErrorMessage } from '@/services/ai';
import { useFullAccess } from '@/services/purchases';
import { FREE_MESSAGES, sentToday, useChat } from '@/stores/chat';
import { useSettings } from '@/stores/settings';
import { useTutorDraft } from '@/stores/ui';
import { space, useTheme } from '@/theme';
import type { ChatMessage } from '@/types';

const THREAD = 'tutor';
const HISTORY = 20;
/** The tutor marks what is in the language being learned as [[like this]], so it can be read aloud. */
const MARK = /\[\[([^[\]]+)\]\]/g;
const unmark = (text: string) => text.replace(MARK, '$1').replace(/\[\[|\]\]/g, '');
const LINES = 6;
/** For messages with no marks, such as ones from before: the parts in the language's own script. */
const SCRIPT: Record<string, RegExp> = { ja: /[ぁ-ゖァ-ヶー㐀-鿿々、。！？]+/g, zh: /[㐀-鿿，。！？]+/g, ko: /[가-힣][가-힣 .,!?]*/g, ar: /[\u0600-\u06ff][\u0600-\u06ff ]*/g };
const byScript = (text: string, lang: string) => (SCRIPT[lang] ? text.match(SCRIPT[lang])?.filter((x) => /\p{L}/u.test(x)).join('. ') ?? '' : '');
/** What a message's speaker buttons say: each marked word or sentence, once. */
function spokenParts(text: string, lang: string) {
  const marked = [...new Set([...text.matchAll(MARK)].map((m) => m[1].trim()))].filter((x) => /\p{L}/u.test(x));
  if (marked.length) return marked.slice(0, LINES);
  const all = byScript(text, lang);
  return all ? [all] : [];
}
function Spoken({ text, lang }: { text: string; lang: string }) {
  const parts = spokenParts(text, lang);
  if (parts.length < 2) return parts.map((p) => <AudioButton key={p} size="sm" text={p} lang={lang} />);
  return <View style={{ gap: 6 }}>{parts.map((p) => <Row key={p}><AudioButton size="sm" text={p} lang={lang} /><T v="small" color="inkSoft" style={{ flex: 1 }}>{p}</T></Row>)}</View>;
}

export default function Tutor() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const focused = useIsFocused();
  const lang = useSettings((s) => s.targetLang);
  const isPlus = useFullAccess();
  const { messages: all, add, remove, clear } = useChat();
  const { draft, setDraft } = useTutorDraft();
  const [busy, setBusy] = useState(false);
  const list = useRef<FlatList<ChatMessage>>(null);
  const messages = all.filter((m) => m.thread === THREAD);
  const left = FREE_MESSAGES - sentToday(all);
  const blocked = !isPlus && left <= 0;

  const send = useCallback(async (text: string) => {
    if (busy) return;
    if (blocked) { router.push('/paywall'); return; }
    add(THREAD, 'user', text);
    setBusy(true);
    try {
      const history = useChat.getState().messages.filter((m) => m.thread === THREAD && !m.error).slice(-HISTORY);
      const { text: reply } = await ai.chat(history.map(({ role, text: x }) => ({ role, text: x })), learnerContext());
      add(THREAD, 'assistant', reply);
    } catch (e) {
      add(THREAD, 'assistant', aiErrorMessage(e), true);
    } finally {
      setBusy(false);
    }
  }, [busy, blocked, add, router]);

  // A question handed over from another screen ("Ask tutor").
  useEffect(() => {
    if (!focused || !draft || busy) return;
    setDraft(null);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sends once, when a draft arrives
    void send(draft);
  }, [focused, draft, busy, setDraft, send]);

  const retry = (m: ChatMessage) => {
    const before = messages.slice(0, messages.indexOf(m)).filter((x) => x.role === 'user').at(-1);
    remove(m.id);
    if (before) { remove(before.id); void send(before.text); }
  };
  const prompts = [t('Explain this grammar'), t('Quiz me'), t('Correct my sentence'), t('Make an example'), t('Teach me new words'), t('Translate a sentence')];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Row style={{ paddingHorizontal: space.lg, paddingTop: 8, justifyContent: 'space-between' }}>
          <View><T v="title" accessibilityRole="header">{t('Tutor')}</T>{!isPlus && <T v="small" color="inkSoft">{t('{{n}} free messages left today', { n: Math.max(0, left) })}</T>}</View>
          {messages.length > 0 && <IconButton icon="trash-outline" label={t('Clear chat')} onPress={() => clear(THREAD)} />}
        </Row>
        <FlatList
          ref={list} data={messages} keyExtractor={(m) => m.id} style={{ flex: 1 }} contentContainerStyle={{ padding: space.lg, gap: 12, maxWidth: 680, width: '100%', alignSelf: 'center' }}
          onContentSizeChange={() => list.current?.scrollToEnd({ animated: true })} keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <View style={{ gap: 12 }}>
              <T v="h3">{t('Practise a conversation')}</T>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                {scenarios.map((s) => <Card key={s.id} label={t(s.title)} onPress={() => router.push(`/conversation/${s.id}`)} style={{ width: 170, gap: 4 }}><T style={{ fontSize: 28, lineHeight: 36 }}>{s.icon}</T><T v="h3">{t(s.title)}</T><T v="small" color="inkSoft">{t(s.goal)}</T></Card>)}
                <Card label={t('Video call')} onPress={() => router.push('/call')} style={{ width: 170, gap: 4 }}><T style={{ fontSize: 28, lineHeight: 36 }}>🎥</T><T v="h3">{t('Video call')}</T><T v="small" color="inkSoft">{t('Talk face to face with your tutor')}</T></Card>
              </ScrollView>
              {!messages.length && <Notice icon="🦉" title={t('Ask me anything')} body={t('I know your level and what you\'ve been learning. Tap any word in my answers to translate it.')} />}
            </View>
          }
          renderItem={({ item: m }) => m.role === 'user'
            ? <View style={{ alignSelf: 'flex-end', maxWidth: '85%', backgroundColor: c.primary, borderRadius: 22, borderBottomRightRadius: 6, padding: 14 }}><T style={{ color: c.onPrimary }}>{m.text}</T></View>
            : (
              <View style={{ alignSelf: 'flex-start', maxWidth: '92%', backgroundColor: m.error ? c.warningSoft : c.surface, borderRadius: 22, borderBottomLeftRadius: 6, padding: 14, gap: 8, borderWidth: 1, borderColor: c.line }}>
                {m.error ? <><T>{t(m.text)}</T><Button small kind="secondary" icon="refresh" title={t('Try again')} onPress={() => retry(m)} /></> : <><TappableText text={unmark(m.text)} lang={lang} mixed size={24} /><Spoken text={m.text} lang={lang} /></>}
              </View>
            )}
          ListFooterComponent={busy ? <View style={{ width: '70%', gap: 8, paddingTop: 12 }}><Skeleton /><Skeleton width="60%" /></View> : undefined}
        />
        <View><ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 8, paddingHorizontal: space.lg, paddingVertical: 8 }}>{prompts.map((p) => <Chip key={p} label={p} onPress={() => void send(p)} />)}</ScrollView></View>
        {blocked ? <View style={{ padding: space.lg }}><Button title={t('Unlock unlimited messages')} icon="sparkles" onPress={() => router.push('/paywall')} /></View> : <Composer onSend={(x) => void send(x)} busy={busy} placeholder={t('Ask your tutor')} />}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
