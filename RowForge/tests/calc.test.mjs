// RowForge tests: %%calc:…%% and %%attr:…%%, with which a master works out a
// number for the character a row is made on.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addRow, rowsOf, start } from './helpers.mjs';

const MASTER = '-MASTERcalc000000001';
const REF = `mule|ranged-strikes|${MASTER}`;
const value = (fields, name) => fields[name]?.get('current');

/**
 * Starts a game with a master whose numbers are calculations, and gives Kon
 * the attributes they read.
 *
 * @param {Record<string, string>} [extra] More master fields.
 * @param {object} [options] createSandbox options.
 * @returns {object} Sandbox controls.
 */
function startCalc(extra = {}, options = {}) {
  const api = start(options);
  addRow(api, 'mule', 'ranged-strikes', MASTER, {
    weapon: 'Master Calc',
    weapon_rank: '2',
    weapon_item: '%%ask:Item bonus|0%%',
    weapon_ability_select: '@{dexterity_modifier}',
    weapon_ability: '%%calc:@{weapon_ability_select}%%',
    weapon_proficiency: '%%calc:min(1,@{weapon_rank})*@{level}+@{weapon_rank}%%',
    weapon_strike:
      '%%calc:@{weapon_ability}+@{weapon_proficiency}+@{weapon_item}+@{weapon_temporary}%%',
    weapon_display: 'T +%%calc:@{weapon_strike}%% (level %%attr:level%%)',
    ...extra,
  });
  api.add('attribute', { _characterid: 'kon', name: 'level', current: '2', max: '20' });
  api.add('attribute', { _characterid: 'kon', name: 'dexterity_modifier', current: 4 });
  api.advance(5000);
  return api;
}

/**
 * Makes a row on Kon from the calculating master.
 *
 * @param {object} api Sandbox controls.
 * @param {string} [item='1'] The item bonus answered.
 * @returns {{id: string, fields: Record<string, object>}} The new row.
 */
function make(api, item = '1') {
  api.command(`!rowforge create --master ${REF} --to kon --name Bow --a Item bonus|${item}`);
  const rows = rowsOf(api, 'kon', 'ranged-strikes');
  const id = Object.keys(rows)[0];
  return { id, fields: rows[id] };
}

test('a master works out numbers from the character and from the row itself', () => {
  const api = startCalc();
  const row = make(api);
  assert.match(api.lastChat(), /Row created/);
  // The ability select holds a reference, which is followed.
  assert.equal(value(row.fields, 'weapon_ability'), '4');
  // Trained at level 2: level + rank.
  assert.equal(value(row.fields, 'weapon_proficiency'), '4');
  // One calculation reads another, an answer, and a field the row does not have (0).
  assert.equal(value(row.fields, 'weapon_strike'), '9');
  assert.equal(value(row.fields, 'weapon_display'), 'T +9 (level 2)');
  assert.equal(value(row.fields, 'weapon_ability_select'), '@{dexterity_modifier}');
});

test('sums: brackets, comparisons, functions, max values and sheet defaults', () => {
  const api = startCalc(
    {
      a: '%%calc:(1+2)*3-4/8%%',
      b: '%%calc:floor(7/2)+ceil(7/2)+round(2.5)+abs(-3)+max(1,@{level},-2)%%',
      c: '%%calc:(@{level}>=2)+(@{level}==3)*10+(@{level}!=3)*100%%',
      d: '%%calc:@{level|max}-@{level}%%',
      e: '%%calc:-@{strikes_map2}*2%%',
      f: '%%attr:level|max%% / %%attr:nothing%%.',
    },
    { sheetDefaults: { strikes_map2: '-5' } }
  );
  const { fields } = make(api);
  assert.equal(value(fields, 'a'), '8.5');
  assert.equal(value(fields, 'b'), '15');
  assert.equal(value(fields, 'c'), '101');
  assert.equal(value(fields, 'd'), '18');
  assert.equal(value(fields, 'e'), '10');
  assert.equal(value(fields, 'f'), '20 / .');
});

test('a calculation that cannot be worked out stops the row being made', () => {
  for (const [bad, reason] of [
    ['%%calc:@{weapon}+1%%', /&quot;weapon&quot; is not a number/],
    ['%%calc:1/(@{level}-2)%%', /cannot divide by zero/],
    ['%%calc:@{loop}+1%%', /&quot;loop&quot; refers to itself/],
  ]) {
    const api = startCalc({ loop: bad });
    make(api);
    assert.match(api.lastChat(), /could not be worked out/);
    assert.match(api.lastChat(), reason);
    assert.deepEqual(rowsOf(api, 'kon', 'ranged-strikes'), {});
  }
});

test('text that is not a calculation is left as typed and listed', () => {
  const api = startCalc({ odd: '%%calc:2+%% and %%calc:sqrt(4)%% and %%calc:2 3%%' });
  const { fields } = make(api);
  assert.equal(value(fields, 'odd'), '%%calc:2+%% and %%calc:sqrt(4)%% and %%calc:2 3%%');
  assert.match(api.lastChat(), /Not understood/);
});

test('a re-apply works calculations out again from the row as it now stands', () => {
  const api = startCalc();
  const row = make(api);
  // The character levels up and the row's rank is raised on the sheet.
  api
    .ofType('attribute')
    .find((a) => a.get('name') === 'level')
    .set('current', '5');
  row.fields.weapon_rank.set('current', '4');
  api.advance(5000);
  api.command(`!rowforge reapply --row kon|ranged-strikes|${row.id}`);
  assert.equal(value(row.fields, 'weapon_proficiency'), '9');
  // The strike reads the row's proficiency as it was when this re-apply began.
  assert.equal(value(row.fields, 'weapon_strike'), '9');
  api.advance(5000);
  api.command(`!rowforge reapply --row kon|ranged-strikes|${row.id}`);
  assert.equal(value(row.fields, 'weapon_strike'), '14');
  assert.equal(value(row.fields, 'weapon_rank'), '4', 'the hand-made change is kept');
});

test('the public object works out a calculation', () => {
  const api = startCalc();
  const lookup = (name) => ({ level: '3' })[name];
  assert.equal(api.sandbox.RowForge.render('L%%calc:@{level}*2+1%%', { lookup }), 'L7');
});
