# Parley: file map

| File                                             | What it holds                                                    |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| `Parley.js`, `1.0.0/Parley.js`                   | The built Mod. Generated: do not edit.                           |
| `script.json`                                    | Roll20 One-Click details.                                        |
| `src/index.js`                                   | Start-up, chat messages and the public `Parley` object.          |
| `src/constants.js`                               | Names, limits, timings, settings, the command list and colours.  |
| `src/state.js`                                   | `state.Parley`: settings and the saved dialogue.                 |
| `src/commands.js`                                | `!parley` and its sub-commands.                                  |
| `src/importer.js`                                | Reads the import text. Changes nothing.                          |
| `src/library.js`                                 | The saved dialogue: finding lines, and bringing in an import.    |
| `src/speak.js`                                   | Says a line: the card, the voice, the sent mark.                 |
| `src/voice.js`                                   | Plays, queues and stops Jukebox recordings.                      |
| `src/menu.js`                                    | The GM's chat cards.                                             |
| `src/journals.js`                                | The import, Dialogue and voice journal handouts.                 |
| `src/help.js`                                    | The Help handout.                                                |
| `src/handouts.js`                                | The handouts' shared look.                                       |
| `src/ready.js`                                   | The welcome and ready cards.                                     |
| `src/chat.js`, `src/buttons.js`, `src/marker.js` | Cards, aligned buttons and the Mod Panel marker.                 |
| `src/text.js`, `src/locales/`                    | The Mod's words. English only for now.                           |
| `src/utils.js`                                   | Small helpers.                                                   |
| `scripts/`                                       | Build, version and coverage tools.                               |
| `tests/roll20-stub.mjs`                          | A stand-in for the Roll20 sandbox, with a clock that tests move. |
| `tests/parley.test.mjs`                          | The Mod's tests.                                                 |
| `tests/coverage.test.mjs`                        | Tests of the coverage tool.                                      |
