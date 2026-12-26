// Build-time placeholders replaced by rollup.config.js inject-build-metadata plugin.
export const SCRIPT_NAME = '__SCRIPT_NAME__';
export const SCRIPT_VERSION = '__BUILD_VERSION__';

export const STATE_KEY = 'Parley';
export const SCHEMA_VERSION = 1;
export const API_VERSION = 1;
export const COMMAND = '!parley';

// The player ID Roll20 gives chat messages sent by Mods with sendChat.
export const API_PLAYER_ID = 'API';

// The Mod Panel marker: a hidden span the Mod Panel extension looks for.
export const MARKER_PREFIX = 'MODPANEL';
export const PANEL_MOD_ID = 'parley';
export const MAX_MARKER_ID = 40;
export const MAX_MARKER_TITLE = 80;
export const MAX_MARKER_INPUT = 400;

// The Mod's icon in Roll20's image store. Empty until there is one.
export const HANDOUT_ICON_PATH = '';
export const HANDOUT_ICON = HANDOUT_ICON_PATH
  ? `https://files.d20.io${HANDOUT_ICON_PATH}thumb.webp`
  : '';

export const HANDOUT_IMPORT_NAME = 'Parley - Import';
export const HANDOUT_HELP_NAME = 'Parley - Help';

export const AUTHOR_LINKS = {
  profile: ['MidNiteShadow7', 'https://app.roll20.net/users/16506286/midniteshadow7'],
  github: ['GitHub', 'https://github.com/steverobertsuk'],
};

// Limits that keep the saved data and the chat cards a sensible size.
export const MAX_LINES = 5000;
export const MAX_NAME = 120;
export const MAX_WORDS = 1500;
export const LINES_PER_CARD = 8;
export const NAMES_PER_CARD = 24;
export const PROBLEMS_SHOWN = 8;
export const MAX_QUEUE = 20;

// Playing a clip (measured in Roll20, 2026-12-26).
// Roll20 reports a clip's end only while a GM is online, so a timer always
// runs too: the clip's length, and time for it to load.
export const LOAD_MS = 2500;
// Without a known length: slower than anyone speaks, so no clip is cut short.
export const SLOWEST_CHARS_PER_SECOND = 7;
export const UNKNOWN_EXTRA_MS = 5000;
// The same clip cannot start again within about 0.75 s of being stopped.
export const RESTART_GAP_MS = 1000;
// Roll20 can report a change made by this Mod about 0.1 s late, which would
// look like the GM pressing stop.
export const SETTLE_MS = 600;

export const DEFAULT_CONFIG = {
  voiceVolume: 100,
  pictures: true,
  playersHandout: true,
  showReadyMessage: false,
};

// Settings the GM can change on the Mod's page in the API Scripts screen.
export const USEROPTION_KEYS = ['showReadyMessage'];

// Settings shown in the settings menu, in order, with their kinds.
export const SETTINGS = [
  ['voiceVolume', 'percent'],
  ['pictures', 'boolean'],
  ['playersHandout', 'boolean'],
  ['showReadyMessage', 'boolean'],
];

// Commands listed by `help`, with their help keys.
export const HELP_COMMANDS = [
  ['', 'menu'],
  ['here', 'here'],
  ['places', 'places'],
  ['speakers', 'speakers'],
  ['find <words>', 'find'],
  ['preview|send|next <line number>', 'send'],
  ['stop', 'stop'],
  ['recordings', 'recordings'],
  ['import', 'import'],
  ['journals', 'journals'],
  ['party new', 'party'],
  ['set [<setting> <value>]', 'set'],
  ['help', 'help'],
];

// Colour palette for chat cards. The house layout (every Mod): dark slate
// backgrounds with light text, so they read the same in Roll20's light and
// dark themes; each Mod has its own accent and button colour (Parley: teal,
// with white button text at more than 6:1).
export const COLOR_HEADER_BG = '#1e2733';
export const COLOR_HEADER_TEXT = '#eef3f8';
export const COLOR_CARD_BG_TOP = '#33414f';
export const COLOR_CARD_BG_BOTTOM = '#19212b';
export const COLOR_BORDER = '#4f6276';
export const COLOR_TEXT = '#e7edf3';
export const COLOR_MUTED = '#a7b5c3';
export const COLOR_ACCENT = '#6fd9c6';
export const COLOR_BUTTON_BG = '#0f665a';
export const COLOR_BUTTON_TEXT = '#ffffff';
export const COLOR_BUTTON_ALT_BG = '#26303c';
export const COLOR_BUTTON_ALT_BORDER = '#5d7186';
export const COLOR_ERROR_BG = '#fee2e2';
export const COLOR_ERROR_BORDER = '#991b1b';
export const COLOR_ERROR_TEXT = '#991b1b';
