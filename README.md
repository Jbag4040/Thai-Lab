# Thai Lab

Learn Thai from zero in English, or learn English from zero in Thai. A sister to Latin Lab: plain
HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

## What is in it

- **A lesson path** for each course (109 Thai lessons, 95 English): short lessons that show new things
  one at a time and then drill them. Wrong answers come back before the lesson ends.
- **Thai course**: themed words, sentences and conversations, decodable reading lessons that add a few
  letters at a time, the tone rules, grammar, intermediate and advanced reading.
- **English course** (Thai interface): the same themes, alphabet and phonics lessons, sound pairs,
  grammar from *am/is/are* onwards, reading.
- Stars, XP, daily goal and streak; spaced review (the same ladder as Latin Lab); a letters chart,
  letter tracing, a tone checker, export and import.

`js/path.js` decides the lesson order; content lives in `js/data/`.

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
- **Much of the newer content was written for this app** and needs the same native-speaker check,
  especially the Thai spellings of English sounds.
