import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { useSettings } from '@/stores/settings';

const run = (f: () => Promise<void>) => {
  if (Platform.OS !== 'web' && useSettings.getState().haptics) f().catch(() => {});
};
export const haptic = {
  tap: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  select: () => run(() => Haptics.selectionAsync()),
  success: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  error: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
};
