/** Keeps the home-screen widget up to date. Widgets need a development build, so in Expo Go and on web this does nothing. */
import { requireOptionalNativeModule } from 'expo';
import { Platform } from 'react-native';
import i18n from '@/i18n';
import { addDays, currentStreak, dayKey } from '@/lib/streak';
import { useProgress } from '@/stores/progress';
import { dueCards, useSrs } from '@/stores/srs';
import type { StreakProps } from './StreakWidget';

const QUIET_MS = 2000;
const available = Platform.OS !== 'web' && !!requireOptionalNativeModule('ExpoWidgets');

function update() {
  try {
    const widget = (require('./StreakWidget') as typeof import('./StreakWidget')).default;
    const { days } = useProgress.getState();
    const due = dueCards(useSrs.getState().cards).length;
    const today = dayKey();
    const on = (key: string): StreakProps => {
      const streak = currentStreak(days, key);
      const done = (days[key]?.xp ?? 0) > 0;
      return {
        streak: i18n.t(streak === 1 ? '1-day streak' : '{{n}}-day streak', { n: streak }), done,
        note: done ? (due ? i18n.t('Cards to review: {{n}}', { n: due }) : i18n.t('Done for today')) : i18n.t('Time for a little practice'),
      };
    };
    if (Platform.OS === 'android') { widget?.updateSnapshot(on(today)); return; }
    // iOS takes the next days in advance, so the widget asks for practice in the morning and lets a lost streak go.
    widget?.updateTimeline([0, 1, 2].map((i) => {
      const key = addDays(today, i);
      const [y, m, d] = key.split('-').map(Number);
      return { date: i ? new Date(y, m - 1, d) : new Date(), props: on(key) };
    }));
  } catch {
    // The widget is a convenience; failing to refresh it must not surface as an app error.
  }
}

/** Refreshes now and whenever progress changes. */
export function startWidget() {
  if (!available) return () => {};
  let timer: ReturnType<typeof setTimeout> | undefined;
  const soon = () => { clearTimeout(timer); timer = setTimeout(update, QUIET_MS); };
  const subs = [useProgress.subscribe(soon), useSrs.subscribe(soon)];
  soon();
  return () => { clearTimeout(timer); subs.forEach((off) => off()); };
}
