/**
 * Sign in with Google. The browser goes app -> Google -> this server -> app, so the client secret never leaves the server.
 * https://developers.google.com/identity/protocols/oauth2/web-server
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { HttpError } from './auth.mjs';

const CONSENT = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN = 'https://oauth2.googleapis.com/token';
const KEYS = new URL('https://www.googleapis.com/oauth2/v3/certs');
const TRY_MS = 10 * 60_000;
const TICKET_MS = 2 * 60_000;
const MOST = 5000;
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

const random = () => randomBytes(32).toString('base64url');
const sha = (s) => createHash('sha256').update(s).digest('base64url');
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/**
 * `signIn(profile)` returns a session. `mayReturn(url)` says which addresses the browser may be sent back to.
 * `clientId` is the Web client: phone apps ask Google for ID tokens meant for it. `appClients` are the Android and iOS clients allowed to ask.
 */
export function openGoogle({ clientId, clientSecret, appClients = [], devPhones = false, publicUrl, mayReturn, signIn, fetch = globalThis.fetch, keys = createRemoteJWKSet(KEYS) }) {
  const tries = new Map(); // state -> { nonce, pkce, challenge, returnTo, until }
  const tickets = new Map(); // ticket -> { profile, challenge, until }
  const redirectUri = `${publicUrl}/auth/google/callback`;

  const keep = (map, key, value) => {
    for (const [k, v] of map) if (v.until < Date.now() || map.size >= MOST) map.delete(k); else break; // oldest first
    map.set(key, value);
  };
  const take = (map, key) => {
    const v = map.get(key);
    map.delete(key);
    return v && v.until > Date.now() ? v : null;
  };
  const back = (returnTo, params) => `${returnTo}${returnTo.includes('?') ? '&' : '?'}${new URLSearchParams(params)}`;

  async function profileFor(code, { pkce, nonce }) {
    const r = await fetch(TOKEN, {
      method: 'POST', signal: AbortSignal.timeout(15_000), headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code, client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, grant_type: 'authorization_code', code_verifier: pkce }),
    });
    const body = await r.json().catch(() => null);
    if (!r.ok || !body?.id_token) throw new Error(`token ${r.status} ${body?.error ?? ''}`);
    const { payload } = await jwtVerify(body.id_token, keys, { issuer: ['https://accounts.google.com', 'accounts.google.com'], audience: clientId, algorithms: ['RS256'] });
    if (payload.nonce !== nonce || !payload.sub) throw new Error('bad nonce');
    return payload;
  }

  return {
    /** `challenge` is the hash of a secret only the app knows: the finished sign-in is handed to whoever holds that secret. */
    start({ returnTo, challenge }, host) {
      if (!clientId || !clientSecret) throw new HttpError(501, 'google not set up');
      // Google only sends people back to https or this very computer. While developing, a phone on a USB cable reaches this
      // computer as localhost too (npm start runs `adb reverse`); a real server needs its public https address.
      if (LOCAL.test(new URL(publicUrl).host) && !LOCAL.test(host ?? '') && !devPhones) throw new HttpError(501, 'google needs a public address');
      if (typeof returnTo !== 'string' || returnTo.length > 300 || !mayReturn(returnTo)) throw new HttpError(400, 'bad return address');
      if (typeof challenge !== 'string' || !/^[\w-]{43}$/.test(challenge)) throw new HttpError(400, 'bad challenge');
      const state = random();
      const t = { nonce: random(), pkce: random(), challenge, returnTo, until: Date.now() + TRY_MS };
      keep(tries, state, t);
      return { url: `${CONSENT}?${new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, response_type: 'code', scope: 'openid email profile', state, nonce: t.nonce, code_challenge: sha(t.pkce), code_challenge_method: 'S256', prompt: 'select_account' })}` };
    },

    /** Google sends the browser here. Returns the address to send it on to. */
    async callback(query) {
      const t = take(tries, query.get('state') ?? '');
      if (!t) throw new HttpError(400, 'This sign-in link has expired. Go back to Linglo and try again.');
      if (!query.get('code')) return back(t.returnTo, { google: query.get('error') === 'access_denied' ? 'cancelled' : 'failed' });
      try {
        const profile = await profileFor(query.get('code'), t);
        const ticket = random();
        keep(tickets, ticket, { profile, challenge: t.challenge, until: Date.now() + TICKET_MS });
        return back(t.returnTo, { ticket });
      } catch (e) {
        console.error('Google sign-in', e.message);
        return back(t.returnTo, { google: 'failed' });
      }
    },

    /**
     * The phone app's sign-in: Google gave it an ID token for our Web client, and Google's own keys prove it is genuine.
     * Nothing else the app says about the person is believed.
     */
    async token({ idToken }) {
      if (!clientId) throw new HttpError(501, 'google not set up');
      if (typeof idToken !== 'string' || idToken.length > 4096) throw new HttpError(400, 'bad token');
      let payload;
      try {
        ({ payload } = await jwtVerify(idToken, keys, { issuer: ['https://accounts.google.com', 'accounts.google.com'], audience: clientId, algorithms: ['RS256'], maxTokenAge: '1h' }));
      } catch (e) {
        if (e?.code === 'ERR_JWKS_TIMEOUT' || e?.name === 'TypeError') throw new HttpError(502, 'upstream'); // Google's keys couldn't be fetched
        throw new HttpError(403, 'google sign-in failed');
      }
      // Which app asked for the token: ours only, once their client IDs are known.
      if (!payload.sub || (appClients.length && payload.azp && ![clientId, ...appClients].includes(payload.azp))) throw new HttpError(403, 'google sign-in failed');
      return signIn(payload);
    },

    /** The app swaps its ticket for a session. */
    finish({ ticket, verifier }) {
      const t = take(tickets, String(ticket ?? ''));
      if (!t || !same(sha(String(verifier ?? '')), t.challenge)) throw new HttpError(403, 'google sign-in failed');
      return signIn(t.profile);
    },
  };
}
