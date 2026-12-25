# Thai Lab

Learn Thai from zero in English, or learn English from zero in Thai. A sister to Latin Lab: plain
HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

## What is in it

- **Today's session.** One button on the first page runs the day in order: refresh the words about to be forgotten,
  one new lesson, two minutes of ear training, then speaking. One session keeps the streak.
- **A lesson path** for each course (72 sections and 1,021 lessons for Thai, 69 and 993 for English; about 950
  words), in levels aimed at A1, A2 and B1, each ending with a checkpoint and a printable certificate.
- **A memory schedule for everything taught** (`js/memory.js`). Each word comes back when the chance of recalling it
  falls to about 90%, using the open FSRS model. New words are asked for by recognition, better-known ones from memory.
- **A Thai voice on every device** (`audio/th/`, 2,481 clips, 23 MB), with several voices for ear training.
- **The melody line** (`js/tones.js`). Every Thai word is drawn as its tune, one shape and color for each tone.
- **Voice studio.** Say a word and see your own pitch drawn over the target. Nothing leaves the device.
- **Conversations** to listen to and then act out; **hands-free listening**; a **phrasebook** with a full-screen view
  to show someone; a **word list** with search, strength, example sentences and the reason for each tone.
- **Answers that teach.** A wrong choice shows what that word means, beside the right one, with both to hear.
- **Reading room** with tap-a-word meanings and read-along sound. **Alphabet area** with letters, tracing and tone rules.
- **Find my level**, a three-minute check that lets people skip ahead. **Progress** page. Works offline once opened,
  and can be installed like an app (`sw.js`, `manifest.webmanifest`).
- **AI tab** (signed-in users): conversation practice, writing correction, fresh drills, and "Why?" on answers.
- Unfinished lessons are kept and synced (`js/resume.js`); streak freezes; a daily reminder as a calendar file.

The thinking and the research behind this version are in [docs/design-brief.md](docs/design-brief.md).

## The voices

The clips are computer-made with MakHamTTS "Paradee" from PyThaiNLP (Apache 2.0), an open Thai voice. Every clip's
tones are checked against the course's romanization before it is written, and one-syllable words are set to clear
textbook tones. After adding Thai text, make the missing clips (needs Python and ffmpeg):

    pip install pythaitts onnxruntime praat-parselmouth numpy
    python tools/voice/make_voice.py

**For a voice actor:** `tools/voice/script.csv` lists every text beside its file name. Save each recording under that
name in `audio/th/`, and add the ten-character names to `tools/voice/human.txt` so they are never overwritten. Then
raise the number in `thailab-audio-1` in `sw.js` and `js/app.js`, so browsers fetch the new recordings.

## How content is organized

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

- **The Thai voices are synthetic** and no native speaker has reviewed them. English still uses the device's own voice.
- **The voice studio estimates.** It hears the right tone in 97% of the course's own clips when it knows the speaker's
  usual pitch; real rooms and real learners will do less well. It judges tone, not consonants or vowels.
- **The content has not been reviewed by a native Thai speaker.** `tests/tonetest.js` checks that the
  romanized tones match the spelling rules; it cannot check meaning or naturalness.
- **Advanced is a start, not a full level**: a few formal sentences and one reading per course.
- **Much of the newer content was written for this app** and needs the same native-speaker check,
  especially the Thai spellings of English sounds.

## Security audit

An independent penetration test of the whole jmayo-dev.com labs suite on **24 December 2026** found **no exploitable vulnerabilities** across the four apps or either Cloudflare Worker: 103 checks against the real server code passed, and the client code is free of DOM-based XSS. The full write-up — methodology, results per component, and the low-severity hardening items — is in [SECURITY-AUDIT-2026-12-24.md](SECURITY-AUDIT-2026-12-24.md).
