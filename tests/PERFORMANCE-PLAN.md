# Hero Academy: performance test plan

Goal: check that the game, the class database and the owner dashboard stay fast and correct when **100 or more children play at the same time**. Also find the point where they stop being fast and correct.

## 1. How the app is built

| Part | Where it runs | What load does to it |
|---|---|---|
| Game page and question banks | GitHub Pages (global CDN) | Static files, served from a CDN. 100 or 1,000 players make no difference. Each new player downloads about 0.4 to 0.8 MB once; after that the installed app uses its saved copy. |
| Logins, progress, leaderboard, analytics | Supabase **free tier** (shared small server, 60 database connections, 500 MB database, 5 GB a month of downloads) | This is the part to test. |
| Owner dashboard | Supabase (one heavy query) | Gets slower as the event log grows. |

### What one child sends to the database

| When | Call | Size |
|---|---|---|
| Opening the app | `log_events` (app opened) | about 0.3 KB |
| Logging in | `log_in`, then `get_progress` | about 1 to 2 KB |
| Home screen | `leaderboard` | about 0.1 KB per classmate |
| Each finished quiz or notes page (every 2 to 4 minutes) | `save_progress` and `log_events` | about 1 to 2 KB |

So **100 children playing steadily send roughly 3 to 6 requests a second**. That's light.

The risky moment is the **start of a class**: 100 children log in within a minute, which means about 400 requests in 60 seconds, most of them in the first 10 seconds.

## 2. Predicted risks (found by reading the code; the tests confirm or rule them out)

| # | Risk | Why | Severity |
|---|---|---|---|
| R1 | **A whole school gets locked out** | The anti-guessing rule blocks a network after 20 wrong PINs in an hour. Every child in a school shares one internet address, so 20 typos in one class could block everyone there for an hour. | **High** |
| R2 | **A teacher can't sign up a big class in one go** | The limit is 30 new players per class per hour. A class of 35 signing up together would hit it. | Medium |
| R3 | **Wrong PINs slow everyone down** | Each wrong PIN waits half a second on purpose (to slow guessing) and holds a database connection while it waits. Many typos at once could use up the 60 connections, so correct logins would queue. | Medium |
| R4 | **The dashboard gets slow over time** | The player list scans the whole event log for each player, and there's no index for that. With a year of data (about 1 million events) it could take many seconds. | Low now, grows |
| R5 | **Free-tier limits** | The 500 MB database could fill after about a year of events. Supabase **pauses free projects after 7 days without activity**, for example during school holidays, and then the app fails for everyone until someone restores it. | Medium |

## 3. Test data and safety rules

- **Run only against your own Supabase project.** Never load-test GitHub Pages: it's GitHub's infrastructure and their terms forbid it. Their CDN isn't the risk anyway.
- **Run at a quiet time,** such as late evening Singapore time, and keep stress tests short (10 minutes at most).
- **Keep test data separate,** so it's easy to delete:
  - classes `LOADT1` to `LOADT8`
  - players `LT0001` and up, all with one known test PIN
  - device ids starting with `loadtest`
  - players are created directly in the database (not through sign-up), so the sign-up limit doesn't get in the way, except in test S6, which checks that limit on purpose
- **Stop automatically** if more than 5% of requests fail, or any request takes more than 10 seconds.
- **Clean up afterwards** with `tests/load/cleanup.sql`: delete the LOADT classes with their players, progress, quizzes, tokens and failed-login rows, and delete events from `loadtest%` devices. Then check that the totals match the counts taken before the test.
- **Don't touch real players.** Their rows are never read or changed.

## 4. Tools

- `tests/load/load-test.js`: a Node script with no packages (Node 24's built-in `fetch`). It runs N virtual children, each following the real app's calls with realistic pauses. It records every request's time and result, and prints p50, p95 and p99 response times, the error rate and requests per second. It also writes `tests/load/results-<scenario>.csv`.
- Database side: Supabase's **Reports** page (CPU, memory, connections) and the `pg_stat_statements` view (slowest queries), checked before and after each run.
- Front end: Chrome DevTools with "Slow 4G" throttling, to measure first load and the installed app's offline start.

## 5. Scenarios

| # | Scenario | Load | What it shows |
|---|---|---|---|
| S1 | **Baseline** | 1 child: each call 50 times | Normal speed of every call, to compare against |
| S2 | **Class starts** | 100 children log in within 30 seconds, then load progress, leaderboard and events. Repeat with 10 seconds. | The peak moment |
| S3 | **Steady class** | 100 children for 15 minutes, each finishing a quiz every 1 to 3 minutes | A normal lesson |
| S4 | **Stress** | 100 → 200 → 400 children, 3 minutes per step | Where it breaks (errors over 1%, or p95 over 2 seconds) |
| S5 | **One school, typos** | From one internet address: 30 children each mistype their PIN once, then log in correctly | R1 and R3: no school-wide lockout, and correct logins stay fast |
| S6 | **Class sign-up** | 35 sign-ups in one class within 10 minutes, through the real sign-up | R2 |
| S7 | **Dashboard after a year** | About 1 million events added inside a transaction that is undone afterwards; time the dashboard query | R4: target under 3 seconds |
| S8 | **Soak** | 100 children for 60 minutes | Slow leaks: connections, memory, rising response times |
| S9 | **Phones** | Real phone, Slow 4G: first load, installed app opening offline, a quiz | What a child actually feels |

## 6. Pass criteria (at 100 children)

| Measure | Target |
|---|---|
| Log in, load progress, save, leaderboard: p95 | under 0.5 seconds |
| Same calls: p99 | under 1.5 seconds |
| Errors | under 0.5%, with no server errors (5xx) or "too many requests" (429) |
| Database CPU (Supabase Reports) | under 70% |
| Database connections in use | under 50 of 60 |
| No lockouts of correct users | 0 in S5 |
| Dashboard with 1 million events | under 3 seconds |
| First load on Slow 4G (S9) | under 5 seconds; the installed app opens in under 2 seconds offline |

## 7. Order of work

1. Write `tests/load/load-test.js`, `seed.sql` and `cleanup.sql`, and dry-run them with 2 virtual children.
2. Take a snapshot: row counts and current CPU and connection levels.
3. Run S1, S2, S3, S5 and S6 (quick, low risk). Then run S7, which is all undone afterwards. Then S4 and S8.
4. Clean up, and check the counts are back to the snapshot.
5. Write a short report: results against the targets, what broke, and the fixes.
6. Fix what failed (likely R1 to R4), then rerun the affected scenarios.

## 8. Likely fixes, if the predictions hold

- **R1:** count wrong PINs per network per class, and raise the network limit (for example to 200 an hour). Players stay protected by their own escalating lockouts.
- **R2:** raise the sign-up limit to 60 per class per hour.
- **R3:** shorten the deliberate wait, or move it so it doesn't hold a database connection.
- **R4:** add an index on the event log by player, and simplify the dashboard's player query.
- **R5:** a weekly keep-alive request so the free project doesn't pause, and keep event history at 6 to 12 months. Or move to Supabase Pro (US$25 a month): no pausing, bigger limits, daily backups.

## 9. Fixes applied (5 December 2026), before any load test

| Risk | Fix | Checked |
|---|---|---|
| R1 school lockout | A network is blocked only after 300 wrong PINs an hour, or 60 within one class (was 20 in total). Each player still has their own doubling lockout. | 40 children on one network, 35 typos, then all 40 logged in correctly |
| R2 big class sign-up | 60 new players per class per hour (was 30) | 35 sign-ups in one class within the hour all worked |
| R3 slow wrong PINs | The deliberate half-second waits are gone from login and sign-up, so no connection is held | One login takes about 6 ms in the database |
| R4 slow dashboard | Index on the event log by player (`events_student_ts_idx`) | The query plan uses the index. A timed run with a million rows wasn't allowed on the live database; it's left for S7 |
| R5 pause and data growth | Twice-weekly keep-alive (`.github/workflows/keep-alive.yml`); events kept 200 days; the dashboard offers up to 6 months | The keep-alive call answered `ok` from the live database |

All checks ran inside database transactions that were rolled back, so no test data was left behind.

## 10. Results (5 December 2026, 6:20 to 7:00 pm Singapore time, live database)

Run with `tests/load/load-test.js` from one laptop in Singapore against the live Supabase project, using the LOADT test classes only. Times are the full round trip a child's device would see (network plus database). Afterwards `cleanup.sql` removed every test row, and the row counts matched the snapshot taken before the tests: 4 classes, 5 players, 5 progress rows, 1 quiz, 8 tokens, 21 events, 4 failed-login rows.

| # | Scenario | Requests | Errors | p95 (slowest call type) | Verdict |
|---|---|---|---|---|---|
| S1 | Baseline, 1 child | 271 | 0 | 88 ms (get_progress) | Pass |
| S2 | 100 children log in within 30 s | 500 | 0 | 87 ms | Pass |
| S2 | 100 children log in within 10 s | 500 | 0 | 76 ms | Pass |
| S3 | Steady lesson, 100 children, 10 min | 1,654 | 0 | 155 ms (save_progress) | Pass |
| S5 | 30 typos from one network, then 50 correct logins at once | 80 | 0 | 726 ms (log_in, all 80 at the same instant) | Pass: no lockouts, 50 of 50 logged in |
| S6 | 35 sign-ups in one class at once | 35 | 0 | 415 ms | Pass: 35 of 35 worked |
| S4 | Stress, 100 children, a quiz every 20 to 40 s | 2,022 | 0 | 602 ms (save_progress) | Pass; slow saves were the script (see below) |
| S4 | Stress, 200 children | 3,967 | 0 | 1,585 ms (save_progress) | No errors; slow saves were the script |
| S4 | Stress, 400 children | 7,890 | 0 | 2,922 ms (save_progress) | No errors; slow saves were the script |
| S4 | Rerun: 400 children, first quizzes spread out like a real class (6 Dec) | 7,523 | 0 | 88 ms (log_in); saves 67 ms | Pass |

What stayed fast at every level, up to 400 children: log in (p95 under 0.1 s), loading progress and the leaderboard (p95 under 0.07 s).

Other measures:
- Database connections in use while 100 children played: about 15 of 60.
- Time inside the database (pg_stat_statements): about 1 ms on average for every call, about 9 ms for log in (PIN check). Slowest single save inside the database: 33 ms.
- Nothing failed: 0 errors in about 17,000 requests, no 429 or 5xx answers.

**Slow saves in S4 were caused by the test script, not the database.** At 200 to 400 children, 5% of saves took 1.5 to 3 seconds, while the typical save stayed at about 40 ms. Every slow save fell in the same 10 to 25 seconds of each step: the script started every child's first quiz at the same instant, so up to 400 saves left one laptop in the same second. Real children never finish in step like that.

What was tried (6 December): the first guess was the free tier's disk confirming each write, so `save_progress` and `log_events` were changed to answer before the disk confirms (`synchronous_commit = off`). Rerun at 200 and 400 children: saves outside that first-quiz moment were the same before and after (p95 68 ms before, 65 ms after), and the moment itself was no better. The change brought no gain and would have risked losing the last fraction of a second of saves if the server crashed, so both functions were put back exactly as they were.

The script now spreads each child's first quiz over 30 seconds, as in a real class. Rerun with 400 children, 3 minutes, a quiz every 20 to 40 seconds each: 7,523 requests, 0 errors, save p95 67 ms (slowest 165 ms), log in p95 88 ms, progress 69 ms, leaderboard 63 ms. Cleanup afterwards: all test rows removed; real data matched the snapshot.

Not run: S7 (one million events on the live database, not allowed there), S8 (60-minute soak; S3 and S4 together ran 23 minutes with no rising times or errors), S9 (needs a real phone).

**Verdict: the app handles 100 children at once comfortably, and 400 with every call under 0.1 s for 95% of requests and no errors. No database change is needed.**
