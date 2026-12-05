# Hero Academy

A superhero quiz game for primary school. Each player picks their own board and grade:

- 🇮🇳 **CBSE · Class 4** (NCERT books): Science, Maths, English, Hindi, Tamil, in `cbse/g4/`
- 🇸🇬 **Cambridge Primary · Grade 3** (Stage 3 books): Science, Maths, English, Global Perspectives, Tamil, in `cambridge/g3/`

Players join online with a class code, their name and a 4-digit PIN, or play offline on one device. Progress is kept separately for each board and grade, so switching never loses stars. XP and streaks are shared. There are seven worlds (themes) to choose from.

To add a board or grade, put its `<subject>.json` files in a new folder and add an entry to `CURRICULA` in `index.html`.

The Cambridge question banks are written in `content-src/*.src.js` and built into `cambridge/g3/*.json` with `node content-src/build-content.js`.

## Testing

Two kinds of tests, no packages to install (Node 21 or newer):

```
npm test                 # all Node tests (about 1 second)
npm run test:cambridge   # only the Cambridge Grade 3 quiz
```

- `tests/content.test.js` checks every question bank of every board and grade: ids unique, answers in range, options different, every chapter has enough questions for a 10-question quiz.
- `tests/cambridge-g3.test.js` runs all of the Cambridge Grade 3 questions through the app's own quiz code (pick, shuffle, mark, stars).
- `tests/logic.test.js` unit-tests the app's functions (typed-answer marking, stars, read-aloud text, merging progress) straight from `index.html`.
- `tests/static.test.js` checks the page itself: scripts parse, only the game's own Supabase project and publishable key, no franchise names, the parent PIN guard, save on log out and close.

**Browser tests:** serve the folder (any static server) and open `tests/e2e.html`, then press *Run all tests*
(or open `tests/e2e.html#run`). It plays the real app in a frame: makes an offline test player, plays full
Cambridge Grade 3 and CBSE Class 4 quizzes, switches worlds and boards, reloads, logs out and back in, and
checks the parent PIN and reset. It puts this browser's saved players back exactly as they were afterwards.
It also works on the live site: https://karthitv89.github.io/cambridge-hero-academy/tests/e2e.html

## Install as an app

Hero Academy is an installable web app: `manifest.webmanifest`, `icons/` and `sw.js`.
- **Android / Chrome / Edge:** tap "📲 Install app" on the login screen or the Parents page, or use the browser menu, then "Install app".
- **iPhone / iPad (Safari):** tap Share, then "Add to Home Screen".

The installed app opens full screen and works offline. Offline players can play anywhere; online players need internet to save to their class.
`sw.js` loads files from the network first and uses the saved copy only when there's no internet, so updates arrive straight away.
To redraw the icons, run `node tools/make-icons.js`.
