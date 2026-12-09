// The start-up cards: the welcome card on first install, and the ready card
// at each sandbox start when "Show Ready Message" is on.

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createSandbox, restart } from './roll20-stub.mjs';

/**
 * Returns the start-up cards in chat.
 *
 * @param {object} api Sandbox API.
 * @returns {string[]} Card HTML.
 */
function readyCards(api) {
  return api.chat.filter((c) => /is ready/.test(c.text)).map((c) => c.text);
}

test('a first install gets the welcome card with Menu, Help and Settings', () => {
  const api = createSandbox();
  api.ready();
  const cards = readyCards(api);
  assert.equal(cards.length, 1);
  assert.match(cards[0], /href="!taskautomation"/);
  assert.match(cards[0], /journal\.roll20\.net\/handout\//);
  assert.match(cards[0], /!taskautomation config show/);
  assert.match(cards[0], /showReadyMessage on/);
  assert.doesNotMatch(cards[0], /showReadyMessage off/);
});

test('with the setting on, each restart sends the ready card with Hide at load', () => {
  let api = createSandbox();
  api.ready();
  api.command('!taskautomation config set showReadyMessage on');
  api = restart(api, 1000);
  const cards = readyCards(api);
  assert.equal(cards.length, 1);
  assert.match(cards[0], /!taskautomation config set showReadyMessage off/);
  assert.match(cards[0], /Hide at load/);
});

test('the Hide at load button turns the ready card off again', () => {
  let api = createSandbox();
  api.ready();
  api.command('!taskautomation config set showReadyMessage on');
  api.command('!taskautomation config set showReadyMessage off');
  api = restart(api, 1000);
  assert.equal(readyCards(api).length, 0);
});

test('the Mod page setting turns the ready card on', () => {
  let api = createSandbox();
  api.ready();
  const next = createSandbox({
    state: api.sandbox.state,
    now: api.now + 1000,
    objects: api.objects,
    globalconfig: { taskautomation: { showReadyMessage: 'on' } },
  });
  next.ready();
  assert.equal(readyCards(next).length, 1);
});
