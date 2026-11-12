// Build-time placeholders replaced by rollup.config.js inject-build-metadata plugin.
export const SCRIPT_NAME = '__SCRIPT_NAME__';
export const SCRIPT_VERSION = '__BUILD_VERSION__';
export const SCRIPT_LAST_UPDATED = '__BUILD_DATE__';

export const DEFAULT_LOCALE = 'en-US';

export const STATE_KEY = SCRIPT_NAME;
export const SCHEMA_VERSION = 1;

// One command word only, so no other Mod's command is taken. Derived from the
// Mod's name so a rename is made in script.json alone.
export const COMMAND = `!${SCRIPT_NAME.toLowerCase()}`;

// The player ID Roll20 gives chat messages sent by Mods with sendChat.
export const API_PLAYER_ID = 'API';

export const HANDOUT_HELP_NAME = `${SCRIPT_NAME} - Help`;
// Journal icon (the handout's avatar). Roll20 keeps it as `.../max.webp?<number>`,
// so an icon is matched on its image path. Empty until RowForge has artwork.
export const HANDOUT_ICON_PATH = '';
export const HANDOUT_ICON = HANDOUT_ICON_PATH
  ? `https://files.d20.io${HANDOUT_ICON_PATH}thumb.webp`
  : '';

export const AUTHOR_LINKS = {
  maintainer: {
    name: 'MidNiteShadow7',
    profile: 'https://app.roll20.net/users/16506286/midniteshadow7',
    github: 'https://github.com/steverobertsuk',
  },
};

// The template format (TEMPLATE_FORMAT.md). The attribute names are fixed by
// the format, whatever the Mod is called, so rows made by one Mod can be
// re-applied by another.
export const FORMAT_VERSION = 1;
export const TRACK_FIELD = 'rowforge';
export const MASTER_FIELD = 'rowforge_master';
export const RESERVED_FIELD_PREFIX = 'rowforge';
export const DEFAULT_NAME_PATTERN = '%%ask:Name%%';

// How long one character's attributes are kept in memory between reads.
export const ATTR_CACHE_MS = 1500;
// How many rows a list shows before it says how many more there are.
export const LIST_LIMIT = 40;

export const DEFAULT_SETTINGS = {
  language: 'en-US',
  // The character that holds the masters: a name or an ID. Empty until chosen.
  template: '',
  // Rows on the template character are listed as masters when their name
  // starts with this. Empty lists every row.
  masterPrefix: 'Master',
  // Fields that hold a row's name, first match wins. * stands for any run of characters.
  nameFields: 'name, weapon, spellname, itemname, atkname, title, label, *_name, *_item',
  // Fields that are never copied, unless a master has its own list. * stands for
  // any run of characters. Empty by default: on some sheets the workers do not
  // run for changes made by a Mod, so a row must arrive complete.
  skipFields: '',
  // Fields written when a row is made and never by a re-apply: what the sheet
  // goes on to calculate for itself. A master can have its own list.
  onceFields: '',
};

export const COLOR_HEADER_BG = '#1f1a17';
export const COLOR_HEADER_TEXT = '#fff4e6';
export const COLOR_CARD_BG_TOP = '#3a2c24';
export const COLOR_CARD_BG_BOTTOM = '#1c1613';
export const COLOR_BORDER = '#7a4a2a';
export const COLOR_TEXT = '#f3e9df';
export const COLOR_MUTED = '#c4ad9a';
export const COLOR_ACCENT = '#ff8a3d';
export const COLOR_BUTTON_BG = '#c2410c';
export const COLOR_BUTTON_TEXT = '#ffffff';
export const COLOR_BUTTON2_BG = '#3b2a20';
export const COLOR_BUTTON2_BORDER = '#8a5a3a';
export const COLOR_WARNING_BG = '#fef3c7';
export const COLOR_WARNING_BORDER = '#92400e';
export const COLOR_WARNING_TEXT = '#92400e';
export const COLOR_ERROR_BG = '#fee2e2';
export const COLOR_ERROR_BORDER = '#991b1b';
export const COLOR_ERROR_TEXT = '#991b1b';
