# Spoilers inside

This folder holds the full solutions of the game. **If you want to play, stop here.**

- `case.md`: the full design of the main case, *The Dead Man Rang Twice*: who did it, how, and every lock.
- `solutions.mjs`: answers, hints, story reveals and the culprit, in plain text. Edit here.
- `build.mjs`: encodes them into `game/sealed.js`. Run `node SPOILERS/build.mjs` after every edit.
- `play-main.mjs`: the same for the main case.
- `check.mjs`: solves every puzzle from the players' papers alone, and fails if one has no answer, more than one answer, or can be solved without one of the three desks.
