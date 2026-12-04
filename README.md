# Hero Academy

A superhero quiz game for primary school. Each player picks their own board and grade:

- 🇮🇳 **CBSE · Class 4** (NCERT books): Science, Maths, English, Hindi, Tamil, in `cbse/g4/`
- 🇸🇬 **Cambridge Primary · Grade 3** (Stage 3 books): Science, Maths, English, Global Perspectives, Tamil, in `cambridge/g3/`

Players join online with a class code, their name and a 4-digit PIN, or play offline on one device. Progress is kept separately for each board and grade, so switching never loses stars. XP and streaks are shared. There are seven worlds (themes) to choose from.

To add a board or grade, put its `<subject>.json` files in a new folder and add an entry to `CURRICULA` in `index.html`.

The Cambridge question banks are written in `content-src/*.src.js` and built into `cambridge/g3/*.json` with `node content-src/build-content.js`.
