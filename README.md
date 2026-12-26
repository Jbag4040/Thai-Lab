# Thai Lab

Learn Thai from zero in English, or learn English from zero in Thai. A sister to Latin Lab: plain
HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

## What is in it

- **Today's session.** One button on the first page runs the day in order: refresh the words about to be forgotten,
  one new lesson, then listening, speaking, conversation and reading by turns. How many steps depends on the daily
  goal. When more words are fading than two rounds can catch, new words wait a day. One session keeps the streak.
- **A lesson path** for each course: 731 lessons for Thai and 712 for English, about 1,300 words, each word taught
  before a sentence uses it. About 740 more practice lessons per course are folded away as extra. Three levels end with
  a checkpoint and a certificate.
- **A memory schedule for everything taught** (`js/memory.js`): words, letters, and about 600 whole sentences. Each
  comes back when the chance of recalling it falls to about 90%, using the open FSRS model. New words are asked for by
  recognition, better-known ones from memory; sentences are built, then built by ear, then typed or said aloud.
- **A second try.** A first wrong answer gets a hint, not the answer: which word was picked, how much of the sentence is
  right, or the first letters. Checkpoints and ear training mark at once.
- **A story series** (`js/tales.js`, `js/data/series.js`): "The orange cat", 26 episodes in words the course has taught.
  Listen without text, answer three questions, read along, then **tell it yourself** in 60, 45 and 30 seconds; the app
  measures how long you spoke and your longest pause.
- **Spoken missions** with the AI tutor (`js/data/missions.js`): ten situations with three things to get done out loud.
- **A check-up** (`js/checkup.js`) at the start, after 30 and after 90 days: words known, listening, writing from memory.
- **A speed round**: one minute with words already known.
- **A voice on every device**: 3,756 Thai clips (`audio/th/`) and 3,999 American English ones (`audio/en/`), with four
  voices each for ear training.
- **The melody line** (`js/tones.js`). Every Thai word is drawn as its tune, one shape and color for each tone.
- **Word stress** for the English course: every longer word shows which syllable is strong, and the ear training asks.
- **Voice studio.** Say a word and see your own pitch drawn over the target. Recordings never leave the device.
- **Listening**: a whole conversation with no text, then questions, then what was said.
- **Conversations** to act out, harder each time: pick your lines, build them, then say or type them;
  **hands-free listening**; a **phrasebook** with a full-screen view
  to show someone; a **word list** with search, strength, example sentences and the reason for each tone.
- **Answers that teach.** After the second try, a wrong choice shows what that word means, beside the right one, with both to hear.
- **Reading room** with tap-a-word meanings and read-along sound. **Alphabet area** with letters, tracing and tone rules.
- **Find my level**, a three-minute check that lets people skip ahead. **Progress** page. Works offline once opened,
  and can be installed like an app (`sw.js`, `manifest.webmanifest`).
- **An app on an iPhone** without the App Store: open the site in Safari, Share, Add to Home Screen, Open as Web App on.
  `js/device.js` holds what is different there. The app keeps its own progress, apart from Safari's: sign in inside it,
  then "Save for offline". It updates itself; "Get the latest version" on the Me tab does so at once. Known iPhone bugs it
  works around: no sound after reopening (WebKit 291892, 295518) and a microphone that reports nothing (321436).
- **AI tab** (signed-in users): spoken missions, free chat, writing correction, fresh drills, and "Why?" on answers.
- Unfinished lessons are kept and synced (`js/resume.js`); streak freezes; a daily reminder as a calendar file.

The thinking and the research behind this version are in [docs/design-brief.md](docs/design-brief.md).

## Volume and microphone

`js/sound.js` raises every clip to one even level as it is played (about 5 dB louder than the files, and up to 10 at the loudest setting) with a limiter, and
judges what is a voice against the room's own noise instead of a fixed loudness. `#/sound` (also "sound" in the top bar)
has the volume of the voices and of the chimes, a microphone test and the pickup setting; 🔊 in a lesson has the volume.
These settings stay on the device.

The look is dark for everyone, whatever the device is set to.

## The voices

The Thai clips are computer-made with MakHamTTS "Paradee" from PyThaiNLP (Apache 2.0), an open Thai voice. Every clip's
tones are checked against the course's romanization before it is written, and one-syllable words are set to clear
textbook tones. The model itself speaks as high as a child (280 Hz), so its pitch is lowered and its throat lengthened to
an adult woman's (200 Hz). After adding Thai text, make the missing clips (needs Python and ffmpeg):

    pip install pythaitts onnxruntime praat-parselmouth numpy
    python tools/voice/make_voice.py

The English clips are Kokoro-82M (Apache 2.0) with four American voices; `tools/voice/make_voice_en.py` explains how
to make them. Word stress comes from the CMU Pronouncing Dictionary (`tools/voice/make_stress.py`).

**A native speaker can check them** at `#/check` (linked from the Me page): play, "sounds right" or "something's off",
and save the list as a spreadsheet. The words that differ only by tone come first.

**A voice actor can record** at `#/record`: 41 tone words first, then the first 300 words. The page saves one file.
Put it into the course with

    python tools/voice/import_recordings.py thai-lab-recordings.zip

Recordings are used before the computer's clips and are never overwritten by it. Two or three speakers, women and men,
are worth more than one speaker with more words. `tools/voice/script.csv` lists every text beside its file name.

## How content is organized

The program is an engine and a set of language packs. A pack (`js/lang/th.js`, `js/lang/en.js`) holds everything about
one language, including the order of its lessons; the engine names no language. [docs/new-language.md](docs/new-language.md)
is the guide to adding one, and `node tools/check-pack.js` says what a pack still needs.

Content lives in `js/data/`. To add a section, add a theme to one of the `bank` files (the format is at the top of
`bank4.js`) and its id to the lists in both packs. `extra.js` holds sentences written around words that would otherwise
come up only once; `series.js` the story. The tests check tones against the spelling, that every word is in the
dictionary, that no word is used before it is taught, and that hardly any is met only once.

## What the design rests on

| What research found | What the app does |
|---|---|
| Spaced review helps long-term retention, for grammar as well as words (Kim and Webb 2022) | Words and whole sentences on one schedule |
| Words are picked up through repeated meetings (Uchihara, Webb and Yanagisawa 2019) | Extra sentences and a story that reuse the rare ones |
| Course time is best split between input, output, language study and fluency (Nation) | Story series, missions, lessons, retelling and speed round |
| Prompting learners to repair their errors works better than giving the correction (Lyster and Saito 2010) | A hint and a second try |
| Repeating a speaking task builds fluency (Nation 1989; de Jong and Perfetti 2011) | The 60, 45, 30 second retelling |
| Dialogue systems help speaking most with goals and voice (Hou and Min 2025) | Spoken missions |
| Several voices train the ear for tones (Uchihara, Karas and Thomson 2025) | Four computer voices now; real speakers are still needed |

Most of these studies are on learners of English in classrooms, so they give the direction, not exact numbers.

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

**Missions need the worker deployed again** (`npx wrangler deploy`). Until then they still run, on the older chat, and
learners tick off the goals themselves. One mission takes about five to eight requests.

## Finding the lessons that lose people

The app counts, without saying who, which lesson was started, finished or left halfway and at which step. The worker
adds these up per lesson and month; no name, account or address is kept, and learners can switch it off on the Me page.
It needs the worker above to be deployed (again, if it was deployed before this was added). To read the counts, choose
a password and set it once, then ask for the table:

    cd worker
    npx wrangler secret put STATS_KEY
    cd ..
    $env:STATS_KEY = "the password"; node tools/stats.js

The same table ends with the check-ups: the average result at the start, after 30 days and after 90, for everyone together.
It compares groups, not the same people, because nothing says who is who.

## Publishing

Push to a repository named `Thai-Lab` and set Pages to deploy from GitHub Actions. After every
push the workflow runs the tests, then `node tools/site.js` puts together what goes out: only what the app needs, with
the scripts joined into one file. Nothing else in the repository appears on the website. There is still no build step
for working on the program: `npm start` serves the files as they are. Sign-in works on the
origins listed in `linux-lab/worker/wrangler.toml`. Progress is saved under `labs.thai`; no server change
is needed. `js/vendor/linuxlab/` is a verbatim copy from Latin Lab.

It is listed on the labs hub (`Jbag4040.github.io`, served at jmayo-dev.com) as `/Thai-Lab/`, beside
Linux Lab and Latin Lab. One sign-in covers all of them. The hub's admin mode opens every lesson here and
saves nothing. "Labs" in the top bar (on a phone: first screen and Me tab) goes back to the hub.

## Limits worth knowing

- **AI answers can be wrong**, especially Thai tones and romanization.
- **The voices are synthetic** and no native speaker has reviewed them.
- **Speech checks use the browser's own speech service**, which may send the recording to Google or Apple. The app says so.
- **Listening questions and other new texts** (`js/data/listenq.js`, `bank7.js`, `bank8.js`, `extra.js`, `series.js`) need the native-speaker review too.
- **`index.html` has a content policy** that names every server the page may contact. A new one must be added there.
- **The voice studio estimates.** It hears the right tone in 94% of the course's own clips when it knows the speaker's
  usual pitch; real rooms and real learners will do less well. It judges tone, not consonants or vowels.
- **The content has not been reviewed by a native Thai speaker.** `tests/tonetest.js` checks that the
  romanized tones match the spelling rules; it cannot check meaning or naturalness.
- **Advanced is a start, not a full level**: a few formal sentences and one reading per course.
- **Much of the newer content was written for this app** and needs the same native-speaker check,
  especially the Thai spellings of English sounds.

## Security audit

An independent penetration test of the whole jmayo-dev.com labs suite on **24 December 2026** found **no exploitable vulnerabilities** across the four apps or either Cloudflare Worker: 103 checks against the real server code passed, and the client code is free of DOM-based XSS. The full write-up — methodology, results per component, and the low-severity hardening items — is in [SECURITY-AUDIT-2026-12-24.md](SECURITY-AUDIT-2026-12-24.md).
