/**
 * Google's voices, through the Linglo server, which holds the key and keeps every clip it makes.
 * Everything here gives up quickly and quietly: the caller has the device's own voice to fall back on.
 */
import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import { api, ApiError, serverEnabled, serverUrl, wakeServer } from './api';

export interface CloudVoice { id: string; locale: string; gender: 'female' | 'male' }
/** Longest text the server accepts is 600 characters; lines are split well before that. */
export const CLOUD_CHUNK = 400;
const WAIT_MS = 6000;
/** When there is no other voice to use: long enough for a sleeping server to wake up and answer. */
const PATIENT_MS = 30_000;
/** After a failure, the device's voice is used straight away for this long instead of making the learner wait again. */
const REST_MS = 60_000;

let restUntil = 0;
const ready = new Map<string, Promise<string>>();

const within = <T>(p: Promise<T>, ms: number) => new Promise<T>((resolve, reject) => {
  const timer = setTimeout(() => reject(new ApiError(0)), ms);
  p.then(resolve, reject).finally(() => clearTimeout(timer));
});

/** Short stable file name for a text (cyrb53). */
function fileName(text: string) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    a = Math.imul(a ^ ch, 2654435761);
    b = Math.imul(b ^ ch, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return `${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}-${text.length}.mp3`;
}

async function fetchClip(text: string, lang: string, voice: string): Promise<string> {
  const request = async () => `${serverUrl}${(await api<{ url: string }>('POST', '/tts', { text, lang, voice })).url}`;
  if (Platform.OS === 'web') return request(); // the browser keeps its own copy
  const dir = new Directory(Paths.document, 'speech');
  const file = new File(dir, fileName(`${lang}|${voice}|${text}`));
  if (file.exists) return file.uri; // works offline from now on
  const url = await request();
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  // Under another name until it is complete: a half-downloaded clip would otherwise be kept for good.
  const part = new File(dir, `${file.name}.${Date.now()}.part`);
  const got = await File.downloadFileAsync(url, part);
  if (!file.exists) got.move(file);
  return file.uri;
}

/**
 * Address of a clip of `text` spoken in `lang`, or null when Google can't provide one right now.
 * `patient`: the device has no voice for this language, so it's worth waiting for a sleeping server to wake up.
 */
export async function cloudClip(text: string, lang: string, voice = '', patient = false): Promise<string | null> {
  if (!serverEnabled) return null;
  const key = `${lang}|${voice}|${text}`;
  const onDisk = () => Platform.OS !== 'web' && new File(Paths.document, 'speech', fileName(key)).exists;
  let clip = ready.get(key);
  if (!clip) {
    // Phones may already have the file, so while resting only they may still look.
    if (!patient && Date.now() < restUntil && !onDisk()) return null;
    if (patient && !onDisk() && !(await wakeServer())) return null;
    clip = fetchClip(text, lang, voice);
    ready.set(key, clip);
    clip.catch(() => ready.delete(key));
  }
  try {
    return await within(clip, patient ? PATIENT_MS : WAIT_MS);
  } catch (e) {
    const status = e instanceof ApiError ? e.status : 0;
    // 400 and 404 are about this text only; anything else will probably happen to the next one too.
    if (status !== 400 && status !== 404) {
      restUntil = Date.now() + REST_MS;
      // Probably asleep: wake it now, and stop resting as soon as it answers.
      void wakeServer().then((up) => { if (up) restUntil = 0; });
    }
    return null;
  }
}

let voices: Promise<Record<string, CloudVoice[]>> | null = null;
/** Google's voices for a language: a female and a male one for each accent. */
export async function cloudVoices(lang: string): Promise<CloudVoice[]> {
  if (!serverEnabled) return [];
  voices ??= api<Record<string, CloudVoice[]>>('GET', '/voices');
  try { return (await voices)[lang] ?? []; } catch { voices = null; return []; }
}
/** Google's voice ids look like "de-DE-Neural2-G"; the device's never do. */
export const isCloudVoice = (id: string) => /^[a-z]{2,3}-[A-Z]{2}-(Neural2|Wavenet|Chirp3-HD|Standard)-/.test(id);
