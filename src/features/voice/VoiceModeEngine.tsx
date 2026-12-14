/** Voice mode, connected to the real microphone, server, voices and screen readers. Mounted once, for the whole app. */
import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AccessibilityInfo, AppState, Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { T } from '@/components/T';
import { languageById, startLanguage } from '@/data';
import i18n from '@/i18n';
import { ai, AIUnavailable } from '@/services/ai';
import { audio, sfx, useAudioState } from '@/services/audio';
import { haptic } from '@/services/haptics';
import type { Recorder } from '@/services/mic';
import { useRecorder } from '@/services/recorder';
import { useSettings } from '@/stores/settings';
import { useTheme } from '@/theme';
import { cloudVoiceFor, NAMES, speakingLanguage, VOICE } from './useVoice';
import { createVoiceMode, useVoiceMode, type Hold } from './voiceMode';

const GUIDE = 'voice-mode-guide';
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
let recorder: Recorder | null = null;

function hold(): Hold {
  if (AppState.currentState !== 'active') return 'app'; // phones don't let apps listen from behind others, and Linglo doesn't try
  if (useVoiceMode.getState().micHolds > 0) return 'mic';
  if (useAudioState.getState().status !== 'idle') return 'audio';
  return null;
}

export const voiceMode = createVoiceMode({
  recorder: () => recorder,
  translate: (what) => {
    const s = useSettings.getState();
    return ai.voice(s.targetLang, 'text' in what ? 'auto' : speakingLanguage(s), what, cloudVoiceFor(s.targetLang));
  },
  failure: (e) => (e instanceof AIUnavailable ? e.reason : 'server'),
  languages: () => ({ target: useSettings.getState().targetLang }),
  setTarget: (lang) => { const s = useSettings.getState(); if (lang !== s.targetLang) s.set(startLanguage(lang, s.nativeLang)); },
  languageName: (lang) => i18n.t(languageById(lang).name),
  // Google's voice for that language, or the device's own voice for it: never one for another language.
  speak: async (text, lang) => { haptic.success(); await audio.play({ text, lang }, { key: VOICE }); },
  async say(text) {
    useVoiceMode.setState((m) => ({ spoken: { text, n: m.spoken.n + 1 } }));
    const reader = Platform.OS !== 'web' && (await AccessibilityInfo.isScreenReaderEnabled().catch(() => false));
    if (reader) {
      AccessibilityInfo.announceForAccessibility(text);
      await wait(500 + text.length * 65); // so the microphone doesn't hear the screen reader
    } else if (useSettings.getState().voiceGuide) await audio.play({ text, lang: i18n.language.slice(0, 2) }, { key: GUIDE, auto: true, slow: false });
  },
  async tone(name) {
    sfx(name, true);
    if (name !== 'listen') return;
    haptic.tap();
    // iPhones switch the sound over to recording, which would cut the tone short. Elsewhere listening starts at once,
    // and voice mode doesn't count what the microphone hears while the tone plays.
    if (Platform.OS === 'ios') await wait(330);
  },
  stopSound: () => audio.stop(),
  hold,
  onHoldChange(fn) {
    const app = AppState.addEventListener('change', fn);
    const sound = useAudioState.subscribe((s, was) => { if (s.status !== was.status) fn(); });
    const mic = useVoiceMode.subscribe((s, was) => { if (s.micHolds !== was.micHolds) fn(); });
    return () => { app.remove(); sound(); mic(); };
  },
  names: NAMES,
  t: (text, values) => i18n.t(text, values ?? {}),
});

/** Gives voice mode its microphone, and shows it is on wherever the learner is. */
export function VoiceModeEngine() {
  const rec = useRecorder();
  useEffect(() => {
    recorder = rec;
    return () => { if (recorder === rec) { voiceMode.turnOff(false); recorder = null; } };
  }, [rec]);
  return <VoiceModePill />;
}

/** On every screen but Home, which has the full controls: says voice mode is on, and turns it off. */
function VoiceModePill() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const top = useSafeAreaInsets().top;
  const path = usePathname();
  const state = useVoiceMode((s) => s.state);
  const spoken = useVoiceMode((s) => s.spoken);
  const label = useModeLabel();
  const show = state !== 'off' && path !== '/';
  const paused = state === 'paused';
  return (
    <>
      {Platform.OS === 'web' && <View aria-live="polite" role="status" style={HIDDEN}><T>{spoken.text + (spoken.n % 2 ? ' ' : '')}</T></View>}
      {show && (
        <View pointerEvents="box-none" style={{ position: 'absolute', top: top + 4, left: 0, right: 0, alignItems: 'center' }}>
          <Pressable accessibilityRole="button" accessibilityLabel={paused ? t('Voice mode has stopped. {{why}} Activate to turn it on again.', { why: label }) : t('Voice mode is on: {{state}}. Activate to turn it off.', { state: label })}
            onPress={() => void voiceMode.toggle()} hitSlop={8}
            style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingHorizontal: 16, borderRadius: 22, backgroundColor: paused ? c.surface : '#5646D6', borderWidth: 2, borderColor: paused ? c.dangerText : '#fff', opacity: pressed ? 0.85 : 1 })}>
            <Ionicons name={paused ? 'mic-off' : 'mic'} size={20} color={paused ? c.dangerText : '#fff'} />
            <T v="label" style={{ color: paused ? c.dangerText : '#fff' }}>{paused ? t('Voice mode stopped: tap to resume') : `${t('Voice mode')} · ${label}`}</T>
          </Pressable>
        </View>
      )}
    </>
  );
}

/** What voice mode is doing, in words: never shown by colour or icon alone. */
export function useModeLabel() {
  const { t } = useTranslation();
  const { state, hold, why } = useVoiceMode();
  switch (state) {
    case 'starting': return t('Starting…');
    case 'listening': return t('Listening');
    case 'translating': return t('Translating…');
    case 'speaking': return t('Speaking the translation');
    case 'paused': return why;
    case 'waiting': return hold === 'mic' ? t('Paused while this screen uses the microphone') : hold === 'audio' ? t('Paused while Linglo plays sound') : t('Paused while Linglo is in the background');
    default: return t('Off');
  }
}

const HIDDEN = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0.01 } as const;
