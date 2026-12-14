import { getLesson } from '@/data';
import type { Lesson, LessonProgress, Unit } from '@/types';

export type LessonStatus = 'done' | 'current' | 'open' | 'plus';

/** Every lesson is open. `current` is the suggested next one: the first not yet done, from Day 2 for learners who can already read. */
export function pathStatus(units: Unit[], done: Record<string, LessonProgress>, isPlus: boolean, knowsKana: boolean) {
  const out: Record<string, LessonStatus> = {};
  let foundCurrent = false;
  for (const u of units) {
    for (const l of u.lessons) {
      if (done[l.id]) out[l.id] = 'done';
      else if (!u.free && !isPlus) out[l.id] = 'plus';
      else if (!foundCurrent && !(knowsKana && u.day === 1 && u.lessons.some((x) => x.type === 'alphabet'))) { out[l.id] = 'current'; foundCurrent = true; }
      else out[l.id] = 'open';
    }
  }
  return out;
}

export function lessonStatus(id: string, done: Record<string, LessonProgress>, isPlus: boolean, knowsKana: boolean): LessonStatus {
  const found = getLesson(id);
  return found ? pathStatus(found.course.units, done, isPlus, knowsKana)[id] : 'open';
}

export const lessonIcons: Record<Lesson['type'], string> = { alphabet: 'text', grammar: 'construct', vocab: 'albums', conversation: 'chatbubbles', kanji: 'brush', politeness: 'ribbon', review: 'trophy', topic: 'sparkles' };
export const lessonTypeNames: Record<Lesson['type'], string> = { alphabet: 'Alphabet', grammar: 'Grammar', vocab: 'Vocabulary', conversation: 'Conversation', kanji: 'Kanji', politeness: 'Politeness', review: 'Checkpoint', topic: 'Topic' };
