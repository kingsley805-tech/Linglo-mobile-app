import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/Button';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Notice, Screen } from '@/components/ui';
import { getLesson } from '@/data';
import { docRepo } from '@/db';
import { leave } from '@/lib/nav';
import { ai, AIUnavailable } from '@/services/ai';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import type { Lesson, LessonPack } from '@/types';
import { Player } from './Player';
import { buildCheckpoint, buildTopic, topicCards } from './topic';

const topicsOf = (l: Lesson) => (l.topic ? [l] : (l.from ?? []).flatMap((id) => getLesson(id)?.lesson ?? []).filter((x) => x.topic));
export const isTopicLesson = (l: Lesson) => topicsOf(l).length > 0;

/** Kept on the device once fetched, so it can be repeated offline. */
async function loadPack(l: Lesson, lang: string, native: string, level: string): Promise<LessonPack> {
  const id = `lesson:${native}:${l.id}`;
  const hit = docRepo.get(id);
  if (hit) return JSON.parse(hit.payload) as LessonPack;
  const pack = await ai.lesson(lang, native, level, l.topic!);
  docRepo.upsert({ id, kind: 'content', payload: JSON.stringify(pack), at: Date.now() });
  return pack;
}

/** A lesson, or a checkpoint on several, written by AI. */
export function TopicLesson({ lesson, lang, level }: { lesson: Lesson; lang: string; level: string }) {
  const { t } = useTranslation();
  const router = useRouter();
  const native = useSettings((s) => s.nativeLang);
  const completeLesson = useProgress((s) => s.completeLesson);
  const load = async () => {
    const packs: LessonPack[] = [];
    for (const l of topicsOf(lesson)) packs.push(await loadPack(l, lang, native, level)); // one at a time: a new one is a lot of work for the server
    return packs;
  };
  const { data, error, refetch, isFetching } = useQuery({ queryKey: ['lesson', lesson.id, native], queryFn: load, retry: (n, e) => n < 1 && e instanceof AIUnavailable && e.reason === 'server', staleTime: Infinity });
  const steps = useMemo(() => (data ? (lesson.topic ? buildTopic(data[0]) : buildCheckpoint(data)) : []), [data, lesson.topic]);
  const exit = () => leave(router, '/');

  if (isFetching) return <LoadingScreen message={t('Preparing your lesson…')} note={t('Writing a lesson takes a moment the first time.')} />;
  if (error || !data) {
    const reason = error instanceof AIUnavailable ? error.reason : undefined;
    const offline = reason === 'network' || reason === 'not-configured';
    return (
      <Screen>
        <Notice icon="📡" title={t("The lesson isn't ready")} body={offline ? t('Lessons at this level need a connection.') : reason === 'limit' ? t("You've asked a lot just now. Please try again later.") : t("The lesson couldn't be prepared just now. Please try again.")} action={t('Try again')} onAction={() => void refetch()} />
        <Button title={t('Go back')} kind="ghost" onPress={exit} />
      </Screen>
    );
  }
  return <Player steps={steps} lang={lang} newCards={lesson.topic ? topicCards(data[0], lesson.id, lang, level) : undefined} onFinish={(o) => completeLesson(lesson.id, o.accuracy, o.xp, o.minutes)} onExit={exit} />;
}
