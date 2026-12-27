# Making the next language

Thai Lab is the template for a set of language programs. It is an engine and a set of language packs. The engine (lessons, questions,
memory, listening, the story, retelling, check-ups, exams, writing, sound drills, sync) names no language: `tests/langtest.js` fails if one slips in,
and builds a small Spanish course from nothing but a pack to prove it. Everything about a language is in its pack.

This guide says what a pack holds, in which order to make it, and the rules that Thai Lab learned the hard way. The
[white paper](white-paper/README.md) explains the design to people who do not write code. *Spanish*, `es`, is the example.

## Two ways to go

| | A pack inside this program | A program of its own |
|---|---|---|
| What it is | Spanish appears beside Thai and English | A copy of this repository, such as Spanish Lab, with its own address |
| Good for | People who want several languages; one engine to look after | Its own name, pictures and look |
| Costs | The pictures and guides are Thai | Improvements to the engine must be copied to each program |

The pack is the same either way, so begin with it. For a program of its own, see [the last part](#a-program-of-its-own).

## Rules for the content

1. **Write what people say.** Each sentence is one a person would really say in that situation, in both languages. Translate the
   situation, not the words. Read every line aloud and ask who would say it, and to whom. In English: "I'm", not "I am"; "my mom", not "Mother"; "What does
   your brother do?", never "sibling". `tools/everyday.js` holds the list, and the checker below applies it to the English of every
   pack. Make the same kind of list for the new language.
2. **Where the languages differ, choose what a speaker would choose.** Thai has one word for a younger brother and a younger sister. The word card says
   "younger brother or sister", a note explains it, and each sentence picks one. Do not fill the gap with a dictionary word.
3. **Formal language belongs where it is used:** letters, essays, signs, announcements.
4. **One variety of the language.** Here it is American English. For Spanish, decide between Latin America and Spain before the first sentence, and
   keep to it in words, spelling and voices. Copy what `tests/ustest.js` does for American English.
5. **Every word is taught before a sentence uses it, and is met again.** The tests check the first. For the second, write extra sentences around
   the words that come up only once.
6. **Names are forever.** Progress is stored under a word's key and a sentence's place in its list. Reword freely, add at the end of a list,
   take nothing out. `tests/keeptest.js` checks it; save the names with `--save` once people use the course.
7. **A native speaker checks every sentence before anyone learns from it**, the voices too (`#/check` in the program). No test can do this. Thai
   Lab is still waiting for it, and it is its weakest point.

## What makes up a pack

**Needed for a course**

| Part | Thai's | What it holds |
|---|---|---|
| Pack | `js/lang/th.js` | Letters, how answers are compared, titles, and the order of the lessons. `js/lang.js` lists every field with one line on each |
| Words and themes | `js/data/bank*.js` | Words with meaning, reading and picture; sentences; two conversations for each theme. The format is at the top of `bank4.js` |
| Goals | `js/data/goals.js` | What each section enables ("I can…"), and the levels |
| Interface texts | `js/i18n.js`, `i18n2.js` to `i18n6.js` | Every button and message, in the learner's language |

**Can come later.** What a pack does not have, the app does not show.

| Part | Thai's | What it holds |
|---|---|---|
| Voices | `audio/<id>/`, `js/data/voices*.js` | One recording for each word and sentence. Without them the device's own voice speaks |
| Grammar | `grammar2.js`, `grammar3.js` | Short lessons: a note or two and five sentences |
| More sentences | `extra.js` | Sentences for words that would otherwise come up once |
| Listening questions | `listenq.js` | One question about each conversation |
| Notes | `culture.js` | "Good to know" for a theme; how a word is really used |
| Stories, the long story | `grammar2.js`, `series.js` | Short texts to read; one story in episodes. The orange cat's English can be used for any language taught in English |
| Reading lessons | `reading.js` | For a language with its own script |
| Writing | `strokes.js`, `sheets.js` | The path of the pen for each letter; sets of letters, words to copy. English's letters serve any language that uses them, without its accents |
| Sound drills | `drills.js` | What is said in each drill. A drill that is left out is not shown |
| Exams, and practice for them | `exam-*.js`, `train-*.js` | Texts, questions, answers and recordings. The lines are explained at the top of `js/exams.js` |
| Tones or word stress | `tune` and `toneSets`, or `beats` | Only for languages that have them |

## Steps

1. **Copy a pack.** `js/lang/en.js` for a language in Latin letters, `js/lang/th.js` for one with its own script or tones. Take out what the
   language does not have.
2. **Write three themes:** hello, people, food. Words, sentences, and two conversations for each.
3. **Make a first version of the interface** with `Langs.texts(I18N.th, { Thai: "Spanish" })`, which swaps the names. Read it through and
   rewrite what no longer fits, such as the lines about tones.
4. **Add the files** to `index.html`, the data before `js/lang/<id>.js`, and that before `js/path.js`.
5. **Ask the checker:** `node tools/check-pack.js es`. It lists in plain words what is missing, which English lines nobody would say, and which of the
   later parts the pack has.
6. **Run `npm test`, then `npm start`**, and take the first lesson yourself, on a phone, with the sound on.
7. **Give the three themes to a native speaker.** What they correct now will not be repeated in seventy more.
8. **Go on in this order**, which the research supports ([the README](../README.md#the-research-behind-it) has the sources):
   the commonest words first, not only topic by topic; a conversation with every theme; every word two or three times in sentences and again in the story; then voices, notes,
   grammar, reading; and the exams last.
9. **Exams.** Look up how the language's own accredited exam is built (DELE for Spanish, DELF for French, Goethe for German, JLPT for Japanese) and follow its
   parts and times with your own texts. Then measure: `node tests/covertest.js 1` prints the words that the exam uses and no lesson teaches.
10. **Voices.** Copy `tools/voice/make_voice_en.py` and `list-en.js`. Pick an open voice whose license allows it; check that it is an adult's, and pass every
    recording through `clear.py`, whose curve has to be measured again for each voice. Have a speech recognizer listen to all of them, and a person to the doubtful ones.

How much there is to write: Thai Lab has 79 themes, about 1,550 words, 2,200 sentences and 156 conversations for each course. A first level (A1) is
18 themes and about 500 words, and is worth publishing by itself.

## What still knows only Thai and English

- **The exam reader** takes two languages, the ones in `EXAM_SIDES` (`js/data/exam-a1.js`). A third needs its own exam files and a small change in
  `parse` in `js/exams.js`. Until then the new course simply has no exams.
- **The AI tutor:** its texts in `js/aiviews.js` (point a new pack at a set with `aiText`), the prices in `js/data/missions.js`, and in
  `worker/src/worker.js` the languages in `langs()`, the everyday-language rule beside it, and the list of courses for the anonymous counts.
- **The pictures and guides** (`js/scenes.js`, `js/guide.js`): scenes and animals of Thailand.
- **The voice tools** (`tools/voice/`) and the tools for letters and workbooks (`tools/letters/`): one for each language.
- **Tests of the content:** `tonetest` is for Thai, `ustest` for American English. `voicetest`, `examtest` and `covertest` go through both courses and need
  a line for a third.

## Two languages in the same letters

Spanish and English share an alphabet, so a text alone does not say which voice should read it. The engine asks the
course being taken first (`Langs.use`). When a meaning is read aloud, the pack's `meanLang` decides.

## A program of its own

Nobody has done this yet, so expect a surprise or two. Copy the repository, get the new pack to work beside the old ones first, then take out
`js/lang/th.js`, `js/lang/en.js` and the data and recordings only they use, and change these. Two programs at
the same address (such as jmayo-dev.com) share the browser's storage, so the first two rows are not optional.

| What | Where |
|---|---|
| Names under which the browser stores things, `thailab.…` | `js/app.js`, `guide.js`, `sound.js`, `pad.js`, `aiviews.js`, `workshop.js` |
| Names of the saved files, `thailab-shell`, `thailab-audio` | `sw.js` and `js/app.js`, which must agree |
| Where the account keeps the progress, `labs.thai` | `js/account.js` |
| The AI worker's name and address, `thai-lab-ai` | `worker/wrangler.jsonc`, `js/ai.js`, `tools/stats.js`, and the content policy in `index.html` |
| Name, address, icons and opening pictures | `index.html`, `manifest.webmanifest`, `icons/`, `splash/` (`tools/make-icons.py`), `js/sheets.js`, the certificate and calendar in `js/app.js`, "Thai Lab" in the `i18n` files |
| Pictures and guides | `js/scenes.js`, `js/guide.js` |
| The labs hub | a card for the new program in `Jbag4040.github.io` |
| The names learners' progress is stored under | delete `tests/kept.txt` and save a new one |

Engine files stay the same in every program, so that an improvement in one can be copied to the others: everything in `js/` except `js/lang/`,
`js/data/`, the `i18n` files, `scenes.js`, `guide.js` and `thai.js`, apart from the names above.

## Before it is published

- [ ] `node tools/check-pack.js es` says "complete"
- [ ] `npm test` passes, with Chrome or Edge installed, so that `browsertest` opens the new course's pages too
- [ ] A native speaker has read every sentence and heard the voices
- [ ] Somebody who does not know the language has taken the first ten lessons without help
- [ ] It works on an iPhone and an Android phone, with sound, and without a connection after saving
- [ ] The README says what is made by machine and what nobody has checked yet
