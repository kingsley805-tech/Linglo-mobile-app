/** Sessions and sign-in. Guests get a session too, so every AI call is tied to someone with a daily allowance. */
import { createHash, createHmac, randomBytes, randomInt, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { SignJWT, createRemoteJWKSet, jwtVerify } from 'jose';

/** `extra` is sent to the app along with the message. */
export class HttpError extends Error { constructor(status, message, extra) { super(message); this.status = status; this.extra = extra; } }
export const newSecret = () => randomBytes(32).toString('hex');

const CODE_MINUTES = 10;
const CODE_TRIES = 5;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const PASSWORD = { min: 8, max: 128 };
const scryptAsync = promisify(scrypt);
const COST = { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const hashPassword = async (password, salt = randomBytes(16)) => `${salt.toString('base64')}.${(await scryptAsync(password.normalize('NFKC'), salt, 32, COST)).toString('base64')}`;
async function passwordMatches(password, saved) {
  const given = await hashPassword(password, Buffer.from(saved.split('.')[0], 'base64'));
  return timingSafeEqual(Buffer.from(given), Buffer.from(saved));
}
/** Compared against when there is no such account, so both cases take as long and a stranger can't tell who has one. */
const NOBODY = hashPassword(randomUUID());
const cleanName = (x) => (typeof x === 'string' ? x.replace(/[\p{C}<>]/gu, '').trim().slice(0, 40) : '');
const cleanEmail = (x) => String(x ?? '').trim().toLowerCase();

/**
 * `mailReady`: codes really reach people. Without it new accounts open straight away, marked unverified: whoever later
 * proves the address is theirs, with Google or an emailed code, takes the account over.
 */
export function openAuth({ secret, store, sendCode, mailReady = true, appleAudience, appleKeys }) {
  const key = new TextEncoder().encode(secret);
  const codes = new Map(); // email -> { hash, expires, tries }
  const keys = appleKeys ?? createRemoteJWKSet(new URL('https://appleid.apple.com/auth/keys'));
  const digest = (s) => createHmac('sha256', key).update(s).digest('hex');

  const issue = (sub, kind, sid) => new SignJWT({ kind, sid }).setProtectedHeader({ alg: 'HS256' }).setSubject(sub).setIssuedAt().setExpirationTime(kind === 'guest' ? '30d' : '180d').sign(key);

  const idFor = (identity) => digest(`account:${identity}`);
  /**
   * `verified` means this person has just proved the address is theirs. `password` is a hash to set.
   * `isNew` in the answer means the account was created just now.
   */
  const signIn = (identity, email, options) => signInTo(idFor(identity), email, options);
  /** `google` links that Google account; `photo` is a picture to show if there is none yet. */
  async function signInTo(id, email, { verified = true, password, name = '', google, photo } = {}) {
    const old = store.get(id);
    // `sid` changes if an account is deleted and recreated, so sessions from before the deletion stop working.
    const account = { email, name, sid: randomUUID(), createdAt: Date.now(), rev: 0, data: null, ...old };
    account.name ||= name;
    if (old && verified && old.verified === false) { account.sid = randomUUID(); delete account.password; } // whoever opened it never proved the address was theirs
    if (password) { if (old) account.sid = randomUUID(); account.password = password; } // a new password signs out everyone else
    account.verified = verified || (old?.verified ?? false);
    if (google) account.google = google;
    if (photo) account.photo ||= photo;
    if (JSON.stringify(account) !== JSON.stringify(old)) store.put(id, account);
    return { token: await issue(id, 'user', account.sid), user: { id, email: account.email, name: account.name, ...(account.photo ? { photo: account.photo } : {}) }, isNew: !old };
  }
  const checkPassword = (x) => {
    if (typeof x !== 'string' || x.length < PASSWORD.min || x.length > PASSWORD.max) throw new HttpError(400, 'bad password');
    return x;
  };
  /** Google sign-ins waiting for the owner of an existing account to prove it is theirs: id -> { profile, target, tries, until } */
  const links = new Map();
  const profileOf = (p) => ({
    sub: String(p.sub),
    email: p.email_verified === true ? cleanEmail(p.email) : '',
    name: cleanName(p.name),
    photo: typeof p.picture === 'string' && /^https:\/\/[\w.-]+\.googleusercontent\.com\//.test(p.picture) && p.picture.length < 500 ? p.picture : '',
    hd: !!p.hd,
  });
  const join = (g, target) => {
    // Found again by the Google account from now on, even if its address changes.
    if (target !== idFor(`google:${g.sub}`)) store.put(idFor(`google:${g.sub}`), { linkTo: target });
    return signInTo(target, store.get(target).email, { google: g.sub, name: g.name, photo: g.photo });
  };
  function useCode(email, code) {
    const entry = codes.get(email);
    if (!entry || entry.expires < Date.now() || entry.tries >= CODE_TRIES) { codes.delete(email); throw new HttpError(403, 'code expired'); }
    entry.tries++;
    if (!timingSafeEqual(Buffer.from(entry.hash), Buffer.from(digest(`${email}:${String(code ?? '').trim()}`)))) throw new HttpError(403, 'wrong code');
    codes.delete(email);
  }

  return {
    async guest() { return { token: await issue(randomUUID(), 'guest'), user: null }; },
    /** Deletes an account and the pointer a linked Google account leaves behind, so nothing of it stays on the server. */
    remove(id) {
      const google = store.get(id)?.google;
      const pointer = google && idFor(`google:${google}`);
      if (pointer && pointer !== id && store.get(pointer)?.linkTo === id) store.remove(pointer);
      store.remove(id);
    },

    /** Who is calling, from the Authorization header. */
    async caller(header) {
      const token = /^Bearer (.+)$/.exec(header ?? '')?.[1];
      if (!token) throw new HttpError(401, 'sign in');
      let payload;
      try { ({ payload } = await jwtVerify(token, key, { algorithms: ['HS256'] })); } catch { throw new HttpError(401, 'sign in'); }
      if (payload.kind === 'user' && store.get(payload.sub)?.sid !== payload.sid) throw new HttpError(401, 'sign in');
      return { id: payload.sub, kind: payload.kind };
    },

    async emailStart(raw) {
      const email = cleanEmail(raw);
      if (!EMAIL.test(email)) throw new HttpError(400, 'bad email');
      const code = String(randomInt(1_000_000)).padStart(6, '0');
      if (codes.size > 10_000) codes.clear();
      codes.set(email, { hash: digest(`${email}:${code}`), expires: Date.now() + CODE_MINUTES * 60_000, tries: 0 });
      await sendCode(email, code);
      return { ok: true };
    },

    async emailVerify(raw, code) {
      const email = cleanEmail(raw);
      useCode(email, code);
      return signIn(`email:${email}`, email);
    },

    /** Opens an account. Normally a code goes out first, and setPassword finishes the job. */
    async register({ email: raw, password, name }) {
      const email = cleanEmail(raw);
      if (!EMAIL.test(email)) throw new HttpError(400, 'bad email');
      checkPassword(password);
      if (mailReady) { await this.emailStart(email); return { sent: true }; }
      const hash = await hashPassword(password);
      if (store.get(idFor(`email:${email}`))) throw new HttpError(409, 'account exists');
      return signIn(`email:${email}`, email, { verified: false, password: hash, name: cleanName(name) });
    },

    async login({ email: raw, password }) {
      const email = cleanEmail(raw);
      const saved = store.get(idFor(`email:${email}`))?.password;
      const ok = await passwordMatches(String(password ?? '').slice(0, PASSWORD.max), saved ?? (await NOBODY));
      const account = store.get(idFor(`email:${email}`));
      if (!ok || !saved || account?.password !== saved) throw new HttpError(403, 'wrong email or password');
      return signIn(`email:${email}`, email, { verified: account.verified !== false });
    },

    /** New accounts and forgotten passwords: the emailed code proves the address, so the password is theirs to set. */
    async setPassword({ email: raw, code, password, name }) {
      const email = cleanEmail(raw);
      checkPassword(password);
      useCode(email, code);
      return signIn(`email:${email}`, email, { password: await hashPassword(password), name: cleanName(name) });
    },

    /**
     * Signs in with the contents of a Google ID token that has been checked. An account already using the same address
     * is never joined silently: a 409 asks its owner to prove it is theirs first, with `googleLink`.
     */
    async google(p) {
      const g = profileOf(p);
      const linked = store.get(idFor(`google:${g.sub}`));
      if (linked?.linkTo && store.get(linked.linkTo)) return signInTo(linked.linkTo, store.get(linked.linkTo).email, { photo: g.photo });
      if (linked && !linked.linkTo) return signIn(`google:${g.sub}`, linked.email, { photo: g.photo });
      const byEmail = EMAIL.test(g.email) ? idFor(`email:${g.email}`) : null;
      const existing = byEmail && store.get(byEmail);
      // Google runs the mailbox (Gmail, Workspace), so it vouches for who owns the address.
      const vouched = g.email.endsWith('@gmail.com') || g.hd;
      if (!existing) return vouched && byEmail ? signInTo(byEmail, g.email, { google: g.sub, name: g.name, photo: g.photo }) : signIn(`google:${g.sub}`, g.email, { google: g.sub, name: g.name, photo: g.photo });
      // Whoever opened that account never proved the address was theirs; Google just has, so they take it over.
      if (vouched && existing.verified === false) return signInTo(byEmail, g.email, { google: g.sub, name: g.name, photo: g.photo });
      if (existing.google === g.sub) return join(g, byEmail);
      const id = randomUUID();
      for (const [k, v] of links) if (v.until < Date.now() || links.size > 5000) links.delete(k); else break;
      links.set(id, { profile: g, target: byEmail, tries: 0, until: Date.now() + CODE_MINUTES * 60_000 });
      throw new HttpError(409, 'link account', { link: { id, email: g.email, password: !!existing.password } });
    },

    /** Joins a waiting Google sign-in to the existing account, once its password or an emailed code shows it is the same person. */
    async googleLink({ link, password, code }) {
      const w = links.get(String(link ?? ''));
      if (!w || w.until < Date.now() || w.tries >= CODE_TRIES || !store.get(w.target)) { links.delete(String(link ?? '')); throw new HttpError(403, 'link expired'); }
      const account = store.get(w.target);
      if (code !== undefined) useCode(account.email, code);
      else {
        w.tries++;
        if (!account.password || !(await passwordMatches(String(password ?? '').slice(0, PASSWORD.max), account.password))) throw new HttpError(403, 'wrong email or password');
      }
      links.delete(String(link));
      return join(w.profile, w.target);
    },

    /** For an account without a password, or a forgotten one: emails its owner a code for `googleLink`. */
    async googleLinkCode({ link }) {
      const w = links.get(String(link ?? ''));
      if (!w || w.until < Date.now() || !store.get(w.target)) throw new HttpError(403, 'link expired');
      return this.emailStart(store.get(w.target).email);
    },

    async apple(identityToken, rawNonce) {
      let payload;
      try { ({ payload } = await jwtVerify(String(identityToken), keys, { issuer: 'https://appleid.apple.com', audience: appleAudience, algorithms: ['RS256', 'ES256'] })); } catch { throw new HttpError(403, 'apple sign-in failed'); }
      // The nonce ties this token to one sign-in attempt, so a stolen token can't be replayed.
      if (!rawNonce || payload.nonce !== createHash('sha256').update(String(rawNonce)).digest('hex')) throw new HttpError(403, 'apple sign-in failed');
      return signIn(`apple:${payload.sub}`, typeof payload.email === 'string' ? payload.email : '');
    },
  };
}
