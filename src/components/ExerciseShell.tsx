import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '@/theme';
import { T } from './T';

/** Layout every exercise shares: a task title, scrolling content, and an action pinned to the bottom. */
export function ExerciseShell({ title, children, footer, center = true }: { title: string; children: ReactNode; footer?: ReactNode; center?: boolean }) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space.xl, paddingTop: space.lg }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: 640, alignSelf: 'center', flexGrow: 1 }}>
          <T v="h2" accessibilityRole="header">{title}</T>
          <View style={{ flexGrow: 1, justifyContent: center ? 'center' : 'flex-start', gap: space.lg, paddingVertical: space.lg }}>{children}</View>
        </View>
      </ScrollView>
      {footer && <View style={{ padding: space.lg, paddingBottom: insets.bottom + space.lg, width: '100%', maxWidth: 640, alignSelf: 'center', gap: 8 }}>{footer}</View>}
    </KeyboardAvoidingView>
  );
}
