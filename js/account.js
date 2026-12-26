/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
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
        return e ? { data: global.Pack.open(e.data) || null, updated: Number(e.updated) || 0 } : { data: null, updated: 0 };
      }).catch(() => null);
    },
    push(state) { if (user()) auth().then((a) => a.push(this.packed(state))).catch(() => {}); },
    /** Send it now, and say whether the account really has it. */
    async settle(state) {
      const a = await auth(), sent = this.packed(state);
      for (let i = 0; i < 3; i++) { /* an earlier save may still be on its way */
        await a.push(sent, { now: true });
        const p = await a.pull(), e = p && p.labs && p.labs.thai;
        if (e && Number(e.updated) >= sent.labs.thai.updated) return true;
        await new Promise((r) => setTimeout(r, 700));
      }
      return false;
    },
    packed(state) {
      /* The server keeps at most 128 KB per lab and quietly ignores more. Near that size, leave out the review
       * records that are due furthest away. They stay in this browser. */
      const size = (x) => new Blob([JSON.stringify(x)]).size;
      let data = global.Pack.close(state);
      if (size(data) > 120000) {
        const mem = Object.assign({}, state.mem), later = Object.keys(mem).sort((a, b) => mem[b][3] - mem[a][3]);
        while (later.length && size(data) > 120000) { for (const k of later.splice(0, 100)) delete mem[k]; data = global.Pack.close(Object.assign({}, state, { mem })); }
      }
      return { labs: { thai: { updated: Date.now(), data } } };
    },
  };
})(window);
