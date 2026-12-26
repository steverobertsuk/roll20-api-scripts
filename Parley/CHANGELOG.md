# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/2.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

First version: 1.0.0.

### Added

- **Import** from plain text in a handout, with a check first that lists what will change and which rows cannot be read. Importing again keeps each line's number and sent mark.
- **Finding lines** by place, by speaker, by the page the players are on, or by searching.
- **Preview, Send and Next**: Next waits for the voices before it.
- **Voice recordings** from the Jukebox, one at a time, that end properly with or without a GM online. Lines without one are sent as text.
- **Short answers** that every speaker shares, in the speaker's own voice.
- **Dialogue** handout for the players, holding only what they have heard.
- **Recordings** card: which lines have a track, which do not, and titles used twice.
- **Voice journals** made and deleted on demand.
- **Parley - Help** handout.
- **API for other Mods**: `globalThis.Parley` with `say`, `stop`, `isSpeaking` and `list`.
