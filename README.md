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

## Owner analytics (private)

The game sends usage events to the `log_events` function in the game's Supabase project: app opened, log in and out, notes read, quizzes with score, time and missed question ids, world and board changes, shares, installs and errors.
- Events are batched, kept on the device while offline, and sent when the page closes.
- Offline players are counted by a random device number only. Names, PINs and typed answers are never sent.
- Browser test runs and any device marked "Don't count this device" are not counted.

`admin.html` is the owner's dashboard. Nothing in the game links to it. All its data comes from `admin_stats` and `admin_export`, which check an admin key stored only as a bcrypt hash in `app_settings` (`admin_key_hash`).
- Only two registered devices can open it. Each device keeps a long random secret, and the database stores only its hash in `admin_devices`. With two devices registered, a third device is refused even with the right key. To replace a device, delete its row from `admin_devices`.
- 10 wrong keys in 15 minutes lock the dashboard for 15 minutes.
- Events older than 200 days (about 6 months) are deleted, so the free 500 MB database doesn't fill.
- To set a new key: `update app_settings set value = crypt('<new key>', gen_salt('bf')) where key = 'admin_key_hash'`.

## Security and privacy

- **Database:** the tables can't be read or written directly. The page calls only functions that check a login token, a PIN or a key. Login tokens expire after 180 days.
- **Logins:** an unknown name and a wrong PIN get the same answer, so nobody can test who is in a class. After 5 wrong PINs a player is locked for 15 minutes, and the lock doubles each time up to 4 hours. One network (a whole school shares one) is blocked for an hour only after 300 wrong PINs in an hour, or 60 within one class. A class accepts up to 60 new players an hour.
- **Privacy:** on the class leaderboard each child sees their own name and only the first letter of classmates' names. A shared score never includes the child's name. The weekly summary can only be shared from the PIN-locked Parents page.
- **Page:** a Content Security Policy lets the page talk only to this site, Google Fonts and the game's database. The game never runs inside another website's frame, and the address isn't sent to other sites.
- **Secrets:** the only key in the code is Supabase's publishable browser key, which is meant to be public. The creator key and the admin key exist only as bcrypt hashes in the database.
- `tests/security.test.js` checks all of this.

## Staying awake and fast

- Supabase pauses free projects after 7 quiet days. `.github/workflows/keep-alive.yml` calls the `keep_alive` function every Monday and Thursday, so the game keeps working through school holidays. GitHub stops scheduled jobs in a repository with no commits for 60 days; run it by hand from the Actions tab if that ever happens.
- `tests/PERFORMANCE-PLAN.md` is the load-test plan for 100+ players at once.
