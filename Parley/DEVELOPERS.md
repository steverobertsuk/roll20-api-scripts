# Parley: developer notes

## Build and test

```bash
npm install
npm run build -- --no-bump
npm test
npm run coverage
```

`Parley.js` and `1.0.0/Parley.js` are generated from `src/` by Rollup. `npm run build` with no arguments bumps the patch version first, so use `--no-bump` until 1.0.0 is released. The tests run the built file: build first.

## How it fits together

1. `importer.js` turns the handout's HTML back into rows and reads them. `library.js` compares the result with what is saved, and saves it. A line is the same line while its place, speaker and title stay the same.
2. `library.js` turns a line, or a speaker's short answer, into an item: what `speak.js` and `voice.js` need to say it.
3. `speak.js` posts the card and marks the line. `voice.js` plays the recording and runs the queue.

## What Roll20 does with a Jukebox track

Measured in a live game on 2026-12-26:

- With a GM online, the end of a track sets `softstop` to true and raises `change:jukeboxtrack`, about 0.3 s after the sound ends. `playing` stays true.
- With only players online, nothing is raised. The track stays marked as playing, and sounds again when any other track changes. Setting `playing` to true again does nothing.
- So `voice.js` starts a timer for the clip's length and 2.5 s more, and whichever comes first ends the clip.
- A track stopped and started again within about 0.75 s can stay silent. A different track can start at once.
- A stop made by the Mod can be reported about 0.1 s later, so changes in the first 0.6 s of a clip are ignored.

## What players can read

A player's browser holds the text of every handout, every Jukebox title and the chat log, whispers and typed commands included. Messages sent with `noarchive`, and `state`, were not found there. So every card for the GM is unarchived, buttons hold numbers, and nothing writes the dialogue into a handout unless the GM asks.

## Text

Every word is in `src/locales/locale/en-US.js`. Keep README.md and the Help handout (`handout` in that file) in step.
