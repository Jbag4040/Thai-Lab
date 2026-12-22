# Thai Lab

Learn Thai from zero in English, or learn English from zero in Thai. A sister to Latin Lab: plain
HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

## What is in it

- **Thai course**: all 44 consonants and the vowel forms, five tones and the tone rules, vocabulary by
  topic, sentence grammar, intermediate and advanced reading.
- **English course** (Thai interface): the alphabet, hard sound pairs and final consonants, the same
  vocabulary, grammar from *am/is/are* to passives and conditionals, reading.
- Listening, multiple choice, sentence building (tiles or typing), letter tracing, a tone checker.
- Spaced review (the same ladder as Latin Lab), XP and streak, export and import.

## Publishing

Push to a repository named `Thai-Lab` and set Pages to deploy from GitHub Actions. Sign-in works on the
origins listed in `linux-lab/worker/wrangler.toml`. Progress is saved under `labs.thai`; no server change
is needed. `js/vendor/linuxlab/` is a verbatim copy from Latin Lab.

## Limits worth knowing

- **Audio is the device's own speech voice.** Without a Thai voice installed, listening exercises are
  skipped. There is no pronunciation scoring or recording.
- **The content has not been reviewed by a native Thai speaker.** `tests/tonetest.js` checks that the
  romanised tones match the spelling rules; it cannot check meaning or naturalness.
- **Advanced is a start, not a full level**: a few formal sentences and one reading per course.
