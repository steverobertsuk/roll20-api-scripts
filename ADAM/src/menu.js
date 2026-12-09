import { ALLOWED_STATES, COMMAND, COLOR_MUTED } from './constants.js';
import { getTokenState, getTokenProfile, getTokenProfileId, getSettings } from './state.js';
import {
  escapeHtml,
  getSafeTokenName,
  whisperSender,
  buildButton,
  buildButtonGrid,
  buildSecondaryButton,
  buildSectionLabel,
  buildRow,
} from './messages.js';
import { t } from './i18n.js';

const DIRECTION_LABELS = {
  n: 'N',
  ne: 'NE',
  e: 'E',
  se: 'SE',
  s: 'S',
  sw: 'SW',
  w: 'W',
  nw: 'NW',
};

// The eight directions laid out as a compass; the centre cell is empty.
const COMPASS_ROWS = [
  ['nw', 'n', 'ne'],
  ['w', null, 'e'],
  ['sw', 's', 'se'],
];

/**
 * Builds a 3 x 3 compass of direction buttons.
 *
 * @param {string} flag Command flag, such as 'move' or 'face'.
 * @param {string} current Direction the token faces, shown as a primary button.
 * @returns {string} HTML table.
 */
function buildCompass(flag, current) {
  const rows = COMPASS_ROWS.map((row) => {
    const cells = row.map((d) => {
      if (!d) {
        return `<td style="width:33%;padding:2px;text-align:center;color:${COLOR_MUTED}">&#9679;</td>`;
      }
      const make = d === current ? buildButton : buildSecondaryButton;
      const button = make(DIRECTION_LABELS[d], `${COMMAND} --${flag} ${d}`).replace(
        'display:inline-block;margin:1px 2px',
        'display:block;margin:0;text-align:center'
      );
      return `<td style="width:33%;padding:2px">${button}</td>`;
    });
    return `<tr>${cells.join('')}</tr>`;
  });
  return `<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0">${rows.join('')}</table>`;
}

/**
 * Whispers the A.D.A.M. control deck menu to the command sender for the given token.
 *
 * @param {object} msg Roll20 chat message object.
 * @param {object} token Roll20 graphic token object.
 * @returns {void}
 */
export function showTokenMenu(msg, token) {
  const { language } = getSettings();
  const tokenId = token.get('_id');
  const tokenState = getTokenState(tokenId);
  const profileId = getTokenProfileId(tokenId);
  const profile = getTokenProfile(tokenId);
  const tokenName = getSafeTokenName(token, 'Unknown Token');
  const facing = tokenState.currentDirection || 's';

  const stateButtons = ALLOWED_STATES.map((s) => {
    const make = tokenState.currentState === s ? buildButton : buildSecondaryButton;
    return make(t(`menu.states.${s}`, language), `${COMMAND} --state ${s}`);
  });

  const profileValue = profileId
    ? escapeHtml(profile?.displayName || profileId)
    : `<em>${t('menu.noProfile', language)}</em>`;

  const menuHtml = [
    `<div style="text-align:center;font-weight:bold;margin-bottom:2px">${tokenName}</div>`,
    buildRow(
      t('menu.stateLabel', language),
      `<strong>${escapeHtml(t(`menu.states.${tokenState.currentState}`, language))}</strong>`
    ),
    buildRow(t('menu.facingLabel', language), `<strong>${facing.toUpperCase()}</strong>`),
    buildRow(t('menu.profileLabel', language), profileValue),
    buildSectionLabel(t('menu.movement', language)),
    buildCompass('move', ''),
    buildSectionLabel(t('menu.facing', language)),
    buildCompass('face', facing),
    buildSectionLabel(t('menu.state', language)),
    buildButtonGrid(stateButtons, 4),
    buildButtonGrid(
      [
        buildSecondaryButton(t('menu.help', language), `${COMMAND} --help`),
        buildSecondaryButton(t('menu.config', language), `${COMMAND} --config`),
      ],
      2
    ),
  ].join('');

  whisperSender(msg, menuHtml, t('titles.adamsMenu', language));
}
