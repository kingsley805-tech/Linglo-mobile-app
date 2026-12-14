/** Web has no widgets. Metro picks StreakWidget.ios.tsx or StreakWidget.android.tsx on phones. */
import type { Widget } from 'expo-widgets';

export interface StreakProps { streak: string; note: string; done: boolean }
const none: Widget<StreakProps> | null = null;
export default none;
