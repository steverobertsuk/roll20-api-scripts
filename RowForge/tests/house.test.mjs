// Tests for the house look shared by MidNiteShadow7's Mods: the welcome and
// ready cards, the show/hide setting and its One-Click checkbox, and colours
// that read in Roll20's light and dark themes. RowForge has no icon yet and is
// English only, so there is no icon or language-button test here.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addRow, buttonLinks, makeBomb, MASTER_BOMB, start } from './helpers.mjs';
import { createSandbox } from './roll20-stub.mjs';

const helpNotes = (api) =>
  api
    .ofType('handout')
    .find((h) => h.get('name') === 'RowForge - Help')
    .get('notes');

test('the first start shows the welcome card once, and later starts show nothing', () => {
  const api = createSandbox();
  api.ready();
  const welcome = api.allChat();
  assert.match(welcome, /is installed/);
  assert.match(welcome, /!rowforge set template selected/);
  assert.match(welcome, /Show the ready message at load/);
  assert.equal(api.modState().notices.installed, true);
  const again = createSandbox({ state: api.sandbox.state });
  again.ready();
  assert.doesNotMatch(again.allChat(), /is installed|is ready\./);
});

test('a game that already had RowForge does not see the welcome card', () => {
  const api = createSandbox({ state: { RowForge: { settings: { template: 'mule' } } } });
  api.ready();
  assert.doesNotMatch(api.allChat(), /is installed/);
  assert.equal(api.modState().settings.template, 'mule');
});

test('the ready card shows at load when the setting is on, with Hide at load', () => {
  const api = start();
  api.command('!rowforge set showReadyMessage on');
  assert.equal(api.modState().settings.showReadyMessage, true);
  assert.match(api.allChat(), /Show the ready message at load.*On/);
  const again = createSandbox({ state: api.sandbox.state });
  again.ready();
  const card = again.allChat();
  assert.match(card, /RowForge .* is ready\./);
  assert.match(card, /http:\/\/journal\.roll20\.net\/handout\//);
  assert.match(card, /!rowforge set showReadyMessage off/);
  again.command('!rowforge set showReadyMessage off');
  assert.equal(again.modState().settings.showReadyMessage, false);
});

test('the setting shows in the settings card and the Help handout', () => {
  const api = start();
  api.command('!rowforge settings');
  assert.match(api.lastChat(), /Show the ready message at load: Off/);
  assert.match(
    api.lastChat(),
    /set showReadyMessage \?\{Show the ready message at load\|On,on\|Off,off\}/
  );
  assert.match(helpNotes(api), /showReadyMessage/);
  assert.match(helpNotes(api), />Off</);
  api.command('!rowforge set showReadyMessage maybe');
  assert.match(api.lastChat(), /background:#fee2e2/, 'a value that is not on or off is refused');
  assert.equal(api.modState().settings.showReadyMessage, false);
});

test('a * in a settings prompt is sent as an entity, so Roll20 does not read italics', () => {
  const api = start();
  api.command('!rowforge settings');
  const link = buttonLinks(api).find((l) => l.startsWith('!rowforge set nameFields'));
  assert.match(link, /label, &#42;_name, &#42;_item\}$/);
  assert.doesNotMatch(api.lastChat(), /\*_name/);
});

test('One-Click checkboxes turn the ready message on, and an unticked box turns it off', () => {
  const globalconfig = { rowforge: { showReadyMessage: 'true' } };
  const api = createSandbox({ globals: { globalconfig } });
  api.ready();
  assert.equal(api.modState().settings.showReadyMessage, true);
  globalconfig.rowforge = { showReadyMessage: '' };
  const again = createSandbox({ state: api.sandbox.state, globals: { globalconfig } });
  again.ready();
  assert.equal(again.modState().settings.showReadyMessage, false);
  // A change in chat is kept while the One-Click option stays the same.
  again.command('!rowforge set showReadyMessage on');
  const third = createSandbox({ state: again.sandbox.state, globals: { globalconfig } });
  third.ready();
  assert.equal(third.modState().settings.showReadyMessage, true);
});

test('cards use the house slate colours with the forge-orange accent', () => {
  const api = start();
  api.command('!rowforge');
  const card = api.lastChat();
  assert.match(card, /background-color:#19212b/);
  assert.match(card, /border-bottom:2px solid #ff8a3d/);
  assert.doesNotMatch(card, /<img/, 'no icon until RowForge has one');
});

test('every chat message and handout sets its own background and text colour (light and dark themes)', () => {
  const api = start();
  addRow(api, 'mule', 'ranged-strikes', '-MASTERhouse00000001', { weapon: 'Master Odd' });
  const row = makeBomb(api);
  api.command('!rowforge');
  api.command('!rowforge masters --to kon');
  api.command(`!rowforge master --master ${MASTER_BOMB}`);
  api.command('!rowforge rows');
  api.command(`!rowforge reapply --row ${row.ref} --preview`);
  api.command('!rowforge reapply --all');
  api.command('!rowforge help');
  api.command('!rowforge settings');
  api.command('!rowforge set masterPrefix Master');
  api.command('!rowforge nonsense');
  api.command(`!rowforge forget --row ${row.ref}`);
  api.command('!rowforge', [], 'p1');
  assert.ok(api.chat.length > 10);
  for (const { text } of api.chat) {
    const html = text.replace(/^\/w (?:gm|"[^"]*") /, '');
    const first = /^<(div|table)\s+style="([^"]*)"/.exec(html);
    assert.ok(first, `starts with a styled box: ${html.slice(0, 80)}`);
    assert.match(first[2], /background/, `sets a background: ${html.slice(0, 80)}`);
    assert.match(first[2], /(^|;)color:/, `sets a text colour: ${html.slice(0, 80)}`);
  }
  const notes = helpNotes(api);
  assert.match(notes, /^<div style="[^"]*background:[^"]*;color:/);
  for (const [, style] of notes.matchAll(/<a href="[^"]*" style="([^"]*)"/g)) {
    assert.match(style, /color:/, 'every link sets its own colour');
  }
});
