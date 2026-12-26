/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Accounts and cross-device progress for Linux Lab.
//
// Two interchangeable back ends sit behind one interface:
//
//   remote - the Cloudflare Worker in worker/, when config.js names one. Accounts and progress
//            live in your own D1 database, so a laptop and a phone share them.
//   local  - no server at all. Accounts live in this browser's localStorage. This is what the
//            GitHub Pages copy uses until the Worker is deployed, and it is also the fallback that
//            keeps the lab usable when the network is down.
//
// The password never leaves the browser in either mode. It is stretched here with PBKDF2 into a
// 256-bit key, and only that key is sent or stored. See worker/src/crypto.js for why the slow step
// belongs on this side.

import { API_BASE, API_TIMEOUT_MS } from './config.js?v=20261215143658';
import { WORDS } from './words.js?v=20261215143658';

const ITERATIONS = 600000;        // OWASP's 2023 floor for PBKDF2-HMAC-SHA256
const SESSION_KEY = 'linuxlab-session';
const ACCOUNTS_KEY = 'linuxlab-accounts';   // local mode only
const QUEUE_KEY = 'linuxlab-pending';       // progress waiting for the network to come back
const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode, or the quota is full */ } };
const drop = k => { try { localStorage.removeItem(k); } catch { /* ignore */ } };
const readJson = (k, fallback) => { try { return JSON.parse(read(k) || '') ?? fallback; } catch { return fallback; } };

export const sha256hex = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));

// The salt is derived from the username rather than random, because the browser has to be able to
// reproduce the same key at sign-in without asking the server for anything first. It still differs
// per account and per site, so one stolen rainbow table does not work twice.
export async function deriveKey(user, password) {
  const salt = enc.encode('linuxlab:v1:' + String(user).toLowerCase());
  const material = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, material, 256);
  return hex(bits);
}

export const USER_RE = /^[a-z_][a-z0-9_-]{0,19}$/;
export const MIN_PASSWORD = 8;
export const tidyPhrase = s => String(s || '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();

// ---------------------------------------------------------------------------------------------------
// Local back end: the same account rules, kept in this browser.
// ---------------------------------------------------------------------------------------------------
// Local-mode phrases use the same 256-word list as the server, drawn the same way.
const localPhrase = () => [...crypto.getRandomValues(new Uint32Array(6))].map(n => WORDS[n & 0xff]).join(' ');

const accounts = () => readJson(ACCOUNTS_KEY, {});
const saveAccounts = a => write(ACCOUNTS_KEY, JSON.stringify(a));

function localBackend() {
  const verifier = async key => { const salt = hex(crypto.getRandomValues(new Uint8Array(16))); return { salt, hash: await sha256hex(salt + ':' + key) }; };
  const check = async (key, v) => !!v && (await sha256hex(v.salt + ':' + key)) === v.hash;
  return {
    kind: 'local',
    async register(name, key) {
      const all = accounts();
      if (all[name]) throw new AuthError('userTaken');
      const phrase = localPhrase();
      all[name] = { pass: await verifier(key), rec: await verifier(await sha256hex('recovery:' + name + ':' + phrase)), created: Date.now() };
      saveAccounts(all);
      return { user: name, token: 'local', phrase };
    },
    async login(name, key) {
      const acct = accounts()[name];
      if (!acct || !(await check(key, acct.pass))) throw new AuthError('signinBad');
      return { user: name, token: 'local' };
    },
    async recover(name, phrase, key) {
      const all = accounts(), acct = all[name];
      const given = await sha256hex('recovery:' + name + ':' + tidyPhrase(phrase));
      if (!acct || !(await check(given, acct.rec))) throw new AuthError('recoverBad');
      acct.pass = await verifier(key);
      saveAccounts(all);
      return { user: name, token: 'local' };
    },
    async logout() { /* nothing to revoke */ },
    async pull() { return null; },          // the local copy is the only copy
    async push() { return null; },
    async erase(name) { const all = accounts(); delete all[name]; saveAccounts(all); },
  };
}

// ---------------------------------------------------------------------------------------------------
// Remote back end: the Worker.
// ---------------------------------------------------------------------------------------------------
export class AuthError extends Error {
  constructor(code, status = 0) { super(code); this.code = code; this.status = status; }
}

function remoteBackend(base) {
  const call = async (path, { method = 'POST', body, token } = {}) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), API_TIMEOUT_MS);
    let res;
    try {
      res = await fetch(base + path, {
        method, signal: ctrl.signal, cache: 'no-store',
        headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: 'Bearer ' + token } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch { throw new AuthError('offline'); }   // DNS, CORS, timeout, aeroplane mode
    finally { clearTimeout(timer); }
    let data = {};
    try { data = await res.json(); } catch { /* an error page rather than JSON */ }
    if (!res.ok) throw new AuthError(data.error || 'server', res.status);
    return data;
  };
  return {
    kind: 'remote',
    health: () => call('/api/health', { method: 'GET' }),
    register: (name, key) => call('/api/register', { body: { user: name, key } }),
    login: (name, key) => call('/api/login', { body: { user: name, key } }),
    recover: (name, phrase, key) => call('/api/recover', { body: { user: name, phrase, key } }),
    logout: token => call('/api/logout', { token }).catch(() => { }),   // a dead token is not worth reporting
    pull: token => call('/api/progress', { method: 'GET', token }).then(r => r.progress),
    push: (token, progress) => call('/api/progress', { method: 'PUT', token, body: progress }).then(r => r.progress),
    erase: token => call('/api/account', { method: 'DELETE', token }),
  };
}

// ---------------------------------------------------------------------------------------------------
// The interface the app uses
// ---------------------------------------------------------------------------------------------------
export function createAuth({ onState } = {}) {
  const remote = API_BASE ? remoteBackend(API_BASE.replace(/\/+$/, '')) : null;
  const local = localBackend();
  const backend = remote || local;
  let session = readJson(SESSION_KEY, null);
  let state = remote ? 'unknown' : 'off';   // off | unknown | synced | offline | syncing | expired
  let pushTimer = null, pushing = false;

  const setState = s => { if (s !== state) { state = s; onState?.(s); } };
  const saveSession = s => { session = s; s ? write(SESSION_KEY, JSON.stringify(s)) : drop(SESSION_KEY); };

  // Progress that could not be sent is kept so it goes out next time, rather than being lost
  // because a phone walked into a lift at the wrong moment.
  const queue = () => readJson(QUEUE_KEY, null);
  const setQueue = q => (q ? write(QUEUE_KEY, JSON.stringify(q)) : drop(QUEUE_KEY));

  async function flush() {
    if (!remote || !session?.token || pushing) return;
    const pending = queue();
    if (!pending) return;
    pushing = true;
    setState('syncing');
    try {
      const merged = await remote.push(session.token, pending);
      setQueue(null);
      setState('synced');
      return merged;
    } catch (err) {
      if (err.code === 'session') { saveSession(null); setState('expired'); }
      else setState('offline');
      return null;
    } finally { pushing = false; }
  }

  return {
    get mode() { return backend.kind; },
    get state() { return state; },
    get user() { return session?.user || null; },
    signedIn: () => !!session?.user,

    // Called once at start-up so the sign-in screen can say whether sync is available.
    async probe() {
      if (!remote) { setState('off'); return 'off'; }
      try { await remote.health(); setState(session ? 'synced' : 'unknown'); }
      catch { setState('offline'); }
      if (session) flush();
      return state;
    },

    async register(name, password) {
      const user = String(name).trim().toLowerCase();
      if (!USER_RE.test(user)) throw new AuthError('userBad');
      if (String(password).length < MIN_PASSWORD) throw new AuthError('passShort');
      const key = await deriveKey(user, password);
      const out = await backend.register(user, key);
      saveSession({ user, token: out.token, remote: !!remote });
      setState(remote ? 'synced' : 'off');
      return { user, phrase: out.phrase, progress: out.progress || null };
    },

    async signIn(name, password) {
      const user = String(name).trim().toLowerCase();
      if (!USER_RE.test(user)) throw new AuthError('signinBad');
      const key = await deriveKey(user, password);
      const out = await backend.login(user, key);
      saveSession({ user, token: out.token, remote: !!remote });
      setState(remote ? 'synced' : 'off');
      return { user, progress: out.progress || null };
    },

    async recover(name, phrase, password) {
      const user = String(name).trim().toLowerCase();
      if (!USER_RE.test(user)) throw new AuthError('recoverBad');
      if (String(password).length < MIN_PASSWORD) throw new AuthError('passShort');
      const key = await deriveKey(user, password);
      const out = await backend.recover(user, tidyPhrase(phrase), key);
      saveSession({ user, token: out.token, remote: !!remote });
      setState(remote ? 'synced' : 'off');
      return { user, progress: out.progress || null };
    },

    async signOut() {
      if (remote && session?.token) await remote.logout(session.token);
      saveSession(null);
      setQueue(null);
      setState(remote ? 'unknown' : 'off');
    },

    // Pulls the server's copy. Returns null in local mode or when the network is not there, and
    // the caller then simply keeps using what is in this browser.
    async pull() {
      if (!remote || !session?.token) return null;
      try { const p = await remote.pull(session.token); setState('synced'); return p; }
      catch (err) { if (err.code === 'session') { saveSession(null); setState('expired'); } else setState('offline'); return null; }
    },

    // Sends progress up, batching rapid calls: finishing a lesson should not cost a request per
    // keystroke. Returns immediately; the result arrives through onState.
    push(progress, { now = false } = {}) {
      if (!remote || !session?.token) return;
      setQueue(progress);
      clearTimeout(pushTimer);
      if (now) return flush();
      pushTimer = setTimeout(flush, 1200);
    },

    flush,
    async erase() {
      if (remote && session?.token) await remote.erase(session.token);
      else if (session?.user) await local.erase(session.user);
      saveSession(null); setQueue(null);
    },
  };
}
