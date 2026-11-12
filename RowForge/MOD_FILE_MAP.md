# RowForge: file map

| File                          | What it holds                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| `RowForge.js`                 | The built Mod. Generated; do not edit.                                                          |
| `1.0.0/RowForge.js`           | The same build, kept per version.                                                               |
| `script.json`                 | Roll20 One-Click details. The Mod's name, command word and state key all come from `name` here. |
| `TEMPLATE_FORMAT.md`          | The row template format: masters, placeholders, options, tracking, re-apply.                    |
| `src/index.js`                | Start-up, event wiring, the public `RowForge` object.                                           |
| `src/constants.js`            | Names, the format's attribute names, settings and their defaults, colours.                      |
| `src/state.js`                | `state.RowForge`: the settings only.                                                            |
| `src/commands.js`             | `!rowforge` and its sub-commands.                                                               |
| `src/menu.js`                 | Chat menus: main menu, a master's page, rows made, settings, help. Builds the Create buttons.   |
| `src/forge.js`                | Making a row, re-applying, attaching, adopting; master options and tracking records.            |
| `src/template.js`             | Placeholders: finding, replacing, and swapping references for placeholders. No Roll20 calls.    |
| `src/sheet.js`                | Attributes, repeating rows, row IDs, name fields.                                               |
| `src/journals.js`             | The Help handout.                                                                               |
| `src/chat.js`                 | Chat cards, buttons and whispers.                                                               |
| `src/i18n.js`, `src/locales/` | Translations. `locale/en-US.js` is the source and, for now, the only language.                  |
| `src/utils.js`                | Small helpers: escaping, the hash, field patterns.                                              |
| `tests/roll20-stub.mjs`       | A stand-in Roll20 sandbox.                                                                      |
| `tests/helpers.mjs`           | The test game: a template character with masters and a target with bombs.                       |
| `tests/rowforge.test.mjs`     | The tests.                                                                                      |
| `scripts/`                    | Build and version tools.                                                                        |
