import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState, type ComponentRef, type Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, useWindowDimensions, View, type TextInputProps } from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp, FadeOut, FadeOutUp, LinearTransition, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Button } from '@/components/Button';
import { T } from '@/components/T';
import { OptionRow, Segmented } from '@/components/ui';
import { haptic } from '@/services/haptics';
import { serverEnabled, useUser } from '@/services/api';
import { rescheduleReminders } from '@/services/notifications';
import { appleAvailable, finishGoogle, linkGoogle, logIn, NeedsLink, register, sendCode, sendLinkCode, setPassword, signInError, signInWithApple, signInWithGoogle, type GoogleLink, type SignedIn } from '@/services/signin';
import { syncOwner } from '@/services/sync';
import { useSettings } from '@/stores/settings';
import { fonts, shadow, useTheme } from '@/theme';

/** Dark enough for white text at every point. */
const SKY = ['#2E1F8F', '#5B4AD6', '#8A4FD0'] as const;
const HELLOS = ['Hello', '¡Hola!', 'Bonjour', 'こんにちは', '안녕!', 'Ciao', '你好', 'Olá', 'مرحبا', 'Hallo'];
const WORD_MS = 1900;
const MIN_PASSWORD = 8;
/** Longer than this and the server was probably asleep: say so. */
const SLOW_MS = 5000;
const WIDE = 860;

/** `forgot` asks for the address; `code` finishes a new account or a new password. */
/** `link`: Google chose an address that already has an account, and its owner proves it is theirs. */
type Mode = 'up' | 'in' | 'forgot' | 'code' | 'link';

/** The front door: Google, Apple on iPhones, or an email address and password. */
export default function Auth() {
  const user = useUser((s) => s.user);
  const { ticket } = useLocalSearchParams<{ ticket?: string }>();
  const { c } = useTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  // Read once: signing in changes `user`, and the form then decides where to go.
  const [already] = useState(!!user && !ticket);
  if (!serverEnabled || already) return <Redirect href="/" />;
  const wide = width >= WIDE;
  return (
    <LinearGradient colors={SKY} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ flex: 1 }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : undefined, justifyContent: wide ? 'center' : undefined, gap: wide ? 64 : 0, paddingTop: insets.top }}>
          <Hero wide={wide} />
          <Animated.View entering={FadeInDown.duration(500).delay(150)} style={[{ backgroundColor: c.background, paddingHorizontal: 22, paddingTop: 22, paddingBottom: insets.bottom + 22 }, wide ? { width: 440, borderRadius: 36 } : { flexGrow: 1, borderTopLeftRadius: 36, borderTopRightRadius: 36 }]}>
            <View style={{ width: '100%', maxWidth: 460, alignSelf: 'center', gap: 14 }}><Form /></View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

/** Greetings float behind one that keeps changing language. */
function Hero({ wide }: { wide: boolean }) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % HELLOS.length), WORD_MS);
    return () => clearInterval(id);
  }, [reduced]);
  return (
    <View style={{ width: wide ? 420 : '100%', height: wide ? 460 : 264, alignItems: 'center', justifyContent: 'center', gap: 4, overflow: 'hidden' }}>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden style={{ position: 'absolute', inset: 0 }}>
        <Float text="안녕" x="6%" y="12%" i={0} />
        <Float text="Ciao" x="76%" y="9%" i={1} />
        <Float text="你好" x="78%" y="42%" i={2} />
        <Float text="Olá" x="7%" y="46%" i={3} />
      </View>
      <Image source={require('@assets/logo-mark.png')} accessibilityLabel="Linglo" resizeMode="contain" style={{ width: 76, height: 76 }} />
      <View style={{ height: 62, justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
        <Animated.View key={i} entering={reduced ? undefined : FadeInUp.duration(350)} exiting={reduced ? undefined : FadeOutUp.duration(250)}>
          <T center maxFontSizeMultiplier={1} style={{ color: '#FFD46B', fontSize: 42, lineHeight: 60, fontFamily: /^[ -ɏ]+$/.test(HELLOS[i]) ? fonts.heavy : i === 3 ? fonts.target : undefined, fontWeight: i === 3 || /^[ -ɏ]+$/.test(HELLOS[i]) ? undefined : '800' }}>{HELLOS[i]}</T>
        </Animated.View>
      </View>
      <T v="title" accessibilityRole="header" center style={{ color: '#fff' }}>{t('Say it like you mean it')}</T>
      <T center style={{ color: '#E7E1FF' }}>{t('10 languages. A few minutes a day.')}</T>
    </View>
  );
}

function Float({ text, x, y, i }: { text: string; x: `${number}%`; y: `${number}%`; i: number }) {
  const reduced = useReducedMotion();
  const bob = useSharedValue(0);
  const pop = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) return;
    pop.set(withDelay(300 + i * 130, withSpring(1, { damping: 10 })));
    bob.set(withDelay(i * 300, withRepeat(withSequence(withTiming(-9, { duration: 1700 }), withTiming(0, { duration: 1700 })), -1)));
  }, [bob, i, pop, reduced]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: bob.value }, { scale: pop.value }] }));
  return (
    <Animated.View style={[{ position: 'absolute', left: x, top: y, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 18, borderBottomLeftRadius: i % 2 ? 18 : 4, borderBottomRightRadius: i % 2 ? 4 : 18, backgroundColor: 'rgba(255,255,255,0.16)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.28)' }, style]}>
      <T v="label" maxFontSizeMultiplier={1} style={{ color: '#fff' }}>{text}</T>
    </Animated.View>
  );
}

function Form() {
  const { t } = useTranslation();
  const { c } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ ticket?: string; google?: string; mode?: string }>();
  const [mode, setMode] = useState<Mode>(params.mode === 'in' ? 'in' : 'up');
  const [from, setFrom] = useState<'up' | 'forgot'>('up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState<'' | 'google' | 'apple' | 'form'>(params.ticket ? 'google' : '');
  const [error, setError] = useState(params.google === 'failed' ? 'Google sign-in didn\'t work. Please try again.' : '');
  const [slow, setSlow] = useState(false);
  const [apple, setApple] = useState(false);
  const [link, setLink] = useState<GoogleLink | null>(null);
  const [linkByCode, setLinkByCode] = useState(false);
  useEffect(() => { void appleAvailable().then(setApple); }, []);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passRef = useRef<ComponentRef<typeof TextInput>>(null);

  /** Someone new chooses a language next; someone who has been here before carries on. */
  const enter = ({ isNew }: SignedIn) => {
    const { onboarded, set } = useSettings.getState();
    set({ guest: false });
    if (!onboarded && isNew) { router.replace('/onboarding?step=1'); return; }
    if (!onboarded) { set({ onboarded: true }); void rescheduleReminders(); }
    router.replace('/');
  };
  const run = async (what: typeof busy, job: () => Promise<SignedIn | null>) => {
    setBusy(what);
    setError('');
    const timer = setTimeout(() => setSlow(true), SLOW_MS);
    try {
      const done = await job();
      if (done) { haptic.success(); enter(done); }
    } catch (e) {
      if (e instanceof NeedsLink) { startLink(e.link); return; }
      haptic.error();
      setError(signInError(e));
    } finally { clearTimeout(timer); setSlow(false); setBusy(''); }
  };
  const startLink = (l: GoogleLink) => {
    setLink(l);
    setMode('link');
    setPass('');
    setCode('');
    setLinkByCode(!l.password);
    if (!l.password) void codeForLink(l);
  };
  const codeForLink = async (l: GoogleLink) => {
    try { await sendLinkCode(l.id); setLinkByCode(true); setError(''); } catch (e) { setError(signInError(e)); }
  };

  // In a browser, Google leads back to this page with a ticket.
  const started = useRef(false);
  useEffect(() => {
    if (Platform.OS !== 'web' || started.current || !params.ticket) return;
    started.current = true;
    const { ticket } = params;
    router.setParams({ ticket: undefined });
    void run('google', () => finishGoogle(ticket));
  });

  const go = (m: Mode) => { setMode(m); setError(''); setCode(''); if (m !== 'code' && m !== mode) setPass(''); };
  const mail = email.trim();
  const mailOk = /^\S+@\S+\.\S{2,}$/.test(mail);
  const passOk = password.length >= MIN_PASSWORD;
  const submit = () => {
    if (busy) return;
    if (mode === 'link' && link) {
      if (linkByCode && code.length !== 6) { setError('Enter the 6-digit code we sent you.'); return; }
      if (!linkByCode && !password) { passRef.current?.focus(); return; }
      void run('form', () => linkGoogle(link.id, linkByCode ? { code } : { password }));
      return;
    }
    if (mode !== 'code' && !mailOk) { setError('That email address doesn\'t look right.'); emailRef.current?.focus(); return; }
    if ((mode === 'up' || mode === 'code') && !passOk) { setError('Use at least 8 characters for your password.'); passRef.current?.focus(); return; }
    if (mode === 'in' && !password) { passRef.current?.focus(); return; }
    if (mode === 'code' && code.length !== 6) { setError('Enter the 6-digit code we sent you.'); return; }
    if (mode === 'in') void run('form', () => logIn(mail, password));
    if (mode === 'code') void run('form', () => setPassword(mail, code, password, name));
    if (mode === 'up') void run('form', async () => { const r = await register(mail, password, name); if (!r) { setFrom('up'); go('code'); } return r; });
    if (mode === 'forgot') void run('form', async () => { await sendCode(mail); setFrom('forgot'); go('code'); setPass(''); return null; });
  };
  const guest = () => {
    const { onboarded, set } = useSettings.getState();
    set({ guest: true });
    router.replace(onboarded ? '/' : '/onboarding?step=1');
  };

  const main = mode === 'up' || mode === 'in';
  const emailField = <Field key="email" inputRef={emailRef} icon="mail-outline" label={t('Email address')} value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" textContentType={main ? 'username' : 'emailAddress'} returnKeyType={mode === 'forgot' ? 'go' : 'next'} onSubmitEditing={() => (mode === 'forgot' ? submit() : passRef.current?.focus())} editable={!busy} />;
  const passField = <Field key={`pass${mode === 'in'}`} inputRef={passRef} secret icon="lock-closed-outline" label={mode === 'in' ? t('Password') : t('Password (8 characters or more)')} value={password} onChangeText={setPass} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} textContentType={mode === 'in' ? 'password' : 'newPassword'} returnKeyType="go" onSubmitEditing={submit} editable={!busy} good={mode !== 'in' && passOk} />;

  return (
    <>
      {main ? <>
        <Segmented options={[{ id: 'up', label: t('Create account') }, { id: 'in', label: t('Log in') }]} value={mode} onChange={go} />
        <GoogleButton busy={busy === 'google'} disabled={!!busy} onPress={() => void run('google', signInWithGoogle)} />
        {apple && <OptionRow glyph="logo-apple" title={t('Continue with Apple')} disabled={!!busy} onPress={() => void run('apple', signInWithApple)} />}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: c.lineDeep }} /><T v="small" color="inkSoft">{t('or use your email')}</T><View style={{ flex: 1, height: 1, backgroundColor: c.lineDeep }} />
        </View>
        {mode === 'up' && <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(120)}><Field icon="happy-outline" label={t('Your first name')} value={name} onChangeText={setName} autoCapitalize="words" autoComplete="given-name" textContentType="givenName" maxLength={40} returnKeyType="next" onSubmitEditing={() => emailRef.current?.focus()} editable={!busy} /></Animated.View>}
        {emailField}
        {passField}
        {mode === 'in' && <Pressable accessibilityRole="button" onPress={() => go('forgot')} hitSlop={10} style={{ alignSelf: 'flex-end' }}><T v="label" color="primaryText">{t('Forgot your password?')}</T></Pressable>}
      </> : mode === 'link' && link ? <>
        <T v="h2" accessibilityRole="header">{t('Add Google to your account')}</T>
        <T color="inkSoft">{linkByCode
          ? t('{{email}} already has a Linglo account. We sent a 6-digit code there: enter it to sign in with Google from now on.', { email: link.email })
          : t('{{email}} already has a Linglo account. Enter its password once, and you can sign in with Google from now on.', { email: link.email })}</T>
        {linkByCode
          ? <Field key="linkcode" icon="keypad-outline" label={t('6-digit code')} value={code} onChangeText={(v) => setCode(v.replace(/\D/g, ''))} keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" maxLength={6} editable={!busy} autoFocus returnKeyType="go" onSubmitEditing={submit} />
          : <Field key="linkpass" inputRef={passRef} secret icon="lock-closed-outline" label={t('Password')} value={password} onChangeText={setPass} autoComplete="current-password" textContentType="password" returnKeyType="go" onSubmitEditing={submit} editable={!busy} autoFocus />}
        {link.password && <Pressable accessibilityRole="button" disabled={!!busy} onPress={() => (linkByCode ? setLinkByCode(false) : void codeForLink(link))} hitSlop={10} style={{ alignSelf: 'flex-end' }}>
          <T v="label" color="primaryText">{linkByCode ? t('Use my password instead') : t('Email me a code instead')}</T>
        </Pressable>}
      </> : <>
        <T v="h2" accessibilityRole="header">{mode === 'forgot' ? t('Let\'s get you back in') : t('Check your email')}</T>
        <T color="inkSoft">{mode === 'forgot' ? t('We\'ll email you a code to set a new password.') : t('We sent a 6-digit code to {{email}}.', { email: mail })}</T>
        {mode === 'forgot' ? emailField : <Field icon="keypad-outline" label={t('6-digit code')} value={code} onChangeText={(v) => setCode(v.replace(/\D/g, ''))} keyboardType="number-pad" autoComplete="one-time-code" textContentType="oneTimeCode" maxLength={6} editable={!busy} autoFocus />}
        {mode === 'code' && from === 'forgot' && passField}
      </>}
      <Animated.View layout={LinearTransition} style={{ gap: 12 }}>
        <View accessibilityLiveRegion="polite">{slow && <T v="small" center color="inkSoft">{t('Connecting… This can take a minute or two the first time.')}</T>}{!!error && <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: c.accentSoft, borderRadius: 16, padding: 12 }}><Ionicons name="alert-circle" size={20} color={c.dangerText} /><T v="small" color="dangerText" style={{ flex: 1 }}>{t(error)}</T></View>}</View>
        {main && !!syncOwner() && <T v="small" color="warningText">{t('This device has progress from an account. Signing in with a different account replaces it.')}</T>}
        <Button title={mode === 'link' ? t('Link Google and continue') : mode === 'up' ? t('Start speaking') : mode === 'in' ? t('Log in') : mode === 'forgot' ? t('Email me a code') : from === 'forgot' ? t('Save new password') : t('Create my account')} loading={busy === 'form'} disabled={!!busy && busy !== 'form'} onPress={submit} />
        {main ? <Pressable accessibilityRole="button" onPress={guest} hitSlop={8} style={{ alignSelf: 'center', padding: 8 }}><T v="label" color="inkSoft">{t('Continue as guest')}</T></Pressable>
          : <Button title={t('Go back')} kind="ghost" small onPress={() => { setLink(null); go(mode === 'link' ? 'in' : from === 'up' && mode === 'code' ? 'up' : 'in'); }} />}
      </Animated.View>
    </>
  );
}

function GoogleButton({ busy, disabled, onPress }: { busy: boolean; disabled: boolean; onPress: () => void }) {
  const { t } = useTranslation();
  const { isDark } = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={t('Continue with Google')} accessibilityState={{ disabled, busy }} disabled={disabled} onPress={() => { haptic.tap(); onPress(); }}
      style={({ pressed }) => [{ minHeight: 56, borderRadius: 18, borderWidth: 1, borderColor: '#747775', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: disabled && !busy ? 0.6 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, shadow(isDark)]}>
      {busy ? <ActivityIndicator color="#5646D6" /> : <>
        <Svg width={22} height={22} viewBox="0 0 48 48">
          <Path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
          <Path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
          <Path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
          <Path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </Svg>
        <T v="h3" style={{ color: '#1F1F1F' }}>{t('Continue with Google')}</T>
      </>}
    </Pressable>
  );
}

function Field({ label, icon, secret, good, inputRef, ...p }: TextInputProps & { label: string; icon: keyof typeof Ionicons.glyphMap; secret?: boolean; good?: boolean; inputRef?: Ref<ComponentRef<typeof TextInput>> }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const [focused, setFocused] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 56, borderRadius: 18, borderWidth: 2, borderColor: focused ? c.primary : c.line, backgroundColor: c.surface, paddingLeft: 16, paddingRight: 6 }}>
      <Ionicons name={icon} size={20} color={focused ? c.primaryText : c.inkFaint} />
      <TextInput ref={inputRef} autoCapitalize="none" autoCorrect={false} {...p} accessibilityLabel={label} placeholder={label} placeholderTextColor={c.inkFaint} secureTextEntry={secret && !shown} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={[{ flex: 1, minWidth: 0, minHeight: 52, color: c.ink, fontSize: 16, fontFamily: fonts.medium }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as object)]} />
      {good && <Ionicons name="checkmark-circle" size={20} color={c.successDeep} />}
      {secret && <Pressable accessibilityRole="button" accessibilityLabel={shown ? t('Hide password') : t('Show password')} onPress={() => setShown(!shown)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={shown ? 'eye-off-outline' : 'eye-outline'} size={20} color={c.inkSoft} /></Pressable>}
    </View>
  );
}
