/** Practice sessions that aren't course lessons: alphabet learn/quiz, listening, speaking and mistakes drills. */
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Notice, Screen } from '@/components/ui';
import { getScripts } from '@/data';
import { buildCharacters, charCard, charEx, listeningDrill, speakingDrill } from '@/features/lesson/build';
import { Player } from '@/features/lesson/Player';
import { leave } from '@/lib/nav';
import { sampleN, shuffle } from '@/lib/text';
import { MASTERED, useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { useSrs, type CardInit } from '@/stores/srs';
import type { Character, Exercise } from '@/types';

type Params = { mode: 'alpha-learn' | 'alpha-quiz' | 'listening' | 'speaking' | 'mistakes'; quiz?: string; script?: string; group?: string };
const QUIZ_LENGTH = 12;

function build(p: Params, lang: string): { steps: Exercise[]; cards?: CardInit[]; seconds?: number } {
  const { mastery, mistakes } = useProgress.getState();
  const cards = Object.values(useSrs.getState().cards).filter((c) => c.lang === lang);
  if (p.mode === 'mistakes') return { steps: mistakes.filter((m) => (m.lang ?? 'ja') === lang).slice(0, 15) };
  if (p.mode === 'listening') return { steps: listeningDrill(cards) };
  if (p.mode === 'speaking') return { steps: speakingDrill(cards) };

  const chars = getScripts(lang).find((s) => s.id === p.script)?.characters.filter((c) => c.group === p.group) ?? [];
  if (p.mode === 'alpha-learn') {
    const unseen = chars.filter((c) => !mastery[c.id]);
    const next = (unseen.length ? unseen : [...chars].sort((a, b) => mastery[a.id].score - mastery[b.id].score)).slice(0, 5);
    return { steps: buildCharacters(next, lang), cards: next.map((c) => charCard(c, lang)) };
  }
  const make: Record<string, (c: Character) => Exercise> = {
    sound: (c) => charEx.listen(c, lang), listen: (c) => charEx.listen(c, lang), read: (c) => charEx.toRomaji(c, lang), find: (c) => charEx.fromRomaji(c, lang), draw: charEx.draw,
    mistakes: (c) => charEx.toRomaji(c, lang),
  };
  if (p.quiz === 'speed') return { steps: Array.from({ length: 4 }, () => shuffle(chars)).flat().map(make.read), seconds: 60 };
  if (p.quiz === 'mistakes') return { steps: sampleN(chars.filter((c) => mastery[c.id] && mastery[c.id].score < MASTERED && mastery[c.id].seen > 1), QUIZ_LENGTH).map((c, i) => (i % 2 ? make.listen(c) : make.read(c))) };
  if (p.quiz === 'listen') {
    // Words rather than single sounds, so it differs from "Sound → character".
    const words = [...new Map(chars.flatMap((c) => c.examples.map((e) => [e.text, e]))).values()];
    return { steps: sampleN(words, QUIZ_LENGTH).map((e): Exercise => ({ type: 'listenType', audio: e.text, accept: [...new Set([e.text, e.romaji])] })) };
  }
  return { steps: sampleN(chars, QUIZ_LENGTH).map(make[p.quiz ?? 'read'] ?? make.read) };
}

export default function Session() {
  const params = useLocalSearchParams<Params>();
  const { t } = useTranslation();
  const router = useRouter();
  const lang = useSettings((s) => s.targetLang);
  const { track, clearMistake } = useProgress();
  const [{ steps, cards, seconds }] = useState(() => build(params, lang));
  const exit = () => leave(router, params.mode.startsWith('alpha') ? '/alphabet' : '/practice');
  if (!steps.length) {
    const mistakes = params.mode === 'mistakes' || params.quiz === 'mistakes';
    return <Screen><Notice icon={mistakes ? '🎉' : '🌱'} title={mistakes ? t('No mistakes to fix') : t('Nothing to practise yet')} body={mistakes ? t('Anything you get wrong will wait for you here.') : t('Finish a lesson first and its words will show up here.')} action={t('Go back')} onAction={exit} /></Screen>;
  }
  return <Player steps={steps} lang={lang} newCards={cards} seconds={seconds} fromMistakes={params.mode === 'mistakes'} onFinish={(o) => track({ xp: o.xp, minutes: o.minutes })} onCorrect={params.mode === 'mistakes' ? clearMistake : undefined} onExit={exit} />;
}
