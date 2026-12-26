# Parley

Parley holds what your NPCs say and sends it to chat one line at a time, with the speaker’s picture and voice recording. Recordings are optional: a line without one is sent as text.

Parley is unofficial. It is not made or supported by Roll20.

## Getting started

Paste `Parley.js` into a new Mod script. On first start it whispers the GM a welcome card and makes the GM-only handout **Parley - Help**.

1. Type !parley and click Import. This makes the handout Parley - Import, for you only, with instructions in it.
2. Put your lines in the handout in place of the instructions, and save it.
3. Type !parley import to see what will change and which rows cannot be read, then click Import.
4. Upload any recordings to the Jukebox. Recordings in the menu shows which lines have one.
5. Type !parley, click Here, and send a line.

## Writing your lines

```text
# 1A | The Toll Bridge | Adventure 1A - The Toll Bridge
@ Big Dunstan
> He leans on the barrier.
Opening price | The party arrives | Four hundred gold, please. Each.
Rings the bell | He rings it | That is my bell. | VO 0002 | 2.5

[cast]
Big Dunstan | Dunstan the Toll Keeper | A huge man | deep-voice

[answers]
Yes | Yes. | yes
```

- A row that starts with # is a place: code, name, and the name of its map page.
- A row that starts with @ is who speaks the lines under it.
- A row that starts with > is what the players see happen. It goes with the next line.
- Other rows are lines: title, when to use it, and the words. The Jukebox track and its length in seconds can follow.
- Words in [square brackets] are left out, so you can keep notes for whoever records the line.
- In [cast], a speaker can have a character, a name for players to see, a voice, and a link to a picture. Without them, Parley looks for a character with the speaker’s name.
- A row that starts with // is left out.
- You can import again at any time. A line with the same place, speaker and title is changed, not added. Lines that the text no longer has are kept until you click Remove old lines.

## Finding and sending lines

- Here shows the place whose page the players are on, or else the page you are looking at.
- Places, Speakers and Search find lines in other ways.
- Preview shows the card to you only, with no sound.
- Send says the line at once, and stops any voice that is playing.
- Next says the line when the voices before it have finished.
- Stop talking stops the voice and forgets the lines that are waiting.
- A tick marks the lines you have sent. New party clears the ticks.

## Voice recordings

- A line plays the Jukebox track named in its row, or else the track called VO Speaker - Title. Capitals, spaces and punctuation do not matter.
- Only one voice plays at a time. Parley never stops your music or other sounds.
- Give the length in seconds where you can. Roll20 does not always say when a track ends, and the length tells Parley when to stop it.
- The same recording waits a second before it plays again, as Roll20 can miss a quicker restart.

## Short answers

- Lines under [answers], such as yes and no, can be said by every speaker. Open a speaker and click Short answers.
- The recording is the track named after the speaker’s voice, a hyphen, and the ending in the answer’s row, such as deep-voice-yes.
- If the speaker has a line of their own with the same title, that line is used.

## What players see

- Players see the card in chat, and hear the recording if they have the Jukebox turned up.
- The handout Dialogue keeps the lines they have heard, place by place. Short answers are left out. You can turn it off in the settings.

## Keeping lines secret

- Players with their browser’s developer tools can read the text of every handout, the title of every Jukebox track, and what you type in chat.
- After an import, click Clear the text. Your lines stay saved in Parley, where players have not been found able to read them.
- Name tracks by number, such as VO 0001, so that their titles give nothing away.
- Parley’s buttons use numbers, not words. A search is typed in chat, so players could read what you searched for.
- A voice journal is a handout with every line of a place or speaker, with buttons. Delete it when you have finished.

## Commands

Only the GM can use these.

| Command                                     | What it does                                                     |
| ------------------------------------------- | ---------------------------------------------------------------- |
| `!parley`                                   | Open the menu.                                                   |
| `!parley here`                              | Show the lines for the page the players are on.                  |
| `!parley places`                            | List the places.                                                 |
| `!parley speakers`                          | List the speakers.                                               |
| `!parley find <words>`                      | Search the lines. Players can read what you type here.           |
| `!parley preview\|send\|next <line number>` | Preview a line, send it, or send it after the voice now playing. |
| `!parley stop`                              | Stop talking, and forget the lines that are waiting.             |
| `!parley recordings`                        | Show which lines have a Jukebox track.                           |
| `!parley import`                            | Check the text in the import handout, then import it.            |
| `!parley journals`                          | List or delete your voice journals.                              |
| `!parley party new`                         | Clear the Sent marks and the players’ Dialogue handout.          |
| `!parley set [<setting> <value>]`           | Open the settings, or change one.                                |
| `!parley help`                              | Show this list.                                                  |

## Settings

| Name               | Setting                        | What it does                                                   | Default |
| ------------------ | ------------------------------ | -------------------------------------------------------------- | ------- |
| `voiceVolume`      | Voice volume                   | How loud recordings play, from 0 to 100.                       | 100     |
| `pictures`         | Pictures                       | Show the speaker’s picture beside the words.                   | On      |
| `playersHandout`   | Dialogue handout               | Keep a handout for the players with the lines they have heard. | On      |
| `showReadyMessage` | Show the ready message at load | A short card for you each time the API sandbox starts.         | Off     |

## For Mod authors

Other Mods can say your lines. Name a line by its number, or by its speaker and title.

```js
if (globalThis.Parley) Parley.say('Big Dunstan/Opening price');
Parley.say('Big Dunstan/Rings the bell', { next: true });
Parley.stop();
Parley.isSpeaking(); // true, false
Parley.list(); // [{ id, place, speaker, title, sent }]
```

`globalThis.Parley` is frozen and published as soon as the script loads, with `version` and `apiVersion`. Before Roll20 is ready, `say` returns false and `list` is empty.

## Credits

Written by [MidNiteShadow7](https://app.roll20.net/users/16506286/midniteshadow7) ([GitHub](https://github.com/steverobertsuk)).
