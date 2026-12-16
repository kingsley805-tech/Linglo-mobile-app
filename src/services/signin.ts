/** Signing in and out. The server checks the proof (password, emailed code, Google or Apple) and returns a session. */
import * as Apple from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { Platform, TurboModuleRegistry } from 'react-native';
import { ApiError, publicCall, setSession, type User } from './api';
import { syncNow } from './sync';

type Session = { token: string; user: User; isNew?: boolean };
export interface SignedIn { isNew: boolean }

async function accept({ token, user, isNew = false }: Session): Promise<SignedIn> {
  await setSession({ token, user });
  await syncNow();
  return { isNew };
}

/** Emails a six-digit code. */
export const sendCode = (email: string) => publicCall<{ ok: true }>('/auth/email/start', { email });

/** Null = a code has been emailed, and setPassword finishes opening the account. */
export async function register(email: string, password: string, name: string): Promise<SignedIn | null> {
  const r = await publicCall<Session | { sent: true }>('/auth/password/register', { email, password, name });
  return 'sent' in r ? null : accept(r);
}
export const logIn = async (email: string, password: string) => accept(await publicCall<Session>('/auth/password/login', { email, password }));
export const setPassword = async (email: string, code: string, password: string, name = '') => accept(await publicCall<Session>('/auth/password/set', { email, code, password, name }));

/** An account already uses the Google account's address. Its owner proves it is theirs before the two are joined: see linkGoogle. */
export interface GoogleLink { id: string; email: string; password: boolean }
export class NeedsLink extends Error {
  constructor(public link: GoogleLink) { super('link account'); }
}
/** Something on the phone stops Google sign-in: no Google Play services, or this build isn't registered with Google. */
export class GoogleProblem extends Error {
  constructor(public reason: 'play-services' | 'setup') { super(reason); }
}

/** Every Google sign-in ends here, so an address already in use always leads to linking instead of a second account. */
async function google(path: string, body: unknown) {
  try {
    return await accept(await publicCall<Session>(path, body));
  } catch (e) {
    const link = e instanceof ApiError && e.status === 409 ? (e.body?.link as GoogleLink | undefined) : undefined;
    throw link ? new NeedsLink(link) : e;
  }
}

/** Joins Google to the existing account with its password, or with a code from sendLinkCode. */
export const linkGoogle = (link: string, proof: { password: string } | { code: string }) => google('/auth/google/link', { link, ...proof });
export const sendLinkCode = (link: string) => publicCall<{ ok: true }>('/auth/google/link/code', { link });

const WEB_CLIENT = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? '';
const IOS_CLIENT = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '';
/** Google's own sign-in, in development and store builds. Expo Go doesn't include it, and then the browser is used instead. */
const nativeGoogle = () => Platform.OS !== 'web' && !!WEB_CLIENT && (Platform.OS === 'android' || !!IOS_CLIENT) && TurboModuleRegistry.get('RNGoogleSignin') != null;

async function signInNatively(): Promise<SignedIn | null> {
  const { GoogleSignin, isErrorWithCode, statusCodes } = await import('@react-native-google-signin/google-signin');
  GoogleSignin.configure({ webClientId: WEB_CLIENT, ...(IOS_CLIENT && { iosClientId: IOS_CLIENT }), scopes: ['email', 'profile'] });
  let idToken: string | null;
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    await GoogleSignin.signOut().catch(() => {}); // so the account picker always appears, and another account can be chosen
    const r = await GoogleSignin.signIn();
    if (r.type === 'cancelled') return null;
    idToken = r.data.idToken;
  } catch (e) {
    if (!isErrorWithCode(e)) throw new ApiError(0);
    if (e.code === statusCodes.SIGN_IN_CANCELLED || e.code === statusCodes.IN_PROGRESS) return null;
    if (e.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) throw new GoogleProblem('play-services');
    if (e.code === '7' || /network/i.test(e.message)) throw new ApiError(0); // Google's NETWORK_ERROR
    throw new GoogleProblem('setup'); // e.g. DEVELOPER_ERROR: the package name or signing key isn't the one registered
  }
  if (!idToken) throw new GoogleProblem('setup');
  return google('/auth/google/token', { idToken });
}

/** Forgets which Google account was used, so signing in again offers the choice. */
export async function signOutOfGoogle() {
  if (!nativeGoogle()) return;
  const { GoogleSignin } = await import('@react-native-google-signin/google-signin');
  await GoogleSignin.signOut().catch(() => {});
}

const VERIFIER = 'linglo.google';
/** The secret that shows the server it was this app that began the sign-in. A browser page forgets its variables on the way to Google and back. */
let verifier = '';

/** Null = the learner changed their mind. In a browser, this leaves the page; Google leads back to /auth, which calls finishGoogle. */
export async function signInWithGoogle(): Promise<SignedIn | null> {
  if (nativeGoogle()) return signInNatively();
  verifier = `${Crypto.randomUUID()}${Crypto.randomUUID()}`;
  const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, verifier, { encoding: Crypto.CryptoEncoding.BASE64 });
  const challenge = hash.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const web = Platform.OS === 'web';
  const returnTo = web ? `${window.location.origin}/auth` : Linking.createURL('auth');
  const { url } = await publicCall<{ url: string }>('/auth/google/start', { returnTo, challenge });
  if (web) {
    window.sessionStorage.setItem(VERIFIER, verifier);
    window.location.assign(url);
    return null;
  }
  const result = await WebBrowser.openAuthSessionAsync(url, returnTo);
  if (result.type !== 'success') return null;
  const { ticket, google } = Linking.parse(result.url).queryParams ?? {};
  if (google === 'cancelled') return null;
  if (typeof ticket !== 'string') throw new ApiError(403);
  return finishGoogle(ticket);
}

export async function finishGoogle(ticket: string) {
  if (Platform.OS === 'web') { verifier = window.sessionStorage.getItem(VERIFIER) ?? ''; window.sessionStorage.removeItem(VERIFIER); }
  return google('/auth/google/finish', { ticket, verifier });
}

export const appleAvailable = () => Apple.isAvailableAsync().catch(() => false);

/** Null = the learner closed Apple's dialog. */
export async function signInWithApple(): Promise<SignedIn | null> {
  const nonce = Crypto.randomUUID();
  let token: string | null;
  try {
    const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, nonce);
    ({ identityToken: token } = await Apple.signInAsync({ requestedScopes: [Apple.AppleAuthenticationScope.EMAIL], nonce: hashed }));
  } catch (e) {
    if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return null;
    throw e;
  }
  return accept(await publicCall<Session>('/auth/apple', { identityToken: token, nonce }));
}

/** Backs up first. Progress also stays on the device. */
export async function signOut() {
  await syncNow();
  await setSession(null);
  await signOutOfGoogle();
}

export function signInError(e: unknown) {
  if (e instanceof GoogleProblem) return e.reason === 'play-services' ? 'Google sign-in needs Google Play services. Update them, or use your email.' : 'Google sign-in isn\'t set up for this version of the app. Please use your email.';
  if (e instanceof ApiError && e.status === 403 && e.body?.error === 'link expired') return 'That took too long. Tap Continue with Google again.';
  if (e instanceof ApiError && e.body?.error === 'email not set up') return 'We can\'t email codes yet. Please use your password or Google.';
  switch (e instanceof ApiError ? e.status : -1) {
    case 0: return 'You seem to be offline. Check your connection and try again.';
    case 400: return 'That email address doesn\'t look right.';
    case 403: return 'That didn\'t work. Check what you typed and try again.';
    case 409: return 'You already have an account with this email. Log in instead.';
    case 501: return 'Google sign-in isn\'t set up yet. Please use your email.';
    case 429: return 'Too many tries. Please wait a while and try again.';
    default: return 'Sign-in isn\'t working just now. Please try again later.';
  }
}
