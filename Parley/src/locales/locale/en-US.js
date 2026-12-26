export default {
  on: 'On',
  off: 'Off',
  yes: 'Yes',
  no: 'No',
  page: '{from} to {to} of {all}',
  counts: '{lines} lines, {speakers} speakers',
  empty: 'There are no lines yet. Click **Import** to add some.',
  nowhere:
    'No place in your dialogue matches the page the players are on, or the one you are looking at.',
  speaking: 'Speaking: {speaker}, {title}.',
  waiting: 'Waiting: {count}.',
  willSay: '{speaker}, {title}: waiting for the voice before it.',
  noAnswers: 'There are no short answers. Add them to the import text, under **[answers]**.',
  answersSilent: '{count} of {all} have no recording for this speaker.',
  buttons: {
    allLines: 'All their lines',
    answers: 'Short answers',
    back: 'Back',
    checkAgain: 'Check again',
    checkText: 'Check the text',
    clearText: 'Clear the text',
    delete: 'Delete',
    deleteAll: 'Delete all',
    find: 'Search',
    help: 'Help',
    here: 'Here',
    hideReady: 'Hide at load',
    import: 'Import',
    importNow: 'Import',
    journal: 'Make a journal',
    journals: 'Voice journals',
    list: 'List',
    menu: 'Menu',
    more: 'More',
    newParty: 'New party',
    next: 'Next',
    place: 'Place',
    places: 'Places',
    preview: 'Preview',
    recordings: 'Recordings',
    removeGone: 'Remove old lines',
    send: 'Send',
    settings: 'Settings',
    speakers: 'Speakers',
    stop: 'Stop talking',
  },
  titles: {
    answers: 'Short answers',
    found: 'Found: {count}',
    help: 'Parley commands',
    import: 'Import dialogue',
    journals: 'Voice journals',
    party: 'New party',
    places: 'Places',
    preview: 'Preview',
    recordings: 'Recordings',
    settings: 'Settings',
    speakers: 'Speakers',
    waiting: 'Up next',
  },
  marks: {
    sent: 'Sent',
    gone: 'Not in the last import',
    silent: 'No recording',
  },
  found: {
    none: 'No line has all of those words.',
  },
  ask: {
    find: 'Search for',
    removeGone: 'Remove {count} old lines?',
  },
  recordings: {
    found: 'Found',
    missing: 'Missing',
    twice: 'More than one track',
    twiceNote: 'Where tracks share a title, Parley plays the first.',
    note: 'Tracks are matched by title. Lines without a recording are sent as text only.',
  },
  import: {
    ready:
      'Paste your lines into this handout and save it. The instructions in it show how to write them.',
    cleared: 'The text is gone from the handout. Your lines are saved.',
    nothing: 'There is nothing to import in the handout yet.',
    added: '**{count}** new lines',
    changed: '**{count}** changed lines',
    same: '**{count}** lines with no changes',
    gone: '**{count}** saved lines that are not in this text. They will be kept.',
    cast: '**{count}** speakers in the cast',
    answers: '**{count}** short answers',
    hint: 'Nothing is saved until you click Import.',
    done: 'Imported: **{added}** new lines and **{changed}** changed lines.',
    kept: '{count} older lines were not in this text and have been kept: {names}',
    clearHint:
      'Players can read the text of any handout with their browser’s developer tools. Clear it once you have a copy somewhere else.',
    removed: 'Lines removed: **{count}**.',
  },
  problems: {
    heading: 'Rows left out: {count}',
    row: 'Row {row}: {why}',
    more: 'And {count} more.',
    noName: 'it has no name.',
    noSpeaker: 'there is no place (#) and speaker (@) above it.',
    badLine: 'a line needs: Title | When | Words.',
    badAnswer: 'an answer needs: Title | Words.',
    badSeconds: 'the length must be a number of seconds, up to 600.',
    badPicture: 'the picture must be a link that starts with https://.',
    tooLong: 'the words are too long for one line.',
    twice: 'this place has another line with the same speaker and title.',
    tooMany: 'there are too many lines.',
  },
  journals: {
    name: '{mod} - Voices - {name}',
    subtitle: 'For the GM only',
    about:
      'A voice journal is a handout with every line of a place or speaker. Players can read it with their browser’s developer tools, so delete it when you have finished.',
    none: 'There are none. Open a place or a speaker to make one.',
    made: 'Ready:',
  },
  dialogue: {
    title: 'Dialogue',
    subtitle: 'What people have told you',
    empty: 'Nobody has spoken yet.',
  },
  party: {
    ask: 'This clears every Sent mark and the players’ Dialogue handout, for a new group of players. Your lines are kept.',
    done: 'Ready for a new party.',
  },
  settings: {
    voiceVolume: {
      label: 'Voice volume',
      desc: 'How loud recordings play, from 0 to 100.',
    },
    pictures: {
      label: 'Pictures',
      desc: 'Show the speaker’s picture beside the words.',
    },
    playersHandout: {
      label: 'Dialogue handout',
      desc: 'Keep a handout for the players with the lines they have heard.',
    },
    showReadyMessage: {
      label: 'Show the ready message at load',
      desc: 'A short card for you each time the API sandbox starts.',
    },
  },
  errors: {
    gmOnly: 'Only the GM can use Parley.',
    unknown: 'Parley has no command called “{command}”. Type !parley help for the list.',
    notFound: 'That is no longer there. Open the list again.',
    queueFull: 'Too many lines are waiting already.',
    badSetting: 'Parley cannot use that setting or value.',
    internal: 'Something went wrong in Parley. The API console has the details.',
  },
  help: {
    menu: 'Open the menu.',
    here: 'Show the lines for the page the players are on.',
    places: 'List the places.',
    speakers: 'List the speakers.',
    find: 'Search the lines. Players can read what you type here.',
    send: 'Preview a line, send it, or send it after the voice now playing.',
    stop: 'Stop talking, and forget the lines that are waiting.',
    recordings: 'Show which lines have a Jukebox track.',
    import: 'Check the text in the import handout, then import it.',
    journals: 'List or delete your voice journals.',
    party: 'Clear the Sent marks and the players’ Dialogue handout.',
    set: 'Open the settings, or change one.',
    help: 'Show this list.',
  },
  welcome: {
    body: '**Parley {version}** is installed. Import your lines, then send them from the menu.',
  },
  ready: {
    body: '**Parley {version}** is ready.',
    hint: 'To see a card like this every time, turn on “{setting}” in Settings.',
  },
  handout: {
    subtitle: 'Help for the GM',
    overview: {
      heading: 'Overview',
      body: 'Parley holds what your NPCs say and sends it to chat one line at a time, with the speaker’s picture and voice recording. Recordings are optional: a line without one is sent as text.',
    },
    start: {
      heading: 'Getting started',
      steps: [
        'Type !parley and click Import. This makes the handout Parley - Import, for you only, with instructions in it.',
        'Put your lines in the handout in place of the instructions, and save it.',
        'Type !parley import to see what will change and which rows cannot be read, then click Import.',
        'Upload any recordings to the Jukebox. Recordings in the menu shows which lines have one.',
        'Type !parley, click Here, and send a line.',
      ],
    },
    format: {
      heading: 'Writing your lines',
      points: [
        'A row that starts with # is a place: code, name, and the name of its map page.',
        'A row that starts with @ is who speaks the lines under it.',
        'A row that starts with > is what the players see happen. It goes with the next line.',
        'Other rows are lines: title, when to use it, and the words. The Jukebox track and its length in seconds can follow.',
        'Words in [square brackets] are left out, so you can keep notes for whoever records the line.',
        'In [cast], a speaker can have a character, a name for players to see, a voice, and a link to a picture. Without them, Parley looks for a character with the speaker’s name.',
        'A row that starts with // is left out.',
        'You can import again at any time. A line with the same place, speaker and title is changed, not added. Lines that the text no longer has are kept until you click Remove old lines.',
      ],
    },
    sending: {
      heading: 'Finding and sending lines',
      points: [
        'Here shows the place whose page the players are on, or else the page you are looking at.',
        'Places, Speakers and Search find lines in other ways.',
        'Preview shows the card to you only, with no sound.',
        'Send says the line at once, and stops any voice that is playing.',
        'Next says the line when the voices before it have finished.',
        'Stop talking stops the voice and forgets the lines that are waiting.',
        'A tick marks the lines you have sent. New party clears the ticks.',
      ],
    },
    voices: {
      heading: 'Voice recordings',
      points: [
        'A line plays the Jukebox track named in its row, or else the track called VO Speaker - Title. Capitals, spaces and punctuation do not matter.',
        'Only one voice plays at a time. Parley never stops your music or other sounds.',
        'Give the length in seconds where you can. Roll20 does not always say when a track ends, and the length tells Parley when to stop it.',
        'The same recording waits a second before it plays again, as Roll20 can miss a quicker restart.',
      ],
    },
    answers: {
      heading: 'Short answers',
      points: [
        'Lines under [answers], such as yes and no, can be said by every speaker. Open a speaker and click Short answers.',
        'The recording is the track named after the speaker’s voice, a hyphen, and the ending in the answer’s row, such as deep-voice-yes.',
        'If the speaker has a line of their own with the same title, that line is used.',
      ],
    },
    players: {
      heading: 'What players see',
      points: [
        'Players see the card in chat, and hear the recording if they have the Jukebox turned up.',
        'The handout Dialogue keeps the lines they have heard, place by place. Short answers are left out. You can turn it off in the settings.',
      ],
    },
    secrets: {
      heading: 'Keeping lines secret',
      points: [
        'Players with their browser’s developer tools can read the text of every handout, the title of every Jukebox track, and what you type in chat.',
        'After an import, click Clear the text. Your lines stay saved in Parley, where players have not been found able to read them.',
        'Name tracks by number, such as VO 0001, so that their titles give nothing away.',
        'Parley’s buttons use numbers, not words. A search is typed in chat, so players could read what you searched for.',
        'A voice journal is a handout with every line of a place or speaker, with buttons. Delete it when you have finished.',
      ],
    },
    authors: {
      heading: 'For Mod authors',
      body: 'Other Mods can say your lines. Name a line by its number, or by its speaker and title.',
    },
    commands: { heading: 'Commands' },
    settings: { heading: 'Settings' },
    credits: { heading: 'Credits' },
    columns: { command: 'Command', does: 'What it does', key: 'Name', setting: 'Setting' },
  },
  importGuide: `// Paste your lines here in place of this text, save, then type !parley import
// Rows that start with // are left out.
//
// # Code | Place | Name of its map page
// @ Speaker
// > What the players see happen (optional, for the next line)
// Title | When to use it | The words
// Title | When to use it | The words | Jukebox track | Length in seconds
//
// [cast]
// Speaker | Character | Name players see | Voice | Picture link
//
// [answers]
// Title | Words | End of the track's name | Length in seconds
//
// Only the first part of each row is needed in the cast.
// A line's track is called VO Speaker - Title unless you name another.
// A short answer's track is the speaker's voice, a hyphen, and the end given here.`,
};
