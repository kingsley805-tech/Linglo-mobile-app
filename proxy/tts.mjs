/**
 * Pronunciation: Google Cloud Text-to-Speech. Every clip is kept on disk, so a word is paid for once however often it is played.
 * https://docs.cloud.google.com/text-to-speech/docs/reference/rest
 */
import { createHmac } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { HttpError } from './auth.mjs';
import { writeAtomic } from './store.mjs';

const API = 'https://texttospeech.googleapis.com/v1';
const TIMEOUT_MS = 15_000;
const VOICES_FOR_MS = 24 * 3600_000;
export const MAX_TEXT = 600;

/** Google's locales for each language Linglo teaches, the app's own accent first. Google writes Mandarin as cmn and Arabic as ar-XA. */
export const LOCALES = {
  ja: ['ja-JP'], ko: ['ko-KR'], es: ['es-ES', 'es-US'], fr: ['fr-FR', 'fr-CA'], de: ['de-DE'], zh: ['cmn-CN', 'cmn-TW'],
  it: ['it-IT'], pt: ['pt-BR', 'pt-PT'], ar: ['ar-XA'], en: ['en-US', 'en-GB', 'en-AU', 'en-IN'],
};
/** Best first. Studio costs ten times as much, and the rest are experimental or built for newsreading. */
const KINDS = ['Neural2', 'Wavenet', 'Chirp3-HD', 'Standard'];
/** Mandarin tone marks standing alone, as in the pinyin chart, which need spelling out to be read as tones. */
const TONES = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4' };
const inputFor = (text, locale) => (locale.startsWith('cmn-') && TONES[text] ? { ssml: `<speak><phoneme alphabet="pinyin" ph="${TONES[text]}">啊</phoneme></speak>` } : { text });
const kindOf = (name) => KINDS.findIndex((k) => name.includes(`-${k}-`));

/** One female and one male voice per accent, the language's default first. */
export function pickVoices(all, lang) {
  return LOCALES[lang].flatMap((locale) => {
    const here = all.filter((v) => v.languageCodes?.includes(locale) && v.name.startsWith(`${locale}-`) && kindOf(v.name) >= 0)
      .sort((a, b) => kindOf(a.name) - kindOf(b.name) || a.name.localeCompare(b.name));
    return ['FEMALE', 'MALE'].flatMap((g) => here.find((v) => v.ssmlGender === g) ?? []).map((v) => ({ id: v.name, locale, gender: v.ssmlGender.toLowerCase() }));
  });
}

export function openTts({ key, secret, dir, usage, maxMb = 500, fetch = globalThis.fetch }) {
  fs.mkdirSync(dir, { recursive: true });
  const fileOf = (id) => path.join(dir, `${id}.mp3`);
  const making = new Map(); // id -> promise, so the same word asked for twice at once is made once

  async function google(url, init) {
    if (!key) throw new HttpError(503, 'speech not set up');
    let res;
    try { res = await fetch(`${API}${url}`, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS), headers: { 'x-goog-api-key': key, 'content-type': 'application/json' } }); } catch { throw new HttpError(502, 'upstream'); }
    const body = await res.json().catch(() => null);
    if (res.ok && body) return body;
    console.error('Text-to-Speech', res.status, String(body?.error?.message ?? '').replaceAll(key, '[key]').slice(0, 200));
    throw new HttpError(res.status === 429 ? 429 : 502, res.status === 429 ? 'busy' : 'upstream');
  }

  let list = null;
  let asking = null;
  async function allVoices() {
    if (list && Date.now() - list.at < VOICES_FOR_MS) return list.voices;
    asking ??= google('/voices', {}).then((b) => { list = { at: Date.now(), voices: b.voices ?? [] }; }).finally(() => { asking = null; });
    try { await asking; } catch (e) { if (!list) throw e; } // an old list beats none
    return list.voices;
  }
  const voicesOf = async (lang) => pickVoices(await allVoices(), lang);

  async function make(id, text, voice) {
    const chars = [...text].length;
    usage.reserve('ttsChars', chars);
    let body;
    try {
      body = await google('/text:synthesize', { method: 'POST', body: JSON.stringify({ input: inputFor(text, voice.locale), voice: { languageCode: voice.locale, name: voice.id }, audioConfig: { audioEncoding: 'MP3' } }) });
    } catch (e) { usage.add('ttsChars', -chars); throw e; }
    usage.add('ttsCalls');
    writeAtomic(fileOf(id), Buffer.from(body.audioContent, 'base64'));
    trim();
  }
  /** Deletes the clips played longest ago once the folder is too big. */
  function trim() {
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mp3')).map((f) => ({ f, s: fs.statSync(path.join(dir, f)) })).sort((a, b) => a.s.mtimeMs - b.s.mtimeMs);
    let size = files.reduce((n, x) => n + x.s.size, 0);
    for (const { f, s } of files) { if (size <= maxMb * 1024 * 1024) break; fs.rmSync(path.join(dir, f), { force: true }); size -= s.size; }
  }

  return {
    async voices() {
      const out = {};
      for (const lang of Object.keys(LOCALES)) out[lang] = await voicesOf(lang);
      return out;
    },
    /** Makes sure a clip exists and returns where it is. `onNew` runs before one is paid for, and may refuse. */
    async speak({ text, lang, voice } = {}, onNew = () => {}) {
      if (typeof lang !== 'string' || !Object.hasOwn(LOCALES, lang)) throw new HttpError(400, 'unknown language');
      if (typeof text !== 'string') throw new HttpError(400, 'text required');
      const clean = text.normalize('NFC').replace(/\p{Cc}/gu, ' ').trim();
      if (!/[\p{L}\p{N}]/u.test(clean) || [...clean].length > MAX_TEXT) throw new HttpError(400, 'bad text');
      const options = await voicesOf(lang);
      const chosen = options.find((v) => v.id === voice) ?? options[0];
      if (!chosen) throw new HttpError(404, 'no voice');
      // Keyed with the secret, so nobody can work out a clip's address, or test what others have asked for, from its text.
      const id = createHmac('sha256', secret).update(`${chosen.id}\n${clean}`).digest('hex');
      if (fs.existsSync(fileOf(id))) { usage.add('ttsCached'); fs.utimesSync(fileOf(id), new Date(), new Date()); } else {
        if (!making.has(id)) { onNew(); making.set(id, make(id, clean, chosen).finally(() => making.delete(id))); }
        await making.get(id);
      }
      return { url: `/audio/${id}.mp3`, voice: chosen.id };
    },
    /** The clip itself, or null. */
    clip(id) {
      if (!/^[0-9a-f]{64}$/.test(id)) return null;
      try { return fs.readFileSync(fileOf(id)); } catch { return null; }
    },
  };
}
