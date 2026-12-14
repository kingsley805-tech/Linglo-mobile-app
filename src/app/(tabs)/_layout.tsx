import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { serverEnabled, useUser } from '@/services/api';
import { useSettings } from '@/stores/settings';
import { dueCards, useSrs } from '@/stores/srs';
import { fonts, useTheme } from '@/theme';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const onboarded = useSettings((s) => s.onboarded);
  const guest = useSettings((s) => s.guest);
  const user = useUser((s) => s.user);
  const { bottom } = useSafeAreaInsets();
  const lang = useSettings((s) => s.targetLang);
  const due = useSrs((s) => dueCards(s.cards).filter((x) => x.lang === lang).length);
  if (serverEnabled && !guest && !user) return user === undefined ? null : <Redirect href="/auth" />;
  if (!onboarded) return <Redirect href="/onboarding" />;
  const tabs = [['index', 'Home', 'home'], ['learn', 'Learn', 'map'], ['practice', 'Practice', 'barbell'], ['dialogue', 'Dialogue', 'chatbubbles'], ['tutor', 'Tutor', 'school'], ['profile', 'Profile', 'person-circle']] as const;
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: c.primaryText, tabBarInactiveTintColor: c.inkFaint, tabBarStyle: { height: 60 + bottom, paddingTop: 4, backgroundColor: c.surface, borderTopColor: c.line }, tabBarLabelStyle: { fontFamily: fonts.bold, fontSize: 11 }, sceneStyle: { backgroundColor: c.background } }}>
      {tabs.map(([name, title, icon]) => (
        <Tabs.Screen key={name} name={name} options={{ title: t(title), tabBarBadge: name === 'practice' && due ? (due > 9 ? '9+' : due) : undefined, tabBarBadgeStyle: { backgroundColor: c.accentDeep, color: '#fff' }, tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? icon : `${icon}-outline` as typeof icon} color={color as string} size={size} /> }} />
      ))}
    </Tabs>
  );
}
