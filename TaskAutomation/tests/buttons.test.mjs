// Buttons line up (house style, Blood and Honor's method): every button is a
// table cell of a fixed width (or an equal grid column) with a height set from
// the longest label, so buttons in a grid, list or column share one size.
// Labels wrap inside the button and are never cut short.

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createSandbox, restart } from './roll20-stub.mjs';

/**
 * Runs the commands that draw buttons and returns every card and handout.
 *
 * @returns {string[]} HTML.
 */
function renderEverything() {
  let api = createSandbox();
  api.ready();
  api.command('!taskautomation config set showReadyMessage on');
  api.command('!taskautomation config set playerView on');
  api = restart(api, 1000);
  for (const line of [
    '!taskautomation',
    '!taskautomation template list',
    '!taskautomation template add montage',
    '!taskautomation definition list',
    '!taskautomation definition show --id montage',
    '!taskautomation instance list',
    '!taskautomation schedule list',
    '!taskautomation dashboard open',
    '!taskautomation report missed',
    '!taskautomation stop-all',
  ]) {
    api.command(line);
  }
  api.advance(5000);
  const html = api.chat.map((c) => c.text);
  for (const o of api.objects.values()) {
    if (o.attrs._type === 'handout' && /^TaskAutomation - /.test(o.attrs.name)) {
      html.push(o.attrs.notes);
    }
  }
  return html;
}

const BUTTON_CELL =
  /<td( colspan="\d+")? style="([^"]*)"><a href="([^"]*)" style="([^"]*)">([^<]*)<\/a><\/td>/g;

test('every button is drawn by a table cell with a set height, and its label wraps', () => {
  const html = renderEverything();
  let count = 0;
  for (const text of html) {
    const anchors = (text.match(/<a href="(!|http:\/\/journal)/g) || []).length;
    const cells = [...text.matchAll(BUTTON_CELL)];
    assert.equal(cells.length, anchors, `every button is a cell: ${text.slice(0, 120)}`);
    for (const [, span, cell, , anchor, label] of cells) {
      count += 1;
      assert.match(cell, /height:[\d.]+em/, `${label}: ${cell}`);
      assert.ok(span || /width:[\d.]+(px|%)/.test(cell), `${label} has a fixed width: ${cell}`);
      assert.match(anchor, /white-space:normal/, `${label} wraps inside the button`);
      assert.doesNotMatch(anchor, /overflow:hidden|text-overflow/, `${label} is not cut short`);
    }
  }
  assert.ok(count > 30, `found ${count} buttons`);
});

test('the buttons of one grid, list or column share one height', () => {
  for (const text of renderEverything()) {
    for (const [table] of text.matchAll(/<table style="[^"]*border-spacing[^"]*">.*?<\/table>/g)) {
      const heights = new Set(
        [...table.matchAll(/<td[^>]*style="[^"]*height:([\d.]+em)/g)].map((m) => m[1])
      );
      assert.ok(heights.size <= 1, `one height per table: ${[...heights]}`);
    }
  }
});

test('a single leftover button spans the whole grid row', () => {
  const menu = renderEverything().find((text) => text.includes('Missed work'));
  assert.ok(menu);
  const rows = [...menu.matchAll(/<tr>(.*?)<\/tr>/g)].map((m) => m[1]);
  for (const row of rows.filter((r) => r.includes('<a '))) {
    const cells = row.match(/<td/g).length;
    assert.ok(cells === 2 || row.includes('colspan="2"'), row.slice(0, 120));
  }
});
