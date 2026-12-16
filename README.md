# Hero Academy

A superhero quiz game for primary school. Each player picks their own board and grade:

- 🇮🇳 **CBSE · Class 4** (NCERT books): Science, Maths, English, Hindi, Tamil, in `cbse/g4/`
- 🇮🇳 **CBSE · Class 5** (NCERT books): EVS, Maths, English, Hindi, Tamil, in `cbse/g5/`
- 🇮🇳 **CBSE · Class 6** (new NCERT books): Science, Maths, English, Social Science, Hindi, Tamil, in `cbse/g6/`
- 🇸🇬 **Cambridge Primary · Grade 3** (Stage 3 books): Science, Maths, English, Global Perspectives, Tamil, in `cambridge/g3/`
- 🇸🇬 **Cambridge Primary · Grade 4** (Stage 4 topics): Science, Maths, English, Global Perspectives, Tamil, in `cambridge/g4/`

Anyone can register with their full name, a username and a password, and log in with the username and password from any device. A class code is optional: it adds the player to a class leaderboard, and can be added later on the Parents page. Players from before usernames log in once the old way (class code, name and PIN) and then pick a username and password. Players can also play offline on one device.

Besides chapter quizzes and villain battles there is **Fix my mistakes** (questions answered wrong come back until they are right twice, 2 days apart) and a **Daily challenge** (5 questions from chapters already played, +20 XP once a day). After any answer a child can tap **This looks wrong** to report the question; reports show on the admin dashboard with no names. Progress is kept separately for each board and grade, so switching never loses stars. XP and streaks are shared. There are seven worlds (themes) to choose from.

To add a board or grade, put its `<subject>.json` files in a new folder and add an entry to `CURRICULA` in `index.html`.

### Questions are not public

The files in `cbse/g4/` and `cambridge/g3/` are **summaries only**: units, chapter titles, how many questions and Power Cards each chapter has, and a version hash. The questions and Power Cards are in the game's Supabase (`content_chapters`), and the full banks, their sources and their tools are in the private repo **karthitv89/hero-academy-content**.

- When a player opens a chapter, the app fetches it with `get_chapter`, which answers only with a login token or a real class code (offline players type the class code once). It allows 30 new chapters a day and 120 fetches an hour per player, and 400 an hour per network, and logs every fetch.
- The chapter is then kept on the device (IndexedDB, `bank:<board>`), so it opens at once next time and works offline. When a chapter changes, its version hash changes and devices fetch it again.
- Every chapter has at least 40 questions, so a 10-question quiz is 4 different sets.
- To add or change questions, use the private repo (see its README). Its `tools/publish.js` uploads the chapters and rewrites the summaries here.

## Testing

Two kinds of tests, no packages to install (Node 21 or newer):

```
npm test                 # all Node tests (about 1 second)
```

- `tests/banks.test.js` checks the summaries: no questions, answers or Power Cards in any public file, a version and 40+ questions per chapter, and chapters fetched only through `get_chapter`.
- The question banks themselves are tested in the private content repo (every question, and every Cambridge question run through the app's own quiz code).
- `tests/logic.test.js` unit-tests the app's functions (typed-answer marking, stars, read-aloud text, merging progress) straight from `index.html`.
- `tests/static.test.js` checks the page itself: scripts parse, only the game's own Supabase project and publishable key, no franchise names, the parent PIN guard, save on log out and close.

**Browser tests:** serve the folder (any static server) and open `tests/e2e.html`, then press *Run all tests*
(or open `tests/e2e.html#run`). Add your class code to the address, for example `tests/e2e.html?code=YOURCODE#run` (it's never saved in a file). It plays the real app in a frame: makes an offline test player, plays full
Cambridge Grade 3 and CBSE Class 4 quizzes, switches worlds and boards, reloads, logs out and back in, and
checks the parent PIN and reset. It puts this browser's saved players back exactly as they were afterwards.
It also works on the live site: https://karthitv89.github.io/cambridge-hero-academy/tests/e2e.html

## Install as an app

Hero Academy is an installable web app: `manifest.webmanifest`, `icons/` and `sw.js`.
- **Android / Chrome / Edge:** tap "📲 Install app" on the login screen or the Parents page, or use the browser menu, then "Install app".
- **iPhone / iPad (Safari):** tap Share, then "Add to Home Screen".

The installed app opens full screen and works offline. Each chapter needs the internet the first time it is opened; after that it plays offline. Online players also need internet to save to their class.
`sw.js` loads files from the network first and uses the saved copy only when there's no internet, so updates arrive straight away.
To redraw the icons, run `node tools/make-icons.js`.

## Owner analytics (private)

The game sends usage events to the `log_events` function in the game's Supabase project: app opened, log in and out, notes read, quizzes with score, time and missed question ids, world and board changes, shares, installs and errors.
- Events are batched, kept on the device while offline, and sent when the page closes.
- Offline players are counted by a random device number only. Names, PINs and typed answers are never sent.
- Browser test runs and any device marked "Don't count this device" are not counted.

`admin.html` is the owner's dashboard. Nothing in the game links to it. All its data comes from `admin_stats`, `admin_export` and `admin_question_text` (question text for the most-missed table), which check an admin key stored only as a bcrypt hash in `app_settings` (`admin_key_hash`).
- Only two registered devices can open it. Each device keeps a long random secret, and the database stores only its hash in `admin_devices`. With two devices registered, a third device is refused even with the right key. To replace a device, delete its row from `admin_devices`.
- 10 wrong keys in 15 minutes lock the dashboard for 15 minutes.
- Events older than 200 days (about 6 months) are deleted, so the free 500 MB database doesn't fill.
- To set a new key: `update app_settings set value = crypt('<new key>', gen_salt('bf')) where key = 'admin_key_hash'`.

## Security and privacy

- **Database:** the tables can't be read or written directly. The page calls only functions that check a login token, a PIN or a key. Login tokens expire after 180 days.
- **Accounts:** passwords (6 to 64 characters, not the username) are stored only as bcrypt hashes and never kept on the device. An unknown username and a wrong password get the same answer and take the same time. The same lockouts as PINs apply. Open sign-up is limited to 5 new accounts a day per network and 300 an hour in all. There is no email. Instead, each account gets a **recovery code** (12 letters and numbers) shown once at sign-up; with the username it sets a new password and logs every device out. Only its bcrypt hash is stored, wrong codes count towards the same lockouts, and a parent can make a new code on the Parents page, where the full name and username can also be changed.
- **Old logins:** an unknown name and a wrong PIN get the same answer, so nobody can test who is in a class. After 5 wrong PINs a player is locked for 15 minutes, and the lock doubles each time up to 4 hours. One network (a whole school shares one) is blocked for an hour only after 300 wrong PINs in an hour, or 60 within one class. A class accepts up to 60 new players an hour.
- **Privacy:** the full name is seen only by the player and on the PIN-locked Parents page. On the class leaderboard each child sees their own name, and classmates' names are hidden like “M**** S****”. Players with no class see no leaderboard. A shared score never includes the child's name. The weekly summary can only be shared from the PIN-locked Parents page.
- **Page:** a Content Security Policy lets the page talk only to this site, Google Fonts and the game's database. The game never runs inside another website's frame, and the address isn't sent to other sites.
- **Questions:** not in any public file (see "Questions are not public" above). The private repo's upload key exists only on the owner's computer, and the database keeps only its sha256 fingerprint.
- **Secrets:** the only key in the code is Supabase's publishable browser key, which is meant to be public. The creator key and the admin key exist only as bcrypt hashes in the database.
- `tests/security.test.js` checks all of this.

## Staying awake and fast

- Supabase pauses free projects after 7 quiet days. `.github/workflows/keep-alive.yml` calls the `keep_alive` function every Monday and Thursday, so the game keeps working through school holidays. GitHub stops scheduled jobs in a repository with no commits for 60 days; run it by hand from the Actions tab if that ever happens.
- `tests/PERFORMANCE-PLAN.md` is the load-test plan for 100+ players at once.
