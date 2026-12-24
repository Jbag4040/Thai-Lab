# Thai Lab

Learn Thai from zero in English, or learn English from zero in Thai. A sister to Latin Lab: plain
HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

## What is in it

- **A lesson path** for each course (221 Thai lessons, 199 English, at least 8 in every section): short lessons that show new things
  one at a time and then drill them. Wrong answers come back before the lesson ends.
- **Thai course**: themed words, sentences and conversations, decodable reading lessons that add a few
  letters at a time, the tone rules, grammar, intermediate and advanced reading.
- **English course** (Thai interface): the same themes, alphabet and phonics lessons, sound pairs,
  grammar from *am/is/are* onwards, reading.
- Stars, XP, daily goal and streak; spaced review (the same ladder as Latin Lab); a letters chart,
  letter tracing, a tone checker, export and import.

- **Practise** tab: review, words, sentences, reading, letters, tones, listening and matching sessions.
- **AI** tab (signed-in users): conversation practice, writing correction, fresh drills, and a "Why?"
  button on answers. See below.

`js/path.js` decides the lesson order; content lives in `js/data/`.

## Photos

Each lesson and page has its own background. Until you download photos, the app draws Thai scenes.
To get openly licensed photographs of Thailand from Wikimedia Commons (about 240, with credits shown
in the app), run this once and commit the result:

    node tools/fetch-photos.js

To swap out ones you do not like, use their numbers from the file names:

    node tools/fetch-photos.js --drop 17 42

## Turning on the AI

The AI runs on Cloudflare Workers AI through a small worker in `worker/`. Deploy it once, from that
folder, signed in to the same Cloudflare account as the Linux Lab API:

    cd worker
    npx wrangler login
    npx wrangler deploy

`js/ai.js` expects the address `https://thai-lab-ai.jmayo-dev.workers.dev`; change it there if
wrangler prints a different one. It checks sign-ins with the existing account server, which is not
changed. Daily limits (60 requests a user, 400 in total) are in `worker/wrangler.toml`. What learners
type is sent to the model to get an answer and is not stored by the worker.

## Publishing

Push to a repository named `Thai-Lab` and set Pages to deploy from GitHub Actions. Sign-in works on the
origins listed in `linux-lab/worker/wrangler.toml`. Progress is saved under `labs.thai`; no server change
is needed. `js/vendor/linuxlab/` is a verbatim copy from Latin Lab.

## Limits worth knowing

- **AI answers can be wrong**, especially Thai tones and romanisation.

- **Audio is the device's own speech voice.** Without a Thai voice installed, listening exercises are
  skipped. There is no pronunciation scoring or recording.
- **The content has not been reviewed by a native Thai speaker.** `tests/tonetest.js` checks that the
  romanised tones match the spelling rules; it cannot check meaning or naturalness.
- **Advanced is a start, not a full level**: a few formal sentences and one reading per course.
- **Much of the newer content was written for this app** and needs the same native-speaker check,
  especially the Thai spellings of English sounds.
