import { useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BackHandler, Modal, View } from 'react-native';
import Animated, { FadeIn, SlideInDown, SlideInRight, useReducedMotion } from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@/components/Button';
import { Celebration } from '@/components/Celebration';
import { Confetti } from '@/components/Confetti';
import { T } from '@/components/T';
import { Card, ProgressBar, Row, Shake, Skeleton } from '@/components/ui';
import { currentStreak } from '@/lib/streak';
import { ai, aiErrorMessage } from '@/services/ai';
import { audio, sfx } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { rescheduleReminders } from '@/services/notifications';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { useSrs, type CardInit } from '@/stores/srs';
import { space, useTheme } from '@/theme';
import type { Exercise } from '@/types';
import { ExerciseView, gloss, type Result } from './exercises';
import { isCharRef } from './build';

export interface Outcome { accuracy: number; xp: number; minutes: number }
interface PlayerProps {
  steps: Exercise[];
  lang: string;
  /** Cards to add to spaced repetition when finished. */
  newCards?: CardInit[];
  /** Speed round length in seconds. */
  seconds?: number;
  /** Called once, when the summary appears. */
  onFinish: (o: Outcome) => void;
  onExit: () => void;
  /** Called when a graded exercise is answered correctly. */
  onCorrect?: (ex: Exercise) => void;
  /** Mistakes drill: already in the list, so don't offer to add them again. */
  fromMistakes?: boolean;
}
interface Step { ex: Exercise; tries: number }
const MAX_TRIES = 2;
const XP_PER_ANSWER = 2;
const XP_BASE = 10;

/** Full-screen, one task at a time. No lives: anything missed simply comes round again at the end. */
export function Player(p: PlayerProps) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const reduced = useReducedMotion();
  const answerChar = useProgress((s) => s.answerChar);
  const [queue, setQueue] = useState<Step[]>(() => p.steps.map((ex) => ({ ex, tries: 0 })));
  const [i, setI] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [left, setLeft] = useState(p.seconds ?? 0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [mistakes, setMistakes] = useState<Exercise[]>([]);
  const [wrongs, setWrongs] = useState(0); // shakes the screen each time it goes up
  const [started] = useState(() => Date.now());
  const tally = useRef({ right: 0, total: 0 });

  const finish = useCallback(() => {
    audio.stop();
    const { right, total } = tally.current;
    const o: Outcome = { accuracy: total ? right / total : 1, xp: XP_BASE + right * XP_PER_ANSWER, minutes: Math.min(15, Math.max(0.5, (Date.now() - started) / 60000)) };
    if (p.newCards?.length) useSrs.getState().add(p.newCards);
    p.onFinish(o);
    setOutcome(o);
    void rescheduleReminders();
  }, [p, started]);

  const timed = !!p.seconds;
  useEffect(() => {
    if (!timed || outcome || confirm) return;
    if (left <= 0) { finish(); return; }
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [timed, left, outcome, confirm, finish]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (outcome) p.onExit(); else setConfirm(true); return true; });
    return () => sub.remove();
  }, [outcome, p]);
  useEffect(() => () => audio.stop(), []);

  const advance = () => {
    audio.stop();
    setResult(null);
    if (i + 1 >= queue.length) finish();
    else setI(i + 1);
  };

  const onDone = (r: Result) => {
    if (result) return;
    if (r.passive) return advance();
    const { ex, tries } = queue[i];
    if (tries === 0) { tally.current.total++; if (r.correct) tally.current.right++; }
    if (isCharRef(ex.ref)) answerChar(ex.ref!, r.correct);
    if (r.correct) { sfx('correct'); haptic.success(); p.onCorrect?.(ex); }
    else {
      sfx('wrong'); haptic.error();
      setWrongs((n) => n + 1);
      if (tries === 0) setMistakes((m) => [...m, { ...ex, lang: p.lang }]);
      if (tries + 1 < MAX_TRIES && !timed) setQueue((q) => [...q, { ex, tries: tries + 1 }]);
    }
    setResult(r);
  };

  if (outcome) return <Summary outcome={outcome} mistakes={p.fromMistakes ? [] : mistakes} newCards={p.newCards ?? []} onExit={p.onExit} />;
  const step = queue[i];
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.background }}>
      <Row style={{ paddingHorizontal: space.md, paddingVertical: 6, maxWidth: 680, width: '100%', alignSelf: 'center' }}>
        <IconButton icon="close" label={t('Close lesson')} onPress={() => setConfirm(true)} />
        <ProgressBar value={timed ? left / p.seconds! : i / queue.length} color={timed ? c.warning : undefined} label={t('Lesson progress')} />
        <T v="label" color="inkSoft" style={{ minWidth: 34, textAlign: 'right' }}>{timed ? `${left}s` : `${i + 1}/${queue.length}`}</T>
      </Row>
      <Animated.View key={i} entering={reduced ? FadeIn : SlideInRight.springify().damping(22).stiffness(180)} style={{ flex: 1 }}>
        {step.tries > 0 && <T v="label" color="warningText" center>{t('Let\'s try that one again')}</T>}
        <Shake trigger={wrongs} fill><ExerciseView ex={step.ex} lang={p.lang} onDone={onDone} locked={!!result} /></Shake>
      </Animated.View>
      {result && <Feedback result={result} ex={step.ex} lang={p.lang} onNext={advance} />}
      <Modal visible={confirm} transparent animationType="fade" onRequestClose={() => setConfirm(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(19,18,35,0.55)', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Card style={{ width: '100%', maxWidth: 380, gap: 14 }}>
            <T v="h2" center>{t('Leave this lesson?')}</T>
            <T color="inkSoft" center>{t('Your progress in this lesson won\'t be saved.')}</T>
            <Button title={t('Keep learning')} onPress={() => setConfirm(false)} />
            <Button title={t('Leave')} kind="ghost" onPress={() => { setConfirm(false); p.onExit(); }} />
          </Card>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function Feedback({ result, ex, lang, onNext }: { result: Result; ex: Exercise; lang: string; onNext: () => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion();
  const { nativeLang, level } = useSettings();
  const [why, setWhy] = useState(false);
  const good = result.correct;
  const subject = result.answer ?? ('target' in ex && ex.target ? ex.target : 'audio' in ex ? ex.audio : '');
  const prompt = 'prompt' in ex && ex.prompt ? ex.prompt : 'translation' in ex ? ex.translation : '';
  const q = useQuery({
    queryKey: ['why', lang, nativeLang, subject, prompt], enabled: why && !!subject, retry: false, staleTime: Infinity,
    queryFn: () => ai.explain(subject, [prompt, 'target' in ex ? ex.target : ''].filter(Boolean).join(' / '), { targetLang: lang, nativeLang, level }),
  });
  const fg = good ? c.successText : c.dangerText;
  const meaning = gloss(result.answer, lang);
  return (
    <Animated.View accessibilityLiveRegion="assertive" entering={reduced ? FadeIn : SlideInDown.springify().damping(20).stiffness(200)} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: good ? c.successSoft : c.accentSoft, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: space.xl, paddingBottom: insets.bottom + space.lg }}>
      <View style={{ maxWidth: 600, width: '100%', alignSelf: 'center', gap: 10 }}>
        <T v="h2" style={{ color: fg }}>{good ? t('That\'s right!') : t('Not quite. You\'ll see it again')}</T>
        {!!result.answer && !good && <View><T v="label" style={{ color: fg }}>{t('Answer')}</T><T v="target" style={{ fontSize: 22, lineHeight: 32 }}>{result.answer}</T>{!!meaning && <T color="inkSoft">{meaning}</T>}</View>}
        {!!ex.tip && <T>{t(ex.tip)}</T>}
        {why && (q.isPending && subject ? <Skeleton height={44} /> : <T>{q.isError ? t(aiErrorMessage(q.error)) : q.data?.text}</T>)}
        <Row>
          {!!subject && !why && <Button small kind="ghost" icon="help-circle-outline" title={t('Why?')} onPress={() => setWhy(true)} />}
          <Button title={t('Continue')} kind={good ? 'success' : 'accent'} onPress={onNext} silent style={{ flex: 1 }} />
        </Row>
      </View>
      {good && <Confetti count={18} />}
    </Animated.View>
  );
}

function Summary({ outcome, mistakes, newCards, onExit }: { outcome: Outcome; mistakes: Exercise[]; newCards: CardInit[]; onExit: () => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const streak = useProgress((s) => currentStreak(s.days));
  const addMistakes = useProgress((s) => s.addMistakes);
  const [added, setAdded] = useState(false);
  const words = useMemo(() => newCards.filter((x) => x.kind !== 'grammar').slice(0, 12), [newCards]);
  useEffect(() => { sfx('levelup'); haptic.success(); }, []);
  const stats = [[`+${outcome.xp}`, t('XP'), c.warningSoft], [`${Math.round(outcome.accuracy * 100)}%`, t('Accuracy'), c.successSoft], [`🔥 ${streak}`, t('Streak'), c.accentSoft]];
  return (
    <View style={{ flex: 1, backgroundColor: c.background, padding: space.xl, paddingBottom: insets.bottom + space.xl }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 18, width: '100%', maxWidth: 520, alignSelf: 'center' }}>
        <Celebration />
        <T v="title" center>{outcome.accuracy === 1 ? t('Flawless!') : outcome.accuracy >= 0.7 ? t('Lesson complete!') : t('You made it through!')}</T>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {stats.map(([v, label, bg]) => <View key={label} style={{ flex: 1, backgroundColor: bg, borderRadius: 20, padding: 14, alignItems: 'center' }}><T v="h2">{v}</T><T v="small" color="inkSoft">{label}</T></View>)}
        </View>
        {words.length > 0 && <View style={{ alignItems: 'center', gap: 6 }}><T v="label" color="inkSoft">{t('Added to your reviews')}</T><T v="target" center style={{ fontSize: 22, lineHeight: 36 }}>{words.map((w) => w.front).join('　')}</T></View>}
      </View>
      <View style={{ gap: 10, width: '100%', maxWidth: 520, alignSelf: 'center' }}>
        {mistakes.length > 0 && <Button kind="secondary" icon={added ? 'checkmark' : 'add'} disabled={added} title={added ? t('Added to mistakes') : mistakes.length === 1 ? t('Add 1 mistake to review') : t('Add {{n}} mistakes to review', { n: mistakes.length })} onPress={() => { addMistakes(mistakes); setAdded(true); }} />}
        <Button title={t('Continue')} onPress={onExit} />
      </View>
      <Confetti />
    </View>
  );
}
