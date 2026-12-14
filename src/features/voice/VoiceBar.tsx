import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Platform, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { Button } from '@/components/Button';
import { T } from '@/components/T';
import { Chip, Row, ToggleRow, Wrap } from '@/components/ui';
import { languageById, languages, nativeLanguages, startLanguage } from '@/data';
import { audio, useAudioState } from '@/services/audio';
import { useSettings } from '@/stores/settings';
import { useTargetFont, useTheme } from '@/theme';
import { speakingLanguage, useVoice, VOICE } from './useVoice';
import { useModeLabel, voiceMode } from './VoiceModeEngine';
import { useVoiceMode } from './voiceMode';

const web = Platform.OS === 'web';
/** Attributes only browsers know. */
const onWeb = (p: Record<string, unknown>) => (web ? p : {}) as object;
const HELP_ID = 'voice-help';
/** Everything that can be spoken into the microphone. */
const SOURCES = [...nativeLanguages, ...languages.filter((l) => !nativeLanguages.some((n) => n.id === l.id)).map((l) => ({ id: l.id, name: l.nativeName, flag: l.flag }))];

/** Two big buttons at the top of Home: speak, and hear it in the language being learned. */
export function VoiceBar() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const { height } = useWindowDimensions();
  const settings = useSettings();
  const { targetLang, set } = settings;
  const v = useVoice();
  const sound = useAudioState((s) => (s.playing === VOICE ? s.status : 'idle'));
  const font = useTargetFont();
  const from = speakingLanguage(settings);
  const known = languages.find((l) => l.id === from);
  const fromName = from === 'auto' ? t('any language') : known ? t(known.name) : SOURCES.find((l) => l.id === from)?.name ?? '';

  // Keys that work wherever the focus is.
  const mode = useVoiceMode((m) => m.state);
  const modeOn = mode !== 'off';
  const switchMode = () => {
    if (mode === 'off' || mode === 'paused') { v.cancel(); audio.stop(); }
    void voiceMode.toggle();
  };
  const keys = useRef({ speak: v.speak, listen: v.listen, mode: switchMode });
  useEffect(() => { keys.current = { speak: v.speak, listen: v.listen, mode: switchMode }; });
  const { focused } = v;
  useEffect(() => {
    if (!web || !focused) return;
    const on = (e: KeyboardEvent) => {
      if (!e.altKey || !e.shiftKey || e.repeat) return;
      const what = e.code === 'KeyS' ? keys.current.speak : e.code === 'KeyL' ? keys.current.listen : e.code === 'KeyV' ? keys.current.mode : null;
      if (what) { e.preventDefault(); what(); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [focused]);

  const busy = v.phase !== 'idle';
  const listening = v.phase === 'listening';
  const playing = sound === 'playing' || sound === 'loading';
  const status = { idle: '', starting: t('Speak after the tone…'), listening: t('Listening. Speak now.'), thinking: t('Translating…') }[v.phase];
  const open = busy || !!v.result || !!v.error || v.options;
  const help = t('Say a sentence. Linglo stops listening when you do, then reads the translation aloud.');

  return (
    <View onMagicTap={modeOn ? switchMode : v.speak} style={{ gap: 10 }}>
      <ModeSwitch mode={mode} onPress={switchMode} target={t(languageById(targetLang).name)} />
      {modeOn ? <ModePanel options={v.options} setOptions={v.setOptions} more={options} /> : <>
      <Row style={{ gap: 10 }}>
        <Big primary on={listening} onPress={v.speak} hint={help} web={{ 'aria-keyshortcuts': 'Alt+Shift+S', 'aria-describedby': HELP_ID }}
          icon={<Ionicons name={listening ? 'stop' : busy ? 'close' : 'mic'} size={28} color="#fff" />}
          title={listening ? t('Stop') : busy ? t('Cancel') : t('Speak')}
          label={listening ? t('Stop recording and translate') : busy ? t('Cancel') : t('Speak. Translates {{from}} into {{to}}', { from: fromName, to: t(languageById(targetLang).name) })} />
        <Big on={playing} onPress={v.listen} web={{ 'aria-keyshortcuts': 'Alt+Shift+L' }}
          icon={sound === 'loading' ? <ActivityIndicator color={c.primaryText} /> : <Ionicons name={playing ? 'pause' : sound === 'paused' ? 'play' : 'volume-high'} size={28} color={c.primaryText} />}
          title={playing ? t('Pause') : sound === 'paused' ? t('Resume') : t('Listen')}
          label={playing ? t('Pause the translation') : sound === 'paused' ? t('Resume the translation') : v.result ? t('Listen to the {{lang}} translation', { lang: t(languageById(v.result.lang).name) }) : t('Listen to the translation. Nothing to play yet')} />
        <Big narrow on={v.options} expanded={v.options} onPress={() => v.setOptions(!v.options)} icon={<Ionicons name="options" size={26} color={c.primaryText} />} title="" label={t('Voice options: languages and sound')} />
      </Row>
      {web && <>
        <View aria-live="polite" role="status" style={HIDDEN}><T>{v.message.text + (v.message.n % 2 ? ' ' : '')}</T></View>
        <View nativeID={HELP_ID} style={HIDDEN}><T>{help}</T></View>
      </>}
      {open && (
        <View style={{ backgroundColor: c.surface, borderRadius: 22, borderWidth: 2, borderColor: listening ? c.accentDeep : c.line, maxHeight: Math.max(220, height * 0.46), overflow: 'hidden' }}>
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled" {...onWeb({ role: 'region', 'aria-label': t('Voice translation') })}>
            {!!status && <Row style={{ gap: 10 }}>{listening ? <Meter level={v.level} /> : <ActivityIndicator color={c.primaryText} />}<T v="h3" style={{ flex: 1 }}>{status}</T></Row>}
            {!!v.error && <Row style={{ gap: 10 }}><Ionicons name="alert-circle" size={24} color={c.dangerText} /><T color="dangerText" style={{ flex: 1 }}>{v.error}</T></Row>}
            {v.result && !v.options && (
              <View style={{ gap: 8 }}>
                <View><T v="label" color="inkSoft">{t('You said')}</T><T selectable>{v.result.original}</T></View>
                <View>
                  <T v="label" color="primaryText">{t(languageById(v.result.lang).name)}</T>
                  <T selectable accessibilityLanguage={languageById(v.result.lang).locale} style={{ fontSize: 24, lineHeight: 36, fontFamily: font }} {...onWeb({ lang: v.result.lang })}>{v.result.translation}</T>
                  {!!v.result.reading && <T color="inkSoft">{v.result.reading}</T>}
                </View>
                <Wrap>
                  <Button small kind="secondary" icon="refresh" title={t('Replay')} onPress={v.replay} silent />
                  {sound !== 'idle' && <Button small kind="secondary" icon="stop" title={t('Stop')} onPress={() => audio.stop()} silent />}
                  <Button small kind="secondary" icon="trash-outline" title={t('Clear')} onPress={v.clear} silent />
                </Wrap>
              </View>
            )}
            {v.options && options()}
          </ScrollView>
        </View>
      )}
      </>}
    </View>
  );

  function options() {
    return (
      <View style={{ gap: 12 }}>
        <T v="h3" accessibilityRole="header">{t('I\'m speaking')}</T>
        <Wrap>
          {SOURCES.filter((l) => l.id !== targetLang).map((l) => <Chip key={l.id} label={`${l.flag} ${l.name}`} selected={from === l.id} onPress={() => set({ voiceFrom: l.id })} />)}
          <Chip label={t('Detect it for me')} selected={from === 'auto'} onPress={() => set({ voiceFrom: 'auto' })} />
        </Wrap>
        <T v="h3" accessibilityRole="header">{t('Translate into')}</T>
        <T v="small" color="inkSoft">{t('This also changes the language you\'re learning.')}</T>
        <Wrap>{languages.map((l) => <Chip key={l.id} label={`${l.flag} ${t(l.name)}`} selected={l.id === targetLang} onPress={() => { if (l.id !== targetLang) set(startLanguage(l.id, settings.nativeLang)); }} />)}</Wrap>
        <ToggleRow title={t('Read translations aloud')} subtitle={t('As soon as they\'re ready')} value={settings.voiceAutoplay} onChange={(voiceAutoplay) => set({ voiceAutoplay })} />
        <ToggleRow title={t('Spoken guidance')} subtitle={t('Turn this off if your screen reader repeats it')} value={settings.voiceGuide} onChange={(voiceGuide) => set({ voiceGuide })} />
        <T v="small" color="inkSoft">{t('You can also say: repeat translation, translate this, stop speaking, start recording, or change language to French.')}</T>
        <T v="small" color="inkSoft">{t('Voice mode: say "turn off voice mode" to stop it hands-free.')}</T>
        {web && <T v="small" color="inkSoft">{t('Keyboard: Alt+Shift+V for voice mode, Alt+Shift+S to speak, Alt+Shift+L to listen.')}</T>}
        <T v="small" color="inkSoft">{t('Google turns your recording into text. Linglo doesn\'t keep recordings.')}</T>
      </View>
    );
  }
}

/** Voice mode on or off: one control for hands-free translation. */
function ModeSwitch({ mode, onPress, target }: { mode: string; onPress: () => void; target: string }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const [focus, setFocus] = useState(false);
  const on = mode !== 'off' && mode !== 'paused';
  return (
    <Pressable accessibilityRole="switch" accessibilityState={{ checked: on }} aria-checked={on} accessibilityLabel={t('Voice mode')}
      accessibilityHint={t('Listens all the time and says each sentence in {{lang}}, until you turn it off.', { lang: target })}
      onPress={onPress} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} {...onWeb({ 'aria-keyshortcuts': 'Alt+Shift+V' })}
      style={({ pressed }) => ({ minHeight: 72, borderRadius: 22, borderWidth: 3, borderColor: focus ? c.ink : on ? '#5646D6' : c.lineDeep, backgroundColor: on ? '#5646D6' : c.surface, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
      <Ionicons name={on ? 'radio' : 'radio-outline'} size={30} color={on ? '#fff' : c.primaryText} />
      <View style={{ flex: 1 }}>
        <T v="h3" style={{ color: on ? '#fff' : c.ink }}>{on ? t('Voice mode: on') : t('Voice mode: off')}</T>
        <T v="small" style={{ color: on ? '#fff' : c.inkSoft }}>{on ? t('Speak any time. Tap to turn off.') : t('Hands-free: speak, hear it in {{lang}}, speak again', { lang: target })}</T>
      </View>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden style={{ width: 52, height: 30, borderRadius: 15, padding: 3, backgroundColor: on ? '#fff' : c.lineDeep, alignItems: on ? 'flex-end' : 'flex-start' }}>
        <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: on ? '#5646D6' : c.surface }} />
      </View>
    </Pressable>
  );
}

/** What voice mode is doing, and the last thing it translated. */
function ModePanel({ options, setOptions, more }: { options: boolean; setOptions: (o: boolean) => void; more: () => ReactNode }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const font = useTargetFont();
  const { height } = useWindowDimensions();
  const { state, level, last } = useVoiceMode();
  const label = useModeLabel();
  const busy = state === 'starting' || state === 'translating';
  return (
    <View style={{ backgroundColor: c.surface, borderRadius: 22, borderWidth: 2, borderColor: state === 'listening' ? c.accentDeep : state === 'paused' ? c.dangerText : c.line, maxHeight: Math.max(240, height * 0.5), overflow: 'hidden' }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled" {...onWeb({ role: 'region', 'aria-label': t('Voice mode') })}>
        <Row style={{ gap: 10 }}>
          {state === 'listening' ? <Meter level={level} /> : busy ? <ActivityIndicator color={c.primaryText} /> : <Ionicons name={state === 'paused' ? 'alert-circle' : state === 'speaking' ? 'volume-high' : 'pause-circle'} size={24} color={state === 'paused' ? c.dangerText : c.primaryText} />}
          <T v="h3" color={state === 'paused' ? 'dangerText' : undefined} style={{ flex: 1 }}>{label}</T>
        </Row>
        {last && !options && (
          <View style={{ gap: 8 }}>
            <View><T v="label" color="inkSoft">{t('You said')}</T><T selectable>{last.original}</T></View>
            <View>
              <T v="label" color="primaryText">{t(languageById(last.lang).name)}</T>
              <T selectable accessibilityLanguage={languageById(last.lang).locale} style={{ fontSize: 24, lineHeight: 36, fontFamily: font }} {...onWeb({ lang: last.lang })}>{last.translation}</T>
              {!!last.reading && <T color="inkSoft">{last.reading}</T>}
            </View>
          </View>
        )}
        <Wrap>
          {last && <Button small kind="secondary" icon="refresh" title={t('Replay')} onPress={() => void voiceMode.replay()} silent />}
          <Button small kind="secondary" icon="options" title={options ? t('Done') : t('Languages')} onPress={() => setOptions(!options)} silent />
        </Wrap>
        {options && more()}
      </ScrollView>
    </View>
  );
}

const HIDDEN = { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0.01 } as const;

interface BigProps { title: string; label: string; hint?: string; icon: ReactNode; onPress: () => void; primary?: boolean; on?: boolean; narrow?: boolean; expanded?: boolean; web?: Record<string, unknown> }
function Big({ title, label, hint, icon, onPress, primary, on, narrow, expanded, web: attrs = {} }: BigProps) {
  const { c } = useTheme();
  const [focus, setFocus] = useState(false);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint} aria-expanded={expanded} onPress={onPress} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} {...onWeb(attrs)}
      style={({ pressed }) => ({ flex: narrow ? undefined : 1, width: narrow ? 64 : undefined, minHeight: 68, borderRadius: 22, borderWidth: 3, borderColor: focus ? c.ink : primary ? 'transparent' : on ? c.primary : c.lineDeep, backgroundColor: primary ? (on ? '#B3261E' : '#5646D6') : c.surface, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, transform: [{ scale: pressed ? 0.97 : 1 }] })}>
      {icon}
      {!!title && <T v="h3" style={{ color: primary ? '#fff' : c.primaryText }}>{title}</T>}
    </Pressable>
  );
}

/** How loud the microphone hears you. */
function Meter({ level }: { level: number }) {
  const { c } = useTheme();
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden style={{ flexDirection: 'row', alignItems: 'center', gap: 3, height: 28 }}>
      {[0.5, 0.8, 1, 0.8, 0.5].map((k, i) => <View key={i} style={{ width: 5, height: 6 + 22 * k * level, borderRadius: 3, backgroundColor: c.accentDeep }} />)}
    </View>
  );
}
