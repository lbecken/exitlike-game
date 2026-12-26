# Spoilers inside

One folder per game. They hold the full solutions. **If you want to play, stop here.**

- `hotel/case.md`: the full design of the main case, *The Dead Man Rang Twice*: who did it, how, and every lock.
- `hotel/solutions.mjs` and `solutions-main.mjs`: answers, hints, story reveals and the culprit, in plain text. Edit here.
- `hotel/build.mjs`: encodes them into `game/sealed.js`. Run `node SPOILERS/hotel/build.mjs` after every edit.
- `hotel/play-main.mjs`: the same for the main case.
- `hotel/check.mjs`: solves every puzzle from the players' papers alone, and fails if one has no answer, more than one answer, or can be solved without one of the three desks.
- `night/solutions.mjs`, `night/build.mjs`, `night/check.mjs`, `night/play.mjs`: the same four for Five Minutes of Night. Its solutions file begins with the whole truth of the case.
