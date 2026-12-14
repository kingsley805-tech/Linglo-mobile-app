/** The levels of every course, and the chapters whose lessons are written by AI when first opened. */
import type { Unit } from '@/types';
import syllabus from './syllabus.json';

export interface CourseLevel {
  level: string;
  name: string;
  about: string;
  icon: string;
  /** Tile colours. */
  colors: [string, string];
  /** How the tutor should explain things. */
  skill: 'beginner' | 'intermediate' | 'advanced';
  /** Lessons are written by AI. */
  ai: boolean;
}

const LEVELS: Omit<CourseLevel, 'level' | 'ai'>[] = [
  { name: 'First steps', about: 'Start from zero: the sounds, your first words and simple conversations.', icon: '🌱', colors: ['#7C6AF5', '#5F4ED8'], skill: 'beginner' },
  { name: 'Everyday life', about: 'Handle daily situations and talk about your past and your plans.', icon: '🌿', colors: ['#1E9E6E', '#12805A'], skill: 'beginner' },
  { name: 'Real conversations', about: 'Share opinions, tell stories and follow most everyday talk.', icon: '🌳', colors: ['#2486CC', '#1663A8'], skill: 'intermediate' },
  { name: 'Confident speaker', about: 'Discuss complex topics and speak without searching for words.', icon: '⛰️', colors: ['#D9692C', '#B9501A'], skill: 'intermediate' },
  { name: 'Near native', about: 'Understand nuance and express yourself with precision and style.', icon: '🚀', colors: ['#CC3F86', '#9C2A66'], skill: 'advanced' },
];
const codes = (lang: string) => (lang === 'ja' ? ['N5', 'N4', 'N3', 'N2', 'N1'] : ['A1', 'A2', 'B1', 'B2', 'C1']);

export const courseLevels = (lang: string): CourseLevel[] => codes(lang).map((level, i) => ({ ...LEVELS[i], level, ai: i > 0 }));

interface Chapter { icon: string; title: string; subtitle: string; topics: string[] }

/**
 * The AI-written chapters: topics, then a checkpoint on them. They follow a level's written chapters, `written(level)`
 * of them, as extra practice; the first level has none.
 */
export const topicUnits = (lang: string, written: (level: string) => number = () => 0): Unit[] => courseLevels(lang).flatMap(({ level }, i) =>
  ((syllabus as Record<string, Chapter[]>)[String(i + 1)] ?? []).map((ch, k): Unit => {
    const id = `${lang}-${level}-${k + 1}`;
    const lessons = ch.topics.map((topic, n) => ({ id: `${id}-${n + 1}`, type: 'topic' as const, title: topic, topic, icon: ch.icon, minutes: 5 }));
    return { id, day: written(level) + k + 1, level, title: ch.title, subtitle: ch.subtitle, free: true, lessons: [...lessons, { id: `${id}-r`, type: 'review', title: 'Checkpoint', minutes: 5, from: lessons.map((l) => l.id) }] };
  }));
