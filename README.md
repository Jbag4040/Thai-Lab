# Thai Lab

**Learn Thai from zero in English, or American English from zero in Thai.** Thai Lab is a free website that also installs
as an app on a phone or computer, and works without a connection once it has been saved. It is made for children,
teenagers and adults who start with nothing: no Thai letters, no grammar terms, and as little as five or ten minutes a day.

One button starts the day. The app brings back the words you are about to forget, teaches one short lesson, and then has you
listen, speak, talk or read by turns. Every Thai word is drawn as its **melody**, one shape and color for each of the five
tones, and you can see your own voice drawn over it.

What it teaches is what people say every day, in both languages: "What does your brother do?", not "What does your sibling do for work?"

Open it at **[jmayo-dev.com/Thai-Lab](https://jmayo-dev.com/Thai-Lab/)**. How it teaches rests on published research, listed
[below](#the-research-behind-it) with links. Created by Jonathan Philip Mayo.

![The first page on a computer: today's session with four steps, the week, and how well each word is remembered](docs/screenshots/today.png)

| Every word has a melody | A hint, then a second try | See your own voice | One long story |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/word.png" width="200" alt="The word khâao, rice, with its falling tone drawn as a line, buttons to hear it, and a note on how it is used"> | <img src="docs/screenshots/second-try.png" width="200" alt="A wrong answer: the app says what the picked word means and asks to try again"> | <img src="docs/screenshots/voice-studio.png" width="200" alt="The voice studio: a recorded voice drawn as a white line over the orange line of the falling tone"> | <img src="docs/screenshots/story.png" width="200" alt="The list of episodes of The orange cat"> |
| **Conversations** | **Spoken missions** | **The Thai alphabet** | **English, taught in Thai** |
| <img src="docs/screenshots/conversation.png" width="200" alt="A conversation to listen to and then act out, with a note on greeting politely"> | <img src="docs/screenshots/missions.png" width="200" alt="A mission at a fruit stall with three things to get done, such as bargaining the price down"> | <img src="docs/screenshots/alphabet.png" width="200" alt="Thai consonants by class, each with its name and a pencil to practice writing it"> | <img src="docs/screenshots/english-course.png" width="200" alt="The first page of the English course, with everything written in Thai"> |

*Screenshots show sample progress. The recording in the voice studio is a demonstration clip.*

| | Thai, for English speakers | American English, for Thai speakers |
|---|:---:|:---:|
| Lessons on the path, and extra practice | 930 and 930 | 923 and 923 |
| Words | 1,567 | 1,527 |
| Conversations, stories and readings, episodes of the long story | 156, 24, 26 | 156, 24, 26 |
| Recordings | 5,479 | 5,574 |
| Exams and practice for them | A1, A2, B1, B2 | A1, A2, B1, B2 |

Thai Lab is also the **template for a set of language programs**: the engine names no language, and a new one is added as a pack.
[The guide](docs/new-language.md) says how, and the [white paper](docs/white-paper/README.md) explains the design and what has and has
not been shown to work ([中文](docs/white-paper/zh.md), [हिन्दी](docs/white-paper/hi.md), [Español](docs/white-paper/es.md),
[العربية](docs/white-paper/ar.md), [Français](docs/white-paper/fr.md)).

## What is in it

- **Today's session.** One button on the first page runs the day in order: refresh the words about to be forgotten,
  one new lesson, then listening, speaking, conversation and reading by turns. How many steps depends on the daily
  goal. When more words are fading than two rounds can catch, new words wait a day. One session keeps the streak.
- **A lesson path** for each course: from the first hello to B2, each word taught before a sentence uses it. As many
  practice lessons again are folded away as extra. Four levels, aimed at A1,
  A2, B1 and B2, each end with practice for the exam, a checkpoint and a certificate.
- **Practice exams** at A1, A2, B1 and B2 in both courses, all four skills, [described below](#practice-exams).
- **A memory schedule for everything taught** (`js/memory.js`): words, letters, and about 850 whole Thai sentences or 910 English ones. Each
  comes back when the chance of recalling it falls to about 90%, using the open FSRS model. New words are asked for by
  recognition, better-known ones from memory; sentences are built, then built by ear, then typed or said aloud.
- **Everyday language.** Sentences are what a person would say in that situation, with the translation a speaker of the other language
  would use there: "I'm", "my mom", "little brother". Where the languages differ, a note says so: น้อง is a younger brother *or* a younger
  sister. Formal language is taught where it belongs, in letters, essays and signs.
- **A second try.** A first wrong answer gets a hint, not the answer: which word was picked, how much of the sentence is
  right, or the first letters. Checkpoints and ear training mark at once.
- **A story series** (`js/tales.js`, `js/data/series.js`): "The orange cat", 26 episodes in words the course has taught.
  Listen without text, answer three questions, read along, then **tell it yourself** in 60, 45 and 30 seconds; the app
  measures how long you spoke and your longest pause.
- **Spoken missions** with the AI tutor (`js/data/missions.js`): ten situations with three things to get done out loud.
- **A check-up** (`js/checkup.js`) at the start, after 30 and after 90 days: words known, listening, writing from memory.
- **A speed round**: one minute with words already known.
- **A voice on every device**: a recording of every word and sentence (`audio/th/`, `audio/en/`), women and men, with four
  voices each for ear training. Saving a course for offline use takes about 55 MB.
- **The melody line** (`js/tones.js`). Every Thai word is drawn as its tune, one shape and color for each tone.
- **Word stress** for the English course: every longer word shows which syllable is strong, and the ear training asks.
- **Voice studio.** Say a word and see your own pitch drawn over the target. Recordings never leave the device.
- **Listening**: a whole conversation with no text, then questions, then what was said.
- **Conversations** to act out, harder each time: pick your lines, build them, then say or type them;
  **hands-free listening**; a **phrasebook** with a full-screen view
  to show someone; a **word list** with search, strength, example sentences and the reason for each tone.
- **Answers that teach.** After the second try, a wrong choice shows what that word means, beside the right one, with both to hear.
- **Reading room** with tap-a-word meanings and read-along sound. **Alphabet area** with letter lessons and tone rules.
- **Writing on the screen** with a stylus or a finger, so nobody needs a printer, and **writing sheets and sound drills**, for both
  alphabets: [described below](#writing-sheets-and-sound-drills).
- **Find my level**, a three-minute check that lets people skip ahead. **Progress** page. Works offline once opened,
  and can be installed like an app (`sw.js`, `manifest.webmanifest`).
- **An app on an iPhone** without the App Store: open the site in Safari, Share, Add to Home Screen, Open as Web App on.
  `js/device.js` holds what is different there. The app keeps its own progress, apart from Safari's: sign in inside it,
  then "Save for offline". It updates itself; "Get the latest version" on the Me tab does so at once. Known iPhone bugs it
  works around: no sound after reopening (WebKit 291892, 295518) and a microphone that reports nothing (321436).
- **AI tab** (signed-in users): spoken missions, free chat, writing correction, fresh drills, and "Why?" on answers.
- Unfinished lessons are kept and synced (`js/resume.js`); streak freezes; a daily reminder as a calendar file.

## Writing, sheets and sound drills

| Writing on the screen | A sheet to print or fill in | What the mouth does |
|:---:|:---:|:---:|
| <img src="docs/screenshots/write.png" width="200" alt="The letter ก written with a stylus from memory, with the model behind it and the words Well written"> | <img src="docs/screenshots/sheet.png" width="260" alt="A page: Thai letters with numbered arrows, then dotted, then only a starting dot, then empty lines"> | <img src="docs/screenshots/mouth.png" width="200" alt="A side view of the mouth making the sound of ก, with the steps in words"> |

All of it is on the Alphabet page, for Thai and for English.

**Writing on the screen** (`#/write`), on a phone or a tablet, with a stylus or a finger:

- Letters, vowels, tone marks, numerals, words and the learner's own words. Each comes three times: with arrows, with dots, then from
  memory. One big letter at a time, or a row of six as on paper.
- The app checks where the pen started, which way it went, what is missing, and from memory also which letter was written instead.
- Tests from memory: letters by their names, numbers by ear, and sums. After a mistake the letter is written once more over the dots.
- With a stylus the line follows the pressure, the eraser end or the side button rubs out, and the hand resting on the glass leaves no marks.
- Any of the writing sheets can be filled in on the screen, page by page, and there is blank lined paper that saves as a picture.

**Writing sheets** (`#/sheets`): 18 kinds for Thai and 19 for English, on Letter or A4 paper, in three sizes, for any set of letters, the letters
learned so far, or the ones a learner keeps missing.

- *Learn the letters*: trace with numbered arrows and less help each time; one letter on a page; look, cover, write, check;
  look-alike letters; what comes next; Thai vowel and tone marks.
- *Write words*: words, families of words (English), numbers, sentences, and a learner's own words.
- *Test*: find the letter, match, write from memory, and a dictation that the app reads aloud (a code on the page says which one).
- *Keep*: cards to cut out, a wall chart, a progress list, and lined paper.
- **Workbooks**: everything in one PDF, 102 pages for Thai and 84 for English on Letter paper (98 and 78 on A4).

**Sound drills** (`#/drills`), 14 for each language: say the alphabet, the vowel map, how the mouth makes each sound, spelling
aloud, syllable ladders, five tones (Thai) or voice on and off (English), endings, two letters together, sounds that get mixed up, the puff of
air, short and long, a one-minute rush, tongue twisters, and one with nothing to look at. In all but the listening games you can record yourself and
compare. Where a microphone can measure something, it does: tones, the puff of air in thousandths of a second, length, buzz in
the throat, and the hiss at the end of "rice". Recordings stay on the device.

## Practice exams

| The recording plays twice and can't be stopped | A result for each skill |
|:---:|:---:|
| <img src="docs/screenshots/exam-listening.png" width="260" alt="The A2 listening paper: a clock, a recording playing for the first time, and pictures to choose from"> | <img src="docs/screenshots/exam-result.png" width="260" alt="A statement of results with listening, reading, writing and speaking, each with a mark at 60, the pass"> |

Eight full exams, one for each of four levels in Thai and in American English. Each has the same parts, number of questions,
minutes and pass mark as an accredited exam of its level; every text, question and recording was written for Thai Lab. Each stands on
the path after the section that ends its level, and all of them can be taken at any time from the Practice page.

**What the lessons teach for them.** Each level ends with a section called "Get ready": a short lesson for every paper, with
every kind of task in it, advice, and the answers after each part. Fifteen topics and 31 grammar lessons (10 in Thai, 21 in English) were written for what the
exams asked and the course did not teach. Of all the words in each exam, names left out, the lessons before it now teach:

| | A1 | A2 | B1 | B2 |
|---|:---:|:---:|:---:|:---:|
| Thai, before and now | 86.7%, 98.8% | 92.7%, 98.8% | 96.4%, 98.8% | 93.8%, 98.5% |
| English, before and now | 90.5%, 99.6% | 94.0%, 99.6% | 95.5%, 99.3% | 92.7%, 98.8% |

`tests/covertest.js` measures this and fails if an exam asks for a kind of task that was not practiced, or if a practice text gives
away an exam text. Knowing the words of these exams is not the same as knowing all the words of a level: the course teaches about
1,550, and a B2 learner usually knows several thousand.

| Level | Modeled on | Papers |
|---|---|---|
| A1 | [LanguageCert International ESOL A1](https://languagecert.org/en/language-exams/english/languagecert-international-esol/a1-preliminary-2275) | Listening 20 min, 26 questions. Reading and writing 80 min, 26 questions and 2 tasks. Speaking 6 min, 4 parts |
| A2 | [Cambridge A2 Key](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/) | Reading and writing 60 min, 30 questions and 2 tasks. Listening 30 min, 25 questions. Speaking 10 min, 2 parts |
| B1 | [Cambridge B1 Preliminary](https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/) | Reading 45 min, 32 questions. Writing 45 min, 2 tasks. Listening 30 min, 25 questions. Speaking 12 min, 4 parts |
| B2 | [Cambridge B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/) | Reading and use of language 75 min, 52 questions. Writing 80 min, 2 tasks. Listening 40 min, 30 questions. Speaking 14 min, 4 parts |

**What is not like the real thing.** These are practice exams. They are not accredited, have no connection with the exam boards, and
have not been tried out on groups of candidates, so a pass here is a sign and not a promise. Listening and reading are marked by the
app. Writing is marked by the learner against the criteria, or by the AI for those signed in. Speaking has no human examiner or
partner: the learner listens back and marks it. Thailand's own test, [CU-TFL](https://www.sti.chula.ac.th/operation-service/thai-test/thai-test-for-non-native/cu-tfl-en),
is a single test for all levels, so the Thai exams borrow the European one-level format, and two B2 parts on word
building and rewriting are made for how Thai works.

## The research behind it

| What the research found | What Thai Lab does with it |
|---|---|
| Spacing practice out has a medium-to-large effect on language learning, and longer gaps win when the test comes later [1] | Words, letters and 850 to 910 sentences per course come back on a schedule |
| When to review can be worked out from how people really forget: a model built on 220 million review records [2] | The FSRS model, which grew out of that work, brings a word back at about a 90% chance of recall |
| The more often a new word is met, the better it is learned; the link is moderate [3] | Extra sentences and a 26-episode story written around the words that would otherwise come up once |
| A course should balance listening and reading, speaking and writing, study of the language, and fluency [4] | A daily session that takes turns between all four |
| Prompting learners to repair a mistake themselves worked better in classrooms than supplying the right form [5] | A first wrong answer gets a hint and a second try, not the answer |
| Repeating a talk in less and less time makes it more fluent [6], and those who repeated the same talk kept the gain weeks later [7] | Tell each episode yourself in 60, 45, then 30 seconds |
| Talking with a computer helps speaking, most of all when there is a goal to reach and voice is combined with text [8] | Missions with three things to get done, said out loud |
| Training the ear on several voices works, for tones as much as for vowels, and most of the gain lasts [9]; several voices help a little more than one with speakers never heard before [10] | Tone and sound training in four voices |
| Seeing your own pitch beside a model: one study of 44 beginners found clear gains [11], a small one of 16 found none [12] | The voice studio offers it beside listening, never as a grade |
| Speaking along with a recording can help fluency and rhythm; for single sounds the evidence is unclear [13] | "Say it along" on every word, and hands-free listening that leaves time to answer |
| Numbered arrows, then covering the letter and writing it from memory, helped beginning writers more than either alone [15] | Every sheet starts with arrows and ends with an empty line; "Look, cover, write, check" |
| Adults learned the letters of a new script faster by writing them by hand than by typing or looking [16] | Sheets to print, and a writing page that follows the pen |
| Seeing many different shapes of a symbol helps children recognize it [17] | "Find the letter" shows each one in several typefaces |
| In Duolingo's own experiment, asking for one lesson a day instead of the full daily goal kept more people learning [14] | One session keeps the streak |

**How far this goes.** Most of these studies are about learners of English, or of Mandarin tones, often in classrooms. They
give the direction, not exact numbers, and nobody has yet measured how much people learn with Thai Lab itself. Its four
Thai voices are also one computer voice changed four ways, not the real speakers that the voice studies used.

### References

1. Kim, S. K., & Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. *Language Learning, 72*(1), 269–319. Free to read as part of [Kim's thesis](https://ir.lib.uwo.ca/etd/8600/).
2. Ye, J., Su, J., & Cao, Y. (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *Proceedings of the 28th ACM SIGKDD Conference*, 4381–4390. [doi.org/10.1145/3534678.3539081](https://doi.org/10.1145/3534678.3539081). The model itself: [Open Spaced Repetition](https://github.com/open-spaced-repetition).
3. Uchihara, T., Webb, S., & Yanagisawa, A. (2019). The effects of repetition on incidental vocabulary learning: A meta-analysis of correlational studies. *Language Learning, 69*(3), 559–599. [doi.org/10.1111/lang.12343](https://doi.org/10.1111/lang.12343)
4. Nation, P. (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1), 2–13. [doi.org/10.2167/illt039.0](https://doi.org/10.2167/illt039.0)
5. Lyster, R., & Saito, K. (2010). Oral feedback in classroom SLA: A meta-analysis. *Studies in Second Language Acquisition, 32*(2), 265–302. [doi.org/10.1017/S0272263109990520](https://doi.org/10.1017/S0272263109990520)
6. Nation, P. (1989). Improving speaking fluency. *System, 17*(3), 377–384.
7. de Jong, N., & Perfetti, C. A. (2011). Fluency training in the ESL classroom: An experimental study of fluency development and proceduralization. *Language Learning, 61*(2), 533–568. [doi.org/10.1111/j.1467-9922.2010.00620.x](https://doi.org/10.1111/j.1467-9922.2010.00620.x)
8. Hou, Z., & Min, S. (2025). Dialogue-based computer-assisted language learning systems for second language speaking development: A three-level meta-analysis. *ReCALL*. [doi.org/10.1017/S0958344025100268](https://doi.org/10.1017/S0958344025100268)
9. Uchihara, T., Karas, M., & Thomson, R. I. (2025). High variability phonetic training (HVPT): A meta-analysis of L2 perceptual training studies. *Studies in Second Language Acquisition*. [doi.org/10.1017/S0272263125100879](https://doi.org/10.1017/S0272263125100879)
10. Zhang, X., Cheng, B., & Zhang, Y. (2021). The role of talker variability in nonnative phonetic learning: A systematic review and meta-analysis. *Journal of Speech, Language, and Hearing Research, 64*(12), 4802–4825. [doi.org/10.1044/2021_JSLHR-21-00181](https://doi.org/10.1044/2021_JSLHR-21-00181)
11. Chen, M. (2024). Computer-aided feedback on the pronunciation of Mandarin Chinese tones: Using Praat to promote multimedia foreign language learning. *Computer Assisted Language Learning, 37*(3), 363–388. [doi.org/10.1080/09588221.2022.2037652](https://doi.org/10.1080/09588221.2022.2037652)
12. Cheng, C. (2017). *Can visual feedback improve English speakers' Mandarin tone production?* Boston University. [open.bu.edu](https://open.bu.edu/items/abd739eb-7dd7-420d-bb61-48d7e7e8e003)
13. Whitworth, B. N. (2024). *Shadowing for pronunciation: A systematic review* (44 studies) [Master's dissertation, University of Oxford]. [ora.ox.ac.uk](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
14. Yu, A. (2020, November 19). *Improving the streak*. Duolingo Blog. [blog.duolingo.com](https://blog.duolingo.com/improving-the-streak). A company's report on its own app, not a reviewed study.
15. Berninger, V. W., Vaughan, K. B., Abbott, R. D., Abbott, S. P., Rogan, L. W., Brooks, A., Reed, E., & Graham, S. (1997). Treatment of handwriting problems in beginning writers: Transfer from handwriting to composition. *Journal of Educational Psychology, 89*(4), 652–666. [doi.org/10.1037/0022-0663.89.4.652](https://doi.org/10.1037/0022-0663.89.4.652)
16. Wiley, R. W., & Rapp, B. (2021). The effects of handwriting experience on literacy learning. *Psychological Science, 32*(7), 1086–1103. [doi.org/10.1177/0956797621993111](https://doi.org/10.1177/0956797621993111)
17. Li, J. X., & James, K. H. (2016). Handwriting generates variable visual output to facilitate symbol learning. *Journal of Experimental Psychology: General, 145*(3), 298–313. [doi.org/10.1037/xge0000134](https://doi.org/10.1037/xge0000134)

The questions the design set out to answer are in [docs/design-brief.md](docs/design-brief.md).

# For developers

Plain HTML, CSS and JavaScript, no build step, hosted on GitHub Pages, sharing the Linux Lab account. A sister to Latin Lab.

## Run it

    npm start          # then open http://localhost:8080
    npm test

Use port 8080: it is the only localhost origin the account server accepts.

`npm test` runs 24 files. The ones that matter most day to day:

| Test | Fails when |
|---|---|
| `pathtest`, `seriestest` | a word is used before it is taught, or is not in the dictionary |
| `tonetest` | the romanized tones do not match the Thai spelling |
| `keeptest` | a word, letter or sentence loses the name that learners' progress is stored under |
| `ustest` | a British form slips in, or something is spoken that nobody says |
| `voicetest` | a text has no recording, or a recording has no text |
| `examtest`, `covertest` | an exam question cannot be answered, or asks for what was not taught |
| `langtest` | the engine names a language, or a pack is incomplete |
| `browsertest` | in a real Chrome, a page is blank, too wide, throws an error, or has text too faint to read |

`browsertest` uses the Chrome or Edge on your computer and Node 22 or newer, and takes about six minutes. Without them it says "skipped";
on GitHub it must run. To run it alone: `node tests/browsertest.js`.

After adding content, run `node tests/keeptest.js --save` and commit `tests/kept.txt` with it.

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
an adult woman's (215 Hz). After adding Thai text, make the missing clips (needs Python and ffmpeg):

    pip install pythaitts onnxruntime pyworld scipy numpy
    python tools/voice/make_voice.py

Only missing recordings are made; `tests/voicetest.js` names what is missing or left over.

The English clips are Kokoro-82M (Apache 2.0) with four American voices; `tools/voice/make_voice_en.py` explains how
to make them. Word stress comes from the CMU Pronouncing Dictionary (`tools/voice/make_stress.py`).

**Clearness.** Every clip of both languages goes through `tools/voice/clear.py`: the range between 2 and 8 kHz, where consonants are told
apart, is brought up, soft consonants are raised toward the vowels, and hiss goes down; in the Thai clips the breath before a word is cut
off. Share of the text a speech recognizer got right with noise as loud as the voice, before and after: Thai woman 73 and 90%, Thai
man 66 and 86%, American woman 73 and 92%, American man 63 and 80%.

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

The practice exams are `js/data/exam-a1.js` to `exam-b2.js`, both languages side by side; the top of `js/exams.js` explains the
lines. That file reads and marks them, `js/exam.js` shows them, and `tests/examtest.js` checks that each keeps the parts of the real
exam and that every question can be answered. The practice for them is `js/data/train-a1.js` to `train-b2.js`, in the same format;
`tests/covertest.js` checks that lessons and practice cover each exam. A paper being taken stays in the browser; only the best points for each skill are synced.

**Write what people say, not what the words add up to.** Each sentence must be one a person would really say in that situation, in both
languages, and the translation is what they would say there, not a word-for-word copy. In English: "I'm", not "I am"; "my mom", not "Mother";
"What does your brother do?", never "sibling". Thai's น้อง does not say brother or sister, so the English picks one. Full forms stay in the
lesson about *am, is, are*, and in formal letters and essays, where they belong. `tests/ustest.js` fails when a stiff form
is spoken anywhere in the course; the list of them is `tools/everyday.js`.

**Reword freely, rename never.** Progress is stored under a word's Thai spelling, or a sentence's place in its list. A sentence can be
rewritten where it stands; a new one goes at the end of its list, and none is taken out. Only the alphabet's reading words carry their meaning in the name: keep the
first one behind the new, as in `dad;father`. `tests/keeptest.js` checks all of it. After rewording, make the recordings again (see [The voices](#the-voices)).

## Letters, sheets and drills

`js/data/strokes.js` holds the path of the pen for every letter. `tools/letters/make_strokes.py` makes it: the Thai letters are the middle
lines of IBM Plex Sans Thai Looped, with the order and direction of the strokes written by hand; the English ones are drawn in
`english_letters.py`. `js/hand.js` puts letters and marks together and checks a learner's strokes, `js/sheets.js` draws the pages,
`js/sheetviews.js` shows them, `js/pad.js` is the surface for stylus and finger, `js/writeviews.js` the pages for writing on the screen, and `js/data/sheets.js` says which letters and words go on them. After a change to any of these, make the
workbooks again with `python tools/letters/make_workbooks.py`.

The drills are `js/data/drills.js` (what is said), `js/drills.js` (the pages), `js/phones.js` (what is measured) and `js/mouth.js` (the drawings
of the mouth). `tests/phonetest.js` runs the measurements over the course's own clips; they are right for 102 of 104.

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

**So does everyday language from the tutor**, which was told to speak as people do on 26 December 2026.

**And the marking of exam writing.** Until then the AI button says it can't, and learners mark their own text.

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
- **Listening questions and other new texts** (`js/data/listenq.js`, `bank7.js`, `bank8.js` to `bank10.js`, `grammar3.js`, `extra.js`, `series.js`) need the native-speaker review too.
- **The practice exams and the practice for them** (`js/data/exam-*.js`, `train-*.js`) need it most of all: their answers have to be beyond doubt.
- **The letters' strokes, the sheets and the drills** (`js/data/strokes.js`, `sheets.js`, `drills.js`, `js/i18n5.js`, `i18n6.js`) have not been checked by a teacher of
  Thai. The usual rule is followed: start at the head; ก and ธ have none and start at the bottom left and on the left side.
- **Reading handwriting is an estimate too.** With computer-made shaky handwriting, 93 to 100% of right letters were accepted and fewer than
  1 in 150 wrong ones. It was tried with a simulated stylus in Chrome, not with a real Apple Pencil or S Pen.
- **What the drills measure is an estimate**, tried on the course's clips through a pretend microphone and not on people. A noisy room or a poor
  microphone will make it wrong more often.
- **`index.html` has a content policy** that names every server the page may contact. A new one must be added there.
- **The voice studio estimates.** It hears the right tone in 96% of the course's own clips when it knows the speaker's
  usual pitch; real rooms and real learners will do less well. It judges tone, not consonants or vowels.
- **No native Thai speaker has reviewed the Thai.** All of it was read once more on 26 December 2026 for whether people really talk like that,
  and stiff lines were rewritten, but only a native speaker can say so for certain. The tests cannot judge meaning or naturalness.
- **The B2 level is a start, not a full level**: eight topics and nine to eleven grammar lessons, built around what the B2 exam asks.
- **Much of the newer content was written for this app** and needs the same native-speaker check,
  especially the Thai spellings of English sounds.

## Security

The code was reviewed on 24 and 26 December 2026, by the project itself and not by an outside firm. What was found in Thai
Lab has been fixed, and `tests/fixtest.js` and `tests/workertest.js` keep it so. The last fix, to the AI's daily limit per person, takes effect
when the worker is deployed. To report a problem, open an issue without the details and ask for a private way to send them.
