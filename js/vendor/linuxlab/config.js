/* Thai Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Where the account API lives.
//
// Leave this empty and Linux Lab still works exactly as before: accounts are created in the
// browser, progress is saved in the browser, and nothing is sent anywhere. That is the mode the
// GitHub Pages copy runs in until the Worker is deployed.
//
// Once you have deployed worker/ (see worker/README.md), put its address here, with no trailing
// slash, and the same accounts start working across a desktop and a phone:
//
//   export const API_BASE = 'https://linux-lab-api.your-subdomain.workers.dev';
//
// Two ways to override it at runtime without editing this file, both handy while testing against
// worker/dev-server.mjs:
//
//   window.LINUXLAB_API = 'http://127.0.0.1:8787'                       (before js/app.js loads)
//   localStorage.setItem('linuxlab-dev-api', 'http://127.0.0.1:8787')   (then reload)
const devOverride = () => { try { return localStorage.getItem('linuxlab-dev-api'); } catch { return null; } };
export const API_BASE = (typeof window !== 'undefined' && (window.LINUXLAB_API || devOverride())) || 'https://linux-lab-api.jmayo-dev.workers.dev';

// How long the browser waits for the API before deciding it is offline and carrying on locally.
// Short on purpose: nobody should sit looking at a spinner because a server is having a bad day.
export const API_TIMEOUT_MS = 6000;
