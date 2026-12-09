# SmartAoE — Developer Guide

## Project Layout

```
SmartAoE/
├── SmartAoE.js           built bundle (do not edit)
├── 1.1.0/SmartAoE.js     the same build, kept per version
├── script.json           Mod Library metadata (version written by the build)
├── src/                  source modules (see MOD_FILE_MAP.md)
├── tests/                Node tests
└── scripts/              build and version bump
```

Versions before 1.1.0 were one hand-edited file. In 1.1.0 it was split into modules along its old section headings, with no change to the code inside them.

## Build and Tests

```
npm install
npm run build -- --no-bump   # bundle into SmartAoE.js and <version>/SmartAoE.js
npm test                     # every test in tests/
npm run format               # Prettier, using .prettierrc
```

`npm run build` with no flag bumps the patch version first (`scripts/bump-version.mjs`); while a version is unreleased, always build with `--no-bump`. The bundle is an IIFE named `SmartAoEMod`; the public API is published as `globalThis.SmartAoE` (`ObserveTokenChange`, `ZeroHPMarkers`), which HealthColors reads.

The tests load the built bundle in a `vm` context with stubbed Roll20 globals, so build before testing.

## State Structure

`state.SmartAoE` holds `version` (the schema version) and `links`: one entry per AoE, with its type, origin and control token IDs, the path IDs of its squares, the page, and every option given to `!smartaoe` (saves, damage, markers, sounds and so on). See `makeAoELink` in `links.js`.
