/** Local reminders: one daily nudge, and a streak-risk alert on days with no activity yet. */
import { Platform } from 'react-native';
import i18n from '@/i18n';
import { addDays, dayKey } from '@/lib/streak';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';

type Mod = typeof import('expo-notifications');
function load(): Mod | null {
  if (Platform.OS === 'web') return null;
  try {
    return require('expo-notifications') as Mod;
  } catch {
    return null; // e.g. Expo Go on Android
  }
}

export async function enableNotifications() {
  const n = load();
  if (!n) return false;
  const { granted } = await n.requestPermissionsAsync();
  return granted;
}

const at = (key: string, hhmm: string) => {
  const [y, m, d] = key.split('-').map(Number);
  const [h, min] = hhmm.split(':').map(Number);
  return new Date(y, m - 1, d, h, min);
};

/** Rebuilds the next week of reminders. Safe to call often: on launch, after activity, and when settings change. */
export async function rescheduleReminders() {
  const n = load();
  if (!n) return;
  try {
    await n.cancelAllScheduledNotificationsAsync();
    const { notifications, reminderTime, streakRiskTime } = useSettings.getState();
    if (!notifications) return;
    if (Platform.OS === 'android') await n.setNotificationChannelAsync('reminders', { name: i18n.t('Reminders'), importance: n.AndroidImportance.DEFAULT });
    const { days } = useProgress.getState();
    const today = dayKey();
    for (let i = 0; i < 7; i++) {
      const key = addDays(today, i);
      if (days[key]?.xp) continue; // already practised
      const jobs: [string, string, string][] = [
        [reminderTime, i18n.t('Time for a little practice'), i18n.t('Five minutes is enough to keep going.')],
        [streakRiskTime, i18n.t('Your streak is at risk'), i18n.t('One short lesson keeps the flame alive.')],
      ];
      for (const [time, title, body] of jobs) {
        const date = at(key, time);
        if (date.getTime() <= Date.now()) continue;
        await n.scheduleNotificationAsync({ content: { title, body }, trigger: { type: n.SchedulableTriggerInputTypes.DATE, date, channelId: 'reminders' } });
      }
    }
  } catch {
    // Reminders are a convenience; failing to schedule one must not surface as an app error.
  }
}
