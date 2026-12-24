/* The shared jmayo-dev labs account, as used by Latin Lab and Linux Lab.
 * js/vendor/linuxlab/ is a verbatim copy of Linux Lab's auth module; keep it in step.
 * This lab's progress is stored by the account server as an opaque blob under `labs.thai`. */
(function (global) {
  "use strict";
  const SESSION_KEY = "linuxlab-session";
  const HERE = (document.currentScript && document.currentScript.src) || "";
  const VENDOR = HERE ? new URL("vendor/linuxlab/auth.js", HERE).href : "./vendor/linuxlab/auth.js";
  let authP = null;
  const user = () => { try { const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); return (s && s.user) || null; } catch (e) { return null; } };
  const auth = () => authP || (authP = import(VENDOR).then((m) => m.createAuth()).catch((e) => { authP = null; throw e; }));
  global.LabAccount = {
    user,
    /* Another lab or tab changed the sign-in: the loaded module still holds the old one. */
    forget() { authP = null; },
    USER_RE: /^[a-z_][a-z0-9_-]{0,19}$/,
    MIN_PASSWORD: 8,
    register: (n, p) => auth().then((a) => a.register(n, p)),
    signIn: (n, p) => auth().then((a) => a.signIn(n, p)),
    recover: (n, phrase, p) => auth().then((a) => a.recover(n, phrase, p)),
    signOut: () => auth().then((a) => a.signOut()).catch(() => { try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ } }),
    pull() {
      if (!user()) return Promise.resolve(null);
      return auth().then((a) => a.pull()).then((p) => {
        const e = p && p.labs && p.labs.thai;
        return e ? { data: e.data || null, updated: Number(e.updated) || 0 } : { data: null, updated: 0 };
      }).catch(() => null);
    },
    push(state) {
      if (!user()) return;
      /* The server keeps at most 128 KB per lab and quietly ignores more, so near that size leave out
       * the review records of items already mastered. */
      if (JSON.stringify(state).length > 120000) {
        const weak = Object.fromEntries(Object.entries(state.weak || {}).filter(([, r]) => !(global.LR && global.LR.isGraduated(r))));
        state = Object.assign({}, state, { weak });
        /* Still too big: leave out the reviews that are furthest away. They stay in this browser. */
        const later = Object.keys(weak).sort((a, b) => (weak[b].due || 0) - (weak[a].due || 0));
        while (later.length && JSON.stringify(state).length > 120000) for (const k of later.splice(0, 50)) delete weak[k];
      }
      auth().then((a) => a.push({ labs: { thai: { updated: Date.now(), data: state } } })).catch(() => {});
    },
  };
})(window);
