import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Notice, Screen } from '@/components/ui';
import { getLesson } from '@/data';
import { buildLesson, cardsForLesson } from '@/features/lesson/build';
import { isTopicLesson, TopicLesson } from '@/features/lesson/TopicLesson';
import { Player } from '@/features/lesson/Player';
import { lessonStatus } from '@/features/learn/path';
import { useFullAccess } from '@/services/purchases';
import { leave } from '@/lib/nav';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const found = getLesson(id);
  const native = useSettings((s) => s.nativeLang);
  const knowsKana = useSettings((s) => s.knowsKana);
  const isPlus = useFullAccess();
  const completeLesson = useProgress((s) => s.completeLesson);
  // Checked once on entry so finishing the lesson doesn't re-evaluate it.
  const [gate] = useState(() => (found ? lessonStatus(id, useProgress.getState().lessons, isPlus, knowsKana) : 'open'));
  const [steps] = useState(() => (found && !isTopicLesson(found.lesson) ? buildLesson(found.lesson, found.course.language, native) : []));
  useEffect(() => { if (gate === 'plus') router.replace('/paywall'); }, [gate, router]);

  if (gate === 'plus') return null;
  if (found && isTopicLesson(found.lesson)) return <TopicLesson lesson={found.lesson} lang={found.course.language} level={found.unit.level} />;
  if (!found || !steps.length) return <Screen><Notice icon="🧭" title={t('Lesson not found')} body={t('Pick another lesson from the path.')} action={t('Back to the path')} onAction={() => router.replace('/learn')} /></Screen>;
  const { lesson, course } = found;
  return <Player steps={steps} lang={course.language} newCards={cardsForLesson(lesson, course.language, native)} onFinish={(o) => completeLesson(id, o.accuracy, o.xp, o.minutes)} onExit={() => leave(router, '/')} />;
}
