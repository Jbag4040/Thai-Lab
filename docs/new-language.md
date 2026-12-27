# Adding a language

The program is an engine and a set of language packs. The engine (lessons, questions, memory, listening, the story
series, retelling, check-ups, sync) names no language: `tests/langtest.js` fails if one slips in, and builds a small
Spanish course from nothing but a pack to prove it. Everything about a language is in its pack.

## What makes up a pack

| Part | Thai's | What it holds |
|---|---|---|
| Pack | `js/lang/th.js` | Letters, how answers are compared, titles, and the order of the lessons |
| Interface texts | `js/i18n.js`, `i18n2.js`, `i18n3.js`, `i18n4.js`, `i18n5.js`, `i18n6.js` | Every button and message, in the learner's language |
| Words and themes | `js/data/bank*.js` | Words with meaning, reading and picture; sentences; two conversations per theme |
| Goals | `js/data/goals.js` | What each section enables, and the levels |
| Optional | `culture`, `listenq`, `series`, `extra` in `js/data/` | Notes, listening questions, the story series, more sentences |
| Writing sheets and writing on the screen | `js/data/sheets.js`, `strokes.js` | Optional. Sets of letters, words to copy; the path of the pen for each letter. English's letters serve any language that uses them |
| Sound drills | `js/data/drills.js` | Optional. What is said in each drill. A drill that is left out is not shown |
| Voices | `audio/<id>/` | One clip per word and sentence; without clips the device's own voice speaks |

`js/lang.js` lists every field of a pack with one line on each.

## Steps

1. Copy `js/lang/en.js` for a language in Latin letters, `js/lang/th.js` for one with its own script or tones.
   Take out what the language does not have: `tune` and `toneSets` (tones), `beats` (word stress), `ownScript`.
2. Write the words and three themes first. Keep each word's name in the dictionary the same forever: progress is
   stored under it.
3. For the interface, `Langs.texts(I18N.th, { Thai: "Spanish" })` gives a first version that swaps the names. Read it
   through and rewrite what no longer fits, such as the lines about tones.
4. Add the files to `index.html`, the data before `js/lang/<id>.js`, and that before `js/path.js`.
5. Run `node tools/check-pack.js <id>`. It lists what is missing, in plain words.
6. Run `npm test`, then `npm start` and take the first lesson yourself.
   Write only what people really say, in both languages: translate the situation, not the words. A gap between the languages (Thai has one
   word for a younger brother and a younger sister) is filled with what a speaker would choose, not with a dictionary word.
7. Have a native speaker check every sentence before anyone learns from it.

## What still knows only Thai and English

- The AI tutor: its texts in `js/aiviews.js` (point a new pack at a set with `aiText`), the prices in
  `js/data/missions.js`, and the two languages in `langs()` in `worker/src/worker.js`.
- The pictures behind the lessons, which are scenes of Thailand, and the five guides (`js/scenes.js`, `js/guide.js`).
- The tools that make voice clips (`tools/voice/`): one for each language, because the voices differ.

- The practice exams (`js/data/exam-*.js`): each line holds English and Thai. A pack without exams simply shows none.
  The practice for them is `js/data/train-*.js`, in the same format. `node tests/covertest.js 1` prints the exam words that no
  lesson teaches.

## Order of work that the research supports

Words by how common they are, not by topic alone. Every word at least two or three times in sentences, and more in the
story series. A listening text for each theme. Real voices for the sounds English speakers cannot hear at first.
See the notes on research in the README.

## Two languages in the same letters

Spanish and English share an alphabet, so a text alone does not say which voice should read it. The engine asks the
course being taken first (`Langs.use`). When a meaning is read aloud, the pack's `meanLang` decides.
