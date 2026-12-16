/**
 * Linglo server: AI tutor, pronunciation, accounts and progress sync. Keeps every API key and prompt off the device.
 * Run: npm install && npm start   (keys go in proxy/.env; see proxy/.env.example)
 *
 * Limits live in memory and accounts in proxy/data (or in Postgres when DATABASE_URL is set), so run a single instance.
 * Put HTTPS in front of it before shipping.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { createApp } from './app.mjs';
import { HttpError, newSecret } from './auth.mjs';
import { openGemini } from './gemini.mjs';
import { aiRoutes } from './prompts.mjs';
import { openDbStore, openLessons, openStore } from './store.mjs';
import { openTts } from './tts.mjs';
import { openUsage } from './usage.mjs';

const { env } = process;
const MODEL = 'claude-opus-5-5';
const PORT = Number(env.PORT ?? 8787);
/** AI calls per day. `all` caps everyone together, and so caps your bill. */
const daily = { guest: Number(env.DAILY_GUEST ?? 30), user: Number(env.DAILY_USER ?? 300), all: Number(env.DAILY_TOTAL ?? 2000) };

const dir = env.DATA_DIR ?? path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
// Hosts that wipe their disk on restart keep accounts and usage totals in Postgres; cached audio and lessons stay files and are remade.
const db = env.DATABASE_URL ? await openDbStore(env.DATABASE_URL) : null;
const store = db ?? openStore(dir);
const secret = env.AUTH_SECRET || store.secret(newSecret);
/** Monthly ceilings. The default for speech stays inside Google's free monthly allowance for Neural2 voices (1 million characters). */
const usage = openUsage(dir, { ttsChars: Number(env.MONTHLY_TTS_CHARS || 900_000), aiCalls: Number(env.MONTHLY_AI_CALLS || 20_000) }, db ? { load: () => db.read('usage'), save: (all) => db.write('usage', all) } : undefined);
const tts = openTts({ key: env.GOOGLE_CLOUD_TTS_API_KEY, secret, dir: path.join(dir, 'audio'), usage, maxMb: Number(env.TTS_CACHE_MB || 500) });

let anthropic;
const client = () => (anthropic ??= new Anthropic()); // created on first use, so accounts work without Claude credentials
/** The tutor when LINGLO_TUTOR_API_KEY is empty: Claude. */
async function askClaude({ system, messages, schema, effort = 'low' }) {
  if (messages.some((m) => m.audio)) throw new HttpError(503, 'voice not set up'); // only Gemini is sent sound
  usage.reserve('aiCalls');
  const res = await client().beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    system,
    messages,
    output_config: { effort, format: { type: 'json_schema', schema } },
    // If a safety classifier declines, the API retries on a fallback model inside the same call.
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
  });
  if (res.stop_reason === 'refusal') throw new HttpError(422, 'declined');
  if (res.stop_reason === 'max_tokens') throw new HttpError(502, 'answer too long');
  return JSON.parse(res.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
}

const ask = env.LINGLO_TUTOR_API_KEY
  ? openGemini({ key: env.LINGLO_TUTOR_API_KEY, models: (env.TUTOR_MODELS || 'gemini-3.1-flash-lite,gemini-3.5-flash-lite,gemini-4-hydrogen').split(',').map((m) => m.trim()), usage })
  : askClaude;

/** The privacy policy at /privacy, naming the services this server is set up to use. Set PRIVACY_CONTACT to the address people can write to. */
const privacy = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'privacy.html'), 'utf8')
  .replaceAll('{{UPDATED}}', env.PRIVACY_UPDATED || '14 December 2026')
  .replaceAll('{{AI}}', env.LINGLO_TUTOR_API_KEY ? 'Google (Gemini)' : 'Anthropic (Claude)')
  .replaceAll('{{TTS}}', env.GOOGLE_CLOUD_TTS_API_KEY ? 'Google Cloud Text-to-Speech' : 'a speech service (currently turned off, so your device\'s own voice is used instead)')
  .replaceAll('{{MAIL}}', env.RESEND_API_KEY ? 'our email provider, Resend' : 'our email provider')
  .replaceAll('{{CONTACT}}', env.PRIVACY_CONTACT ? `Questions or requests about your data: <a href="mailto:${env.PRIVACY_CONTACT.replace(/[<>"&]/g, '')}">${env.PRIVACY_CONTACT.replace(/[<>"&]/g, '')}</a>` : 'Questions or requests about your data: use the developer contact email on Linglo\'s store listing.');

/** Emails the sign-in code through Resend, or prints it when no mail key is set, so sign-in can be tried locally. */
async function sendCode(email, code) {
  if (env.RESEND_API_KEY && env.MAIL_FROM) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({ from: env.MAIL_FROM, to: email, subject: `${code} is your Linglo code`, text: `Your Linglo sign-in code is ${code}. It works for 10 minutes. If you didn't ask for it, ignore this email.` }),
    }).catch(() => null);
    if (!r?.ok) throw new HttpError(502, 'could not send email');
  } else if (env.NODE_ENV === 'production') throw new HttpError(503, 'email not set up');
  else console.log(`Sign-in code: ${code}`);
}

const server = createApp({ store, secret, sendCode, mailReady: !!(env.RESEND_API_KEY && env.MAIL_FROM), google: { clientId: env.GOOGLE_WEB_CLIENT_ID || env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET, appClients: [env.GOOGLE_ANDROID_CLIENT_ID, env.GOOGLE_IOS_CLIENT_ID].filter(Boolean), publicUrl: (env.PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/$/, '') }, ai: aiRoutes(ask, openLessons(path.join(dir, 'lessons'))), daily, tts, usage, adminToken: env.ADMIN_TOKEN, appleAudience: env.APPLE_AUDIENCE ?? 'app.linglo.mobile', privacy })
  .listen(PORT, () => console.log(`Linglo server on http://localhost:${PORT} (tutor: ${env.LINGLO_TUTOR_API_KEY ? 'Gemini' : 'Claude'}, speech: ${env.GOOGLE_CLOUD_TTS_API_KEY ? 'Google' : 'off'}, accounts: ${db ? 'Postgres' : 'files on this disk'}, email codes: ${env.RESEND_API_KEY && env.MAIL_FROM ? 'on' : 'off'})`));

// Hosts stop the server when it sleeps or redeploys: save what hasn't reached the database yet first.
for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, async () => {
  server.close();
  await db?.close().catch((e) => console.error('database not saved before stopping', e.message));
  process.exit(0);
});
