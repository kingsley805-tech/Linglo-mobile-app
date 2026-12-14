import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { FadeOut } from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AudioNotice } from '@/components/AudioNotice';
import { Button } from '@/components/Button';
import { LessonReveal } from '@/components/LessonReveal';
import { LoadingScreen } from '@/components/LoadingScreen';
import { TranslateSheet } from '@/components/TranslateSheet';
import { VoiceModeEngine } from '@/features/voice/VoiceModeEngine';
import { startWidget } from '@/features/widget';
import i18n from '@/i18n';
import { audio } from '@/services/audio';
import { rescheduleReminders } from '@/services/notifications';
import { initPurchases } from '@/services/purchases';
import { startSync } from '@/services/sync';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';

void SplashScreen.preventAutoHideAsync();
const queryClient = new QueryClient();
/** Long enough for the loading screen to be seen rather than flash past. */
const LOADING_MS = 1300;

/** Shown instead of a blank screen if a route throws while rendering. */
export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16, backgroundColor: '#F6F5FF' }}>
      <Text style={{ fontSize: 48 }}>🍃</Text>
      <Text style={{ fontSize: 20, fontWeight: '700', color: '#1B1B2F' }}>Something went wrong</Text>
      <Text style={{ color: '#5D5B78', textAlign: 'center' }}>{error.message}</Text>
      <Button title="Try again" onPress={() => void retry()} />
    </View>
  );
}

export default function RootLayout() {
  const { c, isDark } = useTheme();
  const uiLang = useSettings((s) => s.uiLang);
  const silent = useSettings((s) => s.playInSilentMode);
  const [loaded, error] = useFonts({
    ...Ionicons.font,
    Jakarta500: require('@expo-google-fonts/plus-jakarta-sans/500Medium/PlusJakartaSans_500Medium.ttf'),
    Jakarta700: require('@expo-google-fonts/plus-jakarta-sans/700Bold/PlusJakartaSans_700Bold.ttf'),
    Jakarta800: require('@expo-google-fonts/plus-jakarta-sans/800ExtraBold/PlusJakartaSans_800ExtraBold.ttf'),
    NotoJP: require('@expo-google-fonts/noto-sans-jp/500Medium/NotoSansJP_500Medium.ttf'),
  });
  const ready = loaded || !!error; // system fonts are fine if loading fails

  const [loading, setLoading] = useState(true);

  // The loading screen takes over from the system's still image straight away.
  useEffect(() => {
    void SplashScreen.hideAsync();
    const id = setTimeout(() => setLoading(false), LOADING_MS);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => { void i18n.changeLanguage(uiLang); }, [uiLang]);
  useEffect(() => { void audio.configure(); }, [silent]);
  useEffect(() => {
    useProgress.getState().useFreezes();
    void initPurchases();
    void rescheduleReminders();
    const stopSync = startSync();
    const stopWidget = startWidget();
    return () => { stopSync(); stopWidget(); };
  }, []);

  if (!ready) return <LoadingScreen />;
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: c.background }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <BottomSheetModalProvider>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.background } }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="auth" options={{ animation: 'fade', gestureEnabled: false }} />
              <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
              <Stack.Screen name="lesson/[id]" options={{ animation: 'fade', gestureEnabled: false }} />
              <Stack.Screen name="session" options={{ animation: 'fade_from_bottom', gestureEnabled: false }} />
              <Stack.Screen name="review" options={{ animation: 'fade_from_bottom' }} />
              <Stack.Screen name="courses" options={{ presentation: 'modal' }} />
              <Stack.Screen name="paywall" options={{ presentation: 'modal' }} />
            </Stack>
            <TranslateSheet />
            <LessonReveal />
            <AudioNotice />
            <VoiceModeEngine />
            {loading && <Animated.View exiting={FadeOut.duration(350)} style={StyleSheet.absoluteFill}><LoadingScreen /></Animated.View>}
          </BottomSheetModalProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
