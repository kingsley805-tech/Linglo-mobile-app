/** HTTP routes: accounts, progress sync, the AI proxy and pronunciation, with rate limits on all of them. */
import { createHash, timingSafeEqual } from 'node:crypto';
import http from 'node:http';
import Anthropic from '@anthropic-ai/sdk';
import { HttpError, openAuth } from './auth.mjs';
import { openGoogle } from './google.mjs';

const ORIGIN = process.env.ALLOWED_ORIGIN ?? 'http://localhost:8081';
/** Expo picks another port when 8081 is taken, so while developing any page on this computer or its home network may call. */
const NEARBY = /^http:\/\/(localhost|127\.0\.0\.1|10\.[\d.]+|192\.168\.[\d.]+|172\.(1[6-9]|2\d|3[01])\.[\d.]+)(:\d+)?$/;
const originFor = (req) => (process.env.NODE_ENV !== 'production' && NEARBY.test(req.headers.origin ?? '') ? req.headers.origin : ORIGIN);
/** Where the browser may go after Google: the app itself, or, while developing, Expo Go and pages on this network. */
function mayReturn(to) {
  if (/^linglo:\/\//.test(to)) return true;
  let url;
  try { url = new URL(to); } catch { return false; }
  if (url.origin === ORIGIN) return true;
  return process.env.NODE_ENV !== 'production' && (NEARBY.test(url.origin) || /^exps?:\/\//.test(to));
}
const MAX_BODY = 64 * 1024;
/** Half a minute of speech. */
const MAX_VOICE = 1_600_000;
const MAX_SYNC = 2 * 1024 * 1024;
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Counts events per key inside a time window. */
function limiter() {
  const hits = new Map();
  return (key, max, windowMs) => {
    const now = Date.now();
    const hit = hits.get(key);
    if (hits.size > 50_000) for (const [k, h] of hits) if (h.until < now) hits.delete(k);
    if (!hit || hit.until < now) { hits.set(key, { n: 1, until: now + windowMs }); return; }
    if (hit.n >= max) throw new HttpError(429, 'slow down');
    hit.n++;
  };
}

/**
 * Who is calling, for the rate limits. Render always has Cloudflare in front, which sets cf-connecting-ip itself; the last
 * address in x-forwarded-for may be one of their own machines there, and then everyone would share one limit.
 */
export function callerIp(req, env = process.env) {
  const cloudflare = env.TRUST_PROXY && env.RENDER && String(req.headers['cf-connecting-ip'] ?? '').trim();
  // Behind another reverse proxy every request seems to come from it; with TRUST_PROXY=1, use the address it appended.
  return cloudflare || (env.TRUST_PROXY && String(req.headers['x-forwarded-for'] ?? '').split(',').at(-1).trim()) || req.socket.remoteAddress || '';
}

async function readJson(req, max) {
  let size = 0;
  const chunks = [];
  for await (const ch of req) {
    size += ch.length;
    if (size > max) throw new HttpError(413, 'too large');
    chunks.push(ch);
  }
  let x;
  try { x = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { /* handled below */ }
  if (!x || typeof x !== 'object') throw new HttpError(400, 'bad json');
  return x;
}

/** Sends a clip, or the part asked for: Safari plays nothing from a server that ignores ranges. */
function sendClip(req, res, clip) {
  const head = { 'content-type': 'audio/mpeg', 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=31536000, immutable', 'access-control-allow-origin': originFor(req), vary: 'origin' };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (!m || (!m[1] && !m[2])) { res.writeHead(200, { ...head, 'content-length': clip.length }); res.end(req.method === 'HEAD' ? undefined : clip); return; }
  const start = m[1] ? Number(m[1]) : Math.max(0, clip.length - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), clip.length - 1) : clip.length - 1;
  if (start > end) { res.writeHead(416, { ...head, 'content-range': `bytes */${clip.length}` }); res.end(); return; }
  res.writeHead(206, { ...head, 'content-length': end - start + 1, 'content-range': `bytes ${start}-${end}/${clip.length}` });
  res.end(req.method === 'HEAD' ? undefined : clip.subarray(start, end + 1));
}
const hash = (s) => createHash('sha256').update(s).digest();

/**
 * `ai` maps paths to handlers. `daily` is how many AI calls one guest, one account, and everyone together may make;
 * `dailyClips` is how many new recordings one guest or account may cause. `adminToken` opens the usage report.
 */
export function createApp({ store, secret, sendCode, ai, daily, tts, dailyClips = { guest: 600, user: 1500 }, usage, adminToken, appleAudience, appleKeys, mailReady, google, privacy }) {
  const auth = openAuth({ secret, store, sendCode, mailReady, appleAudience, appleKeys });
  const googleSignIn = openGoogle({ publicUrl: 'http://localhost:8787', devPhones: process.env.NODE_ENV !== 'production', ...google, mayReturn, signIn: (p) => auth.google(p) });
  const limit = limiter();
  const account = async (req) => {
    const who = await auth.caller(req.headers.authorization);
    if (who.kind !== 'user') throw new HttpError(403, 'account required');
    return who;
  };

  // Mobile networks put many people behind one address, so limits per address leave room for that.
  const routes = {
    'POST /auth/guest': (ip) => { limit(`guest:${ip}`, 60, HOUR); return auth.guest(); },
    'POST /auth/email/start': async (ip, req) => {
      const { email } = await readJson(req, MAX_BODY);
      limit(`mail:${ip}`, 10, HOUR);
      limit(`mail:${String(email).trim().toLowerCase()}`, 5, HOUR);
      return auth.emailStart(email);
    },
    'POST /auth/email/verify': async (ip, req) => { limit(`verify:${ip}`, 30, HOUR); const b = await readJson(req, MAX_BODY); return auth.emailVerify(b.email, b.code); },
    'POST /auth/password/register': async (ip, req) => {
      const b = await readJson(req, MAX_BODY);
      limit(`register:${ip}`, 30, HOUR);
      limit(`mail:${String(b.email).trim().toLowerCase()}`, 5, HOUR);
      return auth.register(b);
    },
    'POST /auth/password/login': async (ip, req) => {
      const b = await readJson(req, MAX_BODY);
      limit(`login:${ip}`, 30, HOUR);
      limit(`login:${String(b.email).trim().toLowerCase()}`, 10, 15 * MINUTE);
      return auth.login(b);
    },
    'POST /auth/password/set': async (ip, req) => { limit(`verify:${ip}`, 30, HOUR); return auth.setPassword(await readJson(req, MAX_BODY)); },
    'POST /auth/google/start': async (ip, req) => { limit(`google:${ip}`, 30, HOUR); return googleSignIn.start(await readJson(req, MAX_BODY), req.headers.host); },
    'POST /auth/google/finish': async (ip, req) => { limit(`google2:${ip}`, 30, HOUR); return googleSignIn.finish(await readJson(req, MAX_BODY)); },
    'POST /auth/google/token': async (ip, req) => { limit(`google4:${ip}`, 30, HOUR); return googleSignIn.token(await readJson(req, MAX_BODY)); },
    'POST /auth/google/link': async (ip, req) => {
      const b = await readJson(req, MAX_BODY);
      limit(`link:${ip}`, 20, HOUR);
      limit(`link:${String(b.link ?? '').slice(0, 64)}`, 5, HOUR);
      return auth.googleLink(b);
    },
    'POST /auth/google/link/code': async (ip, req) => {
      const b = await readJson(req, MAX_BODY);
      limit(`linkcode:${ip}`, 10, HOUR);
      limit(`linkcode:${String(b.link ?? '').slice(0, 64)}`, 3, HOUR);
      return auth.googleLinkCode(b);
    },
    'POST /auth/apple': async (ip, req) => { limit(`apple:${ip}`, 30, HOUR); const b = await readJson(req, MAX_BODY); return auth.apple(b.identityToken, b.nonce); },
    'GET /sync': async (_ip, req) => { const { id } = await account(req); const { rev, data } = store.get(id); return { rev, data }; },
    'PUT /sync': async (_ip, req) => {
      const { id } = await account(req);
      limit(`sync:${id}`, 30, MINUTE);
      const b = await readJson(req, MAX_SYNC);
      const a = store.get(id); // read after the body has arrived: nothing below waits, so two writes can't interleave
      if (!a) throw new HttpError(401, 'sign in');
      if (b.rev !== a.rev) throw new HttpError(409, 'changed elsewhere');
      store.put(id, { ...a, rev: a.rev + 1, data: b.data });
      return { rev: a.rev + 1 };
    },
    'GET /voices': async (_ip, req) => { const { id } = await auth.caller(req.headers.authorization); limit(`voices:${id}`, 30, MINUTE); return tts.voices(); },
    'POST /tts': async (ip, req) => {
      const who = await auth.caller(req.headers.authorization);
      limit(`ttsip:${ip}`, 600, MINUTE);
      limit(`tts:${who.id}`, 240, MINUTE);
      return tts.speak(await readJson(req, MAX_BODY), () => limit(`clips:${who.id}`, dailyClips[who.kind], DAY));
    },
    'GET /admin/usage': (ip, req) => {
      limit(`admin:${ip}`, 20, MINUTE);
      const given = /^Bearer (.+)$/.exec(req.headers.authorization ?? '')?.[1] ?? '';
      if (!adminToken || !timingSafeEqual(hash(given), hash(adminToken))) throw new HttpError(404, 'not found');
      return usage.report();
    },
    'DELETE /account': async (_ip, req) => { const { id } = await account(req); auth.remove(id); return { ok: true }; },
  };

  async function askAI(handler, ip, req, max) {
    const who = await auth.caller(req.headers.authorization);
    limit(`ip:${ip}`, 40, MINUTE);
    limit(`who:${who.id}`, 20, MINUTE);
    const body = await readJson(req, max);
    limit(`day:${who.id}`, daily[who.kind], DAY);
    limit('day:all', daily.all, DAY);
    const out = await handler(body);
    if (handler === ai['/voice']) warm(out, body, who);
    return out;
  }

  /** Starts making the spoken translation while the app is still reading the answer, so it can play straight away. */
  function warm(out, body, who) {
    if (!tts || !out?.translation || [...out.translation].length > 400) return; // longer ones the app splits up itself
    tts.speak({ text: out.translation, lang: body.targetLang, voice: typeof body.voice === 'string' ? body.voice : '' }, () => limit(`clips:${who.id}`, dailyClips[who.kind], DAY))
      .catch(() => {}); // the app asks again, and falls back to the device's voice
  }

  return http.createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json', 'access-control-allow-origin': originFor(req), vary: 'origin', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET, POST, PUT, DELETE', 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' });
      res.end(status === 204 ? undefined : JSON.stringify(body));
    };
    if (req.method === 'OPTIONS') return send(204);
    try {
      const ip = callerIp(req);
      const url = (req.url ?? '').split('?')[0];
      const name = `${req.method} ${url}`;
      const clipId = /^\/audio\/([0-9a-f]{64})\.mp3$/.exec(url)?.[1];
      if (tts && clipId && (req.method === 'GET' || req.method === 'HEAD')) {
        limit(`clip:${ip}`, 1200, MINUTE);
        const clip = tts.clip(clipId);
        if (!clip) throw new HttpError(404, 'not found');
        sendClip(req, res, clip);
        return;
      }
      if (privacy && (name === 'GET /privacy' || name === 'HEAD /privacy')) {
        limit(`page:${ip}`, 120, MINUTE);
        res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'access-control-allow-origin': originFor(req), vary: 'origin', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=3600', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'" });
        res.end(req.method === 'HEAD' ? undefined : privacy);
        return;
      }
      if (name === 'GET /auth/google/callback') {
        limit(`google3:${ip}`, 30, HOUR);
        try {
          const to = await googleSignIn.callback(new URL(req.url, 'http://x').searchParams);
          res.writeHead(302, { location: to, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' });
          res.end();
        } catch (e) {
          if (!(e instanceof HttpError)) throw e;
          res.writeHead(e.status, { 'content-type': 'text/plain; charset=utf-8' });
          res.end(e.message);
        }
        return;
      }
      if (Object.hasOwn(routes, name)) send(200, await routes[name](ip, req));
      else if (req.method === 'POST' && Object.hasOwn(ai, url)) send(200, await askAI(ai[url], ip, req, url === '/voice' ? MAX_VOICE : MAX_BODY));
      else throw new HttpError(404, 'not found');
    } catch (e) {
      if (e instanceof HttpError) return send(e.status, { error: e.message, ...e.extra });
      if (e instanceof Anthropic.RateLimitError) return send(429, { error: 'busy' });
      if (e instanceof Anthropic.APIError) { console.error('Claude API', e.status, e.message); return send(502, { error: 'upstream' }); }
      console.error(e);
      send(500, { error: 'internal' });
    }
  });
}
