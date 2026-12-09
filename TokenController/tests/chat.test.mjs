import assert from 'node:assert/strict';
import { test } from 'node:test';
import { button, buttonLines } from '../src/chat.js';

// Ten full-width characters are 125 px wide; ten ordinary letters about 72 px.
// In a 100 px button (88 px of text room) the first need two lines, the second one.
test('the line guess counts every CJK and full-width range as wide', () => {
  for (const cp of [0x2e80, 0x9fff, 0xac00, 0xd7af, 0xf900, 0xfaff, 0xff00, 0xffef]) {
    const label = String.fromCodePoint(cp).repeat(10);
    assert.equal(buttonLines([button(label, '!x')], 100), 2, `U+${cp.toString(16)}`);
  }
  // Just outside the ranges: an ordinary-width character
  for (const cp of [0xd7b0, 0xf8ff, 0xfb00]) {
    const label = String.fromCodePoint(cp).repeat(10);
    assert.equal(buttonLines([button(label, '!x')], 100), 1, `U+${cp.toString(16)}`);
  }
});
