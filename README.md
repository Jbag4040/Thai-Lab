# Thai Lab

Learn Thai from zero in English, or learn English from zero in Thai. A sister to Latin Lab: plain
HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

## What is in it

- **A lesson path** for each course (72 sections and 1,021 lessons for Thai, 69 and 993 for English; about 950 words): short lessons that show new things
  one at a time and then drill them. Wrong answers come back before the lesson ends.
- **Thai course**: themed words, sentences and conversations, decodable reading lessons that add a few
  letters at a time, the tone rules, grammar, intermediate and advanced reading.
- **English course** (Thai interface): the same themes, alphabet and phonics lessons, sound pairs,
  grammar from *am/is/are* onwards, reading.
- Stars, XP, daily goal and streak; spaced review (the same ladder as Latin Lab); a letters chart,
  letter tracing, a tone checker, export and import.

- The tabs stay on screen in lessons. Back looks at earlier steps without scoring them again; the ☰ menu has the
  next and previous lessons and Start over.
- An unfinished lesson is kept (`js/resume.js`) and synced: it reopens at the same step, on any device.
- Every section mixes in **practice lessons** (matching, listening, recall, typing, building sentences, filling a
  blank, mixed, checkpoint), and a **review section** follows every three word sections. Both are added by `js/path.js`.
- **Practice** tab: review, words, sentences, tones, listening, matching, fill in the blank, numbers, a 30-question
  mix, and a session on any topic.
- Each section has an "I can…" goal; sections are grouped into levels aimed at A1, A2 and B1
  (`js/data/goals.js`), and each level ends with a checkpoint test (80% to pass) and a printable certificate.
- A daily **tone gym** (`TONE_SETS` in `js/data/goals.js`): words that differ only by tone, heard in every
  Thai voice the device has; without a Thai voice it trains spotting tone marks instead.
- A **reading room**: stories sorted by the share of their words the learner knows (`js/reader.js` splits
  Thai into words), with a story of the day and tap-a-word meanings (`js/data/gloss.js` for untaught words).
- A daily goal of 5, 10 or 20 minutes, one free streak freeze a week, and a daily reminder added to the
  learner's own calendar (a downloaded .ics file).
- **AI** tab (signed-in users): conversation practice, writing correction, fresh drills, and a "Why?"
  button on answers. See below.

`js/path.js` decides the lesson order; content lives in `js/data/`. To add a section, add a theme to one of the
`bank` files (the format is at the top of `bank4.js`) and its id to both lists in `js/path.js`. The tests check tones
against the spelling, that every word is in the dictionary, and that no word is used before it is taught.

## Pictures

`js/scenes.js` draws 128 illustrated scenes of Thailand, each in four lights, in a travel-poster style
meant for children, teenagers and adults: people in natural proportions, animals from life, no faces on objects.
On a slow device the app switches to still versions. They are shuffled
across the lessons and pages each time the site is opened. To add one, add a line to the list of scenes there.

## Turning on the AI

The AI runs on Cloudflare Workers AI through a small worker in `worker/`. Deploy it once, from that
folder, signed in to the same Cloudflare account as the Linux Lab API:

    cd worker
    npx wrangler login
    npx wrangler deploy

`js/ai.js` expects the address `https://thai-lab-ai.jmayo-dev.workers.dev`; change it there if
wrangler prints a different one. It checks sign-ins with the existing account server, which is not
changed. Daily limits (60 requests a user, 400 in total) are in `worker/wrangler.jsonc`. What learners
type is sent to the model to get an answer and is not stored by the worker.

## Publishing

Push to a repository named `Thai-Lab` and set Pages to deploy from GitHub Actions. Sign-in works on the
origins listed in `linux-lab/worker/wrangler.toml`. Progress is saved under `labs.thai`; no server change
is needed. `js/vendor/linuxlab/` is a verbatim copy from Latin Lab.

It is listed on the labs hub (`Jbag4040.github.io`, served at jmayo-dev.com) as `/Thai-Lab/`, beside
Linux Lab and Latin Lab. One sign-in covers all of them. The hub's admin mode opens every lesson here and
saves nothing. "Labs" in the top bar (on a phone: first screen and Me tab) goes back to the hub.

## Limits worth knowing

- **AI answers can be wrong**, especially Thai tones and romanization.

- **Audio is the device's own speech voice.** Without a Thai voice installed, listening exercises are
  skipped. There is no pronunciation scoring or recording.
- **The content has not been reviewed by a native Thai speaker.** `tests/tonetest.js` checks that the
  romanized tones match the spelling rules; it cannot check meaning or naturalness.
- **Advanced is a start, not a full level**: a few formal sentences and one reading per course.
- **Much of the newer content was written for this app** and needs the same native-speaker check,
  especially the Thai spellings of English sounds.

## Security audit

An independent penetration test of the whole jmayo-dev.com labs suite on **24 December 2026** found **no exploitable vulnerabilities** across the four apps or either Cloudflare Worker: 103 checks against the real server code passed, and the client code is free of DOM-based XSS. The full write-up — methodology, results per component, and the low-severity hardening items — is in [SECURITY-AUDIT-2026-12-24.md](SECURITY-AUDIT-2026-12-24.md).
