import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createGame } from './roll20-stub.mjs';

const TEXT = `// Notes are left out
# 1A | The Toll Bridge | Adventure 1A - The Toll Bridge
@ Big Dunstan
> He leans on the barrier.
Opening price | The party arrives | [slowly] Four hundred gold, please. Each. | VO 0001 | 4
Rings the bell | He rings it | That's my bell. | VO 0002 | 2.5
@ Prudence
Warning | They look lost | Don't pay him.
Yes | They ask her | Yes, of course. | VO 0004 | 1
# R3 | River Bridge
@ Sir Oswin
Challenge | None shall pass
[cast]
Big Dunstan | | | in-blake
Prudence | Clerk | A clerk
[answers]
Yes | Yes. | 03-yes
No | No. | 04-no | 1
`;

/** Puts text in the import handout, as Roll20's editor stores it. */
function write(game, text) {
  let [handout] = game.sandbox.findObjs({ _type: 'handout', name: 'Parley - Import' });
  if (!handout) {
    game.run('import');
    [handout] = game.sandbox.findObjs({ _type: 'handout', name: 'Parley - Import' });
  }
  const html = text
    .split('\n')
    .map((row) => row.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'))
    .map((row) => `<p>${row || '<br>'}</p>`)
    .join('');
  handout.set('notes', html);
}

const TRACKS = ['VO 0001', 'vo_0002.mp3', 'VO 0004', 'in-blake-03-yes', 'Tavern Music'];

/** A game with the test lines imported and most of their recordings. */
function ready(text = TEXT) {
  const game = createGame();
  TRACKS.forEach((title) =>
    game.add('jukeboxtrack', { title, playing: false, softstop: false, loop: true, volume: 30 })
  );
  game.add('character', {
    _id: 'dun',
    name: 'Big Dunstan',
    avatar: 'https://files.d20.io/images/1/max.png?1',
  });
  game.add('character', { _id: 'clerk', name: 'Clerk', avatar: '' });
  write(game, text);
  game.run('import yes');
  return game;
}

const line = (game, title) => game.saved.lines.find((l) => l.title === title);
const speaker = (game, name) => game.saved.speakers.find((s) => s.name === name);
const place = (game, code) => game.saved.places.find((p) => p.code === code);
const track = (game, title) => game.sandbox.findObjs({ _type: 'jukeboxtrack', title })[0];
const last = (game) => game.chat.at(-1).text;
const sent = (game) => game.chat.filter((c) => c.archived);
/** Ends a clip as Roll20 does with a GM online. */
const endClip = (game, title) => game.change(track(game, title), { softstop: true });

test('the first start says welcome once, and later starts say nothing', () => {
  const game = createGame();
  assert.match(game.said(), /is installed/);
  const again = game.restart();
  assert.equal(again.chat.length, 0);
  again.run('set showReadyMessage on');
  assert.match(again.restart().said(), /is ready/);
});

test('the import handout is made with instructions, for the GM only', () => {
  const game = createGame();
  game.run('import');
  const [handout] = game.sandbox.findObjs({ _type: 'handout', name: 'Parley - Import' });
  assert.equal(handout.get('inplayerjournals'), '');
  const from = game.chat.length;
  game.run('import');
  assert.match(game.said(from), /nothing to import/);
  assert.doesNotMatch(game.said(from), /Rows left out/);
});

test('an import saves places, speakers, lines, cast and answers', () => {
  const game = ready();
  const { places, lines, answers } = game.saved;
  assert.equal(places.length, 2);
  assert.equal(place(game, '1A').page, 'Adventure 1A - The Toll Bridge');
  assert.equal(lines.length, 5);
  const opening = line(game, 'Opening price');
  assert.equal(opening.words, 'Four hundred gold, please. Each.');
  assert.equal(opening.scene, 'He leans on the barrier.');
  assert.equal(opening.track, 'VO 0001');
  assert.equal(opening.secs, 4);
  assert.equal('scene' in line(game, 'Rings the bell'), false);
  assert.equal(line(game, 'Challenge').words, 'None shall pass');
  assert.equal(speaker(game, 'Big Dunstan').voice, 'in-blake');
  assert.equal(speaker(game, 'Prudence').shown, 'A clerk');
  assert.deepEqual(
    [...answers].map((a) => a.title),
    ['Yes', 'No']
  );
});

test('checking the text saves nothing', () => {
  const game = createGame();
  write(game, TEXT);
  game.run('import');
  assert.match(game.said(), /5<\/strong> new lines/);
  assert.equal(game.saved.lines.length, 0);
});

test('reads text pasted in other ways', () => {
  const game = createGame();
  game.run('import');
  const [handout] = game.sandbox.findObjs({ _type: 'handout', name: 'Parley - Import' });
  handout.set(
    'notes',
    '<div><b># X1</b>&nbsp;|&nbsp;Here</div><div>@ Zo&euml; &#38; &#x41;l</div>Hi | Caf\u00e9 &lt;b&gt; &amp;amp; | Hello&nbsp; there<br/>Bye | x | Go on.<br>'
  );
  game.run('import yes');
  assert.equal(game.saved.speakers[0].name, 'Zo&euml; & Al');
  assert.equal(line(game, 'Hi').when, 'Caf\u00e9 <b> &amp;');
  assert.equal(line(game, 'Hi').words, 'Hello there');
  assert.equal(line(game, 'Bye').words, 'Go on.');
});

test('rows that cannot be read are listed by number, and the rest are kept', () => {
  const game = createGame();
  write(
    game,
    [
      'Lost | x | No place yet.',
      '# A | A',
      'Lost | x | No speaker yet.',
      '@ Bo',
      'Only a title',
      'Good | x | Fine.',
      'good! | y | Again.',
      'Slow | x | Words | t | abc',
      'Empty | x | [sigh]',
      '[cast]',
      'Bo | | | | http://example.com/a.png',
      '[answers]',
      'Yes',
      'No | No. | 04-no | long',
    ].join('\n')
  );
  const from = game.chat.length;
  game.run('import');
  const said = game.said(from);
  assert.match(said, /Rows left out: 9/);
  for (const row of [1, 3, 5, 7, 8, 9, 11]) {
    assert.match(said, new RegExp(`Row ${row}:`));
  }
  assert.match(said, /And 1 more/);
  game.run('import yes');
  assert.equal(game.saved.lines.length, 1);
});

test('importing again keeps numbers and sent marks, and keeps missing lines until told', () => {
  const game = ready();
  const { id } = line(game, 'Rings the bell');
  game.run(`send ${id}`);
  write(game, TEXT.replace("That's my bell.", 'Mind the bell.').replace(/Challenge.*\n/, ''));
  let from = game.chat.length;
  game.run('import');
  assert.match(game.said(from), /1<\/strong> changed/);
  assert.match(game.said(from), /3<\/strong> lines with no changes/);
  assert.match(game.said(from), /1<\/strong> saved lines that are not/);
  from = game.chat.length;
  game.run('import yes');
  assert.match(game.said(from), /Sir Oswin: Challenge/);
  assert.equal(line(game, 'Rings the bell').id, id);
  assert.equal(line(game, 'Rings the bell').words, 'Mind the bell.');
  assert.equal(line(game, 'Rings the bell').sent, 1);
  assert.equal(line(game, 'Challenge').gone, true);
  game.run('import remove no');
  assert.equal(game.saved.lines.length, 5);
  game.run('import remove yes');
  assert.equal(game.saved.lines.length, 4);
  assert.equal(speaker(game, 'Sir Oswin'), undefined);
  assert.equal(place(game, 'R3'), undefined);
});

test('a text with only a cast changes no lines', () => {
  const game = ready();
  write(game, '[cast]\nSir Oswin | | | in-ann');
  game.run('import yes');
  assert.equal(speaker(game, 'Sir Oswin').voice, 'in-ann');
  assert.ok(game.saved.lines.every((l) => !l.gone));
  assert.equal(game.saved.answers.length, 2);
});

test('clearing the text leaves the lines saved', () => {
  const game = ready();
  game.run('import clear');
  assert.doesNotMatch(game.notes('Parley - Import'), /Four hundred/);
  assert.equal(game.saved.lines.length, 5);
});

test('sending posts as the character, plays the clip, and marks the line', () => {
  const game = ready();
  game.run(`send ${line(game, 'Opening price').id}`);
  const [card] = sent(game);
  assert.equal(card.who, 'character|dun');
  assert.match(card.text, /med\.png/);
  assert.match(card.text, /He leans on the barrier/);
  assert.deepEqual(game.jukebox(), ['VO 0001']);
  const clip = track(game, 'VO 0001');
  assert.equal(clip.get('loop'), false);
  assert.equal(clip.get('volume'), 100);
  assert.equal(line(game, 'Opening price').sent, 1);
});

test('a speaker shown under another name does not give the real one away', () => {
  const game = ready();
  game.run(`send ${line(game, 'Warning').id}`);
  const [card] = sent(game);
  assert.equal(card.who, 'A clerk');
  assert.doesNotMatch(card.text, /Prudence/);
  game.wait(2000);
  assert.match(game.notes('Dialogue'), /A clerk:/);
  assert.doesNotMatch(game.notes('Dialogue'), /Prudence/);
});

test('a preview is whispered, silent and not marked', () => {
  const game = ready();
  const from = game.chat.length;
  game.run(`preview ${line(game, 'Opening price').id}`);
  assert.match(game.said(from), /Four hundred gold/);
  assert.equal(sent(game).length, 0);
  assert.deepEqual(game.jukebox(), []);
  assert.equal(line(game, 'Opening price').sent, undefined);
});

test('only lines sent to players stay in the chat log', () => {
  const game = ready();
  const { id } = line(game, 'Opening price');
  const dun = speaker(game, 'Big Dunstan').id;
  const toll = place(game, '1A').id;
  for (const command of [
    '',
    'here',
    'places',
    `place ${toll}`,
    'speakers',
    `speaker ${dun}`,
    `answers ${dun}`,
    'find bell',
    'found 0',
    `preview ${id}`,
    'recordings',
    'recordings missing',
    'import',
    `journal place ${toll}`,
    'journals',
    'party',
    'set',
    'help',
    'nonsense',
    'send 999',
  ]) {
    const from = game.chat.length;
    game.run(command);
    const cards = game.chat.slice(from);
    assert.ok(cards.length > 0, command);
    for (const card of cards) {
      assert.equal(card.archived, false, command);
      assert.match(card.text, /^\/w gm /, command);
    }
  }
  assert.deepEqual(
    game.logs.filter((l) => /Error/.test(l)),
    []
  );
});

test('buttons name lines by number, never by their words', () => {
  const game = ready();
  game.run('find four hundred');
  game.run(`speaker ${speaker(game, 'Big Dunstan').id}`);
  const links = game.chat.flatMap(({ text }) =>
    [...text.matchAll(/href="([^"]*)"/g)].map((m) => m[1])
  );
  assert.ok(links.length > 10);
  for (const link of links) {
    assert.doesNotMatch(decodeURIComponent(link), /hundred|Opening|bell/i);
  }
});

test('chat markup in a line is shown, not run', () => {
  const game = ready(
    '# A | A\n@ Bo\nOdd | x | A *very* odd ~line~ @{x.hp} %{y.z} #mac {{a}} <i>b</i> `c`'
  );
  game.run(`send ${line(game, 'Odd').id}`);
  const { text } = sent(game)[0];
  const words = text.replaceAll(/<[^>]*>/g, '').replaceAll(/&(#\d+|\w+);/g, '');
  assert.doesNotMatch(words, /[*~@%{}#`[\]|]/);
  assert.match(
    game.said(),
    /A \*very\* odd ~line~ @\{x\.hp\} %\{y\.z\} #mac \{\{a\}\} <i>b<\/i> `c`/
  );
  game.run('send [[1d6]]');
  assert.equal(sent(game).length, 1);
});

test('sending another line stops the voice, and leaves music alone', () => {
  const game = ready();
  track(game, 'Tavern Music').set('playing', true);
  game.run(`send ${line(game, 'Opening price').id}`);
  game.run(`send ${line(game, 'Rings the bell').id}`);
  assert.deepEqual(game.jukebox(), ['vo_0002.mp3', 'Tavern Music']);
});

test('the next line waits for the clip to end', () => {
  const game = ready();
  game.run(`send ${line(game, 'Opening price').id}`);
  game.run(`next ${line(game, 'Rings the bell').id}`);
  assert.equal(sent(game).length, 1);
  assert.match(game.said(), /Up next/);
  game.wait(4300);
  endClip(game, 'VO 0001');
  assert.equal(sent(game).length, 2);
  assert.deepEqual(game.jukebox(), ['vo_0002.mp3']);
  assert.equal(track(game, 'VO 0001').get('softstop'), false);
});

test('the next line comes without an end event too', () => {
  const game = ready();
  game.run(`send ${line(game, 'Opening price').id}`);
  game.run(`next ${line(game, 'Rings the bell').id}`);
  game.wait(6400);
  assert.equal(sent(game).length, 1);
  game.wait(200);
  assert.equal(sent(game).length, 2);
  game.wait(5100);
  assert.deepEqual(game.jukebox(), []);
});

test('a clip of unknown length is given plenty of time, then stopped', () => {
  const game = ready(TEXT.replace('VO 0001 | 4', 'VO 0001'));
  game.run(`send ${line(game, 'Opening price').id}`);
  game.wait(9000);
  assert.deepEqual(game.jukebox(), ['VO 0001']);
  game.wait(1000);
  assert.deepEqual(game.jukebox(), []);
});

test('a waiting line without a recording does not hold up the rest', () => {
  const game = ready();
  game.run(`send ${line(game, 'Opening price').id}`);
  game.run(`next ${line(game, 'Warning').id}`);
  game.run(`next ${line(game, 'Rings the bell').id}`);
  game.wait(4300);
  endClip(game, 'VO 0001');
  assert.equal(sent(game).length, 3);
  assert.deepEqual(game.jukebox(), ['vo_0002.mp3']);
});

test('next with nothing playing sends at once', () => {
  const game = ready();
  game.run(`next ${line(game, 'Opening price').id}`);
  assert.equal(sent(game).length, 1);
});

test('the same clip starts again only after a gap', () => {
  const game = ready();
  const { id } = line(game, 'Opening price');
  game.run(`send ${id}`);
  game.wait(1500);
  game.run(`send ${id}`);
  assert.deepEqual(game.jukebox(), []);
  game.wait(990);
  assert.deepEqual(game.jukebox(), []);
  game.wait(20);
  assert.deepEqual(game.jukebox(), ['VO 0001']);
});

test('stop talking clears the voice and the queue, and so does the Jukebox', () => {
  for (const stop of [
    (game) => game.run('stop'),
    (game) => game.change(track(game, 'VO 0001'), { playing: false }),
  ]) {
    const game = ready();
    game.run(`send ${line(game, 'Opening price').id}`);
    game.run(`next ${line(game, 'Rings the bell').id}`);
    game.wait(1000);
    stop(game);
    game.wait(60000);
    assert.equal(sent(game).length, 1);
    assert.deepEqual(game.jukebox(), []);
  }
});

test('the stray event after a restart of the same clip does not clear the queue', () => {
  const game = ready();
  const { id } = line(game, 'Opening price');
  game.run(`send ${id}`);
  game.wait(1500);
  game.run(`send ${id}`);
  game.run(`next ${line(game, 'Rings the bell').id}`);
  game.wait(120);
  game.change(track(game, 'VO 0001'), { playing: false, softstop: false });
  game.wait(2000);
  assert.deepEqual(game.jukebox(), ['VO 0001']);
  game.change(track(game, 'VO 0001'), { playing: true, softstop: false });
  game.wait(5500);
  assert.equal(sent(game).length, 3);
});

test('a voice left playing by a restart is stopped, and music is not', () => {
  const game = ready();
  game.run(`send ${line(game, 'Opening price').id}`);
  track(game, 'Tavern Music').set('playing', true);
  assert.deepEqual(game.restart().jukebox(), ['Tavern Music']);
});

test('the queue has a limit', () => {
  const game = ready();
  game.run(`send ${line(game, 'Opening price').id}`);
  for (let i = 0; i < 21; i += 1) {
    game.run(`next ${line(game, 'Rings the bell').id}`);
  }
  assert.match(last(game), /Too many lines/);
});

test('short answers use the voice, or the speaker’s own line', () => {
  const game = ready();
  const [yes, no] = game.saved.answers;
  const dun = speaker(game, 'Big Dunstan');
  const pru = speaker(game, 'Prudence');
  game.run(`answers ${dun.id}`);
  assert.match(game.said(), /1 of 2 have no recording/);
  game.run(`send ${dun.id}.${yes.id}`);
  assert.deepEqual(game.jukebox(), ['in-blake-03-yes']);
  game.run(`send ${pru.id}.${yes.id}`);
  assert.deepEqual(game.jukebox(), ['VO 0004']);
  assert.match(sent(game).at(-1).text, /Yes, of course/);
  game.run(`send ${pru.id}.${no.id}`);
  assert.deepEqual(game.jukebox(), []);
  assert.match(sent(game).at(-1).text, />No\.</);
  game.wait(2000);
  assert.equal(game.notes('Dialogue'), undefined);
});

test('the players’ handout holds only what they have heard, by place', () => {
  const game = ready();
  game.run(`send ${line(game, 'Challenge').id}`);
  game.run(`send ${line(game, 'Rings the bell').id}`);
  game.run(`preview ${line(game, 'Opening price').id}`);
  game.wait(1100);
  const [handout] = game.sandbox.findObjs({ _type: 'handout', name: 'Dialogue' });
  assert.equal(handout.get('inplayerjournals'), 'all');
  const notes = game.notes('Dialogue');
  assert.ok(notes.indexOf('River Bridge') < notes.indexOf('The Toll Bridge'));
  assert.match(notes, /my bell/);
  assert.doesNotMatch(notes, /Four hundred|He rings it|Rings the bell/);
  game.run('party');
  assert.equal(line(game, 'Challenge').sent, 1);
  game.run('party new');
  game.wait(1100);
  assert.equal(line(game, 'Challenge').sent, undefined);
  assert.match(game.notes('Dialogue'), /Nobody has spoken yet/);
});

test('the players’ handout can be turned off', () => {
  const game = ready();
  game.run('set playersHandout off');
  game.run(`send ${line(game, 'Challenge').id}`);
  game.wait(1100);
  assert.equal(game.notes('Dialogue'), undefined);
});

test('here follows the players, then the GM', () => {
  const game = ready();
  const page = game.sandbox.getObj('page', 'page1');
  const here = () => {
    const from = game.chat.length;
    game.run('here');
    return game.said(from);
  };
  assert.match(here(), /No place in your dialogue/);
  page.set('name', 'Adventure 1A - The Toll Bridge');
  assert.match(here(), /1A: The Toll Bridge/);
  page.set('name', 'Journey R1, R3, R14 - Crossing');
  assert.match(here(), /R3: River Bridge/);
  page.set('name', 'Journey R31 - Elsewhere');
  assert.match(here(), /No place in your dialogue/);
  game.sandbox.getObj('page', 'page2').set('name', 'The River Bridge at night');
  game.sandbox.getObj('player', 'gm1').set('_lastpage', 'page2');
  assert.match(here(), /R3: River Bridge/);
});

test('search looks at speaker, title, when and words, and pages without the words', () => {
  const many = Array.from({ length: 12 }, (_, i) => `Line ${i} | when ${i} | Secret ${i}.`);
  const game = ready(`# A | A\n@ Bo\n${many.join('\n')}`);
  const find = (words) => {
    const from = game.chat.length;
    game.run(`find ${words}`);
    return game.said(from);
  };
  assert.match(find('bo secret'), /Found: 12/);
  assert.match(last(game), /found%208|found 8/);
  const from = game.chat.length;
  game.run('found 8');
  assert.match(game.said(from), /9 to 12 of 12/);
  assert.match(find('SECRET 11'), /Found: 1</);
  assert.match(find('nothing'), /No line has/);
  assert.match(find(''), /Found: 0/);
});

test('the recordings card counts what is there', () => {
  const game = ready();
  game.add('jukeboxtrack', { title: 'VO-0001', playing: false });
  const from = game.chat.length;
  game.run('recordings');
  // Lines: 0001, 0002 and 0004; answers: Big Dunstan's yes. Missing: two lines and his no.
  assert.match(game.said(from), /Found: 4/);
  assert.match(game.said(from), /Missing: 3/);
  assert.match(game.said(from), /More than one track: 1/);
  game.run('recordings missing');
  assert.match(game.said(from), /VO Prudence - Warning/);
  assert.match(game.said(from), /in-blake-04-no/);
});

test('voice journals are made, refreshed and deleted on demand', () => {
  const game = ready();
  const toll = place(game, '1A').id;
  game.run(`journal place ${toll}`);
  game.run(`journal place ${toll}`);
  game.run(`journal speaker ${speaker(game, 'Sir Oswin').id}`);
  assert.equal(game.saved.journals.length, 2);
  const name = 'Parley - Voices - 1A: The Toll Bridge';
  const [handout] = game.sandbox.findObjs({ _type: 'handout', name });
  assert.equal(handout.get('inplayerjournals'), '');
  assert.match(game.notes(name), /Four hundred gold/);
  assert.doesNotMatch(game.notes(name), /None shall pass/);
  write(game, TEXT.replace('Four hundred', 'Five hundred').replace(/# R3[\s\S]*?pass\n/, ''));
  game.run('import yes');
  assert.match(game.notes(name), /Five hundred gold/);
  game.run('import remove yes');
  assert.equal(game.saved.journals.length, 1);
  const mine = game.add('handout', { name: 'Parley - Voices - Mine' });
  game.run('journals delete all');
  assert.equal(game.saved.journals.length, 0);
  assert.equal(game.notes(name), undefined);
  assert.ok(game.objects.has(mine.id));
});

test('players are refused', () => {
  const game = ready();
  const from = game.chat.length;
  for (const command of ['', 'send 1', 'find bell', 'import yes', 'stop']) {
    game.run(command, { playerid: 'p1' });
  }
  assert.ok(
    game.chat.slice(from).every((c) => /^\/w "?Ada/.test(c.text) && /Only the GM/.test(c.text))
  );
  assert.equal(game.chat.length, from + 5);
});

test('other Mods can use the API', () => {
  const game = ready();
  const { Parley } = game.sandbox;
  assert.equal(Parley.say('big dunstan/opening price'), true);
  assert.equal(Parley.isSpeaking(), true);
  assert.equal(Parley.say(line(game, 'Rings the bell').id, { next: true }), true);
  assert.equal(sent(game).length, 1);
  assert.equal(Parley.say('Nobody/Nothing'), false);
  Parley.stop();
  assert.equal(Parley.isSpeaking(), false);
  const [first] = Parley.list();
  assert.equal(first.place, '1A');
  assert.equal(first.sent, true);
});

test('settings are checked, and the options page can change its own', () => {
  const game = ready();
  game.run('set voiceVolume 40');
  assert.equal(game.saved.config.voiceVolume, 40);
  game.run('set voiceVolume loud');
  assert.match(last(game), /cannot use that setting/);
  game.run('set constructor x');
  assert.match(last(game), /cannot use that setting/);
  game.run('set pictures off');
  game.run(`send ${line(game, 'Opening price').id}`);
  assert.doesNotMatch(sent(game)[0].text, /<img/);
  assert.equal(track(game, 'VO 0001').get('volume'), 40);
  const other = createGame({ globals: { globalconfig: { parley: { showReadyMessage: 'true' } } } });
  assert.equal(other.saved.config.showReadyMessage, true);
});

test('damaged saved data is repaired', () => {
  const game = createGame({ state: { Parley: { lines: 'x', config: null, places: null } } });
  game.run('');
  assert.deepEqual([...game.saved.lines], []);
  assert.equal(game.saved.config.voiceVolume, 100);
});

test('every piece of text exists', () => {
  const game = ready();
  const dun = speaker(game, 'Big Dunstan').id;
  ['', 'help', 'set', 'recordings', 'import', 'journals', `answers ${dun}`, 'party'].forEach((c) =>
    game.run(c)
  );
  // A missing text shows as its key, such as "buttons.menu".
  assert.doesNotMatch(
    game.chat.map((c) => c.text.replaceAll(/<[^>]*>/g, ' ')).join(' '),
    /\b(?:buttons|titles|errors|help|import|settings|marks|problems|journals|recordings)\.[a-z]+/i
  );
});

test('the Help handout is for the GM, and is written once per version', () => {
  const game = createGame();
  const [handout] = game.sandbox.findObjs({ _type: 'handout', name: 'Parley - Help' });
  assert.equal(handout.get('inplayerjournals'), undefined);
  assert.match(game.notes('Parley - Help'), /Writing your lines/);
  assert.doesNotMatch(game.notes('Parley - Help'), /handout\.\w+|undefined/);
  handout.set('notes', 'mine');
  game.restart();
  assert.equal(handout.get('notes'), 'mine');
});

test('a clip that finished by itself can play again at once', () => {
  const game = ready();
  const { id } = line(game, 'Opening price');
  game.run(`send ${id}`);
  game.wait(4300);
  endClip(game, 'VO 0001');
  game.run(`send ${id}`);
  assert.deepEqual(game.jukebox(), ['VO 0001']);
});
