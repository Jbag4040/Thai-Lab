**English** | [中文](zh.md) | [हिन्दी](hi.md) | [Español](es.md) | [العربية](ar.md) | [Français](fr.md)

# One engine, many languages: the design of the Thai Lab template

December 26, 2026 · Jonathan Philip Mayo

## Summary

A new language can be added to this template without rewriting the program. The program is split into an engine, which teaches, and a language pack, which holds everything about one language.

The template exists today as [Thai Lab](https://jmayo-dev.com/Thai-Lab/), a free web app with two full courses: Thai for English speakers, and American English for Thai speakers. Each course has more than 920 lessons, about 1,550 words, 156 conversations, over 5,400 recordings and practice exams at levels A1 to B2.

Three points matter to anyone who wants to use it, fund it or build on it:

- **The teaching method travels.** Its main choices rest on 17 published sources, and none of those choices depends on Thai.
- **The engine names no language.** An automatic test proves it by building a small Spanish course from a pack alone.
- **The evidence has a gap.** The software is well tested. How much people learn with it has never been measured, and no native speaker has yet reviewed the Thai.

## The problem

Most of the work in a language program is not specific to one language, yet it is usually rebuilt for each. Review schedules, question types, listening, speaking practice, offline use and saved progress are the same problem in Spanish as in Thai.

What does differ is easy to underestimate. Thai has five tones and its own script. English has word stress and unreliable spelling. A program that hides such differences inside its code can only ever teach the language it was written for.

The template answers with one rule: anything true of only one language belongs in that language’s pack. Improvements to the engine then reach every course, and the people who write a course work on language rather than on software.

## How it teaches

One button starts the day: the app brings back words about to be forgotten, teaches one short lesson, then takes turns between listening, speaking, conversation and reading. Each part follows a research finding.

| Finding | What the engine does |
|---|---|
| Spaced practice has a medium-to-large effect on language learning [1] | Words, letters and whole sentences return on a schedule |
| The right moment to review can be predicted from how people forget [2] | An open memory model brings each item back at about a 90% chance of recall |
| Words met more often are learned better [3] | Extra sentences and a 26-episode story reuse words that would otherwise appear once |
| A course should balance input, output, study and fluency [4] | The daily session rotates through all four |
| Prompting learners to fix their own mistake beats giving the answer [5] | A first wrong answer gets a hint and a second try |
| Repeating a talk in less time builds fluency [6, 7] | Learners retell each episode in 60, 45, then 30 seconds |
| Talking with a computer helps most when there is a goal to reach [8] | Spoken missions with three things to get done |
| Hearing several voices trains the ear, for tones as well as vowels [9, 10] | Sound training in four voices |
| Handwriting speeds up learning a new script [15, 16, 17] | Letters are traced, then written from memory, on screen or paper |
| Asking for one lesson a day keeps more people going [14] | One session keeps the streak |

Two features stand on mixed evidence, so the app offers them without grading them. Seeing your own pitch beside a model helped in one study [11] and not in another [12]. Speaking along with a recording seems to help rhythm, but its effect on single sounds is unclear [13].

The content follows one more rule, a design choice rather than a research finding: teach what people say. “What does your brother do?” is in the course. “What does your sibling do for work?” is rejected by an automatic check.

## How it is built

The engine asks a pack for words, sentences and rules, and builds the course from them. A quarter of the program’s code is engine. About two thirds is language content, and the rest is pictures and tools made for Thailand.

![A new language adds a pack; the engine stays the same](images/en-design.png)

What a pack does not contain, the app does not show. A language without tones has no tone training, and a course without exams has no exam page.

The technology is deliberately plain: HTML, CSS and JavaScript with no framework and no added packages. It runs in any modern browser, can be hosted for free, installs on phones and computers without an app store, and works offline once a course is saved. Two parts need a server: signing in to sync progress, and the optional AI tutor.

## Making a new language

A course is usable long before it is complete. Four parts are needed at the start; the rest can follow, and the app simply leaves out what a pack does not have yet.

| Part of a pack | What it holds | When |
|---|---|---|
| Language file | Letters, how answers are compared, the order of lessons | At the start |
| Words and themes | Words with meaning and reading, sentences, two conversations per theme | At the start |
| Goals | What each section lets a learner do (“I can…”) | At the start |
| Interface texts | Every button and message in the learner’s language | At the start |
| Recordings | One for each word and sentence; until then the device’s own voice speaks | Later |
| Grammar, notes, stories, reading | Short lessons, usage notes, longer texts | Later |
| Writing and sound drills | The path of the pen for each letter, sounds to practice | Later |
| Exams and practice for them | Modeled on the language’s own accredited exam | Last |

The steps, in order:

1.  Copy the pack of the nearer language: English for Latin letters, Thai for a language with its own script or tones.
2.  Write three themes: hello, people and food.
3.  Run the checker, which lists in plain words what is missing.
4.  Have a native speaker correct those three themes before writing any more. A mistake found here is not repeated in dozens of later themes.
5.  Write the rest of the first level, commonest words first, and publish it.
6.  Add recordings, grammar, reading and further levels. Exams come last.

A first level is about 18 themes and 500 words, and is worth publishing by itself. A course the size of Thai Lab’s has 79 themes, about 1,550 words, 2,200 sentences and 156 conversations.

A finished pack can be published in two ways. Inside the existing program, it shares one engine and one address. As a program of its own, it gets its own name and look, but engine improvements must be copied across. The first way runs today with two courses; nobody has tried the second yet.

## How quality is kept

Every change must pass 24 automatic test files before it reaches the website. They protect a course in ways that proofreading cannot.

| The tests stop a release when | Why it matters |
|---|---|
| A word is used before a lesson teaches it | Beginners are never asked for something they have not met |
| A word or sentence loses the name its progress is stored under | Rewording a course does not erase anyone’s progress |
| A text has no recording, or a recording has no text | Nothing is silent, and nothing says the wrong thing |
| A line of English is spoken that nobody would say (each new language gets its own list) | The course stays natural as it grows |
| An exam asks for a kind of task the lessons never practiced | Exams test what was taught |
| The engine names a language | The template stays a template |
| A page is blank, too wide, or has text too faint to read in a real browser | Learners can actually use what was built |

The last test was added after a full test of the program on December 26, 2026. Automatic play had answered every question in every lesson correctly, yet the exams were showing dark text on a dark background. The buttons worked, so tests that only pressed buttons saw nothing wrong. New languages now start with that protection.

## What has been measured

The course content was measured against its own exams, and lessons were written for what was missing. That added 15 topics and 31 grammar lessons.

![Chart: lessons now teach at least 98.5% of the words in every exam](images/en-exam-words.png)

Other results from December 2026:

- **Lessons work.** A script played 3,706 lessons in a real browser, both courses and practice included. All 38,134 correct answers were accepted.
- **Recordings can be understood in noise.** With noise as loud as the voice, a speech recognizer got 80 to 92% of the text right, depending on the voice. Before the recordings were cleaned up it was 63 to 73%.
- **Thai tones are clear.** A pitch test heard 511 of 519 recorded tones as intended.
- **Exams keep the shape of real ones.** They have the same parts, question counts, times and pass marks as [LanguageCert A1](https://languagecert.org/en/language-exams/english/languagecert-international-esol/a1-preliminary-2275) and Cambridge [A2 Key](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/), [B1 Preliminary](https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/format/) and [B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/), with original texts. They are practice exams: not accredited, and not connected with those boards.

## Limits

The software is ahead of the evidence, and a reader should weigh these points before relying on it.

- **Learning has not been measured.** The studies cited give a direction. Most are about learners of English or of Mandarin tones, often in classrooms, and none tested this program.
- **No native speaker has reviewed the Thai.** It was checked against dictionaries, spelling rules and pronunciation data. That finds errors, not awkward sentences.
- **The voices are made by computer.** The four Thai voices are one voice changed four ways, so they offer less variety than the real speakers in the studies.
- **The course is smaller than its level names.** It teaches about 1,550 words; a B2 learner usually knows several thousand. Passing a practice exam here is a sign, not a proof.
- **Real devices are the least tested part.** Automatic tests ran in Chrome only, not in Safari or on real phones.
- **Some parts still know only Thai and English:** the exam reader, the AI tutor’s instructions, the background pictures and the voice tools. Each needs work for a third language.

## What comes next

Four steps would turn a working template into a proven one, in this order:

1.  **Have a native speaker review the Thai course,** sentences first and then voices. The app has a page for this that saves the results as a spreadsheet.
2.  **Build one small third language:** three themes, reviewed by a native speaker. This shows how long a theme really takes, which nobody knows yet.
3.  **Measure learning.** The app already offers the same check-up at the start, after 30 days and after 90 days. A group of volunteers who take all three would give the first real figures.
4.  **Record human voices** for the commonest words. Two or three speakers, women and men, are worth more than one speaker with more words.

## References

1.  Kim & Webb (2022). The effects of spaced practice on second language learning. *Language Learning, 72*(1). [Thesis version](https://ir.lib.uwo.ca/etd/8600/)
2.  Ye, Su & Cao (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. *ACM SIGKDD*. [Link](https://doi.org/10.1145/3534678.3539081)
3.  Uchihara, Webb & Yanagisawa (2019). The effects of repetition on incidental vocabulary learning. *Language Learning, 69*(3). [Link](https://doi.org/10.1111/lang.12343)
4.  Nation (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1). [Link](https://doi.org/10.2167/illt039.0)
5.  Lyster & Saito (2010). Oral feedback in classroom SLA. *Studies in Second Language Acquisition, 32*(2). [Link](https://doi.org/10.1017/S0272263109990520)
6.  Nation (1989). Improving speaking fluency. *System, 17*(3).
7.  de Jong & Perfetti (2011). Fluency training in the ESL classroom. *Language Learning, 61*(2). [Link](https://doi.org/10.1111/j.1467-9922.2010.00620.x)
8.  Hou & Min (2025). Dialogue-based computer-assisted language learning systems for second language speaking development. *ReCALL*. [Link](https://doi.org/10.1017/S0958344025100268)
9.  Uchihara, Karas & Thomson (2025). High variability phonetic training (HVPT). *Studies in Second Language Acquisition*. [Link](https://doi.org/10.1017/S0272263125100879)
10. Zhang, Cheng & Zhang (2021). The role of talker variability in nonnative phonetic learning. *Journal of Speech, Language, and Hearing Research, 64*(12). [Link](https://doi.org/10.1044/2021_JSLHR-21-00181)
11. Chen (2024). Computer-aided feedback on the pronunciation of Mandarin Chinese tones. *Computer Assisted Language Learning, 37*(3). [Link](https://doi.org/10.1080/09588221.2022.2037652)
12. Cheng (2017). Can visual feedback improve English speakers’ Mandarin tone production? Boston University. [Link](https://open.bu.edu/items/abd739eb-7dd7-420d-bb61-48d7e7e8e003)
13. Whitworth (2024). Shadowing for pronunciation: A systematic review. Master’s dissertation, University of Oxford. [Link](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
14. Yu (2020). Improving the streak. Duolingo’s report on its own app, not a reviewed study. [Link](https://blog.duolingo.com/improving-the-streak)
15. Berninger et al. (1997). Treatment of handwriting problems in beginning writers. *Journal of Educational Psychology, 89*(4). [Link](https://doi.org/10.1037/0022-0663.89.4.652)
16. Wiley & Rapp (2021). The effects of handwriting experience on literacy learning. *Psychological Science, 32*(7). [Link](https://doi.org/10.1177/0956797621993111)
17. Li & James (2016). Handwriting generates variable visual output to facilitate symbol learning. *Journal of Experimental Psychology: General, 145*(3). [Link](https://doi.org/10.1037/xge0000134)
