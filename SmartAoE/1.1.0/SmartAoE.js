/**
 * NOTE: GENERATED FILE - DO NOT EDIT DIRECTLY.
 * NOTE: Source files live under src/ and are bundled with `npm run build`.
 * ------------------------------------------------
 * Name: SmartAoE
 * Script: SmartAoE.js
 * Version: 1.1.0
 * Built: 2026-12-09T07:44:04.327Z
 */
/* global on log state sendChat sendPing getObj findObjs createObj Campaign playerIsGM spawnFx spawnFxBetweenPoints toBack toFront getAttrByName getSheetItem setSheetItem setDefaultTokenForCharacter randomInteger _ libInline */
const SmartAoEMod = (() => {
  'use strict';

  // ————— CONSTANTS & STATE —————
  // Build-time placeholders replaced by rollup.config.js inject-build-metadata plugin.

  const scriptName = 'SmartAoE';
  const version = '1.1.0';
  const schemaVersion = '0.1';

  const tokenMarkerURLs = {};

  //Default look of the results card: the house palette (dark slate, light text, SmartAoE's orange accent), so it reads
  //the same in Roll20's light and dark themes. Every value can still be changed per AoE with --titleCardBackground etc.
  const defaultParameters = {
    leftmargin: '-42px',
    tableborder: '1px solid #4f6276;',
    tablebgcolor: '#19212b',
    tableborderradius: '4px;',
    tableshadow: '1px 1px 3px rgba(0,0,0,0.4);',
    title: 'SmartAoE',
    titlecardbackground: 'linear-gradient(135deg, #33414f, #1e2733)',
    titlecardbottomborder: '2px solid #f4a261;',
    titlefontface: 'Arial',
    titlefontsize: '1.2em',
    titlefontlineheight: '1.2em',
    descriptiontext: '',
    lineheight: 'normal',
    titlefontcolor: '#eef3f8',
    subtitlefontsize: '13px',
    subtitlefontface: 'Tahoma',
    subtitlefontcolor: '#a7b5c3',
    subtitleseperator: ' &' + '#x2666; ',
    bodyfontsize: '14px;',
    bodyfontface: 'Helvetica',
    oddrowbackground: '#19212b',
    evenrowbackground: '#222c38',
    oddrowfontcolor: '#e7edf3',
    evenrowfontcolor: '#e7edf3',
    leftsub: '',
    rightsub: '',
    debug: 0,
    hidecard: '0',
    hidetitlecard: '0',
    showresultheader: '0',
    imagewidth: 32,
    imageheight: 32,
    resizeinline: '1',
    dontcheckbuttonsforapi: '0',
    roundup: '0',
    buttonbackground: '#a8401f',
    buttontextcolor: '#FFFFFF',
    buttonbordercolor: '#5d7186',
    dicefontcolor: '#f4a261',
    dicefontsize: '3.0em',
    usehollowdice: '0',
    allowplaintextinrolls: '0',
    whisper: '',
    showfromfornonwhispers: '0',
    allowinlinerollsinoutput: '0',
    nominmaxhighlight: '0',
    disablestringexpansion: '0',
    disablerollvariableexpansion: '0',
    disableparameterexpansion: '0',
    disablerollprocessing: '0',
    disableattributereplacement: '0',
    disableinlineformatting: '0',
    styleTableTag: ' border-collapse:separate; border: solid black 2px; border-radius: 6px; -moz-border-radius: 6px; ',
    styleNormal:
      ' text-align: center; font-size: 100%; display: inline-block; font-weight: bold; height: 1em; min-width: 1.75em; margin-top: -1px; margin-bottom: 1px; padding: 0px 2px; border: 1px solid; border-radius: 3px; background-color: #FFFEA2; border-color: #87850A; color: #000000;',
    styleFumble:
      ' text-align: center; font-size: 100%; display: inline-block; font-weight: bold; height: 1em; min-width: 1.75em; margin-top: -1px; margin-bottom: 1px; padding: 0px 2px; border: 1px solid; border-radius: 3px; background-color: #FFAAAA; border-color: #660000; color: #660000;',
    styleCrit:
      ' text-align: center; font-size: 100%; display: inline-block; font-weight: bold; height: 1em; min-width: 1.75em; margin-top: -1px; margin-bottom: 1px; padding: 0px 2px; border: 1px solid; border-radius: 3px; background-color: #88CC88; border-color: #004400; color: #004400;',
    styleBoth:
      ' text-align: center; font-size: 100%; display: inline-block; font-weight: bold; height: 1em; min-width: 1.75em; margin-top: -1px; margin-bottom: 1px; padding: 0px 2px; border: 1px solid; border-radius: 3px; background-color: #8FA4D4; border-color: #061539; color: #061539;',
  };

  //Counters for one results card: odd/even row colours and names for unnamed targets
  const cardCounters = { rows: 0, targets: 0 };

  /** Starts the row and target counters again for a new results card. */
  const resetCardCounters = function () {
    cardCounters.rows = 0;
    cardCounters.targets = 0;
  };

  // ————— HOUSE UI: COMMAND, SETTINGS, COLOURS —————

  /** The chat command for the menu, settings, spell templates and creating AoEs. */
  const COMMAND = '!smartaoe';

  /** Name of the GM-only help handout SmartAoE creates and keeps up to date. */
  const HANDOUT_HELP_NAME = 'SmartAoE — Help & Reference';
  // Journal icon (the handout's avatar and the chat card icon): the plain SmartAoE icon in Roll20's file store.
  const HANDOUT_ICON_PATH = '/images/506991622/UiyREC5ekQllPFSj4ul1EQ/';
  const HANDOUT_ICON = `https://files.d20.io${HANDOUT_ICON_PATH}thumb.webp`;

  const AUTHOR_LINKS = {
    original: { name: 'David M. (djmoorehead)', profile: 'https://app.roll20.net/users/3987469' },
    maintainer: {
      name: 'MidNiteShadow7',
      profile: 'https://app.roll20.net/users/16506286/midniteshadow7',
      github: 'https://github.com/steverobertsuk',
    },
  };

  /** Which edition's spell sizes and grid rule the spell templates use. */
  const SPELL_RULES_OPTIONS = ['2024', '2014'];

  /** Default settings for new installs (stored at state.SmartAoE.config). */
  const DEFAULT_CONFIG = {
    language: 'en-US',
    spellRules: '2024',
    showReadyMessage: false,
  };

  /** Settings the GM can change on the Mod's page in the API Scripts screen (One-Click useroptions). */
  const USEROPTION_KEYS = ['language', 'spellRules', 'showReadyMessage'];

  /** Settings shown in the settings menu and the Help handout, in order, with their kinds. */
  const SETTINGS = [
    ['language', 'locale'],
    ['spellRules', SPELL_RULES_OPTIONS],
    ['showReadyMessage', 'boolean'],
  ];

  // Colour palette for chat cards and handouts. The house layout shared by MidNiteShadow7's Mods: dark slate card
  // and handout backgrounds with light text, so they read the same in Roll20's light and dark themes; SmartAoE keeps
  // its own fiery orange accent.
  const COLOR_HEADER_BG = '#1e2733';
  const COLOR_HEADER_TEXT = '#eef3f8';
  const COLOR_CARD_BG_TOP = '#33414f';
  const COLOR_CARD_BG_BOTTOM = '#19212b';
  const COLOR_BORDER = '#4f6276';
  const COLOR_TEXT = '#e7edf3';
  const COLOR_MUTED = '#a7b5c3';
  const COLOR_ACCENT = '#f4a261';
  const COLOR_BUTTON_BG = '#a8401f';
  const COLOR_BUTTON_TEXT = '#ffffff';
  const COLOR_BUTTON_ALT_BG = '#26303c';
  const COLOR_BUTTON_ALT_BORDER = '#5d7186';
  const COLOR_ERROR_BG = '#fee2e2';
  const COLOR_ERROR_BORDER = '#991b1b';
  const COLOR_ERROR_TEXT = '#991b1b';

  // Placeholder until translated: falls back to English.
  const TRANSLATION$n = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$m = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$l = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$k = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$j = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$i = {};

  // English (US) text for SmartAoE: the source for every other language. Text in `backticks` is shown as code in
  // the Help handout; **bold** is bold in chat. Keep {placeholders}, `code`, --parameters and commands unchanged.
  const TRANSLATION$h = {
    titles: {
      menu: 'SmartAoE',
      settings: 'SmartAoE Settings',
      spells: 'Spell Templates',
      spell: '{name}',
      macro: 'Spell Templates Macro',
    },
    welcome: {
      body: '**SmartAoE {version}** is ready. Select a caster’s token and pick a spell template, or open the Help handout for every option.',
    },
    ready: {
      body: '**SmartAoE {version}** is ready.',
      hint: 'To see a short ready card each time the API sandbox starts, turn on "{setting}" in Settings.',
    },
    buttons: {
      menu: 'Menu',
      help: 'Help',
      settings: 'Settings',
      hideReady: 'Hide at load',
      spells: 'Spell templates',
      generator: 'Shapes menu',
      macro: 'Make macro',
      clearCache: 'Clear AoE links',
      allBooks: 'All books',
      rules2014: '2014 list',
      rules2024: '2024 list',
    },
    values: {
      on: 'On',
      off: 'Off',
    },
    menu: {
      body: 'Select the caster’s token first, then choose what to draw.',
      tools: 'Tools',
      clearConfirm: 'Type YES to forget every AoE link',
    },
    settings: {
      language: {
        label: 'Language',
        desc: 'Language for menus, messages, chat cards and the Help handout.',
      },
      spellRules: {
        label: 'Spell rules',
        desc: 'Which Player’s Handbook the spell templates follow: the spell list, sizes that changed, and the grid rule (2024: a square counts when at least half of it is covered; 2014: that rule on circular areas only).',
        options: {
          2014: '2014 rules',
          2024: '2024 rules',
        },
      },
      showReadyMessage: {
        label: 'Show the ready message at load',
        desc: 'Whisper the GM a short card with Menu, Help and Settings buttons each time the API sandbox starts.',
      },
    },
    spells: {
      intro:
        'Select the caster’s token, then click a spell. Spells marked ⟳ last: trigger them for a creature with Trigger-Target.',
      listFor: 'Showing: {list}.',
      lists: {
        2014: '2014 Player’s Handbook and Tasha’s',
        2024: '2024 Player’s Handbook and Tasha’s',
        all: 'every book',
      },
      extra: 'Add a save, damage and markers by putting --parameters after the name, for example: {example}',
      unknown: 'There is no spell template called "{name}". Open the spell templates menu to see the list.',
      macroMade:
        'The {macro} macro is ready: it opens the spell templates menu. Tick "In Bar" on the macro to show it.',
      macroUpdated: 'The {macro} macro was updated.',
      shapes: {
        sphere: '{size}-ft radius',
        cube: '{size}-ft cube',
        cone: '{size}-ft cone',
        line: '{size}-ft line',
        wideLine: '{size}-ft line, {width} ft wide',
        emanation: '{size} ft around the caster',
      },
      books: {
        2014: 'PHB 2014',
        2024: 'PHB 2024',
        tce: 'Tasha’s',
      },
    },
    messages: {
      helpLink: 'Open the SmartAoE help handout',
      helpMissing: 'Could not create the help handout; see the API console.',
      cacheCleared:
        'The SmartAoE cache has been cleared and all AoEs have been unlinked. Any AoEs still on the map have to be deleted by hand.',
      characterMade: 'SmartAoE made the character {name} (a default token and abilities) to use as the control token.',
      macroMade:
        'SmartAoE made the collection macro {name}. You may want to trim its options to suit your game system.',
      macroFailed: 'SmartAoE could not make the collection macro {name}.',
      damageApplied: 'Applied {amount} damage to {name}',
      healed: 'Healed {name} by {amount}',
      healedMax: 'Healed {name} by {amount} (at maximum)',
      resourceSpentUp: '{alias}: {cost} used. Now {value} of {limit} used.',
      resourceSpentDown: '{alias} reduced by {cost}. Current value = {value}',
      coneWidth: 'Unable to work out the cone width, so a 90° cone is used.',
      playerColour: 'Could not use the player colour for {key}, so the default colour is used.',
      gridlessUnits:
        'Units "u" on a gridless map: the radius is worked out in pixels and will probably be much smaller than expected.',
      moveFirst: "Move the AoE's control token to draw the area before triggering it.",
    },
    errors: {
      gmOnly: 'Only the GM can do that.',
      badSetting: '"{value}" is not a value for the setting {key}.',
      badSettingHint: 'Open Settings and pick a value from the list.',
      selectToken: 'Select a token or give a token id to go on.',
      selectCaster: 'Select the caster’s token, or give its id with --selectedID.',
      selectTokenToPing: 'Select a token, or give its token id, to ping it.',
      selectTokenToRotate: 'Select a token to go on.',
      selectControlToken: 'Select an AoE control token (or its caster) to trigger, or give its token id.',
      notAnAoE: 'That token is not part of a SmartAoE. Select an AoE control token (or its caster).',
      noToken: 'There is no token with the id {id}.',
      noTokenMaybeDeleted: 'There is no token with the id {id}. It may have been deleted, or the id is wrong.',
      apiNeedsIds: 'When SmartAoE is called by another Mod, it must pass both --selectedID and --playerID.',
      noOrigin:
        'Could not find the caster from --selectedID. If a character id was passed, check which page the player ribbon is on.',
      resourceMissing: 'Resource "{name}" was not found.',
      resourceNotNumber: 'The current value of {name} is not a number ({value}).',
      resourceLimit: 'The limit for {alias} ("{limit}") was not found or is not a number{shown}.',
      resourceWrite:
        'Could not update {alias} ("{name}") on the sheet, so the AoE was not made. The sheet may not let Mods change it.',
      notEnoughUp: 'Not enough {alias}! {alias} used = {current} of {limit}, cost = {cost}',
      notEnoughDown: 'Not enough {alias}! Current {alias} = {current}, cost = {cost}',
      createFailed: 'Roll20 could not make the AoE drawing, so the AoE was not made.',
      offMap: 'The --offset given would put the control token off the map.',
      selfShape:
        'Only a floating circle or square with a set radius can use --controlTokName|self (for example --aoeType|circle, float with --radius|15ft).',
      noControlCharacter: 'The character "{name}" must be in the journal with a default token.',
      noControlSide: 'The control token has no side {side} (it has {count}).',
      noImage:
        'Could not find the image of the default token of {name}. The image must be uploaded to your Roll20 library.',
      unexpected: 'Something went wrong: {message}',
      rollsFailed: 'Something went wrong while processing the rolls. Roll20 said: {message}',
      jukebox: 'There is no jukebox track called {name} in this game.',
      offsetNotNumber: 'The --offset is not a number. Write it as --offset|x,y in squares.',
      offsetRange: 'The --offset is too far. Write it as --offset|x,y in squares (50 at most).',
      resourceCost: 'The --resource cost is not a number ({value}).',
      turnValue: 'The --turnorder value is not a number, so 0 is used.',
      turnFormula: 'The --turnorder formula is not a number, so it is left out.',
      blockedBy: 'Unknown --blockedBy value. Use walls, "walls, spread" or none.',
      layer: 'Unknown --aoeLayer value. Use objects, token, gm or map.',
      ignore: 'Write --ignore as --ignore|attributeName,value.',
      unknownParameter: 'Unknown parameter: --{name}.',
      inlineRoll:
        'Inline roll {index} has no result. Another Mod probably sent this command on without its rolls, as SelectManager’s !forselected does. Write the roll as <<formula>> instead of [[formula]], for example --damageFormula1|<<8d6>>, so SmartAoE rolls it itself.',
    },
    card: {
      target: 'Target',
      roll: 'Roll',
      passFail: 'P/F?',
      damage: 'Dam.',
      dmg: 'Dmg:',
      pass: 'P',
      fail: 'F',
      unnamed: 'Target_{n}',
    },
    handout: {
      versionLabel: 'Version',
      subtitle: 'Help & Reference',
      overview: {
        heading: 'Overview',
        body: 'SmartAoE draws areas of effect on gridded maps and decides consistently which squares and creatures are inside. It can roll saving throws, apply damage (with resistances, vulnerabilities and immunities), add condition markers and post a results card. This handout is GM-only and is rebuilt every time the Mod loads.',
      },
      quickStart: {
        heading: 'Quick start',
        steps: [
          'Select the caster’s token and run `!smartaoe menu`, then pick a spell template (or run a `!smartaoe` macro of your own; the `AoEGenerator` macro whispers a menu of plain shapes).',
          'Move the control token (the reticle) to aim; cones and lines run from the caster towards it.',
          'Select the control token and run `!smarttrigger` (token action Trigger-ALL). Saves are rolled and a results card is posted.',
          'With `--autoApply|true` damage and markers are applied at once; otherwise use the buttons on the card.',
          'Delete the control token (or use `--instant|true`) to remove the AoE.',
        ],
      },
      spells: {
        heading: 'Spell templates',
        intro:
          'Ready-made shapes for common area spells and attacks from the 2014 and 2024 Player’s Handbooks and Tasha’s Cauldron of Everything. Only the name, shape and size are given: add the save, damage and markers your game needs as extra parameters. The Spell rules setting picks the list and the grid rule.',
        usage: [
          'Menu: `!smartaoe spells` (add `2014`, `2024`, `tce` or `all` for another list), or the AoESpells macro made by `!smartaoe spells macro`.',
          'One spell: `!smartaoe spell fireball`, with your own parameters after it, for example `!smartaoe spell fireball --dc|15 --saveFormula|5eDEX --damageFormula1|[[8d6]] --damageType1|fire`.',
          'Spells marked ⟳ make an area that lasts: trigger it for a creature that enters it or starts its turn in it with Trigger-Target (`!smartquery`). The others are removed once triggered.',
          'Cubes and spheres float: move the control token to place them. Emanations move with the caster.',
        ],
        colSpell: 'Spell',
        colShape: 'Shape',
        colBooks: 'Books',
        colCommand: 'Command',
      },
      commands: {
        heading: 'Commands',
        colCommand: 'Command',
        colDesc: 'Description',
        create: 'Create an AoE for the selected token (or --selectedID). See Parameters below.',
        menu: 'Whisper the menu: spell templates, shapes, settings and help.',
        spells:
          'Whisper the spell templates menu; add 2014, 2024, tce or all for another list, or macro to make the AoESpells macro.',
        spell: 'Create the AoE of one spell template for the selected token; extra parameters are added after it.',
        set: 'Show the settings, or change one (GM only).',
        help: 'Rebuild this help handout and whisper a link to it.',
        trigger:
          'Trigger the selected control token’s AoE (or the one whose id is given) on everything inside it. Selecting one of the AoE squares also works.',
        query:
          'Trigger only the AoEs that overlap a token’s square, e.g. `!smartquery @{target|Choose a Target|token_id}` for start/end-of-turn effects.',
        rotate: 'Move a cone’s origin to the next corner or face of the caster.',
        remove: 'Remove all AoEs and control tokens linked to the selected token.',
        clearCache:
          'Forget every stored AoE link in the game (tokens and drawings stay). Use only if links are corrupted.',
        apply: 'Used by the chat card’s apply buttons. Not normally typed by hand.',
      },
      params: {
        heading: '!smartaoe parameters',
        intro: 'Parameters are case-insensitive. Yes/no options accept true/yes/1 and false/no/0.',
        colParameter: 'Parameter',
        colValues: 'Values',
        colDefault: 'Default',
        groups: {
          shape: 'Shape and placement',
          control: 'Control token and appearance',
          saves: 'Saves, damage and markers',
          card: 'Chat card',
        },
        rows: {
          aoeType: {
            values:
              'line, square, circle, PFcircle, wall, cone[, angle], PFcone, 5econe; add ", float" to squares and circles to detach them',
            def: 'line',
          },
          radius: { values: 'number with units (30ft, 6u), bare number = pixels, or variable', def: 'variable' },
          width: { values: 'wall thickness (wall only)', def: '1 square' },
          origin: { values: 'center, nearest, or "nearest, face"', def: 'center' },
          offset: { values: 'x, y offset of the origin from the caster, in grid squares', def: '0, 0' },
          forceIntersection: { values: 'snap the control token to grid intersections', def: 'auto' },
          minArea: { values: 'fraction (0–1) of a square / token that must be covered', def: '0.01' },
          instant: { values: 'delete the control token once triggered', def: 'false' },
          affectsCaster: { values: 'the caster can be affected', def: 'false' },
          blockedBy: {
            values: 'walls (stop at walls and closed doors), "walls, spread" (also flow round corners) or none',
            def: 'none',
          },
          aoeLayer: { values: 'objects/token, gm or map (map avoids the Jumpgate layering issue)', def: 'objects' },
          ids: {
            values: 'caster token id / controlling player id (for calls from other Mods)',
            def: 'selection',
          },
          controlTokName: { values: 'character whose default token is used, or self', def: 'AoEControlToken' },
          controlTokSize: { values: 'size in squares / side of a multi-sided token', def: '1 / default' },
          isDrawing: { values: 'control token drawing flag / tooltip text', def: 'false / none' },
          aoeColor: { values: '#RRGGBBAA fill / #RRGGBB outline, or player', def: '#ff000050 / #ff0000' },
          gridColor: { values: 'grid-line colour (alpha 00 hides) / outline without fill', def: '#000000 / false' },
          fx: { values: 'Roll20 effect <type>-<colour> on each affected square', def: 'none' },
          sounds: { values: 'jukebox track names', def: 'none' },
          turnorder: { values: 'name, value, formula, linked', def: 'linked' },
          dc: { values: 'save DC / 5eSTR…5eCHA or a formula (<<…>> and a{…} roll per target)', def: '0 / none' },
          noSave: {
            values: 'no save (assumed when there is no --saveFormula) / attrName, value to leave characters out',
            def: 'false / none',
          },
          damageFormula: { values: 'number or roll each; negative heals; formula 2 can be used alone', def: 'none' },
          damageType: { values: 'damage type of each formula', def: 'none' },
          damageSaveRule: { values: 'operation on a successful save', def: '*0.5' },
          bar: { values: 'bar(s) to change, e.g. 3,1 / apply without the chat buttons', def: '1 / false' },
          defences: {
            values:
              'attributes listing the target’s defences; AoEs count as magical, so types resisted only from nonmagical attacks are ignored',
            def: 'npc_resistances …',
          },
          rules: { values: 'operation for resistance / vulnerability (immunity is *0)', def: '*0.5 / *2' },
          resource: {
            values:
              'attrName, cost, alias, limit: a resource (e.g. a spell slot) the caster spends. It counts down to 0, or with a limit (a number, max or an attribute) counts up to it. 2024-sheet spell slots (lvlN_slots_expended) count up to lvlN_slots_total without a limit',
            def: 'cost 1',
          },
          conditions: { values: 'marker(s) on a failed / passed save (@# adds a number)', def: 'none' },
          zeroHP: { values: 'marker when the last bar reaches 0 / remove the token at 0', def: 'none / false' },
          casterCondition: { values: 'marker on the caster, or "marker, onFail"', def: 'none' },
          cardText: { values: 'card title, subtitles and description (%br% = line break)', def: 'SmartAoE' },
          hideNames: { values: 'show targets as Target_1, Target_2…', def: 'false' },
          whisper: { values: 'whisper the whole card / only the results', def: 'false' },
          chatAvatars: { values: 'false if chat avatars are turned off', def: 'true' },
          styling: {
            values:
              '--titleCardBackground, --titleFontFace/Color/Size, --bodyFontFace/Size, --tableBGColor, --evenRowBackground, …',
            def: 'see README',
          },
        },
      },
      examples: {
        heading: 'Examples',
        cube: '20 ft cube that floats freely',
        cone: '5e cone that turns round the caster',
        fireball: 'Fireball: DEX save, half damage, 0 HP marker',
        healing: 'Healing with no save',
      },
      grid: {
        heading: 'Grid rules by game system',
        intro:
          'Two settings decide which squares and creatures an AoE hits: `--minGridArea` (how much of a square must be covered for it to count) and `--minTokArea` (how much of a token must be in the counted squares). Both default to `0.01`, so almost any overlap counts. Set them to match your game’s rules:',
        colRules: 'Rules',
        colSettings: 'Settings',
        rows: [
          [
            'D&D 5e 2024: an area covering at least half a square affects the whole square',
            '`--minGridArea|0.5`; cones with `--aoeType|5econe`',
          ],
          [
            'D&D 5e 2014, DMG: the half-square rule is given for circular areas (spheres, cylinders)',
            '`--minGridArea|0.5` on circles; the defaults on other shapes',
          ],
          [
            'D&D 5e 2014, Xanathar’s template method: a square counts if any part of it is under the template',
            'The defaults (`0.01` / `0.01`); cones with `5econe`',
          ],
          [
            'Pathfinder 1e, D&D 3.5, Starfinder 1e: bursts and cones start at a grid intersection, every second diagonal counts double, and a square is in the area if its far edge is',
            '`--aoeType|PFcircle, float` or `PFcone` with `--forceIntersection|1` (tests each square’s farthest corner)',
          ],
          [
            'Pathfinder 2e, Starfinder 2e: bursts start at a grid corner and are measured like movement; a creature is hit if any square of its space is in the area',
            '`PFcircle` with `--forceIntersection|1` for bursts, `PFcone` for cones, `line` for lines; keep `--minTokArea` at `0.01`. Emanations (from the sides of a creature’s space) aren’t modelled exactly: a `PFcircle` from a Medium creature’s centre is closest',
          ],
          ['Templates where any creature the template touches is affected', 'The defaults (`0.01` / `0.01`)'],
          [
            'A square counts only if its centre is in the area',
            'No exact setting; `--minGridArea|0.5` is closest for circles',
          ],
        ],
        ruling:
          '**The drawn squares are the ruling.** SmartAoE works out how much of each square the shape covers and draws only the squares that count, so there is no template edge to judge by eye, whichever rule you use.',
        size: '**Creature size.** Hits are decided by squares, not by how much of a creature the area covers. A token is hit when at least `--minTokArea` of it lies in counted squares. With the default `0.01`, a Tiny creature in a counted square is hit however small its token, and a token that straddles squares is hit if any part of it is in a counted square. Raise `--minTokArea` (e.g. `0.5`) only if your table wants most of a creature’s space to be inside.',
        note: 'SmartAoE needs a gridded page. These are guides: check your rulebook, as tables often house-rule areas of effect.',
      },
      integration: {
        heading: 'Other Mods',
        body: 'Mods can react to SmartAoE’s token changes with `SmartAoE.ObserveTokenChange(fn)`, and read the 0 HP marker tags it has used with `SmartAoE.ZeroHPMarkers()`. HealthColors uses both.',
      },
      tips: {
        heading: 'Tips and known limitations',
        rows: [
          [
            'Jumpgate layering',
            'In Jumpgate the AoE squares can cover tokens (a Roll20 issue). Add `--aoeLayer|map`, or refresh the browser. Clicking the control token may select a square instead; Trigger still works.',
          ],
          [
            'Attached squares and circles',
            'Fixed-radius squares and circles without `float` only fit one-square casters.',
          ],
          [
            'Line lengths',
            'Lines use true distance, so diagonals are shorter than 5e grid counting. Leave out `--radius` and place the token by hand for an exact count.',
          ],
          [
            'Called from other Mods',
            'Pass `--selectedID` and `--playerID`, or install SelectManager and run `!smconfig +playerid` once.',
          ],
          [
            '!forselected and inline rolls',
            'SelectManager’s `!forselected` drops inline rolls, so write rolls as `<<…>>` instead of `[[…]]`, e.g. `--damageFormula1|<<8d6>>`.',
          ],
          [
            '2024 (Beacon) sheets',
            'Use the Mod Script Sandbox v1.5. Saves, damage-type attributes, `--ignore` and `--resource` read the 2024 sheet; spell slots (`lvlN_slots_expended`) count up to `lvlN_slots_total`. Magic Resistance comes from a feature of that name.',
          ],
          ['Stale links', 'If AoEs stop matching the map (e.g. after copying pages), run `!smartclearcache`.'],
        ],
      },
      settings: {
        heading: 'Settings',
        intro: 'Change these with `!smartaoe set`, or on the Mod’s page in the API Scripts screen.',
        colKey: 'Setting',
        colName: 'Name',
        colDesc: 'Description',
      },
      languages: {
        heading: 'Languages',
        body: 'SmartAoE’s menus, messages, chat cards and this handout can be shown in these languages. Spell names and --parameters stay in English.',
        switch: 'Click a code to switch to that language.',
        colCode: 'Code',
        colName: 'Language',
        colNative: 'Native name',
      },
      credits: {
        heading: 'Credits',
        original: 'Original author:',
        maintainer: 'Maintained by',
      },
      footer: 'Full documentation: wiki.roll20.net/SmartAoE',
    },
  };

  // Placeholder until translated: falls back to English.
  const TRANSLATION$g = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$f = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$e = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$d = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$c = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$b = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$a = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$9 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$8 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$7 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$6 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$5 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$4 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$3 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$2 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION$1 = {};

  // Placeholder until translated: falls back to English.
  const TRANSLATION = {};

  const DEFAULT_LOCALE = 'en-US';

  const LOCALE_DEFINITIONS = Object.freeze([
    {
      code: 'af',
      name: 'Afrikaans',
      direction: 'ltr',
      translationFile: 'locale/af.js',
      flag: '🇿🇦',
      flagLabel: 'Flag of South Africa',
    },
    {
      code: 'ca',
      name: 'Catalan',
      nativeName: 'Català',
      direction: 'ltr',
      translationFile: 'locale/ca.js',
      flag: '🇪🇸',
      flagLabel: 'Flag of Spain',
    },
    {
      code: 'zh-TW',
      name: 'Chinese (Traditional)',
      nativeName: '正體中文',
      direction: 'ltr',
      translationFile: 'locale/zh-TW.js',
      aliases: ['zh'],
      flag: '🇹🇼',
      flagLabel: 'Flag of Taiwan',
    },
    {
      code: 'cs',
      name: 'Czech',
      nativeName: 'Čeština',
      direction: 'ltr',
      translationFile: 'locale/cs.js',
      flag: '🇨🇿',
      flagLabel: 'Flag of Czechia',
    },
    {
      code: 'da',
      name: 'Danish',
      nativeName: 'Dansk',
      direction: 'ltr',
      translationFile: 'locale/da.js',
      flag: '🇩🇰',
      flagLabel: 'Flag of Denmark',
    },
    {
      code: 'nl',
      name: 'Dutch',
      nativeName: 'Nederlands',
      direction: 'ltr',
      translationFile: 'locale/nl.js',
      flag: '🇳🇱',
      flagLabel: 'Flag of the Netherlands',
    },
    {
      code: 'en-US',
      name: 'English',
      nativeName: 'English',
      direction: 'ltr',
      translationFile: 'locale/en-US.js',
      aliases: ['en'],
      flag: '🇺🇸',
      flagLabel: 'Flag of the United States',
    },
    {
      code: 'fi',
      name: 'Finnish',
      nativeName: 'Suomeksi',
      direction: 'ltr',
      translationFile: 'locale/fi.js',
      flag: '🇫🇮',
      flagLabel: 'Flag of Finland',
    },
    {
      code: 'fr',
      name: 'French',
      nativeName: 'Français',
      direction: 'ltr',
      translationFile: 'locale/fr.js',
      flag: '🇫🇷',
      flagLabel: 'Flag of France',
    },
    {
      code: 'de',
      name: 'German',
      nativeName: 'Deutsch',
      direction: 'ltr',
      translationFile: 'locale/de.js',
      flag: '🇩🇪',
      flagLabel: 'Flag of Germany',
    },
    {
      code: 'el',
      name: 'Greek',
      nativeName: 'Ελληνικά',
      direction: 'ltr',
      translationFile: 'locale/el.js',
      flag: '🇬🇷',
      flagLabel: 'Flag of Greece',
    },
    {
      code: 'he',
      name: 'Hebrew',
      nativeName: 'עברית',
      direction: 'rtl',
      translationFile: 'locale/he.js',
      flag: '🇮🇱',
      flagLabel: 'Flag of Israel',
    },
    {
      code: 'hu',
      name: 'Hungarian',
      nativeName: 'Magyar',
      direction: 'ltr',
      translationFile: 'locale/hu.js',
      flag: '🇭🇺',
      flagLabel: 'Flag of Hungary',
    },
    {
      code: 'it',
      name: 'Italian',
      nativeName: 'Italiano',
      direction: 'ltr',
      translationFile: 'locale/it.js',
      flag: '🇮🇹',
      flagLabel: 'Flag of Italy',
    },
    {
      code: 'ja',
      name: 'Japanese',
      nativeName: '日本語',
      direction: 'ltr',
      translationFile: 'locale/ja.js',
      flag: '🇯🇵',
      flagLabel: 'Flag of Japan',
    },
    {
      code: 'ko',
      name: 'Korean',
      nativeName: '한국어',
      direction: 'ltr',
      translationFile: 'locale/ko.js',
      flag: '🇰🇷',
      flagLabel: 'Flag of South Korea',
    },
    {
      code: 'pl',
      name: 'Polish',
      nativeName: 'Polski',
      direction: 'ltr',
      translationFile: 'locale/pl.js',
      flag: '🇵🇱',
      flagLabel: 'Flag of Poland',
    },
    {
      code: 'pt-PT',
      name: 'Portuguese (Portugal)',
      nativeName: 'Português - Portugal',
      direction: 'ltr',
      translationFile: 'locale/pt-PT.js',
      aliases: ['pt'],
      flag: '🇵🇹',
      flagLabel: 'Flag of Portugal',
    },
    {
      code: 'pt-BR',
      name: 'Portuguese (Brazil)',
      nativeName: 'Português - Brasil',
      direction: 'ltr',
      translationFile: 'locale/pt-BR.js',
      flag: '🇧🇷',
      flagLabel: 'Flag of Brazil',
    },
    {
      code: 'ru',
      name: 'Russian',
      nativeName: 'Русский',
      direction: 'ltr',
      translationFile: 'locale/ru.js',
      flag: '🇷🇺',
      flagLabel: 'Flag of Russia',
    },
    {
      code: 'es',
      name: 'Spanish',
      nativeName: 'Español',
      direction: 'ltr',
      translationFile: 'locale/es.js',
      flag: '🇪🇸',
      flagLabel: 'Flag of Spain',
    },
    {
      code: 'sv',
      name: 'Swedish',
      nativeName: 'Svenska',
      direction: 'ltr',
      translationFile: 'locale/sv.js',
      flag: '🇸🇪',
      flagLabel: 'Flag of Sweden',
    },
    {
      code: 'tr',
      name: 'Turkish',
      nativeName: 'Türkçe',
      direction: 'ltr',
      translationFile: 'locale/tr.js',
      flag: '🇹🇷',
      flagLabel: 'Flag of Turkey',
    },
    {
      code: 'uk',
      name: 'Ukrainian',
      nativeName: 'Українська',
      direction: 'ltr',
      translationFile: 'locale/uk.js',
      flag: '🇺🇦',
      flagLabel: 'Flag of Ukraine',
    },
  ]);

  const SUPPORTED_LOCALES = Object.freeze(LOCALE_DEFINITIONS.map(({ code }) => code));
  const VALID_LOCALES = new Set(SUPPORTED_LOCALES);
  const LOCALE_ALIASES = Object.freeze(
    LOCALE_DEFINITIONS.reduce((aliases, locale) => {
      for (const alias of locale.aliases || []) {
        aliases[alias] = locale.code;
      }
      return aliases;
    }, {}),
  );
  const LOCALE_LABELS = Object.freeze(
    LOCALE_DEFINITIONS.reduce((labels, locale) => {
      const displayName = locale.nativeName
        ? `${locale.code} - ${locale.name} (${locale.nativeName})`
        : `${locale.code} - ${locale.name}`;
      labels[locale.code] = displayName;
      return labels;
    }, {}),
  );
  SUPPORTED_LOCALES.map((code) => LOCALE_LABELS[code]).join(' / ');

  const TRANSLATIONS = {
    af: TRANSLATION$n,
    ca: TRANSLATION$m,
    'zh-TW': TRANSLATION$l,
    cs: TRANSLATION$k,
    da: TRANSLATION$j,
    nl: TRANSLATION$i,
    'en-US': TRANSLATION$h,
    fi: TRANSLATION$g,
    fr: TRANSLATION$f,
    de: TRANSLATION$e,
    el: TRANSLATION$d,
    he: TRANSLATION$c,
    hu: TRANSLATION$b,
    it: TRANSLATION$a,
    ja: TRANSLATION$9,
    ko: TRANSLATION$8,
    pl: TRANSLATION$7,
    'pt-PT': TRANSLATION$6,
    'pt-BR': TRANSLATION$5,
    ru: TRANSLATION$4,
    es: TRANSLATION$3,
    sv: TRANSLATION$2,
    tr: TRANSLATION$1,
    uk: TRANSLATION,
  };

  /**
   * Returns the canonical locale for a supported locale string or alias.
   * Matching is case-insensitive after exact matches are checked.
   *
   * @param {string} lang Locale string or alias (e.g. 'en', 'fr', 'zh-TW').
   * @returns {string} Canonical locale code, or an empty string when unsupported.
   */
  function normalizeLocale(lang) {
    const s = typeof lang === 'string' ? lang.trim() : '';
    if (VALID_LOCALES.has(s)) {
      return s;
    }
    if (LOCALE_ALIASES[s]) {
      return LOCALE_ALIASES[s];
    }
    const normalized = s.toLowerCase();
    const found = Array.from(VALID_LOCALES).find((locale) => locale.toLowerCase() === normalized);
    return found || Object.entries(LOCALE_ALIASES).find(([alias]) => alias.toLowerCase() === normalized)?.[1] || '';
  }

  /**
   * Returns a valid canonical locale, falling back to the default when unsupported.
   *
   * @param {string} lang Locale string to validate.
   * @returns {string} Validated canonical locale.
   */
  function getLocale(lang) {
    return normalizeLocale(lang) || DEFAULT_LOCALE;
  }

  /**
   * Navigates a nested object following dot-separated key path segments.
   *
   * @param {object} obj Root object.
   * @param {string[]} parts Key path segments.
   * @returns {*} Value at the path, or undefined.
   */
  function getNestedValue(obj, parts) {
    let current = obj;
    for (const part of parts) {
      if (current == null || typeof current !== 'object') {
        return undefined;
      }
      current = current[part];
    }
    return current;
  }

  /**
   * Returns the raw translated value (string, array or object) for a key,
   * falling back to en-US when the key is missing in the requested locale.
   *
   * @param {string} key Dot-separated translation key.
   * @param {string} locale Locale code.
   * @returns {*} Raw value, or undefined when not found.
   */
  function tRaw(key, locale) {
    const lang = getLocale(locale);
    const parts = key.split('.');
    const value = getNestedValue(TRANSLATIONS[lang], parts);
    return value === undefined && lang !== DEFAULT_LOCALE ? getNestedValue(TRANSLATIONS[DEFAULT_LOCALE], parts) : value;
  }

  /**
   * Returns the text direction CSS for a locale.
   *
   * @param {string} locale Locale code.
   * @returns {string} CSS declarations, empty for left-to-right locales.
   */
  function getDirectionStyle(locale) {
    const lang = getLocale(locale);
    const def = LOCALE_DEFINITIONS.find((d) => d.code === lang);
    return def?.direction === 'rtl' ? 'direction:rtl;text-align:right;' : '';
  }

  /**
   * Returns the translated string for a dot-separated key, interpolating {placeholder} vars.
   * Falls back to en-US when the key is missing in the requested locale.
   * No HTML escaping is performed — callers must pre-escape HTML-unsafe values.
   *
   * @param {string} key Dot-separated translation key (e.g. 'errors.noTokensSelected').
   * @param {string} locale Locale code.
   * @param {object} [vars] Interpolation variables mapped to {placeholder} names.
   * @returns {string} Translated and interpolated string. Returns the key when not found.
   */
  function t(key, locale, vars = {}) {
    const lang = getLocale(locale);
    const parts = key.split('.');
    let value = getNestedValue(TRANSLATIONS[lang], parts);

    if (value === undefined && lang !== DEFAULT_LOCALE) {
      value = getNestedValue(TRANSLATIONS[DEFAULT_LOCALE], parts);
    }

    if (typeof value !== 'string') {
      return key;
    }

    return value.replaceAll(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
  }

  // ————— SETTINGS AND NOTICES IN STATE —————
  // state.SmartAoE holds the AoE links (links.js) plus the GM's settings (config) and one-off notices (notices).

  /**
   * Checks whether a value is a plain object.
   *
   * @param {*} value - Value to test.
   * @returns {boolean} True for a non-null, non-array object.
   */
  const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

  /**
   * Converts a value to trimmed text, treating null and undefined as empty.
   *
   * @param {*} value - Value to convert.
   * @returns {string} Trimmed string.
   */
  const toText = (value) => (value === null || value === undefined ? '' : String(value).trim());

  /**
   * Parses an on/off style value.
   *
   * @param {*} raw - Raw input.
   * @returns {boolean|null} The value, or null when it is not a yes/no word.
   */
  const parseBoolean = function (raw) {
    if (typeof raw === 'boolean') return raw;
    const text = toText(raw).toLowerCase();
    if (['on', 'true', 'yes', '1'].includes(text)) return true;
    if (['off', 'false', 'no', '0'].includes(text)) return false;
    return null;
  };

  /**
   * Checks a setting value.
   *
   * @param {string} key - Setting name.
   * @param {*} raw - Value given.
   * @returns {{ok: boolean, value?: *}} The checked value.
   */
  const validateConfigValue = function (key, raw) {
    const entry = SETTINGS.find(([k]) => k === key);
    if (!entry) return { ok: false };
    const kind = entry[1];
    if (kind === 'boolean') {
      const b = parseBoolean(raw);
      return b === null ? { ok: false } : { ok: true, value: b };
    }
    if (kind === 'locale') {
      const locale = normalizeLocale(toText(raw));
      return locale ? { ok: true, value: locale } : { ok: false };
    }
    const text = toText(raw).toLowerCase();
    const found = kind.find((o) => o.toLowerCase() === text);
    return found ? { ok: true, value: found } : { ok: false };
  };

  /**
   * Fills in missing or broken settings with their defaults.
   *
   * @param {object} config - Stored settings.
   * @returns {object} Settings.
   */
  const mergeConfig = function (config) {
    const out = { ...DEFAULT_CONFIG };
    if (isRecord(config)) {
      for (const [key] of SETTINGS) {
        if (key in config) {
          const checked = validateConfigValue(key, config[key]);
          if (checked.ok) out[key] = checked.value;
        }
      }
    }
    return out;
  };

  /**
   * Returns SmartAoE's state, adding the settings and notices when they are missing. The AoE links are left to
   * checkInstall (links.js), which owns their schema.
   *
   * @returns {object} state.SmartAoE.
   */
  const getState = function () {
    if (!isRecord(state[scriptName])) state[scriptName] = { links: [] };
    const s = state[scriptName];
    if (!Array.isArray(s.links)) s.links = [];
    s.config = mergeConfig(s.config);
    if (!isRecord(s.notices)) s.notices = {};
    return s;
  };

  /**
   * Returns the settings.
   *
   * @returns {object} Settings.
   */
  const getConfig = () => getState().config;

  /**
   * Changes one setting.
   *
   * @param {string} key - Setting name.
   * @param {*} raw - Value.
   * @returns {{ok: boolean, value?: *}} The result.
   */
  const setConfigValue = function (key, raw) {
    const checked = validateConfigValue(key, raw);
    if (checked.ok) getConfig()[key] = checked.value;
    return checked;
  };

  /** Puts every setting back to its default. */
  const resetConfig = function () {
    getState().config = { ...DEFAULT_CONFIG };
  };

  /**
   * Reads a One-Click useroption: an unticked checkbox comes through as an empty value, which means off.
   *
   * @param {string} key - Setting name.
   * @param {*} raw - Value from globalconfig.
   * @returns {*} Value for setConfigValue.
   */
  const useroptionValue = function (key, raw) {
    const entry = SETTINGS.find(([k]) => k === key);
    return entry?.[1] === 'boolean' && toText(raw) === '' ? false : raw;
  };

  /**
   * Applies the One-Click useroptions that changed since they were last applied, so a GM's later chat changes are not
   * overwritten at every restart.
   */
  const applyGlobalConfig = function () {
    if (typeof globalconfig === 'undefined' || !isRecord(globalconfig)) return;
    const branch = globalconfig[scriptName.toLowerCase()] || globalconfig[scriptName];
    if (!isRecord(branch)) return;
    const options = isRecord(branch.useroptions) ? branch.useroptions : branch;
    const s = getState();
    const applied = isRecord(s.notices.useroptions) ? s.notices.useroptions : {};
    for (const key of USEROPTION_KEYS) {
      if (key in options && options[key] !== applied[key]) {
        setConfigValue(key, useroptionValue(key, options[key]));
        applied[key] = options[key];
      }
    }
    s.notices.useroptions = applied;
  };

  // ————— TRANSLATED TEXT —————
  // Text in the GM's chosen language (setting `language`), with helpers to escape it for chat and handouts.

  /**
   * Escapes HTML special characters.
   *
   * @param {*} text - Text to escape.
   * @returns {string} Escaped text.
   */
  const escapeHtml = function (text) {
    return String(text)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  };

  /**
   * Returns translated text in the Mod's language.
   *
   * @param {string} key - Translation key.
   * @param {object} [vars] - Values for {placeholders}.
   * @returns {string} Text.
   */
  const tr = (key, vars = {}) => t(key, getConfig().language, vars);

  /**
   * Returns translated text as HTML: the values are escaped first, then **bold** becomes <strong>.
   *
   * @param {string} key - Translation key.
   * @param {object} [vars] - Values.
   * @returns {string} HTML.
   */
  const rich = function (key, vars = {}) {
    const safe = Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, escapeHtml(v)]));
    return escapeHtml(tr(key, safe))
      .replaceAll('&amp;', '&')
      .replaceAll(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  };

  /**
   * Makes text safe inside a Roll20 query (?{Label|…}): drops the characters that end or split one.
   *
   * @param {*} text - Text.
   * @returns {string} Query-safe text.
   */
  const queryText = (text) =>
    String(text ?? '')
      .replaceAll(/[|,{}]/g, ' ')
      .replaceAll(/\s+/g, ' ')
      .trim();

  // ————— CHAT CARDS AND MESSAGES (house style) —————
  // The same layout as MidNiteShadow7's other Mods (reference: GMEyesOnly src/chat.js), with SmartAoE's accent.

  const CHAT_CARD_STYLE = [
    'width:100%',
    'border-radius:4px',
    'box-shadow:1px 1px 3px rgba(0,0,0,0.4)',
    'text-align:left',
    'margin:2px auto',
    `border:1px solid ${COLOR_BORDER}`,
    `color:${COLOR_TEXT}`,
    `background-image:-webkit-linear-gradient(135deg,${COLOR_CARD_BG_TOP} 0%,${COLOR_CARD_BG_BOTTOM} 100%)`,
    `background-color:${COLOR_CARD_BG_BOTTOM}`,
    'overflow:hidden',
  ].join(';');

  const CHAT_HEADER_STYLE = [
    `background:${COLOR_HEADER_BG}`,
    `color:${COLOR_HEADER_TEXT}`,
    'padding:4px 8px',
    `border-bottom:2px solid ${COLOR_ACCENT}`,
    'font-variant:small-caps',
    'font-weight:bold',
    'font-size:1.05em',
    'text-align:center',
    'letter-spacing:0.05em',
  ].join(';');

  const CHAT_CONTENT_STYLE = 'padding:5px 8px;line-height:1.5';

  // The Mod's icon at the left of every card header (house style).
  const CHAT_ICON_STYLE =
    'width:18px;height:18px;vertical-align:middle;margin:-2px 6px 0 0;border:none;border-radius:3px';

  // A one-line message (a GM extras line, a player's confirmation, the ready
  // line): a small card with its own background and text colour, so it reads
  // the same in Roll20's light and dark themes.
  const LINE_STYLE = [
    `border:1px solid ${COLOR_BORDER}`,
    `border-left:3px solid ${COLOR_ACCENT}`,
    'border-radius:3px',
    'padding:3px 6px',
    'margin:2px 0',
    `background:${COLOR_CARD_BG_BOTTOM}`,
    `color:${COLOR_TEXT}`,
    'font-size:0.92em',
  ].join(';');

  // How a button sits in a line of text, and how it fills a cell of a button grid.
  const BUTTON_INLINE_LAYOUT = 'display:inline-block;margin:1px 2px';
  const BUTTON_GRID_LAYOUT = 'display:block;margin:0;text-align:center';

  const BUTTON_STYLE = [
    `background:${COLOR_BUTTON_BG}`,
    `color:${COLOR_BUTTON_TEXT}`,
    // Same width of border as the secondary button, so both are the same height.
    `border:1px solid ${COLOR_BUTTON_BG}`,
    'padding:2px 7px',
    'border-radius:3px',
    'text-decoration:none',
    'font-size:0.9em',
    BUTTON_INLINE_LAYOUT,
  ].join(';');

  const BUTTON_SECONDARY_STYLE = [
    `background:${COLOR_BUTTON_ALT_BG}`,
    `color:${COLOR_TEXT}`,
    `border:1px solid ${COLOR_BUTTON_ALT_BORDER}`,
    'padding:2px 7px',
    'border-radius:3px',
    'text-decoration:none',
    'font-size:0.9em',
    BUTTON_INLINE_LAYOUT,
  ].join(';');

  // Matches the section headings of the Help and Command Deck handouts.
  const SECTION_LABEL_STYLE = [
    `background:${COLOR_HEADER_BG}`,
    `color:${COLOR_ACCENT}`,
    `border-left:3px solid ${COLOR_ACCENT}`,
    'padding:2px 8px',
    'font-variant:small-caps',
    'font-weight:bold',
    'letter-spacing:0.05em',
    'margin:8px 0 3px 0',
  ].join(';');

  // Small print under an item or at the foot of a card.
  const NOTE_STYLE = `color:${COLOR_MUTED};font-size:0.85em;line-height:1.35;margin:2px 0`;

  /**
   * Builds a styled chat card.
   *
   * @param {string} title Header text (escaped).
   * @param {string} body Body HTML (trusted).
   * @returns {string} HTML string.
   */
  function buildCard(title, body) {
    const icon = HANDOUT_ICON ? `<img src="${HANDOUT_ICON}" alt="" style="${CHAT_ICON_STYLE}">` : '';
    return [
      `<div style="${CHAT_CARD_STYLE}">`,
      `<div style="${CHAT_HEADER_STYLE}">${icon}${escapeHtml(title)}</div>`,
      `<div style="${CHAT_CONTENT_STYLE}">${body}</div>`,
      '</div>',
    ].join('');
  }

  /**
   * Builds a one-line message: a small box with its own colours, for a line
   * that does not need a whole card.
   *
   * @param {string} html Trusted HTML.
   * @param {string} [extraStyle=''] More CSS, such as 'font-style:italic'.
   * @returns {string} HTML string.
   */
  function buildLine(html, extraStyle = '') {
    const style = extraStyle ? `${LINE_STYLE};${extraStyle}` : LINE_STYLE;
    return `<div style="${style}">${html}</div>`;
  }

  /**
   * Builds a primary action button.
   *
   * @param {string} label Button label.
   * @param {string} command Chat command the button runs.
   * @returns {string} HTML anchor.
   */
  function buildButton(label, command) {
    return `<a href="${escapeHtml(command)}" style="${BUTTON_STYLE}">${escapeHtml(label)}</a>`;
  }

  /**
   * Builds a secondary action button.
   *
   * @param {string} label Button label.
   * @param {string} command Chat command the button runs.
   * @returns {string} HTML anchor.
   */
  function buildSecondaryButton(label, command) {
    return `<a href="${escapeHtml(command)}" style="${BUTTON_SECONDARY_STYLE}">${escapeHtml(label)}</a>`;
  }

  /**
   * Lays buttons out in equal columns, each button filling its cell, so a set
   * of buttons lines up instead of wrapping wherever the labels happen to end.
   * A button left over on the last row takes the whole row.
   *
   * @param {string[]} buttons Button HTML from buildButton or buildSecondaryButton; empty items are skipped.
   * @param {number} [columns=2] Buttons per row.
   * @returns {string} HTML table, or an empty string when there are no buttons.
   */
  function buildButtonGrid(buttons, columns = 2) {
    const list = buttons.filter(Boolean);
    if (list.length === 0) {
      return '';
    }
    const width = Math.floor(100 / columns);
    const rows = [];
    for (let i = 0; i < list.length; i += columns) {
      const row = list.slice(i, i + columns);
      const span = row.length === 1 && columns > 1 ? ` colspan="${columns}"` : '';
      rows.push(
        `<tr>${row
          .map(
            (button) =>
              `<td${span} style="width:${span ? 100 : width}%;padding:2px">${button.replace(BUTTON_INLINE_LAYOUT, BUTTON_GRID_LAYOUT)}</td>`,
          )
          .join('')}</tr>`,
      );
    }
    return `<table style="width:100%;border-collapse:collapse;table-layout:fixed;margin:2px 0">${rows.join('')}</table>`;
  }

  /**
   * Builds a line of small print.
   *
   * @param {string} text Text (escaped).
   * @returns {string} HTML string.
   */
  function buildNote(text) {
    return `<div style="${NOTE_STYLE}">${escapeHtml(text)}</div>`;
  }

  /**
   * Builds a section label.
   *
   * @param {string} text Label text.
   * @returns {string} HTML string.
   */
  function buildSectionLabel(text) {
    return `<div style="${SECTION_LABEL_STYLE}">${escapeHtml(text)}</div>`;
  }

  /**
   * Builds a label/value row. The value may be trusted HTML (e.g. a button).
   *
   * @param {string} label Label text (escaped).
   * @param {string} valueHtml Value HTML.
   * @param {boolean} [keepTogether=false] Keeps the value on one line and lets the label take what is left, for a button whose words should not wrap.
   * @returns {string} HTML string.
   */
  function buildRow(label, valueHtml, keepTogether = false) {
    const labelWidth = keepTogether ? '' : 'width:50%;';
    const valueWidth = keepTogether ? 'white-space:nowrap;' : 'width:50%;';
    return [
      '<table style="width:100%;border-collapse:collapse;margin:2px 0"><tr>',
      `<td style="color:${COLOR_MUTED};${labelWidth}font-size:0.9em;vertical-align:middle">${escapeHtml(label)}</td>`,
      `<td style="text-align:right;${valueWidth}vertical-align:middle">${valueHtml}</td>`,
      '</tr></table>',
    ].join('');
  }

  /**
   * Escapes text for a chat message: HTML characters, plus square brackets, because sendChat would try to roll a
   * literal [[formula]] and crash the sandbox.
   *
   * @param {*} text - Text.
   * @returns {string} Safe HTML text.
   */
  function chatText(text) {
    return escapeHtml(text).replaceAll('[', '&#91;').replaceAll(']', '&#93;');
  }

  /**
   * Builds an error box: light red with dark text, so it reads in both themes.
   *
   * @param {string} message - What went wrong (plain text).
   * @returns {string} HTML.
   */
  function buildErrorBox(message) {
    const style = [
      `background:${COLOR_ERROR_BG}`,
      `color:${COLOR_ERROR_TEXT}`,
      `border:1px solid ${COLOR_ERROR_BORDER}`,
      'padding:4px 8px',
      'border-radius:4px',
      'font-size:0.95em',
    ].join(';');
    return `<div style="${style}">${chatText(message)}</div>`;
  }

  /**
   * Sends a one-line message to the caller of a command: whispered when whisperString is a /w prefix, public when it
   * is empty (as the command's other output).
   *
   * @param {string} whisperString - '/w "name"', '/w gm' or ''.
   * @param {string} text - Plain text.
   * @returns {void}
   */
  function sayLine(whisperString, text) {
    sendChat(scriptName, `${whisperString} ${buildLine(chatText(text))}`.trim(), null, { noarchive: true });
  }

  /**
   * Sends an error box to the caller of a command (see sayLine).
   *
   * @param {string} whisperString - '/w "name"', '/w gm' or ''.
   * @param {string} text - Plain text.
   * @returns {void}
   */
  function sayError(whisperString, text) {
    sendChat(scriptName, `${whisperString} ${buildErrorBox(text)}`.trim(), null, { noarchive: true });
  }

  // ————— OBSERVERS (PUBLIC HOOKS) —————
  //---------------------------------------------------------------------------------------
  // Handles registering token change events for other api scripts
  //---------------------------------------------------------------------------------------

  const observers = {
    tokenChange: [],
  };

  /**
   * Registers a handler that other API scripts can use to be told when SmartAoE changes a token. Exposed publicly as
   * ObserveTokenChange.
   * Non-function arguments are silently ignored.
   *
   * @param {Function} handler - Callback invoked as handler(obj, prev) on each token change.
   */
  const observeTokenChange = function (handler) {
    if (handler && _.isFunction(handler)) {
      observers.tokenChange.push(handler);
    }
  };

  /**
   * Copies a token's properties as they are now, to pass to observers as the previous state. The JSON round trip goes
   * through Roll20's own toJSON, which structuredClone would not call, and gives a plain object of the properties.
   *
   * @param {object} tok - Roll20 graphic (token).
   * @returns {object} Its properties.
   */
  const tokenSnapshot = (tok) => JSON.parse(JSON.stringify(tok));

  /**
   * Calls every handler registered for the given event with the changed object and its previous state.
   * Exceptions thrown by a handler are caught and logged so one bad observer cannot break the others.
   *
   * @param {string} event - Observer event key (currently only 'tokenChange').
   * @param {object} obj - Roll20 graphic (token) that changed.
   * @param {object} prev - Previous attribute values of the token.
   */
  const notifyObservers = function (event, obj, prev) {
    _.each(observers[event], function (handler) {
      try {
        handler(obj, prev);
      } catch (e) {
        log(`SmartAoE: An observer threw and exception in handler: ${handler}`);
      }
    });
  };
  //---------------------------------------------------------------------------------------
  //---------------------------------------------------------------------------------------

  // ————— DAMAGE & MARKERS —————

  /**
   * Deletes a graphic from the board if it still exists.
   *
   * @param {string} tokID - Roll20 graphic ID.
   */
  const removeToken = function (tokID) {
    const tok = getObj('graphic', tokID);

    if (tok) {
      tok.remove();
    }
  };

  /**
   * Takes damage from the bars in order: each bar goes no lower than 0, and only damage left over moves to the next.
   *
   * @param {number[]} currentHP - Each bar's value.
   * @param {number} damage - The damage (0 or more).
   * @param {number} barCount - How many bars take damage.
   * @returns {number[]} The new values of the bars that changed, in order.
   */
  const damageBars = function (currentHP, damage, barCount) {
    const newHP = [];
    let remaining = damage;
    for (let i = 0; i < currentHP.length; i++) {
      newHP.push(Math.max(currentHP[i] - remaining, 0));
      if (remaining <= currentHP[i] || barCount <= i + 1) {
        break;
      }
      remaining -= currentHP[i];
    }
    return newHP;
  };

  /**
   * Heals the first bar up to its max, then moves only the leftover healing to the next bar. A bar already above its
   * max (e.g. temp HP) is left as it is rather than reduced to max.
   *
   * @param {number[]} currentHP - Each bar's value.
   * @param {number[]} maxHP - Each bar's max.
   * @param {number} heal - The healing (more than 0).
   * @returns {{newHP: number[], amountHealed: number}} The new values of the bars that changed, and the total healed.
   */
  const healBars = function (currentHP, maxHP, heal) {
    const newHP = [];
    let remainingHeal = heal;
    let amountHealed = 0;
    for (let i = 0; i < currentHP.length; i++) {
      if (i > 0 && remainingHeal <= 0) {
        break;
      }
      const healed = Math.min(remainingHeal, Math.max(maxHP[i] - currentHP[i], 0));
      newHP.push(currentHP[i] + healed);
      amountHealed += healed;
      remainingHeal -= healed;
    }
    return { newHP, amountHealed };
  };

  /**
   * Applies damage (or healing, if negative) to a token's bar(s), cascading leftover damage or healing to the next bar;
   * damage never goes below 0 and healing never goes above max. Adds or removes the 0 HP marker, optionally removes
   * the token at 0 HP, and otherwise updates the bars and notifies observers.
   *
   * @param {string} tokID - Roll20 graphic (token) ID.
   * @param {string} name - Name to show in the result message.
   * @param {Array<number|string>} bar - Bar numbers (1-3) to apply to, in order.
   * @param {Array<number|string>} damageArr - Damage amounts to add together (negative heals).
   * @param {string} zeroHPmarker - Status marker(s) for 0 HP (comma-separated); also recorded via
   *   rememberZeroHPMarkers.
   * @param {boolean} [removeAtZero=false] - Remove the token when its last bar reaches 0.
   * @returns {string} Summary such as "Applied 12 damage to Goblin" or "Healed Goblin by 5".
   */
  const applyDamage = function (tokID, name, bar, damageArr, zeroHPmarker, removeAtZero = false) {
    let returnString;
    rememberZeroHPMarkers(zeroHPmarker); //before the marker is added, so observers can recognise it
    const tok = getObj('graphic', tokID);
    const currentHP = [];
    const maxHP = [];
    let newHP;

    //Multiple bar values may be present. bar is an array of 1 to 3 elements. Damage will apply to them in order, cascading down if more damage remains.
    if (bar.length > 0) {
      bar.forEach((b) => {
        currentHP.push(Number.parseInt(tok.get(`bar${b}_value`)) || 0);
        maxHP.push(Number.parseInt(tok.get(`bar${b}_max`)) || 99999);
      });
    } else {
      currentHP.push(0);
      maxHP.push(0);
    }

    const damage = damageArr.map((e) => Number.parseInt(e)).reduce((a, b) => a + b, 0);

    if (damage >= 0) {
      newHP = damageBars(currentHP, damage, bar.length);
      returnString = tr('messages.damageApplied', { amount: damage, name });
    } else {
      const healed = healBars(currentHP, maxHP, Math.abs(damage));
      newHP = healed.newHP;
      //newHP and maxHP are arrays, so compare bar by bar (newHP===maxHP was never true)
      const atMax = newHP.every((hp, idx) => hp >= maxHP[idx]);
      const amount = healed.amountHealed;
      returnString = tr(atMax ? 'messages.healedMax' : 'messages.healed', { name, amount });
    }

    if (zeroHPmarker && newHP[bar.length - 1] === 0) {
      addStatusMarkers(tokID, zeroHPmarker);
    } else if (zeroHPmarker && newHP[bar.length - 1] > 0) {
      removeStatusMarkers(tokID, zeroHPmarker);
    }

    //newHP is an array; like the zeroHPmarker check above, test the last bar (newHP===0 was never true)
    if (removeAtZero && newHP[bar.length - 1] === 0) {
      removeToken(tokID);
    } else {
      //grab the previous token settings before setting new ones
      const prevTok = tokenSnapshot(tok);
      //set new tok settings
      newHP.forEach((hp, idx) => {
        tok.set(`bar${bar[idx]}_value`, hp);
      });
      //trigger tokenChange event for other api scripts
      notifyObservers('tokenChange', tok, prevTok);
    }

    return returnString;
  };

  //0 HP marker tags (--zeroHPmarker) used this session. Kept after an AoE is deleted (e.g. --instant AoEs are
  //removed before their damage is applied) so other scripts can tell SmartAoE's 0 HP markers apart.
  const knownZeroHPMarkers = new Set();
  /**
   * Records 0 HP marker tags used this session in knownZeroHPMarkers, so other scripts (via the public ZeroHPMarkers
   * accessor) can recognise SmartAoE's markers even after the AoE is deleted.
   *
   * @param {string} markerString - Comma-separated status markers.
   */
  const rememberZeroHPMarkers = function (markerString) {
    splitStatusMarkers(markerString).forEach((m) => knownZeroHPMarkers.add(markerTag(m)));
  };

  //Splits a statusmarkers string into trimmed, non-empty entries
  /**
   * Splits a statusmarkers string into trimmed, non-empty entries.
   *
   * @param {string} markerString - Comma-separated status markers (falsy is treated as empty).
   * @returns {string[]} Marker entries.
   */
  const splitStatusMarkers = function (markerString) {
    return (markerString || '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '');
  };

  //Marker tag without its optional @number badge, e.g. "red@2" -> "red", "Down::123@1" -> "Down::123"
  /**
   * Strips the optional @number badge from a marker, e.g. "red@2" becomes "red".
   *
   * @param {string} marker - Status marker entry.
   * @returns {string} Marker tag without the badge.
   */
  const markerTag = function (marker) {
    return marker.replace(/@\d+$/, '');
  };

  /**
   * Adds status markers to a token, skipping any whose tag is already present (badges ignored) and duplicates within
   * the input. Notifies observers only if the markers actually changed.
   *
   * @param {string} tokID - Roll20 graphic (token) ID.
   * @param {string} markerString - Comma-separated markers to add.
   */
  const addStatusMarkers = function (tokID, markerString) {
    if (!markerString) {
      return;
    }

    const tok = getObj('graphic', tokID);
    if (!tok) {
      return;
    }
    const currentMarkers = splitStatusMarkers(tok.get('statusmarkers'));
    const currentTags = new Set(currentMarkers.map(markerTag));

    //we don't want to duplicate statusmarkers, so compare whole marker tags (ignoring any @number badge).
    //Filtering avoids the skipped entries of splicing inside forEach, and substring matches such as "red" in "red@2".
    const newMarkers = splitStatusMarkers(markerString).filter((m, idx, arr) => {
      return !currentTags.has(markerTag(m)) && arr.findIndex((x) => markerTag(x) === markerTag(m)) === idx;
    });
    if (newMarkers.length === 0) {
      return;
    }

    //grab the previous token settings before setting new ones
    const prevTok = tokenSnapshot(tok);
    //set new tok settings (no stray leading/trailing commas)
    tok.set('statusmarkers', currentMarkers.concat(newMarkers).join(','));
    //trigger tokenChange event for other api scripts
    notifyObservers('tokenChange', tok, prevTok);
  };

  /**
   * Removes status markers from a token by tag (so "red" also removes "red@2"). Notifies observers only if
   * something was removed.
   *
   * @param {string} tokID - Roll20 graphic (token) ID.
   * @param {string} markerString - Comma-separated markers to remove.
   */
  const removeStatusMarkers = function (tokID, markerString) {
    if (!markerString) {
      return;
    }
    const tok = getObj('graphic', tokID);
    if (!tok) {
      return;
    }
    const allMarkers = splitStatusMarkers(tok.get('statusmarkers'));

    //compare whole marker tags so "red@2" is removed by "red", and spaces after commas are ignored
    const tagsToRemove = new Set(splitStatusMarkers(markerString).map(markerTag));
    const currentMarkers = allMarkers.filter((m) => !tagsToRemove.has(markerTag(m)));
    if (currentMarkers.length === allMarkers.length) {
      return;
    }

    //grab the previous token settings before setting new ones
    const prevTok = tokenSnapshot(tok);
    //set new tok settings
    tok.set('statusmarkers', currentMarkers.join(','));
    //trigger tokenChange event for other api scripts
    notifyObservers('tokenChange', tok, prevTok);
  };

  /**
   * Applies a simple arithmetic rule such as "*0.5", "/2", "+5" or "-10" to a value. Multiplication and division
   * are rounded down. Used for save, resistance, vulnerability and immunity adjustments.
   *
   * @param {number} val - Value to adjust.
   * @param {string} rule - Operator followed by a number; whitespace is ignored.
   * @returns {number} Adjusted value.
   */
  const applyMathRule = function (val, rule) {
    //rule should look like "*2", "-10", "/2", etc.
    rule = rule.replaceAll(/\s+/g, '');

    const operator = rule.substring(0, 1);
    const operand = Number.parseFloat(rule.replace(operator, ''));

    let retVal = val; //unknown operator: leave the value unchanged
    switch (operator) {
      case '*':
        retVal = Math.floor(val * operand);
        break;
      case '/':
        retVal = Math.floor(val / operand);
        break;
      case '+':
        retVal = val + operand;
        break;
      case '-':
        retVal = val - operand;
        break;
    }
    return retVal;
  };

  // ————— BASIC TYPES —————

  /**
   * Constructor for a simple 2D point. Use with new.
   *
   * @param {number} x - X coordinate.
   * @param {number} y - Y coordinate.
   */
  const pt = function (x, y) {
    this.x = x;
    this.y = y;
  };

  /**
   * Normalises a Roll20 library image URL to its 'thumb' size so the API can use it in createObj. Adds a random
   * cache-busting query string if the URL has none.
   *
   * @param {string} imgsrc - Image URL.
   * @returns {string|undefined} The cleaned thumb URL, or undefined if the URL is not a Roll20 library image.
   */
  const getCleanImgsrc = function (imgsrc) {
    const parts = splitImgsrc(imgsrc);
    if (parts) {
      return parts.base + 'thumb' + parts.rest + (parts.query || `?${Math.round(Math.random() * 9999999)}`);
    }
    return undefined;
  };

  const IMAGE_SIZES = ['thumb', 'med', 'original', 'max'];

  /**
   * Splits a Roll20 library image URL round its size word (the last thumb, med, original or max after "/images/"), as
   * the regex /(.*\/images\/.*)(thumb|med|original|max)([^?]*)(\?[^?]+)?$/ did, without its backtracking.
   *
   * @param {string} imgsrc - Image URL.
   * @returns {{base:string, size:string, rest:string, query:string}|null} The parts, or null if it is not a library
   *   image URL.
   */
  const splitImgsrc = function (imgsrc) {
    const images = imgsrc.indexOf('/images/');
    if (images === -1) {
      return null;
    }
    //every place a size word starts after "/images/", latest first (the regex's greedy first group)
    const starts = [];
    for (const word of IMAGE_SIZES) {
      for (let at = imgsrc.indexOf(word, images + 8); at !== -1; at = imgsrc.indexOf(word, at + 1)) {
        starts.push({ at, word });
      }
    }
    starts.sort((a, b) => b.at - a.at);
    for (const { at, word } of starts) {
      //after the size word: anything but "?", then optionally one "?" and at least one more character
      const tail = imgsrc.slice(at + word.length);
      const q = tail.indexOf('?');
      if (q === -1) {
        return { base: imgsrc.slice(0, at), size: word, rest: tail, query: '' };
      }
      if (q < tail.length - 1 && !tail.includes('?', q + 1)) {
        return { base: imgsrc.slice(0, at), size: word, rest: tail.slice(0, q), query: tail.slice(q) };
      }
    }
    return null;
  };

  // ————— GEOMETRY —————

  /**
   * Wraps an angle in degrees into the range [0, 360).
   *
   * @param {number} deg - Angle in degrees (may be negative or above 360).
   * @returns {number} Equivalent angle in [0, 360).
   */
  const normalizeTo360deg = function (deg) {
    deg = deg % 360;
    if (deg < 0) {
      deg += 360;
    }
    return deg;
  };

  /**
   * Projects a point at a given distance and bearing from an origin, used to place a line's end point when the AoE
   * has a fixed length. Pixel coordinates; bearing in degrees, 0 = straight up, increasing clockwise (Roll20 y grows
   * downward).
   *
   * @param {pt} oPt - Origin point in pixels.
   * @param {number} rad - Distance from the origin in pixels.
   * @param {number} angle - Bearing in degrees; must be in [0, 360) or nothing is returned.
   * @returns {pt|undefined} The projected point, or undefined if angle is outside [0, 360).
   */
  const getNewControlPt = function (oPt, rad, angle) {
    const deg2rad = Math.PI / 180;
    let smallAngle;
    let retPt;
    angle = normalizeTo360deg(angle); //angles outside 0-360 used to return undefined

    if (angle === 0) {
      retPt = new pt(oPt.x, oPt.y - rad);
    } else if (angle > 0 && angle < 90) {
      smallAngle = angle * deg2rad;
      retPt = new pt(oPt.x + rad * Math.sin(smallAngle), oPt.y - rad * Math.cos(smallAngle));
    } else if (angle === 90) {
      retPt = new pt(oPt.x + rad, oPt.y);
    } else if (angle > 90 && angle < 180) {
      smallAngle = angle * deg2rad - 90 * deg2rad;
      retPt = new pt(oPt.x + rad * Math.cos(smallAngle), oPt.y + rad * Math.sin(smallAngle));
    } else if (angle === 180) {
      retPt = new pt(oPt.x, oPt.y + rad);
    } else if (angle > 180 && angle < 270) {
      smallAngle = angle * deg2rad - 180 * deg2rad;
      retPt = new pt(oPt.x - rad * Math.sin(smallAngle), oPt.y + rad * Math.cos(smallAngle));
    } else if (angle === 270) {
      retPt = new pt(oPt.x - rad, oPt.y);
    } else if (angle > 270 && angle < 360) {
      smallAngle = angle * deg2rad - 270 * deg2rad;
      retPt = new pt(oPt.x - rad * Math.cos(smallAngle), oPt.y - rad * Math.sin(smallAngle));
    }

    return retPt;
  };

  /**
   * The bearing from one point to another in radians, 0 = straight up, increasing clockwise (Roll20 y grows
   * downward). The angle from the horizontal is added to or taken from 90 degrees (right) or 270 (left) depending on
   * the quadrant. The points must differ.
   *
   * @param {{x:number, y:number}} oPt - From.
   * @param {{x:number, y:number}} cPt - To.
   * @returns {number} Bearing in radians in [0, 2 pi).
   */
  const bearingRadians = function (oPt, cPt) {
    const deg2rad = Math.PI / 180;
    const down = cPt.y > oPt.y;
    if (cPt.x === oPt.x) {
      return (down ? 180 : 0) * deg2rad; //straight down or up
    }
    const smallAngle = Math.atan(Math.abs(cPt.y - oPt.y) / Math.abs(cPt.x - oPt.x));
    const right = cPt.x > oPt.x;
    const sign = right === down ? 1 : -1;
    return (right ? 90 : 270) * deg2rad + sign * smallAngle;
  };

  /**
   * Returns the bearing from the origin point to the control point, used as the AoE direction. Degrees, 0 = straight
   * up, increasing clockwise (Roll20 y grows downward).
   *
   * @param {{x:number, y:number}} oPt - Origin point in pixels.
   * @param {{x:number, y:number}} cPt - Control point in pixels.
   * @returns {number} Bearing in degrees in [0, 360); NaN if the two points coincide.
   */
  const getAngle2ControlToken = function (oPt, cPt) {
    if (cPt.x === oPt.x && cPt.y === oPt.y) {
      return 0; //same point: no direction, treat as straight up (was NaN)
    }
    return bearingRadians(oPt, cPt) / (Math.PI / 180); //angle expressed in degrees
  };

  /**
   * Snaps a pixel point to the centre of the grid cell that contains it and expresses that centre in grid units (cell
   * index minus 0.5, so the first cell's centre is 0.5). A cell is 70 * pageGridIncrement pixels wide.
   *
   * @param {{x:number, y:number}} Pt - Point in pixels.
   * @param {number} pageGridIncrement - Page snapping_increment (cells per 70px unit).
   * @returns {pt} Centre of the containing cell, in grid units.
   */
  const convertPtPixels2Units = function (Pt, pageGridIncrement) {
    const closestCellX = Math.ceil(Pt.x / (70 * pageGridIncrement)) * 70 * pageGridIncrement - 35 * pageGridIncrement;
    const closestCellY = Math.ceil(Pt.y / (70 * pageGridIncrement)) * 70 * pageGridIncrement - 35 * pageGridIncrement;

    const newX = closestCellX / (70 * pageGridIncrement);
    const newY = closestCellY / (70 * pageGridIncrement);

    const PtInUnits = new pt(newX, newY);
    return PtInUnits;
  };

  /**
   * Converts parallel arrays of x and y coordinates from grid units to pixels (multiplies by 70 * pageGridIncrement).
   *
   * @param {{xVals:number[], yVals:number[]}} obj - Coordinates in grid units.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{xVals:number[], yVals:number[]}} New object with coordinates in pixels.
   */
  const convertLocationsArrUnits2Pixels = function (obj, pageGridIncrement) {
    const newX = obj.xVals.map((val) => val * 70 * pageGridIncrement);
    const newY = obj.yVals.map((val) => val * 70 * pageGridIncrement);
    return { xVals: newX, yVals: newY };
  };

  /**
   * One Bresenham walk along a line's major axis, one cell at a time, stepping the minor axis when the error says so.
   *
   * @param {number} startA - Start on the major axis.
   * @param {number} startB - Start on the minor axis.
   * @param {number} endA - End on the major axis (not less than startA).
   * @param {number} majorDelta - Length along the major axis (positive).
   * @param {number} minorDelta - Length along the minor axis (positive).
   * @param {boolean} sameSign - Whether both axes move the same way (the minor axis then steps +1, else -1).
   * @param {boolean} strict - Keep the minor axis while the error is below 0 (x-dominant) rather than at most 0.
   * @returns {number[][]} The cells as [major, minor] pairs, the start included.
   */
  const walkMajorAxis = function (startA, startB, endA, majorDelta, minorDelta, sameSign, strict) {
    const cells = [[startA, startB]];
    const minorStep = sameSign ? 1 : -1;
    let a = startA;
    let b = startB;
    let err = 2 * minorDelta - majorDelta;
    while (a < endA) {
      a += 1;
      const keep = strict ? err < 0 : err <= 0;
      if (keep) {
        err += 2 * minorDelta;
      } else {
        b += minorStep;
        err += 2 * (minorDelta - majorDelta);
      }
      cells.push([a, b]);
    }
    return cells;
  };

  /**
   * Rasterises a line AoE onto the grid using Bresenham's algorithm, stepping one cell at a time between the two end
   * cells, then converts the result to pixels. Inputs are in grid units (as returned by convertPtPixels2Units) so the
   * output is the pixel centre of each covered cell.
   *
   * @param {number} x1 - Start x in grid units.
   * @param {number} y1 - Start y in grid units.
   * @param {number} x2 - End x in grid units.
   * @param {number} y2 - End y in grid units.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the cells the line passes through.
   */
  const getLineLocations = function (x1, y1, x2, y2, pageGridIncrement) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dx1 = Math.abs(dx);
    const dy1 = Math.abs(dy);
    const sameSign = (dx < 0 && dy < 0) || (dx > 0 && dy > 0);
    let lineCoords;
    if (dy1 <= dx1) {
      // The line is X-axis dominant, drawn left to right
      const [sx, sy, ex] = dx >= 0 ? [x1, y1, x2] : [x2, y2, x1];
      const cells = walkMajorAxis(sx, sy, ex, dx1, dy1, sameSign, true);
      lineCoords = { xVals: cells.map((c) => c[0]), yVals: cells.map((c) => c[1]) };
    } else {
      // The line is Y-axis dominant, drawn top to bottom
      const [sx, sy, ey] = dy >= 0 ? [x1, y1, y2] : [x2, y2, y1];
      const cells = walkMajorAxis(sy, sx, ey, dy1, dx1, sameSign, false);
      lineCoords = { xVals: cells.map((c) => c[1]), yVals: cells.map((c) => c[0]) };
    }
    return convertLocationsArrUnits2Pixels(lineCoords, pageGridIncrement);
  };

  /**
   * Distance between two points in pixels. By default this is straight-line (Euclidean); with calcType 'PF' it
   * applies Pathfinder diagonal rules (every other diagonal counts 1.5 squares), rounded down to whole scale units
   * and converted back to pixels.
   *
   * @param {{x:number, y:number}} pt1 - First point in pixels.
   * @param {{x:number, y:number}} pt2 - Second point in pixels.
   * @param {string} [calcType='Euclidean'] - 'Euclidean' or 'PF'.
   * @param {number} [gridIncrement=-999] - Page snapping_increment; required for 'PF'.
   * @param {number} [scaleNumber=-999] - Page scale_number (units per cell); required for 'PF'.
   * @returns {number} Distance in pixels.
   */
  const distBetweenPts = function (pt1, pt2, calcType = 'Euclidean', gridIncrement = -999, scaleNumber = -999) {
    let distPx; //distance in Pixels
    let distUnits; //distance in units (gridded maps only)
    if (calcType === 'PF' && gridIncrement !== -999 && scaleNumber !== -999) {
      //using 'Pathfinder' distance rules, where every other diagonal unit counts as 1.5 units.
      //..or using 5e diagonal rules where each diag only counts 1 square.
      //..5e is special due to how t is constructed. We use Euclidean distance to determine if in cone, but we can display in 5e units.
      //Only compatible with gridded maps
      //convert from pixels to units, do the funky pathfinder math, then convert back to pixels
      const dX = (Math.abs(pt1.x - pt2.x) * scaleNumber) / 70 / gridIncrement;
      const dY = (Math.abs(pt1.y - pt2.y) * scaleNumber) / 70 / gridIncrement;
      const maxDelta = Math.max(dX, dY);
      const minDelta = Math.min(dX, dY);
      let minFloor1pt5Delta;
      if (calcType === 'PF') {
        //every other diagonal counts as 1.5 squares
        minFloor1pt5Delta = Math.floor(1.5 * minDelta);
      }

      //convert dist back to pixels
      distUnits = Math.floor((maxDelta - minDelta + minFloor1pt5Delta) / scaleNumber) * scaleNumber;
      distPx = (distUnits * 70 * gridIncrement) / scaleNumber;
      //floor( ( maxDelta-minDelta + minFloor1pt5Delta ) /5  )*5

      //  [[ floor((([[{abs((@{position-x}-@{target|Target|position-x})*5/70),abs((@{position-y}-@{target|Target|position-y})*5/70)}kh1]]-
      //  [[{abs((@{position-x}-@{target|Target|position-x})*5/70),abs((@{position-y}-@{target|Target|position-y})*5/70)}kl1]])+
      //  floor(1.5*([[{abs((@{position-x}-@{target|Target|position-x})*5/70),abs((@{position-y}-@{target|Target|position-y})*5/70)}kl1]])))/5)*5]]
    } else {
      //default Pythagorean theorem
      distPx = Math.sqrt(Math.pow(pt1.x - pt2.x, 2) + Math.pow(pt1.y - pt2.y, 2));
    }

    return distPx;
  };

  /**
   * Calculates the area of a simple polygon with the shoelace formula. Vertices must already be ordered (clockwise or
   * anticlockwise); the polygon is closed automatically.
   *
   * @param {pt[]} vertices - Ordered polygon vertices.
   * @returns {number} Absolute area in square pixels (or the squared units of the input).
   */
  function calcPolygonArea(vertices) {
    //vertices is an array of pts
    //NOTE: vertices must be in clockwise or counter-clockwise order for this to work!!!
    let total = 0;

    for (let i = 0, l = vertices.length; i < l; i++) {
      const addX = vertices[i].x;
      const addY = vertices[i == vertices.length - 1 ? 0 : i + 1].y;
      const subX = vertices[i == vertices.length - 1 ? 0 : i + 1].x;
      const subY = vertices[i].y;

      total += addX * addY * 0.5;
      total -= subX * subY * 0.5;
    }

    return Math.abs(total);
  }

  /**
   * Calculates the overlap area of two axis-aligned rectangles, used to work out how much of a token a grid-cell path
   * covers.
   *
   * @param {pt[]} rect1 - Corners in the order [UL, UR, LR, LL] (as from getCellCoords).
   * @param {pt[]} rect2 - Corners in the same order.
   * @returns {number} Overlap area in square pixels, 0 if they do not overlap.
   */
  const calcRectangleOverlapArea = function (rect1, rect2) {
    //rect 1&2 are arrays of pts [UL, UR, LR, LL], in that order!
    const x_overlap = Math.max(0, Math.min(rect1[1].x, rect2[1].x) - Math.max(rect1[0].x, rect2[0].x));
    const y_overlap = Math.max(0, Math.min(rect1[3].y, rect2[3].y) - Math.max(rect1[0].y, rect2[0].y));
    return x_overlap * y_overlap;
  };

  /**
   * Tests whether two axis-aligned rectangles overlap or touch. Pixel coordinates, y grows downward.
   *
   * @param {{x:number, y:number}} topLeft1 - Upper-left corner of the first rectangle.
   * @param {{x:number, y:number}} bottomRight1 - Lower-right corner of the first rectangle.
   * @param {{x:number, y:number}} topLeft2 - Upper-left corner of the second rectangle.
   * @param {{x:number, y:number}} bottomRight2 - Lower-right corner of the second rectangle.
   * @returns {boolean} True if the rectangles overlap or share an edge.
   */
  const rectanglesOverlap = function (topLeft1, bottomRight1, topLeft2, bottomRight2) {
    if (topLeft1.x > bottomRight2.x || topLeft2.x > bottomRight1.x) {
      return false;
    }
    if (topLeft1.y > bottomRight2.y || topLeft2.y > bottomRight1.y) {
      return false;
    }
    return true;
  };

  //adapted from https://stackoverflow.com/posts/63436180/revisions
  /**
   * Tests whether a point lies inside a polygon using ray casting. Points on a vertex or an edge count as inside.
   * Adapted from https://stackoverflow.com/posts/63436180/revisions.
   *
   * @param {{x:number, y:number}} P - Point to test.
   * @param {{x:number, y:number}[]} polygon - Polygon vertices in order (closing vertex optional).
   * @returns {boolean} True if inside or on the boundary.
   */
  const isPointInPolygon = function (P, polygon) {
    let inside = false;
    for (let i = polygon.length - 1, j = 0; j < polygon.length; i = j, j++) {
      const verdict = edgeVerdict(P, polygon[i], polygon[j]);
      if (verdict === 'on') return true;
      if (verdict === 'cross') inside = !inside;
    }
    return inside;
  };

  //*******************************************************************************************************************************
  /* The following is an alternative to the isPointInPolygon function, which appears to be more sensitive to floating point errors
  //*******************************************************************************************************************************
  *
  *       
  *       
  *       
  *       
  */
  //
  /**
   * Squares a number.
   *
   * @param {number} x - Value to square.
   * @returns {number} x * x.
   */
  function sqr(x) {
    return x * x;
  }
  /**
   * Squared Euclidean distance between two points (avoids a square root).
   *
   * @param {{x:number, y:number}} v - First point.
   * @param {{x:number, y:number}} w - Second point.
   * @returns {number} Squared distance.
   */
  function distSquared(v, w) {
    return sqr(v.x - w.x) + sqr(v.y - w.y);
  }
  /**
   * Squared distance from a point to the nearest point on a line segment.
   *
   * @param {{x:number, y:number}} P - Point to test.
   * @param {{x:number, y:number}} endPt1 - First end of the segment.
   * @param {{x:number, y:number}} endPt2 - Second end of the segment.
   * @returns {number} Squared distance to the segment.
   */
  function distToSegmentSquared(P, endPt1, endPt2) {
    const l2 = distSquared(endPt1, endPt2);
    if (l2 === 0) return distSquared(P, endPt1);
    let t = ((P.x - endPt1.x) * (endPt2.x - endPt1.x) + (P.y - endPt1.y) * (endPt2.y - endPt1.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return distSquared(P, { x: endPt1.x + t * (endPt2.x - endPt1.x), y: endPt1.y + t * (endPt2.y - endPt1.y) });
  }
  /**
   * Distance from a point to the nearest point on a line segment.
   *
   * @param {{x:number, y:number}} P - Point to test.
   * @param {{x:number, y:number}} endPt1 - First end of the segment.
   * @param {{x:number, y:number}} endPt2 - Second end of the segment.
   * @returns {number} Distance to the segment.
   */
  function distToSegment(P, endPt1, endPt2) {
    return Math.sqrt(distToSegmentSquared(P, endPt1, endPt2));
  }
  /**
   * Tests whether a point is inside a wall polygon, treating anything within 0.1px of an edge as inside. More
   * tolerant of floating-point error than isPointInPolygon alone.
   *
   * @param {{x:number, y:number}} P - Point to test, in pixels.
   * @param {{x:number, y:number}[]} polygon - Closed polygon (first vertex repeated at the end).
   * @returns {boolean} True if on an edge or inside.
   */
  const isPointInWall = function (P, polygon) {
    //first, look for cases where P lies on one of line segments of the polygon
    for (let i = 0; i < polygon.length - 1; i += 1) {
      const a = polygon[i];
      const b = polygon[i + 1];

      if (distToSegment(P, a, b) < 0.1) {
        return true;
      }
    }
    //If not on a line segment, use normal algorithm
    return isPointInPolygon(P, polygon);
  };

  /** Whether p lies between a and b, inclusive, in either order. */
  const between = (p, a, b) => (p >= a && p <= b) || (p <= a && p >= b);

  /**
   * How a point relates to one polygon edge A-B for the ray-casting test: on the edge (or a corner), crossed by the
   * point's ray, or neither. A ray through a vertex is treated as passing a little lower.
   *
   * @param {{x:number, y:number}} P - The point.
   * @param {{x:number, y:number}} A - Edge start.
   * @param {{x:number, y:number}} B - Edge end.
   * @returns {string} 'on', 'cross' or 'none'.
   */
  const edgeVerdict = function (P, A, B) {
    // corner cases
    if ((P.x === A.x && P.y === A.y) || (P.x === B.x && P.y === B.y)) return 'on';
    if (A.y === B.y && P.y === A.y && between(P.x, A.x, B.x)) return 'on';
    // only edges whose vertical range holds P count, less the "ray passes a vertex" cases
    if (!between(P.y, A.y, B.y)) return 'none';
    if ((P.y === A.y && B.y >= A.y) || (P.y === B.y && A.y >= B.y)) return 'none';
    // calc cross product `PA X PB`, P lays on left side of AB if c > 0
    const c = (A.x - P.x) * (B.y - P.y) - (B.x - P.x) * (A.y - P.y);
    if (c === 0) return 'on';
    return A.y < B.y === c > 0 ? 'cross' : 'none';
  };

  /**
   * Tests whether a point lies within a cone AoE. Angles are in degrees, 0 = straight up, increasing clockwise;
   * distances in pixels. A 3% tolerance is applied to the radius, and a point at the origin always counts as inside.
   * For flat (5e) cones the limit is the straight outer edge rather than the arc.
   *
   * @param {{x:number, y:number}} p - Point to test.
   * @param {{x:number, y:number}} oPt - Cone origin.
   * @param {object} cone - rad (length in pixels), coneDirection (centre-line bearing in degrees), coneWidth (full
   *   angle in degrees) and isFlatCone (true for a 5e-style triangular cone).
   * @returns {boolean} True if the point is inside the cone.
   */
  const isPointInCone = function (p, oPt, cone) {
    const { rad, coneDirection, coneWidth, isFlatCone } = cone;
    const deg2rad = Math.PI / 180;
    const startAngle = deg2rad * Math.floor(normalizeTo360deg(coneDirection - coneWidth / 2)); //round down to nearest degree to account for flotaing pt errors
    let endAngle = deg2rad * Math.ceil(normalizeTo360deg(coneDirection + coneWidth / 2)); //round down to nearest degree to account for flotaing pt errors
    const centerAngle = deg2rad * normalizeTo360deg(coneDirection);
    let criticalDist;

    //special case: Angle calcs will fail when the pt to check is same as origin point - count this as in the cone.
    if (Math.round(p.x) === Math.round(oPt.x) && Math.round(p.y) === Math.round(oPt.y)) {
      return true;
    }

    // Calculate polar co-ordinates
    const polarRadius = distBetweenPts(oPt, p);
    const pAngle = bearingRadians(oPt, p); //the angle between the cone origin and the test pt

    //2nd test angle: Add 360deg to pAngle (to handle cases where startAngle is a negative value and endAngle is positive)
    const pAngle360 = pAngle + 360 * deg2rad;
    if (endAngle < startAngle) {
      endAngle = endAngle + 360 * deg2rad;
    }

    if (isFlatCone) {
      //for 5e-style cones. Basically a triangle (no rounded outer face)
      //angle between the point and the cone's centre line, the short way round (e.g. 350deg and 10deg are 20deg apart)
      const diff = Math.abs(pAngle - centerAngle);
      const dTheta = Math.min(diff, 2 * Math.PI - diff);
      criticalDist = rad / Math.cos(dTheta);
    } else {
      //compare to full radius cone
      criticalDist = rad;
    }

    const err = 1.03;
    //test pAngle and pAngle360 against start/end Angles
    //        (pAngle360*err >= startAngle) && (pAngle360 <= endAngle*err) && (polarRadius <= criticalDist*err) ) {
    return (
      (pAngle >= startAngle && pAngle <= endAngle && polarRadius <= criticalDist * err) ||
      (pAngle360 >= startAngle && pAngle360 <= endAngle && polarRadius <= criticalDist * err)
    );
  };

  // Returns intersection of two line segments.
  /**
   * Finds the point where two line segments cross, used to clip grid cells against AoE edges.
   *
   * @param {{x:number, y:number}} p0 - Segment 1 start.
   * @param {{x:number, y:number}} p1 - Segment 1 end.
   * @param {{x:number, y:number}} p2 - Segment 2 start.
   * @param {{x:number, y:number}} p3 - Segment 2 end.
   * @returns {{x:number, y:number}|null} The intersection, or null if the segments do not cross (parallel or
   *   overlapping segments also give null).
   */
  const getIntersectionPt = function (p0, p1, p2, p3) {
    const s1_x = p1.x - p0.x;
    const s1_y = p1.y - p0.y;
    const s2_x = p3.x - p2.x;
    const s2_y = p3.y - p2.y;

    const s = (-s1_y * (p0.x - p2.x) + s1_x * (p0.y - p2.y)) / (-s2_x * s1_y + s1_x * s2_y);
    const t = (s2_x * (p0.y - p2.y) - s2_y * (p0.x - p2.x)) / (-s2_x * s1_y + s1_x * s2_y);

    if (s >= 0 && s <= 1 && t >= 0 && t <= 1) {
      // intersection at one point
      return { x: p0.x + t * s1_x, y: p0.y + t * s1_y };
    }
    // No intersection
    return null;
  };

  /**
   * Projects the end of a cone side from the origin at a given angle and length, rounded to whole pixels. Angle in
   * radians, 0 = straight up, increasing clockwise (Roll20 y grows downward).
   *
   * @param {{x:number, y:number}} oPt - Cone origin in pixels.
   * @param {number} rad - Length in pixels.
   * @param {number} theta - Bearing in radians.
   * @returns {pt} The end point.
   */
  const getConeEndPt = function (oPt, rad, theta) {
    const deg2rad = Math.PI / 180;
    //change in "normal" polar coord conversion due to 0deg being straight up and positive Y being "down"
    const x = Math.round(oPt.x + rad * Math.sin(theta));
    const y = Math.round(oPt.y + rad * Math.cos(theta + deg2rad * 180));
    return new pt(x, y);
  };

  /**
   * Returns the three vertices of a cone: the origin and the ends of its two sides. For a 5e cone the sides are
   * lengthened by z so the flat outer edge sits at the right distance.
   *
   * @param {string} aoeType - AoE type; '5econe' uses the flat-cone geometry.
   * @param {pt} oPt - Cone origin in pixels.
   * @param {number} coneDirection - Centre-line bearing in degrees (0 = up, clockwise).
   * @param {number} coneWidth - Full cone angle in degrees.
   * @param {number} rad - Cone length in pixels.
   * @param {number} z - Extra side length in pixels for 5e cones (0 otherwise).
   * @returns {pt[]} [origin, trailing-side end, leading-side end].
   */
  const getConeEndPts2 = function (aoeType, oPt, coneDirection, coneWidth, rad, z) {
    const deg2rad = Math.PI / 180;
    coneDirection = normalizeTo360deg(coneDirection);
    const th1 = deg2rad * (coneDirection - coneWidth / 2); //angle of trailing cone side
    const th2 = deg2rad * (coneDirection + coneWidth / 2); //angle of leading cone side
    const sideLength = aoeType === '5econe' ? rad + z : rad; //a 5e cone's sides reach past rad to its flat end
    return [oPt, getConeEndPt(oPt, sideLength, th1), getConeEndPt(oPt, sideLength, th2)];
  };

  /**
   * Projects a 5e cone side end relative to a local origin at (rad, rad), for building the cone outline path inside
   * its own bounding box. Not rounded. Angle in radians, 0 = straight up, clockwise.
   *
   * @param {number} rad - Side length in pixels; also the local origin offset.
   * @param {number} theta - Bearing in radians.
   * @returns {pt} The end point in path-local pixel coordinates.
   */
  const get5eConePathPt = function (rad, theta) {
    const deg2rad = Math.PI / 180;
    //change in "normal" polar coord conversion due to 0deg being straight up and positive Y being "down"
    const x = rad + rad * Math.sin(theta);
    const y = rad + rad * Math.cos(theta + deg2rad * 180);
    return new pt(x, y);
  };

  //clockwise ordering of corner points of cell
  /**
   * Returns the corners of a rectangle centred on (i, j), in clockwise order starting at the upper-left, with the
   * first corner repeated to close the shape. Used for grid cells and token footprints.
   *
   * @param {number} i - Centre x in pixels.
   * @param {number} j - Centre y in pixels.
   * @param {number} width - Width in pixels.
   * @param {number} [height=-999] - Height in pixels; defaults to width (a square).
   * @returns {pt[]} [UL, UR, LR, LL, UL].
   */
  const getCellCoords = function (i, j, width, height = -999) {
    if (height === -999) {
      height = width;
    }
    const ptUL = new pt(i - width / 2, j - height / 2);
    const ptUR = new pt(i + width / 2, j - height / 2);
    const ptLR = new pt(i + width / 2, j + height / 2);
    const ptLL = new pt(i - width / 2, j + height / 2);
    const ptUL2 = new pt(i - width / 2, j - height / 2);

    const points = [ptUL, ptUR, ptLR, ptLL, ptUL2]; //note the repeat of ptUL to close the cell
    return points;
  };

  //returns the grid corner that is the farthest away from the origin pt
  /**
   * Returns whichever of the given points is farthest (Euclidean) from the origin. Used for Pathfinder distance
   * checks on grid cells.
   *
   * @param {{x:number, y:number}} oPt - Origin point.
   * @param {pt[]} cornerPts - Candidate points (e.g. a cell's corners).
   * @returns {pt} The farthest point.
   */
  const getFarthestCorner = function (oPt, cornerPts) {
    let maxDist = -999999;
    let farthestPt;
    cornerPts.forEach((pt) => {
      const d = distBetweenPts(oPt, pt);
      if (d > maxDist) {
        maxDist = d;
        farthestPt = pt;
      }
    });
    return farthestPt;
  };

  /**
   * Appends a point to an array only if no point with the same x and y is already there. Mutates arr.
   *
   * @param {{x:number, y:number}[]} arr - Array to add to.
   * @param {{x:number, y:number}} obj - Point to add.
   * @returns {number} 1 if added, 0 if it was a duplicate.
   */
  const pushUniquePtToArray = function (arr, obj) {
    const index = arr.findIndex((e) => e.x === obj.x && e.y === obj.y);
    if (index === -1) {
      arr.push(obj);
      return 1;
    } else {
      return 0;
    }
  };

  /**
   * Appends a value to an array only if it is not already present (strict equality). Mutates arr.
   *
   * @param {Array} arr - Array to add to.
   * @param {*} element - Value to add.
   * @returns {number} 1 if added, 0 if it was a duplicate.
   */
  const pushUniqueElementToArray = function (arr, element) {
    const index = arr.indexOf(element);
    if (index === -1) {
      arr.push(element);
      return 1;
    } else {
      return 0;
    }
  };

  /**
   * Orders Roll20 path IDs by the distance of each path's centre from a point, nearest first. IDs of paths that no
   * longer exist are dropped.
   *
   * @param {string[]} pathsArr - Roll20 path object IDs.
   * @param {{x:number, y:number}} oPt - Reference point in pixels.
   * @returns {string[]} The surviving IDs, sorted by distance.
   */
  const sortPathsByDistanceToOrigin = function (pathsArr, oPt) {
    let tempPath;
    let tempPt;
    let dist;

    //populate temp array of objects with pathIDs & dist
    const pathDistID = [];
    pathsArr.forEach((pathID) => {
      tempPath = getObj('path', pathID);
      if (!tempPath) {
        return; //path no longer exists
      }
      tempPt = new pt(tempPath.get('left'), tempPath.get('top'));
      dist = distBetweenPts(tempPt, oPt);
      pathDistID.push({ id: pathID, dist: dist });
    });

    //sort temp array by dist
    pathDistID.sort((a, b) => a.dist - b.dist);

    //copy the sorted xy coords to a return array
    const retArr = pathDistID.map((e) => e.id);
    return retArr;
  };

  /**
   * Sorts points by angle around their centroid so they form a non-self-intersecting polygon (needed before
   * calcPolygonArea). Uses atan2 ascending, which is clockwise on screen because Roll20 y grows downward.
   *
   * @param {{x:number, y:number}[]} ptsArr - Points to sort.
   * @returns {{x:number, y:number}[]} New array of plain {x, y} objects in clockwise order.
   */
  const sortPtsClockwise = function (ptsArr) {
    const center = ptsArr.reduce(
      (acc, { x, y }) => {
        acc.x += x / ptsArr.length;
        acc.y += y / ptsArr.length;
        return acc;
      },
      { x: 0, y: 0 },
    );

    // Add an angle property to each point using tan(angle) = y/x
    const angles = ptsArr.map(({ x, y }) => {
      return { x, y, angle: (Math.atan2(y - center.y, x - center.x) * 180) / Math.PI };
    });

    // Sort your points by angle
    angles.sort((a, b) => a.angle - b.angle);

    //copy the sorted xy coords to a return array
    const retArr = angles.map((pt) => {
      return { x: pt.x, y: pt.y };
    });
    return retArr;
  };

  /**
   * Finds the grid-cell centre nearest to a point, searching only centres within one cell (70 * pageGridIncrement px)
   * on each axis.
   *
   * @param {{x:number, y:number}} testPt - Point in pixels.
   * @param {pt[]} ptArray - Candidate grid-cell centres in pixels.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {pt|undefined} The nearest centre, or undefined if none is within one cell.
   */
  const getClosestGridPt = function (testPt, ptArray, pageGridIncrement) {
    //first, filter out points in the master array that are farther than 1 unit away
    const arr = ptArray.filter((pt) => {
      if (
        pt.x <= testPt.x + 70 * pageGridIncrement &&
        pt.x >= testPt.x - 70 * pageGridIncrement &&
        pt.y <= testPt.y + 70 * pageGridIncrement &&
        pt.y >= testPt.y - 70 * pageGridIncrement
      ) {
        return true;
      }
    });

    let minDist = 99999;
    let d, idx;
    arr.forEach((pt, i) => {
      d = distBetweenPts(pt, testPt);
      if (d < minDist) {
        minDist = d;
        idx = i;
      }
    });
    return arr[idx];
  };

  //function taken from https://stackoverflow.com/questions/37224912/circle-line-segment-collision/37225895
  /**
   * Finds where a line segment crosses a circle's circumference. Adapted from
   * https://stackoverflow.com/questions/37224912/circle-line-segment-collision/37225895.
   *
   * @param {{x:number, y:number}} pt1 - Segment start.
   * @param {{x:number, y:number}} pt2 - Segment end.
   * @param {{x:number, y:number}} centerPt - Circle centre.
   * @param {number} rad - Circle radius (same units as the points).
   * @returns {{x:number, y:number}[]} Zero, one or two intersection points lying on the segment.
   */
  const getLineCircleIntersections = function (pt1, pt2, centerPt, rad) {
    let b, c, d, u1, u2, ret, retP1, retP2, v1, v2;

    const circle = {
      radius: rad,
      center: centerPt,
    };

    const line = {
      p1: pt1,
      p2: pt2,
    };

    v1 = {};
    v2 = {};
    v1.x = line.p2.x - line.p1.x;
    v1.y = line.p2.y - line.p1.y;
    v2.x = line.p1.x - circle.center.x;
    v2.y = line.p1.y - circle.center.y;
    b = v1.x * v2.x + v1.y * v2.y;
    c = 2 * (v1.x * v1.x + v1.y * v1.y);
    b *= -2;
    d = Math.sqrt(b * b - 2 * c * (v2.x * v2.x + v2.y * v2.y - circle.radius * circle.radius));
    if (Number.isNaN(d)) {
      // no intercept
      return [];
    }
    u1 = (b - d) / c; // these represent the unit distance of point one and two on the line
    u2 = (b + d) / c;
    retP1 = {}; // return points
    retP2 = {};
    ret = []; // return array
    if (u1 <= 1 && u1 >= 0) {
      // add point if on the line segment
      retP1.x = line.p1.x + v1.x * u1;
      retP1.y = line.p1.y + v1.y * u1;
      ret[0] = retP1;
    }
    if (u2 <= 1 && u2 >= 0) {
      // second add point if on the line segment
      retP2.x = line.p1.x + v1.x * u2;
      retP2.y = line.p1.y + v1.y * u2;
      ret[ret.length] = retP2;
    }
    return ret;
  };

  /**
   * Tests whether a point is within a circle, flooring the distance to the nearest pixel to absorb floating-point
   * error.
   *
   * @param {{x:number, y:number}} pt - Point to test, in pixels.
   * @param {{x:number, y:number}} centerPt - Circle centre, in pixels.
   * @param {number} rad - Radius in pixels.
   * @returns {boolean} True if inside or on the circle.
   */
  const isPointInCircle = function (pt, centerPt, rad) {
    const d = Math.floor(distBetweenPts(pt, centerPt)); //rounded down to nearest pixel to account for floating point errors
    return d <= rad;
  };

  /**
   * Grid-cell bounds of a search box: the centres of the cells nearest its two corners.
   *
   * @param {pt} minPt - Upper-left corner of the box, in pixels.
   * @param {pt} maxPt - Lower-right corner of the box, in pixels.
   * @param {pt[]} pageGridCenters - Every grid-cell centre on the page.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{minX:number, maxX:number, minY:number, maxY:number}} Centre coordinates of the outermost cells.
   */
  const getGridBounds = function (minPt, maxPt, pageGridCenters, pageGridIncrement) {
    return {
      minX: getClosestGridPt(minPt, pageGridCenters, pageGridIncrement).x,
      maxX: getClosestGridPt(maxPt, pageGridCenters, pageGridIncrement).x,
      minY: getClosestGridPt(minPt, pageGridCenters, pageGridIncrement).y,
      maxY: getClosestGridPt(maxPt, pageGridCenters, pageGridIncrement).y,
    };
  };

  /**
   * Grid-cell bounds of the box around an AoE origin, widened by the origin offset on each axis so it covers the whole
   * AoE (circles, squares and cones).
   *
   * @param {pt} oPt - AoE origin (already including any offset from the token centre).
   * @param {number} radX - Horizontal half-size of the AoE, in pixels.
   * @param {number} radY - Vertical half-size of the AoE, in pixels.
   * @param {number} offsetX - Horizontal origin offset, in pixels.
   * @param {number} offsetY - Vertical origin offset, in pixels.
   * @param {pt[]} pageGridCenters - Every grid-cell centre on the page.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{minX:number, maxX:number, minY:number, maxY:number}} Centre coordinates of the outermost cells.
   */
  const getOriginGridBounds = function (oPt, radX, radY, offsetX, offsetY, pageGridCenters, pageGridIncrement) {
    const searchX = radX + Math.abs(offsetX || 0);
    const searchY = radY + Math.abs(offsetY || 0);
    return getGridBounds(
      new pt(oPt.x - searchX, oPt.y - searchY),
      new pt(oPt.x + searchX, oPt.y + searchY),
      pageGridCenters,
      pageGridIncrement,
    );
  };

  /**
   * Works out which grid cells inside the given bounds an AoE covers. This is the shared engine behind the circle,
   * square, wall and cone shapes, which differ only in the tests they pass in:
   *  - a cell whose four corners are all inside is kept;
   *  - otherwise the points where the AoE's edge crosses each side of the cell (top, right, bottom, left) are added to
   *    the cell, plus any AoE vertices inside the cell. With fewer than two such points the cell is dropped (unless
   *    keepUncrossed keeps it); otherwise the cell is clipped to the AoE and kept if the covered area is at least
   *    minGridArea of a cell.
   *
   * @param {object} shape - The AoE's tests.
   * @param {function(pt):boolean} shape.isCornerInside - Whether a cell corner is inside the AoE.
   * @param {function(pt):boolean} [shape.isPointInside=shape.isCornerInside] - Whether a clipped point is kept.
   * @param {function(pt, pt):pt[]} shape.edgeCrossings - Where the AoE's edge crosses the cell side from a to b.
   *   (called with the side index as a third argument).
   * @param {pt[]} [shape.vertices=[]] - AoE corner points to add when they fall inside a cell.
   * @param {function(pt[]):boolean} [shape.keepUncrossed] - For a partly covered cell with fewer than two crossing
   *   points: return true to keep it anyway (gets the cell's corner points). Used for circles smaller than a cell.
   * @param {pt} [shape.farFrom] - If given, each cell records its corner farthest from this point (PF distances).
   * @param {{minX:number, maxX:number, minY:number, maxY:number}} bounds - Centres of the outermost cells to test.
   * @param {number} minGridArea - Minimum covered fraction of a cell (0-1).
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{center:pt, farthestCorner:(pt|undefined)}[]} The covered cells.
   */
  const getCoveredCells = function (shape, bounds, minGridArea, pageGridIncrement) {
    const cellSize = 70 * pageGridIncrement;
    const minArea = minGridArea * 70 * 70 * pageGridIncrement * pageGridIncrement;
    const covered = [];

    //columns, then rows, as the shapes always did (the order of the returned cells is kept)
    for (let i = bounds.minX; i <= bounds.maxX; i = i + cellSize) {
      for (let j = bounds.minY; j <= bounds.maxY; j = j + cellSize) {
        const corners = getCellCoords(i, j, cellSize); //[UL, UR, LR, LL, UL] (UL repeated to close the cell)
        const cell = {
          center: new pt(i, j),
          farthestCorner: shape.farFrom ? getFarthestCorner(shape.farFrom, corners) : undefined,
        };

        if (isCellCovered(shape, corners, minArea)) {
          covered.push(cell);
        }
      }
    }
    return covered;
  };

  /**
   * Whether the AoE covers a cell: wholly, or enough of it (the cell clipped to the AoE has at least minArea). A cell
   * the AoE crosses fewer than twice is kept only when shape.keepUncrossed says so.
   *
   * @param {object} shape - As for getCoveredCells.
   * @param {pt[]} corners - The cell's corners [UL, UR, LR, LL, UL].
   * @param {number} minArea - The area in pixels that must be covered.
   * @returns {boolean} True when the cell is covered.
   */
  const isCellCovered = function (shape, corners, minArea) {
    if (corners.slice(0, 4).every((c) => shape.isCornerInside(c))) {
      return true; //fully inside
    }
    //partly covered (or not at all): collect the AoE edge crossings on each side of the cell
    let points = corners.slice();
    let numAddedPts = 0;
    for (let side = 0; side < 4; side++) {
      const sideCrossings = [];
      shape.edgeCrossings(corners[side], corners[side + 1], side).forEach((p) => {
        if (p) pushUniquePtToArray(sideCrossings, p);
      });
      sideCrossings.forEach((p) => points.push(p));
      numAddedPts += sideCrossings.length;
    }
    //and the AoE's own corners that sit inside this cell
    (shape.vertices || []).forEach((v) => {
      if (isPointInPolygon(v, corners)) {
        numAddedPts += pushUniquePtToArray(points, v); //1 if added, 0 if already there
      }
    });
    points = sortPtsClockwise(points);
    if (numAddedPts < 2) {
      //must have two crossing points to calculate an area
      return Boolean(shape.keepUncrossed?.(corners));
    }
    //clip the cell to the AoE, then measure what is left
    const isPointInside = shape.isPointInside || shape.isCornerInside;
    points = sortPtsClockwise(points.filter((p) => isPointInside(p)));
    return calcPolygonArea(points) >= minArea;
  };

  /**
   * Crossing points of the cell side a-b with each of the given straight AoE edges.
   *
   * @param {pt} a - Start of the cell side.
   * @param {pt} b - End of the cell side.
   * @param {pt[][]} edges - AoE edges as [start, end] pairs.
   * @returns {Array<pt|null>} One entry per edge (null where they don't cross).
   */
  const getSegmentCrossings = function (a, b, edges) {
    return edges.map(([p, q]) => getIntersectionPt(a, b, p, q));
  };

  /**
   * Turns a list of covered cells into the {xVals, yVals} lists of cell centres that the path drawing uses.
   *
   * @param {{center:pt}[]} cells - Covered cells, in order.
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the cells.
   */
  const cellsToCoords = function (cells) {
    return {
      xVals: cells.map((c) => c.center.x),
      yVals: cells.map((c) => c.center.y),
    };
  };

  /**
   * Works out which grid cells a circle AoE covers. Cells fully inside are kept; partly covered cells are clipped to
   * the circle and kept if the covered area is at least minGridArea of a cell. A circle smaller than a cell that sits
   * inside it keeps that cell. For 'PFcircle', cells must also pass a Pathfinder distance check (cell centre, or
   * farthest corner if forceIntersection). All values in pixels.
   *
   * @param {object} area - The page: pageGridCenters (every grid-cell centre), pageGridIncrement, pageScaleNumber (for
   *   PF distances), and offsetX and offsetY (the origin's offset from the token centre, which widens the search box).
   * @param {object} circle - aoeType ('circle' or 'PFcircle'), minGridArea (minimum covered fraction of a cell, 0-1),
   *   rad (radius in pixels) and forceIntersection (for 'PFcircle', test the farthest corner instead of the centre).
   * @param {pt} oPt - Circle centre.
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the covered cells.
   */
  const getCircleLocations = function (area, circle, oPt) {
    const { pageGridCenters, pageGridIncrement, pageScaleNumber, offsetX, offsetY } = area;
    const { aoeType, minGridArea, rad, forceIntersection } = circle;
    const cellArea = 70 * 70 * pageGridIncrement * pageGridIncrement;
    const bounds = getOriginGridBounds(oPt, rad, rad, offsetX, offsetY, pageGridCenters, pageGridIncrement);
    let cells = getCoveredCells(
      {
        isCornerInside: (p) => isPointInCircle(p, oPt, rad),
        edgeCrossings: (a, b) => getLineCircleIntersections(a, b, oPt, rad),
        //a circle smaller than a cell can sit inside it without crossing an edge: keep that cell if enough is covered
        keepUncrossed: (corners) =>
          oPt.x - rad >= corners[0].x &&
          oPt.x + rad <= corners[2].x &&
          oPt.y - rad >= corners[0].y &&
          oPt.y + rad <= corners[2].y &&
          Math.PI * rad * rad >= minGridArea * cellArea,
        farFrom: oPt,
      },
      bounds,
      minGridArea,
      pageGridIncrement,
    );

    if (aoeType === 'PFcircle') {
      //one last check to see if the grid square satisfies PF-style distance rules (every other diag counts as 2sq)
      cells = cells.filter((c) => {
        const testPt = forceIntersection ? c.farthestCorner : c.center;
        return distBetweenPts(oPt, testPt, 'PF', pageGridIncrement, pageScaleNumber) <= rad;
      });
    }
    return cellsToCoords(cells);
  };

  /**
   * Works out which grid cells a wall AoE (a rotated rectangle from getWallParams) covers. Cells fully inside are
   * kept; partly covered cells are clipped against the wall polygon and kept if the covered area is at least
   * minGridArea of a cell. All values in pixels.
   *
   * @param {pt[]} pageGridCenters - Every grid-cell centre on the page.
   * @param {number} minGridArea - Minimum covered fraction of a cell (0-1).
   * @param {object} wallParams - From getWallParams: corners pt1-pt4 and extreme points pMinX, pMaxX, pMinY, pMaxY.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the covered cells.
   */
  const getWallLocations = function (pageGridCenters, minGridArea, wallParams, pageGridIncrement) {
    const wallAoEPolygon = [wallParams.pt1, wallParams.pt2, wallParams.pt3, wallParams.pt4, wallParams.pt1];
    const wallEdges = [0, 1, 2, 3].map((k) => [wallAoEPolygon[k], wallAoEPolygon[k + 1]]);
    const bounds = {
      minX: getClosestGridPt(wallParams.pMinX, pageGridCenters, pageGridIncrement).x,
      maxX: getClosestGridPt(wallParams.pMaxX, pageGridCenters, pageGridIncrement).x,
      minY: getClosestGridPt(wallParams.pMinY, pageGridCenters, pageGridIncrement).y,
      maxY: getClosestGridPt(wallParams.pMaxY, pageGridCenters, pageGridIncrement).y,
    };
    const cells = getCoveredCells(
      {
        isCornerInside: (p) => isPointInPolygon(p, wallAoEPolygon),
        isPointInside: (p) => isPointInWall(p, wallAoEPolygon), //tolerant of floating-point error on the edges
        edgeCrossings: (a, b) => getSegmentCrossings(a, b, wallEdges),
        vertices: wallAoEPolygon.slice(0, 4),
      },
      bounds,
      minGridArea,
      pageGridIncrement,
    );
    return cellsToCoords(cells);
  };

  /**
   * Works out which grid cells a square AoE covers. The square is centred on the origin with half-width rad, widened
   * by the offsets on each side. Cells fully inside are kept; partly covered cells are clipped and kept if the
   * covered area is at least minGridArea of a cell. All values in pixels.
   *
   * @param {pt[]} pageGridCenters - Every grid-cell centre on the page.
   * @param {number} minGridArea - Minimum covered fraction of a cell (0-1).
   * @param {pt} oPt - Square centre.
   * @param {number} rad - Half the side length in pixels.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @param {number} offsetX - Horizontal widening, in pixels (also widens the search box).
   * @param {number} offsetY - Vertical widening, in pixels.
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the covered cells.
   */
  const getSquareLocations = function (pageGridCenters, minGridArea, oPt, rad, pageGridIncrement, offsetX, offsetY) {
    const squareAoEPolygon = [
      new pt(oPt.x - rad - offsetX, oPt.y - rad - offsetY),
      new pt(oPt.x + rad + offsetX, oPt.y - rad - offsetY),
      new pt(oPt.x + rad + offsetX, oPt.y + rad + offsetY),
      new pt(oPt.x - rad - offsetX, oPt.y + rad + offsetY),
      new pt(oPt.x - rad - offsetX, oPt.y - rad - offsetY),
    ];
    //a horizontal cell side can only cross the square's vertical edges, and a vertical side its horizontal edges
    const verticalEdges = [
      [squareAoEPolygon[1], squareAoEPolygon[2]],
      [squareAoEPolygon[3], squareAoEPolygon[4]],
    ];
    const horizontalEdges = [
      [squareAoEPolygon[0], squareAoEPolygon[1]],
      [squareAoEPolygon[2], squareAoEPolygon[3]],
    ];
    const bounds = getOriginGridBounds(oPt, rad, rad, offsetX, offsetY, pageGridCenters, pageGridIncrement);
    const cells = getCoveredCells(
      {
        isCornerInside: (p) => isPointInPolygon(p, squareAoEPolygon),
        edgeCrossings: (a, b, side) => getSegmentCrossings(a, b, side % 2 === 0 ? verticalEdges : horizontalEdges),
        vertices: squareAoEPolygon.slice(0, 4),
      },
      bounds,
      minGridArea,
      pageGridIncrement,
    );
    return cellsToCoords(cells);
  };

  /**
   * Works out which grid cells a cone covers. Supports 'cone' (round-ended), '5econe' (flat-ended triangle, 53deg)
   * and 'PFcone' (round-ended, then filtered by Pathfinder distance to each cell's farthest corner). Cells fully
   * inside are kept; partly covered cells are clipped to the cone and kept if the covered area is at least
   * minGridArea of a cell. All values in pixels.
   *
   * @param {object} area - The page, as for getCircleLocations.
   * @param {object} cone - aoeType ('cone', '5econe' or 'PFcone'), minGridArea (minimum covered fraction of a cell,
   *   0-1), coneDirection (centre-line bearing in degrees, 0 = up, clockwise), coneWidth (full angle in degrees) and
   *   rad (length in pixels).
   * @param {pt} oPt - Cone origin.
   * @param {{width:number, height:number}} oSize - Origin token size in pixels (pads the search box for round cones).
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the covered cells.
   */
  const getConeLocations = function (area, cone, oPt, oSize) {
    const { pageGridCenters, pageGridIncrement, pageScaleNumber, offsetX, offsetY } = area;
    const { aoeType, minGridArea, coneDirection, coneWidth, rad } = cone;
    const isFlatCone = aoeType === '5econe';
    let bbRadX;
    let bbRadY;
    let coneEndPts; //[origin, trailing-side end, leading-side end]

    if (isFlatCone) {
      const z = rad / (2 * Math.sin(Math.atan(0.5))) - rad;
      coneEndPts = getConeEndPts2(aoeType, oPt, coneDirection, coneWidth, rad, z);
      const sizeX = Math.max(
        Math.abs(coneEndPts[0].x - coneEndPts[1].x),
        Math.abs(coneEndPts[1].x - coneEndPts[2].x),
        Math.abs(coneEndPts[2].x - coneEndPts[0].x),
      );
      const sizeY = Math.max(
        Math.abs(coneEndPts[0].y - coneEndPts[1].y),
        Math.abs(coneEndPts[1].y - coneEndPts[2].y),
        Math.abs(coneEndPts[2].y - coneEndPts[0].y),
      );
      //Extend the bounding box by 1.5 times
      bbRadX = Math.ceil((sizeX * 1.5) / (70 * pageGridIncrement)) * 70 * pageGridIncrement;
      bbRadY = Math.ceil((sizeY * 1.5) / (70 * pageGridIncrement)) * 70 * pageGridIncrement;
    } else {
      coneEndPts = getConeEndPts2(aoeType, oPt, coneDirection, coneWidth, rad, 0);
      bbRadX = rad + oSize.width / 2;
      bbRadY = rad + oSize.height / 2;
    }

    const inCone = (p) => isPointInCone(p, oPt, { rad, coneDirection, coneWidth, isFlatCone });
    const coneSides = [
      [oPt, coneEndPts[1]],
      [oPt, coneEndPts[2]],
    ];
    const flatEnd = [[coneEndPts[1], coneEndPts[2]]];

    //where a cell side crosses the cone: its two straight sides, then the flat end (5e) or the arc (round cones)
    const edgeCrossings = (a, b) => {
      const crossings = getSegmentCrossings(a, b, coneSides);
      if (isFlatCone) {
        return crossings.concat(getSegmentCrossings(a, b, flatEnd));
      }
      if (coneWidth !== 360) {
        return crossings.concat(getLineCircleIntersections(a, b, oPt, rad).filter(inCone));
      }
      return crossings; //a full circle has no arc ends to clip against
    };

    const bounds = getOriginGridBounds(oPt, bbRadX, bbRadY, offsetX, offsetY, pageGridCenters, pageGridIncrement);
    let cells = getCoveredCells(
      { isCornerInside: inCone, edgeCrossings, vertices: coneEndPts, farFrom: oPt },
      bounds,
      minGridArea,
      pageGridIncrement,
    );

    if (aoeType === 'PFcone') {
      //one last check to see if the grid square satisfies PF-style distance rules (every other diag counts as 2sq)
      cells = cells.filter(
        (c) => distBetweenPts(oPt, c.farthestCorner, 'PF', pageGridIncrement, pageScaleNumber) <= rad,
      );
    }
    return cellsToCoords(cells);
  };

  //The following finds the intersection of the control line with the origin token (always thru center of token)
  //      then finds the closest possiblePt (corners or faces) to that intersection pt
  /**
   * Where the line from a point to a box's centre crosses the box's edge. The sides are tried left, right, top,
   * bottom, and the last crossing found wins.
   *
   * @param {{x:number, y:number}} cPt - The point.
   * @param {number} minX - Left edge.
   * @param {number} minY - Top edge.
   * @param {number} maxX - Right edge.
   * @param {number} maxY - Bottom edge.
   * @returns {{x:number, y:number}|undefined} The crossing; the point itself when it is the centre.
   */
  const boxCrossing = function (cPt, minX, minY, maxX, maxY) {
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    // edge case when finding midpoint intersection: m = 0/0 = NaN
    if (cPt.x === midX && cPt.y === midY) {
      return { x: cPt.x, y: cPt.y };
    }
    const m = (midY - cPt.y) / (midX - cPt.x);
    const inX = (x) => minX <= x && x <= maxX;
    const inY = (y) => minY <= y && y <= maxY;
    const candidates = [
      cPt.x <= midX && { x: minX, y: m * (minX - cPt.x) + cPt.y }, // "left" side
      cPt.x >= midX && { x: maxX, y: m * (maxX - cPt.x) + cPt.y }, // "right" side
      cPt.y <= midY && { x: (minY - cPt.y) / m + cPt.x, y: minY }, // "top" side
      cPt.y >= midY && { x: (maxY - cPt.y) / m + cPt.x, y: maxY }, // "bottom" side
    ];
    return candidates.findLast((c) => c && inX(c.x) && inY(c.y));
  };

  /**
   * For 'nearest' origin modes: finds where the line from the control point to the token's centre crosses the token's
   * bounding box, then returns the candidate origin point closest to that crossing. Pixels.
   *
   * @param {{x:number, y:number}} cPt - Control point.
   * @param {number} minX - Left edge of the origin token.
   * @param {number} minY - Top edge of the origin token.
   * @param {number} maxX - Right edge of the origin token.
   * @param {number} maxY - Bottom edge of the origin token.
   * @param {{x:number, y:number}[]} possiblePts - Candidate origins (from getPossibleOriginPts).
   * @returns {{x:number, y:number}} The chosen origin point.
   */
  const getNearestOriginPt = function (cPt, minX, minY, maxX, maxY, possiblePts) {
    //no edge crossing found (floating-point edge case): use the control point
    const intersectPt = boxCrossing(cPt, minX, minY, maxX, maxY) || { x: cPt.x, y: cPt.y };

    //Now, find the nearest "possiblePt" to this intersection pt
    let minDist = 99999;
    let nearestPt;
    possiblePts.forEach((possible, i) => {
      const dist = distBetweenPts(intersectPt, possible);
      if (dist < minDist || i === 0) {
        nearestPt = possible;
        minDist = dist;
      }
    });
    return nearestPt;
  };

  /**
   * Lists candidate origin points around the edge of a token: its grid corners, plus half-cell face midpoints when
   * allowFaces is true. Pixels.
   *
   * @param {{x:number, y:number}} oPt - Token centre.
   * @param {number} height - Token height in pixels.
   * @param {number} width - Token width in pixels.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @param {boolean} [allowFaces=false] - Also include points every half cell.
   * @returns {{x:number, y:number}[]} Unique edge points sorted clockwise.
   */
  const getPossibleOriginPts = function (oPt, height, width, pageGridIncrement, allowFaces = false) {
    //gets all the corner points and 1/2 grid width faces around an origin pt
    let allPts = [];

    let incr;
    if (allowFaces) {
      incr = 35 * pageGridIncrement;
    } else {
      incr = 70 * pageGridIncrement;
    }

    for (let i = oPt.x - width / 2; i <= oPt.x + width / 2; i += incr) {
      pushUniquePtToArray(allPts, { x: i, y: oPt.y - height / 2 });
      pushUniquePtToArray(allPts, { x: i, y: oPt.y + height / 2 });
    }
    for (let j = oPt.y - height / 2; j <= oPt.y + height / 2; j += incr) {
      pushUniquePtToArray(allPts, { x: oPt.x - width / 2, y: j });
      pushUniquePtToArray(allPts, { x: oPt.x + width / 2, y: j });
    }
    //sort the points clockwise
    allPts = sortPtsClockwise(allPts);
    return allPts;
  };

  // ————— AOE LINKS (STATE) —————

  /**
   * Expands a hex colour (#rgb, #rgba, #rrggbb or #rrggbbaa) to the full 8-digit #rrggbbaa form.
   *
   * @param {string} htmlstring - Hex colour string, with or without '#'.
   * @param {string} [defaultAlpha='ff'] - Alpha to append when the input has none.
   * @returns {string} Colour in '#rrggbbaa' form (other lengths are returned unchanged with '#').
   */
  const toFullColor = function (htmlstring, defaultAlpha = 'ff') {
    let s = htmlstring.toLowerCase().replaceAll(/[^0-9a-f]/g, ''); //strip every non-hex character (was the first only)
    switch (s.length) {
      case 3:
        s = `${s[0]}${s[0]}${s[1]}${s[1]}${s[2]}${s[2]}${defaultAlpha}`;
        break;
      case 4:
        s = `${s[0]}${s[0]}${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
        break;
      case 6:
        s = `${s}${defaultAlpha}`;
        break;
    }
    return `#${s}`;
  };

  /**
   * Empties SmartAoE's links: every AoE in the campaign is unlinked (paths and control tokens are left on the board).
   * Used on first install, when the stored schema is unknown, and by !smartclearcache.
   */
  const resetLinks = function () {
    const old = state[scriptName] || {};
    state[scriptName] = {
      version: schemaVersion,
      links: [],
    };
    //the GM's settings and one-off notices are not part of the links, so they survive a reset
    if (old.config) state[scriptName].config = old.config;
    if (old.notices) state[scriptName].notices = old.notices;
  };

  /**
   * Writes recalculated path ids, origin index and bounding box back to an existing AoE link in state.
   *
   * @param {number} linkIndex - Index of the link in state[scriptName].links.
   * @param {string[]} pathIDs - Ids of the AoE's current Roll20 paths (copied).
   * @param {number} originIndex - Index into the link's originPts of the active origin.
   * @param {pt[]} boundingBox - Corner points [UL, UR, LR, LL] of the affected grid area.
   */
  const updateAoELink = function (linkIndex, pathIDs, originIndex, boundingBox) {
    //clear old paths from memory

    state[scriptName].links[linkIndex].pathIDs = pathIDs.map((x) => x);
    state[scriptName].links[linkIndex].originIndex = originIndex;
    state[scriptName].links[linkIndex].boundingBox = boundingBox;
  };

  /** The link keys copied unchanged from the options, in the order they are stored (saved state keeps this order). */
  const LINK_KEYS_HEAD = [
    'controlTokName',
    'aoeType',
    'coneWidth',
    'aoeFloat',
    'instant',
    'forceIntersection',
    'aoeColor',
    'aoeOutlineColor',
    'gridColor',
    'radius',
    'wallWidth',
    'fxType',
    'minGridArea',
    'minTokArea',
    'pageID',
    'originTokID',
    'controlTokID',
  ];
  const LINK_KEYS_TAIL = [
    'saveFormula',
    'saveName',
    'ignoreAttr',
    'ignoreVal',
    'DC',
    'noSave',
    'damageBar',
    'autoApply',
    'damageFormula1',
    'damageFormula2',
    'damageBase1',
    'damageBase2',
    'damageType1',
    'damageType2',
    'rollDamage1',
    'rollDamage2',
    'damageSaveRule',
    'resistanceRule',
    'vulnerableRule',
    'immunityRule',
    'resistAttrs',
    'vulnerableAttrs',
    'immunityAttrs',
    'conditionPass',
    'conditionFail',
    'zeroHPmarker',
    'removeAtZero',
    'hideNames',
    'spawnSound',
    'moveSound',
    'triggerSound',
    'deleteSound',
    'cardParameters',
    'whisperString',
    'whisperAll',
    'whisperResults',
    'outlineOnly',
    'aoeLayer',
    'casterCondition',
    'casterConditionOnFail',
    'affectsCaster',
    'blockedBy',
  ];

  /**
   * Creates a new AoE link record from the parsed !smartaoe options and saves it to state[scriptName].links.
   * Also records the zero-HP markers via rememberZeroHPMarkers.
   *
   * @param {object} o - The AoE options (see options.js), plus controlTokID, originPt (the starting origin, stored
   *   as originPts[0]), originTokID, pathID (the first drawn path), pageID and whisperString.
   * @returns {object} The new link object.
   */
  const makeAoELink = function (o) {
    const link = {};
    LINK_KEYS_HEAD.forEach((key) => {
      link[key] = o[key];
    });
    link.boundingBox = []; //will be array of pts [UL, UR, LR, LL], defined by the min/max x/y of the affected grid squares
    link.originType = o.originType;
    link.originPts = [o.originPt];
    link.originIndex = 0;
    link.pathIDs = [o.pathID];
    LINK_KEYS_TAIL.forEach((key) => {
      link[key] = o[key];
    });

    state[scriptName].links.push(link);
    rememberZeroHPMarkers(o.zeroHPmarker);
    return link;
  };

  //Return object containing arrays of {[linkObj], [indices]} from state object, given tokenID or pathID based on searchType. Returns undefined if none found.
  //normally an AoEControlToken id is passed, but a potential target token_id can also be passed (fromTarget=true) to find all AoE's that overlap the target's square
  /**
   * Finds AoE links in state. Normally matches links whose control or origin token is the given id. With fromTarget,
   * treats the id as a target token and returns the links on its page whose grid squares cover at least minTokArea of
   * the token.
   * Grid-square paths that no longer exist are skipped.
   *
   * @param {string} ID - Control/origin token id, or a target token id when fromTarget is true.
   * @param {boolean} [fromTarget=false] - Search by area overlap with the target token instead of by id.
   * @returns {{links:object[], indices:number[]}|undefined} Matching links and their indices in state, or undefined
   *   if none are found.
   */
  const getAoELinks = function (ID, fromTarget = false) {
    const linkObjs = [];
    const indices = [];

    if (fromTarget) {
      const tok = getObj('graphic', ID);
      if (!tok) {
        return undefined;
      }
      const tokX = tok.get('left');
      const tokY = tok.get('top');
      const tokWidth = tok.get('width');
      const tokHeight = tok.get('height');
      const tokArea = tokWidth * tokHeight;
      const tokCorners = getCellCoords(tokX, tokY, tokWidth, tokHeight);
      const pageID = tok.get('_pageid');
      const page = getObj('page', pageID);
      if (!page) {
        return undefined;
      }
      const pageGridIncrement = page.get('snapping_increment');

      state[scriptName].links.forEach((link, index) => {
        if (link.pageID === pageID) {
          let totalOverlapArea = 0;
          (link.pathIDs || []).forEach((pid) => {
            const path = getObj('path', pid);

            //skip paths that no longer exist (deleted by hand, page copied, etc.). A stale AoE used to
            //throw "Cannot read properties of undefined (reading 'get')" and break every Trigger-Target
            //only check grid squares, not the outer AoE boundary path
            if (path && path.get('width') * path.get('height') <= 4900 * pageGridIncrement) {
              const gridSq = getCellCoords(path.get('left'), path.get('top'), path.get('width'), path.get('height'));
              const overlapArea = calcRectangleOverlapArea(gridSq, tokCorners);
              totalOverlapArea += overlapArea;
            }
          });
          if (totalOverlapArea >= link.minTokArea * tokArea) {
            linkObjs.push(link);
            indices.push(index);
          }
        }
      });
    } else {
      state[scriptName].links.forEach((link, index) => {
        if (link.controlTokID === ID || link.originTokID === ID) {
          linkObjs.push(link);
          indices.push(index);
        }
      });
    }

    if (linkObjs.length > 0) {
      const retVal = {
        links: linkObjs,
        indices: indices,
      };
      return retVal;
    } else {
      return undefined;
    }
  };

  // ————— TOKENS & PATHS —————

  /**
   * Shows the requested side of a multi-sided control token: a 1-based number, or a non-number for a random side.
   * -999 (no --controlTokSide) leaves the token as it is.
   *
   * @param {object} baseObj - The token's properties (currentSide and imgsrc are set).
   * @param {number|string} currentSideNew - The side asked for.
   * @param {string} whisperString - Whisper prefix for the error.
   * @returns {boolean} False when the token has no such side (the reason is whispered).
   */
  const chooseSide = function (baseObj, currentSideNew, whisperString) {
    if (!Object.hasOwn(baseObj, 'sides')) {
      return true;
    }
    const sidesArr = baseObj['sides'].split('|');
    if (currentSideNew === -999 || sidesArr[0] === '') {
      return true;
    }
    //check for random side; currentSide is 1-based for the user
    const side = Number.isNaN(Number(currentSideNew))
      ? randomInteger(sidesArr.length) - 1
      : Number.parseInt(currentSideNew) - 1;
    //set the current side, if it exists (was "> 0 ||", which let any number through and failed on a missing side)
    if (side < 0 || side > sidesArr.length - 1) {
      sayError(whisperString, tr('errors.noControlSide', { side: side + 1, count: sidesArr.length }));
      return false;
    }
    baseObj['currentSide'] = side;
    baseObj['imgsrc'] = getCleanImgsrc(sidesArr[side]); //URL of the image
    return true;
  };

  /**
   * Creates one or two control tokens on the objects layer from a default-token JSON, at the given position and size,
   * optionally setting tooltip and side.
   * Whispers an error and returns early if the image is not in a Roll20 library or the requested side is invalid.
   *
   * @param {object} spawn - What to create:
   * @param {string} spawn.who - Player name used in error whispers.
   * @param {string} spawn.tokenJSON - Default token JSON of the control token character.
   * @param {string} spawn.pageID - Page to create the token(s) on.
   * @param {number} spawn.spawnX - Left (centre x) in pixels.
   * @param {number} spawn.spawnY - Top (centre y) in pixels.
   * @param {number} spawn.size - Width and height in pixels.
   * @param {string} spawn.controlledby - Comma-separated player ids that control the token.
   * @param {boolean} spawn.isDrawing - Whether the token is marked as a drawing.
   * @param {number|string} spawn.currentSideNew - 1-based side to show, a non-number for a random side, or -999 to
   *   leave unchanged.
   * @param {string} spawn.tooltip - Tooltip text; '' for none.
   * @param {number} [spawn.numSpawns=1] - Number of tokens to create (1 or 2).
   * @returns {Promise<object[]|undefined>} The created Roll20 graphic (token) objects, or undefined on error.
   */
  const spawnTokenAtXY = async function ({
    who,
    tokenJSON,
    pageID,
    spawnX,
    spawnY,
    size,
    controlledby,
    isDrawing,
    currentSideNew,
    tooltip,
    numSpawns = 1,
  }) {
    let controlTok;
    let controlTok2;
    const controlToks = [];
    const whisperString = `/w "${who}"`;

    try {
      const baseObj = JSON.parse(tokenJSON);

      //set token properties
      baseObj.pageid = pageID;
      baseObj.left = spawnX;
      baseObj.top = spawnY;
      baseObj.width = size;
      baseObj.height = size;
      baseObj.controlledby = controlledby;
      baseObj.isdrawing = isDrawing;
      baseObj.layer = 'objects';

      if (tooltip !== '') {
        baseObj.tooltip = tooltip;
        baseObj.show_tooltip = true;
      }

      baseObj.imgsrc = getCleanImgsrc(baseObj.imgsrc); //ensure that we're using the thumb.png

      //image must exist in personal Roll20 image library
      if (baseObj.imgsrc === undefined) {
        sayError(whisperString, tr('errors.noImage', { name: baseObj.name }));
        return;
      }

      if (!chooseSide(baseObj, currentSideNew, whisperString)) {
        return; //(previously returned an unrelated shared variable)
      }

      controlTok = await createObj('graphic', baseObj);
      controlToks.push(controlTok);
      if (numSpawns === 2) {
        controlTok2 = await createObj('graphic', baseObj);
        controlToks.push(controlTok2);
      }
      return controlToks;
    } catch (err) {
      sayError(whisperString, tr('errors.unexpected', { message: err.message }));
    }
  };

  /**
   * Builds the Roll20 path JSON for a D&D 5e flat cone (a triangle from the origin), adding invisible corner points
   * so the path's bounding box stays square and centred on the origin.
   *
   * @param {number} rad - Cone length in pixels.
   * @param {number} z - Extra radius so the cone's far corners fit (rad/(2*sin(atan(0.5))) - rad).
   * @param {number} coneWidth - Cone angle in degrees.
   * @param {number} coneDirection - Direction in degrees (0 = up, clockwise).
   * @returns {string} Path JSON string for createObj('path').
   */
  const build5eCone = function (rad, z, coneWidth, coneDirection) {
    let pointsJSON = '';
    const deg2rad = Math.PI / 180;
    //see above for details of what "z" is

    const ptOrigin = new pt(rad + z, rad + z);
    const ptUL = new pt(0, 0);
    const ptUR = new pt(2 * (rad + z), 0);
    const ptLR = new pt(2 * (rad + z), 2 * (rad + z));
    const ptLL = new pt(0, 2 * (rad + z));

    //normalize rotation to 360deg and find defining angles (converted to radians)

    coneDirection = normalizeTo360deg(coneDirection);

    //define "cone" angles (in degrees)
    const th1 = deg2rad * (coneDirection - coneWidth / 2); //angle of trailing cone side
    const th2 = deg2rad * (coneDirection + coneWidth / 2); //angle of leading cone side

    //a 5e cone is defined by the orgin and two pts
    const pt1 = get5eConePathPt(rad + z, th1);
    const pt2 = get5eConePathPt(rad + z, th2);

    //start path at the origin pt, connect to pts 1&2, then back to origin
    pointsJSON = `[["M",${ptOrigin.x},${ptOrigin.y}],["L",${pt1.x},${pt1.y}],["L",${pt2.x},${pt2.y}],["L",${ptOrigin.x},${ptOrigin.y}],`;
    //add "phantom" single points to path corresponding to the four corners to keep the size computations correct
    pointsJSON =
      pointsJSON +
      `["M",${ptUL.x},${ptUL.y}],["L",${ptUL.x},${ptUL.y}],["M",${ptUR.x},${ptUR.y}],["L",${ptUR.x},${ptUR.y}],["M",${ptLR.x},${ptLR.y}],["L",${ptLR.x},${ptLR.y}],["M",${ptLL.x},${ptLL.y}],["L",${ptLL.x},${ptLL.y}],["M",${ptUL.x},${ptUL.y}],["L",${ptUL.x},${ptUL.y}]]`;

    return pointsJSON;
  };

  /**
   * Converts degrees to radians.
   *
   * @param {number} degrees - Angle in degrees.
   * @returns {number} Angle in radians.
   */
  const degreesToRadians = function (degrees) {
    const pi = Math.PI;
    return degrees * (pi / 180);
  };

  //cx, cy = coordinates of the center of rotation
  /**
   * Rotates a point around a centre by the given angle. Changes the passed point in place and also returns it.
   *
   * @param {number} cX - X of the centre of rotation.
   * @param {number} cY - Y of the centre of rotation.
   * @param {number} angle - Rotation in radians.
   * @param {{x:number, y:number}} p - Point to rotate (changed in place).
   * @returns {{x:number, y:number}} The same, rotated, point.
   */
  const rotatePoint = function (cX, cY, angle, p) {
    let s, c, newX, newY;
    s = Math.sin(angle);
    c = Math.cos(angle);

    // translate point back to origin:
    p.x -= cX;
    p.y -= cY;

    // rotate point
    newX = p.x * c - p.y * s;
    newY = p.x * s + p.y * c;

    // translate point back:
    p.x = newX + cX;
    p.y = newY + cY;

    return p;
  };

  /**
   * Works out the geometry of a rectangular wall AoE that runs from the origin towards the control token: its rotated
   * corners, centre, circumscribing box size, extreme points, and a slightly enlarged polygon for hit tests.
   *
   * @param {pt} originPtPx - Wall origin in pixels.
   * @param {pt} controlPtPx - Control token position in pixels; sets the wall angle (and length when variable).
   * @param {number|string} radius - Wall length in pixels, or 'variable' to use the origin-to-control distance.
   * @param {number} wallWidth - Wall thickness in pixels.
   * @returns {object} {width, angle, radius, pt1..pt4, pMinX, pMaxX, pMinY, pMaxY, pCenter, widthBB, heightBB,
   *   expandedPolygon}.
   */
  const getWallParams = function (originPtPx, controlPtPx, radius, wallWidth) {
    let rad = radius;
    if (radius === 'variable') {
      rad = distBetweenPts(originPtPx, controlPtPx);
    }

    const wallAngle = getAngle2ControlToken(originPtPx, controlPtPx);
    const wallAngleRad = degreesToRadians(wallAngle);

    //get map coords of wall boundary, rotated around the originPt
    //first, get unrotated rectangle corner and center points
    const pt1_0 = new pt(originPtPx.x, originPtPx.y - wallWidth / 2);
    const pt2_0 = new pt(originPtPx.x + rad, originPtPx.y - wallWidth / 2);
    const pt3_0 = new pt(originPtPx.x + rad, originPtPx.y + wallWidth / 2);
    const pt4_0 = new pt(originPtPx.x, originPtPx.y + wallWidth / 2);
    const pCenter_0 = new pt(originPtPx.x + rad / 2, originPtPx.y);

    //then rotate these points around the originPt
    const pt1 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, pt1_0);
    const pt2 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, pt2_0);
    const pt3 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, pt3_0);
    const pt4 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, pt4_0);
    const pCenter = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, pCenter_0);

    //now, get dimensions of the rectangle circumscribing the rotated wall rectangle
    const minX = Math.min(pt1.x, pt2.x, pt3.x, pt4.x);
    const maxX = Math.max(pt1.x, pt2.x, pt3.x, pt4.x);
    const minY = Math.min(pt1.y, pt2.y, pt3.y, pt4.y);
    const maxY = Math.max(pt1.y, pt2.y, pt3.y, pt4.y);
    const widthBB = maxX - minX;
    const heightBB = maxY - minY;

    //find pts with minX, maxX, minY, MaxY
    const ptsArr = [pt1, pt2, pt3, pt4];
    const pMinX = ptsArr.reduce(function (prev, curr) {
      return prev.x < curr.x ? prev : curr;
    }, pt1);
    const pMaxX = ptsArr.reduce(function (prev, curr) {
      return prev.x > curr.x ? prev : curr;
    }, pt1);
    const pMinY = ptsArr.reduce(function (prev, curr) {
      return prev.y < curr.y ? prev : curr;
    }, pt1);
    const pMaxY = ptsArr.reduce(function (prev, curr) {
      return prev.y > curr.y ? prev : curr;
    }, pt1);

    //here we are going to create a new polygon that is s (10px) wider on each side.
    //      This is to help overcome the floating point error issues with the isPointInPolygon function
    const s = 10;
    let tempPt1 = { x: pt1_0.x - s, y: pt1_0.y - s };
    let tempPt2 = { x: pt2_0.x + s, y: pt2_0.y - s };
    let tempPt3 = { x: pt3_0.x + s, y: pt3_0.y + s };
    let tempPt4 = { x: pt4_0.x - s, y: pt4_0.y + s };
    tempPt1 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, tempPt1);
    tempPt2 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, tempPt2);
    tempPt3 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, tempPt3);
    tempPt4 = rotatePoint(originPtPx.x, originPtPx.y, wallAngleRad - (90 * Math.PI) / 180, tempPt4);
    const expandedPolygon = [tempPt1, tempPt2, tempPt3, tempPt4, tempPt1];

    return {
      width: wallWidth,
      angle: wallAngle,
      radius: rad,
      pt1: pt1, //the corner pts
      pt2: pt2,
      pt3: pt3,
      pt4: pt4,
      pMinX: pMinX, //corner pt with smallest X value
      pMaxX: pMaxX, //corner pt with largest X value
      pMinY: pMinY, //corner pt with smallest Y value
      pMaxY: pMaxY, //corner pt with largest Y value
      pCenter: pCenter, //the geometric center of the rotated wall
      widthBB: widthBB, //the width of the rectangle circumscribing the wall
      heightBB: heightBB, //the height of the rectangle circumscribing the wall
      expandedPolygon: expandedPolygon, //a rectangle that is s (10px) wider on each side. This polygon is rotated already
    };
  };

  //The bounding box of the path will be a square with side lengths equal to the diagonal of the wall rectangle
  /**
   * Builds the Roll20 path JSON for a wall: a closed rectangle through the four corner points from getWallParams.
   *
   * @param {object} wallParams - Result of getWallParams (uses pt1..pt4).
   * @returns {string} Path JSON string for createObj('path').
   */
  const buildWallPath = function (wallParams) {
    const pt1 = wallParams.pt1;
    const pt2 = wallParams.pt2;
    const pt3 = wallParams.pt3;
    const pt4 = wallParams.pt4;
    //Full rectangle (5 pts - wraps back around to pt1 again)
    const wallPointsJSON = `[["M",${pt1.x},${pt1.y}],["L",${pt2.x},${pt2.y}],["L",${pt3.x},${pt3.y}],["L",${pt4.x},${pt4.y}],["L",${pt1.x},${pt1.y}]]`;

    return wallPointsJSON;
  };

  /**
   * Builds the Roll20 path JSON for a closed square with sides of 2*rad, starting at the local origin (0,0).
   *
   * @param {number} rad - Half the side length in pixels.
   * @returns {string} Path JSON string for createObj('path').
   */
  const buildSquarePath = function (rad) {
    const ptUL = new pt(0, 0);
    const ptUR = new pt(2 * rad, 0);
    const ptLR = new pt(2 * rad, 2 * rad);
    const ptLL = new pt(0, 2 * rad);

    //Full square
    const squarePointsJSON = `[["M",${ptUL.x},${ptUL.y}],["L",${ptUR.x},${ptUR.y}],["L",${ptLR.x},${ptLR.y}],["L",${ptLL.x},${ptLL.y}],["L",${ptUL.x},${ptUL.y}]]`;

    return squarePointsJSON;
  };

  //Circle building portion of function is modified from TheAaron's "dlcircle" script
  /**
   * Builds the Roll20 path JSON for a circle (coneWidth 360) or a round-ended cone of the given angle, inside a 2*rad
   * square. Cones get invisible corner points to keep the bounding box square.
   * Circle code is adapted from TheAaron's dlcircle script.
   *
   * @param {number} rad - Radius in pixels.
   * @param {number} coneWidth - Cone angle in degrees; 360 draws a full circle.
   * @param {number} coneDirection - Cone direction in degrees (0 = up, clockwise); ignored for circles.
   * @returns {string} Path JSON string for createObj('path').
   */
  const buildCirclePath = function (rad, coneWidth, coneDirection) {
    let circlePoints;
    let steps, stepSize;
    const deg2rad = Math.PI / 180;

    steps = Math.min(Math.max(Math.round((Math.PI * 2 * Math.sqrt((2 * rad * rad) / 2)) / 35), 4), 20);

    const at = (theta) => ({ x: Math.cos(theta) * rad, y: Math.sin(theta) * rad });

    if (coneWidth === 360) {
      //Build a full circle
      stepSize = Math.PI / (2 * steps);

      let acc = [[], [], [], []];
      let th = 0;
      _.times(steps + 1, () => {
        const pt = at(th);
        acc[0].push([pt.x, pt.y]);
        acc[1].push([-pt.x, pt.y]);
        acc[2].push([-pt.x, -pt.y]);
        acc[3].push([pt.x, -pt.y]);
        th += stepSize;
      });
      const [first, second, third, fourth] = acc;
      second.reverse();
      fourth.reverse();
      acc = first.concat(second.slice(1), third.slice(1), fourth.slice(1));

      //Some js wizardry from TheAaron with the array map function. I couldn't make it work without returning the outer (1st & last) square brackets
      //So, we will take this string, strip the last "]", then append the grid points to the path
      circlePoints = JSON.stringify(acc.map((v, i) => [i ? 'L' : 'M', rad + v[0], rad + v[1]]));
      circlePoints = circlePoints.substring(0, circlePoints.length - 1);
    } else {
      //build a cone instead
      steps = 50;
      stepSize = deg2rad * (coneWidth / steps);

      const oX = rad;
      const oY = rad;
      let x, y;
      const startAngle = deg2rad * (coneDirection - coneWidth / 2);
      const endAngle = deg2rad * (coneDirection + coneWidth / 2);
      const ptUL = new pt(0, 0);
      const ptUR = new pt(2 * rad, 0);
      const ptLR = new pt(2 * rad, 2 * rad);
      const ptLL = new pt(0, 2 * rad);

      //start path at the origin pt
      circlePoints = `[["M",${oX},${oY}],`;

      //for loop takes into account cumulative floating point precision error
      for (let th = startAngle; th < endAngle + Number.EPSILON * steps; th += stepSize) {
        //change in "normal" polar coord conversion due to 0deg being straight up and positive Y being "down"
        x = oX + oX * Math.sin(th);
        y = oY + oY * Math.cos(th + deg2rad * 180);
        circlePoints = circlePoints + `["L",${x},${y}],`;
      }

      //connect back to the origin pt
      circlePoints = circlePoints + `["L",${oX},${oY}],`;
      //add "phantom" single points to path corresponding to the four corners to keep the size computations correct
      circlePoints =
        circlePoints +
        `["M",${ptUL.x},${ptUL.y}],["L",${ptUL.x},${ptUL.y}],["M",${ptUR.x},${ptUR.y}],["L",${ptUR.x},${ptUR.y}],["M",${ptLR.x},${ptLR.y}],["L",${ptLR.x},${ptLR.y}],["M",${ptLL.x},${ptLL.y}],["L",${ptLL.x},${ptLL.y}],["M",${ptUL.x},${ptUL.y}],["L",${ptUL.x},${ptUL.y}]`;
    }

    return circlePoints + ']';
  };

  /**
   * Removes the Roll20 path objects with the given ids from the board, skipping any that no longer exist. Does not
   * change the link stored in state.
   *
   * @param {string[]} pathIDs - Ids of the paths to remove.
   * @returns {Promise<void>} Resolves once all removals have been requested.
   */
  async function deleteLinkedPaths(pathIDs) {
    //delete the linked paths and clear the pathIDs array from the state object
    //uses its own variable: it used to overwrite the shared "path" that AoE creation was still using
    pathIDs.forEach((pathID) => {
      const oldPath = getObj('path', pathID);
      if (oldPath) {
        oldPath.remove();
      }
    });
  }

  /**
   * Creates a Roll20 path object on the given page with the supplied geometry and styling. Side effect: adds a new
   * path to the tabletop.
   *
   * @param {object} spec - The path:
   * @param {string} spec.pathstring - Roll20 path data (JSON-encoded array of SVG-like commands, e.g.
   *   [["M",x,y],["L",x,y]]).
   * @param {string} spec.pageID - ID of the page to draw on.
   * @param {string} spec.layer - Layer name ('objects', 'map', 'gmlayer', 'walls').
   * @param {string} spec.fillColor - Fill colour (hex or 'transparent').
   * @param {string} spec.strokeColor - Stroke colour (hex or 'transparent').
   * @param {number} spec.strokeWidth - Stroke width in pixels.
   * @param {number} spec.height - Bounding-box height in pixels.
   * @param {number} spec.width - Bounding-box width in pixels.
   * @param {number} spec.left - X of the path centre in pixels.
   * @param {number} spec.top - Y of the path centre in pixels.
   * @returns {object} The created Roll20 path object.
   */
  const createPath = function ({
    pathstring,
    pageID,
    layer,
    fillColor,
    strokeColor,
    strokeWidth,
    height,
    width,
    left,
    top,
  }) {
    const path = createObj('path', {
      pageid: pageID,
      path: pathstring,
      fill: fillColor,
      stroke: strokeColor,
      layer: layer,
      stroke_width: strokeWidth,
      width: width,
      height: height,
      left: left,
      top: top,
    });
    return path;
  };

  // ————— WALLS —————
  // `--blockedBy|walls` stops an AoE at dynamic lighting walls (pathv2 in Jumpgate, path in Legacy, on the walls
  // layer) and at closed doors and windows. Doors and windows are placed by x and -y (y measured upwards), with two
  // handles relative to that point. The wall geometry matches TokenController's.

  const WALL_CURVE_SEGMENTS = 8;
  const WALL_ELLIPSE_SEGMENTS = 16;

  /**
   * Converts points relative to a drawing's bounding box into page pixels, scaling and rotating them about the
   * drawing's centre.
   *
   * @param {number[][]} points - Points in the drawing's own coordinates.
   * @param {object} box - { width, height, cx, cy, scaleX, scaleY, rotation }.
   * @returns {{x:number, y:number}[]} Page points.
   */
  const placeWallPoints = function (points, box) {
    const angle = ((Number(box.rotation) || 0) * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return points.map(([x, y]) => {
      const lx = (x - box.width / 2) * (box.scaleX || 1);
      const ly = (y - box.height / 2) * (box.scaleY || 1);
      return { x: box.cx + lx * cos - ly * sin, y: box.cy + lx * sin + ly * cos };
    });
  };

  /**
   * Parses JSON, returning null when it is not valid.
   *
   * @param {string} text - JSON text.
   * @returns {*} Parsed value, or null.
   */
  const parseWallJson = function (text) {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  };

  /**
   * The outline of a Jumpgate pathv2 in its own coordinates: its points, or a rectangle or ellipse filling its box.
   *
   * @param {string} shape - The pathv2's shape ('rec', 'eli', or anything else for its points).
   * @param {number[][]} local - Its points, moved so the smallest x and y are 0.
   * @param {number} width - Width of its box.
   * @param {number} height - Height of its box.
   * @returns {number[][]} The outline's points.
   */
  const pathv2Ring = function (shape, local, width, height) {
    if (shape === 'rec') {
      return [
        [0, 0],
        [width, 0],
        [width, height],
        [0, height],
        [0, 0],
      ];
    }
    if (shape === 'eli') {
      const ring = [];
      for (let i = 0; i <= WALL_ELLIPSE_SEGMENTS; i++) {
        const a = (i / WALL_ELLIPSE_SEGMENTS) * Math.PI * 2;
        ring.push([width / 2 + (Math.cos(a) * width) / 2, height / 2 + (Math.sin(a) * height) / 2]);
      }
      return ring;
    }
    return local;
  };

  /**
   * Reads a Jumpgate pathv2 wall (points, shape, x, y, rotation) in page pixels.
   *
   * @param {object} wall - Roll20 pathv2 on the walls layer.
   * @returns {{x:number, y:number}[][]} Its one line, or none when it has fewer than two points.
   */
  const pathv2Lines = function (wall) {
    const raw = (parseWallJson(wall.get('points')) || [])
      .filter((p) => Array.isArray(p) && p.length >= 2)
      .map(([x, y]) => [Number(x), Number(y)]);
    if (raw.length < 2) return [];
    const minX = Math.min(...raw.map((p) => p[0]));
    const minY = Math.min(...raw.map((p) => p[1]));
    const local = raw.map(([x, y]) => [x - minX, y - minY]);
    const width = Math.max(...local.map((p) => p[0]));
    const height = Math.max(...local.map((p) => p[1]));
    const box = {
      width,
      height,
      cx: Number(wall.get('x')) || 0,
      cy: Number(wall.get('y')) || 0,
      rotation: wall.get('rotation'),
    };
    return [placeWallPoints(pathv2Ring(wall.get('shape'), local, width, height), box)];
  };

  /**
   * Samples a Bezier curve at WALL_CURVE_SEGMENTS steps, given its weighted points at each t.
   *
   * @param {Function} weights - t => [[weight, point], ...].
   * @returns {number[][]} The sampled points (not including the start).
   */
  const bezierPoints = function (weights) {
    const points = [];
    for (let i = 1; i <= WALL_CURVE_SEGMENTS; i++) {
      const w = weights(i / WALL_CURVE_SEGMENTS);
      points.push([w.reduce((sum, [k, p]) => sum + k * p[0], 0), w.reduce((sum, [k, p]) => sum + k * p[1], 0)]);
    }
    return points;
  };

  /**
   * The points a Legacy path command adds to the current line: L (or a repeated M) one point, Q and C a sampled curve
   * from the previous point.
   *
   * @param {string} type - The command letter.
   * @param {number[]} n - Its numbers.
   * @param {number[]|undefined} prev - The line's last point.
   * @returns {number[][]} The points to add.
   */
  const commandPoints = function (type, n, prev) {
    if (type === 'L' || type === 'M') {
      return [[n[0], n[1]]];
    }
    if (type === 'Q' && prev) {
      const c = [n[0], n[1]];
      const e = [n[2], n[3]];
      return bezierPoints((t) => [
        [(1 - t) ** 2, prev],
        [2 * (1 - t) * t, c],
        [t * t, e],
      ]);
    }
    if (type === 'C' && prev) {
      const c1 = [n[0], n[1]];
      const c2 = [n[2], n[3]];
      const e = [n[4], n[5]];
      return bezierPoints((t) => [
        [(1 - t) ** 3, prev],
        [3 * (1 - t) ** 2 * t, c1],
        [3 * (1 - t) * t * t, c2],
        [t ** 3, e],
      ]);
    }
    return [];
  };

  /**
   * Reads a Legacy path wall (_path commands M, L, Q and C, placed by left/top and scaled by scaleX/scaleY) in page
   * pixels. An M after anything but another M starts a new line.
   *
   * @param {object} wall - Roll20 path on the walls layer.
   * @param {object} page - Roll20 page (for paths that use mapWidth/mapHeight).
   * @returns {{x:number, y:number}[][]} Its lines.
   */
  const legacyPathLines = function (wall, page) {
    const text = String(wall.get('_path') || '')
      .replaceAll('mapWidth', String((Number(page?.get('width')) || 0) * 70))
      .replaceAll('mapHeight', String((Number(page?.get('height')) || 0) * 70));
    const commands = parseWallJson(text);
    if (!Array.isArray(commands)) return [];
    const lines = [];
    let line = [];
    let prevType = null;
    for (const cmd of commands.filter(Array.isArray)) {
      const [type, ...args] = cmd;
      const n = args.map(Number);
      if (type === 'M' && prevType !== 'M') {
        if (line.length > 0) lines.push(line);
        line = [[n[0], n[1]]];
      } else {
        line.push(...commandPoints(type, n, line.at(-1)));
      }
      prevType = type;
    }
    if (line.length > 0) lines.push(line);
    const box = {
      width: Number(wall.get('width')) || 0,
      height: Number(wall.get('height')) || 0,
      cx: Number(wall.get('left')) || 0,
      cy: Number(wall.get('top')) || 0,
      scaleX: Number(wall.get('scaleX')) || 1,
      scaleY: Number(wall.get('scaleY')) || 1,
      rotation: wall.get('rotation'),
    };
    return lines.map((l) => placeWallPoints(l, box));
  };

  /**
   * Reads the lines of a wall drawing in page pixels: a Jumpgate pathv2 (points, shape, x, y, rotation) or a Legacy
   * path (_path commands M, L, Q and C, placed by left/top and scaled by scaleX/scaleY).
   *
   * @param {object} wall - Roll20 path or pathv2 on the walls layer.
   * @param {object} page - Roll20 page (for Legacy paths that use mapWidth/mapHeight).
   * @returns {{x:number, y:number}[][]} Lines, each a list of points.
   */
  const wallLines = function (wall, page) {
    return wall.get('_type') === 'pathv2' ? pathv2Lines(wall) : legacyPathLines(wall, page);
  };

  /**
   * Returns the segments of every barrier on a page: walls of any kind (wall, one-way, transparent) and closed doors
   * and windows. Open doors and windows let an AoE through.
   *
   * @param {string} pageID - Page id.
   * @returns {{a:{x:number, y:number}, b:{x:number, y:number}}[]} Barrier segments in pixels.
   */
  const getBarrierSegments = function (pageID) {
    const page = getObj('page', pageID);
    const segments = [];
    for (const type of ['pathv2', 'path']) {
      for (const wall of findObjs({ _type: type, _pageid: pageID, layer: 'walls' })) {
        wallLines(wall, page).forEach((line) => {
          for (let i = 1; i < line.length; i++) {
            segments.push({ a: line[i - 1], b: line[i] });
          }
        });
      }
    }
    for (const type of ['door', 'window']) {
      findObjs({ _type: type, _pageid: pageID }).forEach((portal) => {
        const segment = portalSegment(portal);
        if (segment) segments.push(segment);
      });
    }
    return segments;
  };

  /**
   * The segment a closed door or window blocks, between its two handles. Doors and windows are placed by x and -y.
   *
   * @param {object} portal - Roll20 door or window.
   * @returns {{a:{x:number, y:number}, b:{x:number, y:number}}|undefined} The segment, or undefined when it is open
   *   or has no handles.
   */
  const portalSegment = function (portal) {
    if (portal.get('isOpen') === true) return undefined;
    let handles = portal.get('path');
    if (typeof handles === 'string') handles = parseWallJson(handles);
    if (!handles?.handle0 || !handles.handle1) return undefined;
    const x = Number(portal.get('x')) || 0;
    const y = Number(portal.get('y')) || 0;
    const end = (h) => ({ x: x + (Number(h.x) || 0), y: -(y + (Number(h.y) || 0)) });
    return { a: end(handles.handle0), b: end(handles.handle1) };
  };

  /**
   * Returns true when a straight line between two points touches or crosses any barrier.
   *
   * @param {{x:number, y:number}} from - Start point.
   * @param {{x:number, y:number}} to - End point.
   * @param {object[]} segments - From getBarrierSegments.
   * @returns {boolean} True when blocked.
   */
  const isLineBlocked = function (from, to, segments) {
    return segments.some((s) => getIntersectionPt(from, to, s.a, s.b) !== null);
  };

  /**
   * Removes the grid cells an AoE cannot reach past walls and closed doors.
   *
   * 'line' keeps a cell when a straight line from the point of origin reaches it unblocked, as D&D 5e rules it. The
   * cell's centre and four points near its corners are tried, so a cell seen through a doorway counts. 'spread'
   * also lets the effect flow round corners from cell to cell, as the 2014 Fireball does, as long as the distance
   * travelled is no more than the AoE's reach.
   *
   * @param {{xVals:number[], yVals:number[]}} locations - Cell centres from getPathLocations.
   * @param {string} mode - 'line' or 'spread'.
   * @param {pt} originPt - Point of origin, in pixels.
   * @param {pt} casterPt - Centre of the origin token. The origin is nudged 1 px towards it, so an origin on the
   *   caster's edge is not blocked by a wall the caster stands against.
   * @param {string} pageID - Page id.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{xVals:number[], yVals:number[]}} The cells left.
   */
  const filterLocationsByWalls = function (locations, mode, originPt, casterPt, pageID, pageGridIncrement) {
    const segments = getBarrierSegments(pageID);
    if (segments.length === 0 || !locations || locations.xVals.length === 0) return locations;

    const origin = nudgeTowards(originPt, casterPt);
    const half = 35 * pageGridIncrement;
    const inset = half * 0.8;
    const samples = [
      [0, 0],
      [-inset, -inset],
      [inset, -inset],
      [-inset, inset],
      [inset, inset],
    ];
    const cells = locations.xVals.map((x, i) => ({ x, y: locations.yVals[i] }));
    const seen = (c) => samples.some(([dx, dy]) => !isLineBlocked(origin, { x: c.x + dx, y: c.y + dy }, segments));

    const kept = new Set();
    const distance = new Map();
    for (const c of cells.filter(seen)) {
      kept.add(cellKey(c));
      distance.set(cellKey(c), Math.hypot(c.x - origin.x, c.y - origin.y));
    }
    if (mode === 'spread') {
      spreadRoundCorners(cells, { kept, distance }, origin, segments, 2 * half);
    }

    const left = cells.filter((c) => kept.has(cellKey(c)));
    return { xVals: left.map((c) => c.x), yVals: left.map((c) => c.y) };
  };

  /** A cell's key, by its rounded centre. */
  const cellKey = (c) => `${Math.round(c.x)},${Math.round(c.y)}`;

  /** The eight neighbouring cells, as steps in x and y. */
  const NEIGHBOURS = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];

  /**
   * Moves the point of origin 1 px towards the caster's centre, so an origin on the caster's edge is not blocked by a
   * wall the caster stands against.
   *
   * @param {pt} originPt - Point of origin.
   * @param {pt} casterPt - Centre of the origin token.
   * @returns {{x:number, y:number}} The nudged origin.
   */
  const nudgeTowards = function (originPt, casterPt) {
    const toCaster = Math.hypot(casterPt.x - originPt.x, casterPt.y - originPt.y);
    if (toCaster <= 1) {
      return { x: originPt.x, y: originPt.y };
    }
    return {
      x: originPt.x + (casterPt.x - originPt.x) / toCaster,
      y: originPt.y + (casterPt.y - originPt.y) / toCaster,
    };
  };

  /**
   * Lets an effect flow from the cells the origin can see to their neighbours, round corners, as long as the distance
   * travelled is no more than the AoE's reach (its farthest cell).
   *
   * @param {{x:number, y:number}[]} cells - The AoE's cells.
   * @param {{kept: Set<string>, distance: Map<string, number>}} reached - Cells kept so far and how far each is
   *   (both added to).
   * @param {{x:number, y:number}} origin - Point of origin.
   * @param {object[]} segments - From getBarrierSegments.
   * @param {number} step - One cell in pixels.
   */
  const spreadRoundCorners = function (cells, reached, origin, segments, step) {
    const { kept, distance } = reached;
    const reach = Math.max(...cells.map((c) => Math.hypot(c.x - origin.x, c.y - origin.y)));
    const byKey = new Map(cells.map((c) => [cellKey(c), c]));
    const queue = cells.filter((c) => kept.has(cellKey(c)));
    while (queue.length > 0) {
      queue.sort((p, q) => distance.get(cellKey(p)) - distance.get(cellKey(q)));
      const c = queue.shift();
      for (const [dx, dy] of NEIGHBOURS) {
        const next = byKey.get(cellKey({ x: c.x + dx * step, y: c.y + dy * step }));
        if (!next || isLineBlocked(c, next, segments)) continue;
        const d = distance.get(cellKey(c)) + step * Math.hypot(dx, dy);
        const k = cellKey(next);
        if (d <= reach + 1 && (!distance.has(k) || d < distance.get(k))) {
          distance.set(k, d);
          kept.add(k);
          queue.push(next);
        }
      }
    }
  };

  /**
   * Works out the grid cells covered by an AoE link by building the page's grid-cell centres and calling the
   * shape-specific function for link.aoeType (cone types, square, wall, circle types, otherwise line). For a
   * fixed-radius line the control point is first moved to the set length along the same bearing. Pixels throughout.
   *
   * @param {object} link - AoE link from state (aoeType, radius, coneWidth, minGridArea, aoeFloat, forceIntersection,
   *   pageID, ...).
   * @param {object} oTok - Roll20 graphic for the origin token.
   * @param {pt} originPtPx - Origin point.
   * @param {pt} controlPtPx - Control point.
   * @param {object} ctx - offsetX and offsetY (the origin's offset from the token centre), gridIncrement (page
   *   snapping_increment), scale (page scale_number) and wallParams (from getWallParams; needed only for walls).
   * @returns {{xVals:number[], yVals:number[]}|undefined} Pixel centres of the covered cells.
   */
  const getPathLocations = function (link, oTok, originPtPx, controlPtPx, ctx) {
    const page = getObj('page', link.pageID);
    if (!page) {
      return undefined;
    }
    const { offsetX, offsetY, gridIncrement: pageGridIncrement, scale: pageScaleNumber, wallParams } = ctx;
    const pageGridCenters = gridCentres(page, pageGridIncrement);
    const area = { pageGridCenters, pageGridIncrement, pageScaleNumber, offsetX, offsetY };
    const { aoeType, minGridArea } = link;

    switch (aoeType) {
      case '5econe':
      case 'PFcone':
      case 'cone': {
        //use pt in pixels for cones (higher resolution needed)
        const coneDirection = getAngle2ControlToken(originPtPx, controlPtPx);
        const rad = link.radius === 'variable' ? distBetweenPts(originPtPx, controlPtPx) : link.radius;
        const cone = { aoeType, minGridArea, coneDirection, coneWidth: link.coneWidth, rad };
        return getConeLocations(area, cone, originPtPx, { width: oTok.get('width'), height: oTok.get('height') });
      }
      case 'square': {
        let rad = link.radius;
        if (link.radius === 'variable' && !link.aoeFloat) {
          rad = Math.max(Math.abs(originPtPx.x - controlPtPx.x), Math.abs(originPtPx.y - controlPtPx.y));
        }
        return getSquareLocations(pageGridCenters, minGridArea, originPtPx, rad, pageGridIncrement, offsetX, offsetY);
      }
      case 'wall':
        //wallParams were worked out by the caller, radius included
        return getWallLocations(pageGridCenters, minGridArea, wallParams, pageGridIncrement);
      case 'PFcircle':
      case 'circle': {
        let rad = link.radius;
        if (link.radius === 'variable' && !link.aoeFloat) {
          rad = distBetweenPts(originPtPx, controlPtPx);
        }
        const circle = { aoeType, minGridArea, rad, forceIntersection: link.forceIntersection };
        return getCircleLocations(area, circle, originPtPx);
      }
      default:
        // 'line' is the default
        return lineLocations(link, originPtPx, controlPtPx, pageGridIncrement);
    }
  };

  /**
   * Every grid-cell centre on a page and a page's width and height beyond it on each side, in pixels.
   *
   * @param {object} page - Roll20 page.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {pt[]} The centres, column by column.
   */
  const gridCentres = function (page, pageGridIncrement) {
    const pageWidth = page.get('width');
    const pageHeight = page.get('height');
    const centres = [];
    for (let i = 0 - pageWidth; i < 2 * pageWidth * (1 / pageGridIncrement); i++) {
      for (let j = 0 - pageHeight; j < 2 * pageHeight * (1 / pageGridIncrement); j++) {
        centres.push(
          new pt(
            35 * pageGridIncrement + i * 70 * pageGridIncrement,
            35 * pageGridIncrement + j * 70 * pageGridIncrement,
          ),
        );
      }
    }
    return centres;
  };

  /**
   * The cells a line covers. With a fixed length the control point is first moved to that length along the same
   * bearing (the origin stays where it is).
   *
   * @param {object} link - The AoE link (radius).
   * @param {pt} originPtPx - Origin point.
   * @param {pt} controlPtPx - Control point.
   * @param {number} pageGridIncrement - Page snapping_increment.
   * @returns {{xVals:number[], yVals:number[]}} Pixel centres of the covered cells.
   */
  const lineLocations = function (link, originPtPx, controlPtPx, pageGridIncrement) {
    const originPtU = convertPtPixels2Units(originPtPx, pageGridIncrement);
    let endPx = controlPtPx;
    if (link.radius !== 'variable') {
      endPx = getNewControlPt(originPtPx, link.radius, getAngle2ControlToken(originPtPx, controlPtPx));
    }
    const controlPtU = convertPtPixels2Units(endPx, pageGridIncrement);
    return getLineLocations(originPtU.x, originPtU.y, controlPtU.x, controlPtU.y, pageGridIncrement);
  };

  /**
   * Finds the index of a point in an array of points by exact x/y equality.
   * Used to record which candidate origin point an AoE is currently using.
   *
   * @param {pt[]} arr - Array of points to search.
   * @param {pt} pt - Point to look for.
   * @returns {number} Index of the first matching point, or -1 if not found.
   */
  const getIndexFromPtArray = function (arr, pt) {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].x === pt.x && arr[i].y === pt.y) {
        return i;
      }
    }
    return -1;
  };

  // ————— MAP UPDATES —————

  /** Floating AoEs of these shapes are centred on the control token rather than the caster. */
  const CENTRED_ON_CONTROL = new Set(['square', 'circle', 'PFcircle']);

  /**
   * Finds where an AoE starts. A floating circle or square starts at its control token. With recalcNearest a cone, or
   * a wall that does not snap to intersections, with --originType|nearest starts at the corner (or face) of the caster
   * nearest the control token; the offset from the caster's centre is then kept in ctx. Without recalcNearest the
   * origin stored in the link is reused.
   *
   * @param {object} link - The AoE link (its originPts and originIndex may be updated).
   * @param {object} oTok - The origin (caster) token.
   * @param {pt} controlPtPx - The control token's centre.
   * @param {boolean} recalcNearest - Whether to pick the origin again.
   * @param {object} ctx - Shared across the links: offsetX, offsetY, gridIncrement and scale (set from the page).
   * @returns {pt} The origin in pixels.
   */
  const findAoEOrigin = function (link, oTok, controlPtPx, recalcNearest, ctx) {
    let originPtPx = new pt(oTok.get('left'), oTok.get('top'));
    if (link.aoeFloat === true && CENTRED_ON_CONTROL.has(link.aoeType)) {
      originPtPx.x = controlPtPx.x;
      originPtPx.y = controlPtPx.y;
    }
    const page = getObj('page', link.pageID);
    if (!page) {
      return originPtPx;
    }
    ctx.gridIncrement = page.get('snapping_increment');
    ctx.scale = page.get('scale_number');
    if (!recalcNearest) {
      //use the originPt found in state object link
      return link.originPts[link.originIndex];
    }
    const nearest =
      /nearest/i.exec(link.originType) &&
      (/cone/i.exec(link.aoeType) || (/wall/i.exec(link.aoeType) && link.forceIntersection === false));
    if (!nearest) {
      link.originPts = [originPtPx];
      link.originIndex = 0;
      return originPtPx;
    }
    const oWidth = oTok.get('width');
    const oHeight = oTok.get('height');
    const possibleOrigins = getPossibleOriginPts(
      originPtPx,
      oHeight,
      oWidth,
      ctx.gridIncrement,
      /face/i.exec(link.originType),
    );
    link.originPts = possibleOrigins.map((x) => x);
    const oX = originPtPx.x;
    const oY = originPtPx.y;
    originPtPx = getNearestOriginPt(
      controlPtPx,
      oX - oWidth / 2,
      oY - oHeight / 2,
      oX + oWidth / 2,
      oY + oHeight / 2,
      possibleOrigins,
    );
    link.originIndex = getIndexFromPtArray(possibleOrigins, originPtPx);
    ctx.offsetX = originPtPx.x - oX;
    ctx.offsetY = originPtPx.y - oY;
    return originPtPx;
  };

  /**
   * The corner points [UL, UR, LR, LL] of the grid squares an AoE covers.
   *
   * @param {{xVals: number[], yVals: number[]}} locations - Centres of the squares.
   * @param {number} gridIncrement - Page snapping increment.
   * @returns {pt[]} The bounding box.
   */
  const boundingBoxOf = function (locations, gridIncrement) {
    const half = 35 * gridIncrement;
    const left = Math.min(...locations.xVals) - half;
    const right = Math.max(...locations.xVals) + half;
    const top = Math.min(...locations.yVals) - half;
    const bottom = Math.max(...locations.yVals) + half;
    return [new pt(left, top), new pt(right, top), new pt(right, bottom), new pt(left, bottom)];
  };

  /**
   * Draws the grid squares an AoE covers (cut off at walls with --blockedBy) and records their bounding box.
   *
   * @param {object} link - The AoE link (its boundingBox is set).
   * @param {object} oTok - The origin token.
   * @param {pt} originPtPx - The AoE's origin.
   * @param {pt} controlPtPx - The control token's centre.
   * @param {object} wallParams - From getWallParams, for a wall.
   * @param {object} ctx - offsetX, offsetY, gridIncrement and scale.
   * @returns {string[]} The new squares' path ids.
   */
  const drawSquares = function (link, oTok, originPtPx, controlPtPx, wallParams, ctx) {
    //This function returns the coords of the grid area paths (the individual squares)
    let pathLocations = getPathLocations(link, oTok, originPtPx, controlPtPx, { ...ctx, wallParams });
    //cut the AoE off at walls and closed doors (--blockedBy|walls)
    if (link.blockedBy === 'line' || link.blockedBy === 'spread') {
      pathLocations = filterLocationsByWalls(
        pathLocations,
        link.blockedBy,
        originPtPx,
        new pt(oTok.get('left'), oTok.get('top')),
        link.pageID,
        ctx.gridIncrement,
      );
    }
    link.boundingBox = boundingBoxOf(pathLocations, ctx.gridIncrement);

    const square = 70 * ctx.gridIncrement;
    return pathLocations.xVals.map((x, p) =>
      createPath({
        pathstring: buildSquarePath(35 * ctx.gridIncrement),
        pageID: link.pageID,
        layer: link.aoeLayer,
        fillColor: link.aoeColor,
        strokeColor: link.gridColor,
        strokeWidth: 2,
        height: square,
        width: square,
        left: x,
        top: pathLocations.yVals[p],
      }).get('_id'),
    );
  };

  /**
   * The AoE's radius: the distance to the control token for a variable radius, else the fixed one.
   *
   * @param {object} link - The AoE link.
   * @param {pt} originPtPx - The AoE's origin.
   * @param {pt} controlPtPx - The control token's centre.
   * @returns {number} The radius in pixels.
   */
  const radiusOf = (link, originPtPx, controlPtPx) =>
    link.radius === 'variable' ? distBetweenPts(originPtPx, controlPtPx) : link.radius;

  /**
   * Works out the path that outlines an AoE's true shape.
   *
   * @param {object} link - The AoE link.
   * @param {pt} originPtPx - The AoE's origin.
   * @param {pt} controlPtPx - The control token's centre.
   * @param {object} wallParams - From getWallParams, for a wall.
   * @returns {{pathstring: string, height: number, width: number, left: number, top: number}|undefined} The outline,
   *   or undefined for a line (which has none).
   */
  const outlineOf = function (link, originPtPx, controlPtPx, wallParams) {
    switch (link.aoeType) {
      case '5econe': {
        const rad = radiusOf(link, originPtPx, controlPtPx);
        const z = rad / (2 * Math.sin(Math.atan(0.5))) - rad;
        const pathstring = build5eCone(rad, z, 53.14, getAngle2ControlToken(originPtPx, controlPtPx));
        return { pathstring, height: rad * 2, width: rad * 2, left: originPtPx.x - z, top: originPtPx.y - z };
      }
      case 'cone':
      case 'PFcone': {
        const coneDirection = getAngle2ControlToken(originPtPx, controlPtPx);
        const rad = radiusOf(link, originPtPx, controlPtPx);
        const pathstring = buildCirclePath(rad, link.coneWidth, coneDirection);
        return { pathstring, height: rad * 2, width: rad * 2, left: originPtPx.x, top: originPtPx.y };
      }
      case 'square': {
        let rad = link.radius;
        if (link.radius === 'variable' && !link.aoeFloat) {
          rad = Math.max(Math.abs(originPtPx.x - controlPtPx.x), Math.abs(originPtPx.y - controlPtPx.y));
        }
        return {
          pathstring: buildSquarePath(rad),
          height: rad * 2,
          width: rad * 2,
          left: originPtPx.x,
          top: originPtPx.y,
        };
      }
      case 'circle':
      case 'PFcircle': {
        const rad = radiusOf(link, originPtPx, controlPtPx);
        const pathstring = buildCirclePath(rad, 360, 0);
        return { pathstring, height: rad * 2, width: rad * 2, left: originPtPx.x, top: originPtPx.y };
      }
      case 'wall':
        return {
          pathstring: buildWallPath(wallParams),
          height: wallParams.heightBB,
          width: wallParams.widthBB,
          left: wallParams.pCenter.x,
          top: wallParams.pCenter.y,
        };
      default:
        return undefined;
    }
  };

  /**
   * Redraws every AoE in the given link set: deletes the old grid-square and outline paths, recalculates the origin
   * point (optionally re-picking the nearest corner/face), creates new Roll20 paths for the affected cells and the true
   * outline, then saves the new path IDs, origin index and bounding box to state via updateAoELink.
   *
   * @param {{links: object[], indices: number[]}} aoeLinks - Links (and their state indices) returned by getAoELinks.
   * @param {boolean} [recalcNearest=true] - Re-compute candidate origin points and pick the nearest; false reuses the
   *   stored originIndex.
   * @param {number} [offsetX=0] - X offset (px) of the origin from the origin token centre; overwritten when the
   *   nearest origin is recalculated.
   * @param {number} [offsetY=0] - Y offset (px) of the origin from the origin token centre; overwritten when the
   *   nearest origin is recalculated.
   * @returns {Promise<void>} Resolves once all paths have been created and state updated.
   */
  async function updateMapWithAoE(aoeLinks, recalcNearest = true, offsetX = 0, offsetY = 0) {
    //the offsets (and the page's grid, if a link's page is missing) carry from one link to the next
    const ctx = { offsetX, offsetY, gridIncrement: undefined, scale: undefined };
    aoeLinks.links.forEach((link, a) => {
      const oTok = getObj('graphic', link.originTokID);
      const cTok = getObj('graphic', link.controlTokID);
      //the control pt of the effect (in pixels) - this may be different than the control token center
      const controlPtPx = new pt(cTok.get('left'), cTok.get('top'));

      //physically delete existing paths
      deleteLinkedPaths(link.pathIDs);
      const originPtPx = findAoEOrigin(link, oTok, controlPtPx, recalcNearest, ctx);

      //walls are pre-calculated once, for both the grid area paths and the outline path
      const wallParams =
        link.aoeType === 'wall' ? getWallParams(originPtPx, controlPtPx, link.radius, link.wallWidth) : undefined;
      const newPaths =
        link.outlineOnly === false ? drawSquares(link, oTok, originPtPx, controlPtPx, wallParams, ctx) : [];

      //create a path with the true outline of the AoE
      const outline = outlineOf(link, originPtPx, controlPtPx, wallParams);
      if (outline) {
        const path = createPath({
          ...outline,
          pageID: link.pageID,
          layer: link.aoeLayer,
          fillColor: 'transparent',
          strokeColor: link.aoeOutlineColor,
          strokeWidth: 3,
        });
        newPaths.push(path.get('_id'));
      }

      //Update the State object with new paths, originIndex, and bounding box array
      updateAoELink(aoeLinks.indices[a], newPaths, link.originIndex, link.boundingBox);
    });
  }

  /**
   * Moves a token to the nearest grid intersection on its page, then notifies observers of the change.
   * Used for floating AoEs whose control token must sit on grid lines (forceIntersection).
   *
   * @param {object} tok - Roll20 graphic (token) to snap; its left/top are updated.
   */
  const snapToIntersection = function (tok) {
    const pageID = tok.get('_pageid');
    const page = getObj('page', pageID);
    const pageGridIncrement = page.get('snapping_increment');
    const pageWidthPx = page.get('width') * 70;
    const pageHeightPx = page.get('height') * 70;

    const intersections = [];
    for (let i = 0; i <= pageWidthPx * (1 / pageGridIncrement); i += 70 * pageGridIncrement) {
      for (let j = 0; j <= pageHeightPx * (1 / pageGridIncrement); j += 70 * pageGridIncrement) {
        intersections.push(new pt(i, j));
      }
    }
    const tokPt = new pt(tok.get('left'), tok.get('top'));
    const newPt = getClosestGridPt(tokPt, intersections, pageGridIncrement);

    //grab the previous token settings before setting new ones
    const prevTok = tokenSnapshot(tok);
    //set new tok settings
    tok.set({ left: newPt.x, top: newPt.y });
    //trigger tokenChange event for other api scripts
    notifyObservers('tokenChange', tok, prevTok);
  };

  // ————— UTILITIES —————

  /** A problem to tell the person who sent the command, word for word: thrown on purpose, so no stack trace is logged. */
  class ChatError extends Error {}

  /**
   * Checks whether a value is a finite number (excludes NaN, Infinity and numeric strings).
   *
   * @param {*} value - Value to test.
   * @returns {boolean} True if value is a finite number.
   */
  const isNumber = function isNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
  };

  //Jukebox function taken from Kurt J.'s Scriptcards script'
  /**
   * Starts playing the jukebox track with the given title. Whispers an error to chat if no such track exists.
   * Adapted from Kurt J.'s ScriptCards script.
   *
   * @param {string} trackname - Title of the Roll20 jukebox track.
   * @param {string} whisperString - Whisper prefix (e.g. '/w gm') used for the error message.
   */
  const playJukeboxTrack = function (trackname, whisperString) {
    const track = findObjs({ type: 'jukeboxtrack', title: trackname })[0];
    if (track) {
      track.set('softstop', false);
      track.set('playing', true);
    } else {
      sayError(whisperString, tr('errors.jukebox', { name: trackname }));
    }
  };

  /**
   * Adds a custom entry to, or removes a SmartAoE entry from, the Campaign turn order and writes it back to Campaign().
   * Added turns are inserted directly after the current turn and, when linked, tagged with a smartaoeid so they can
   * be removed when the control token is deleted.
   *
   * @param {string} operation - 'add' or 'remove'; anything else is a no-op.
   * @param {string} turnName - Custom name shown in the turn tracker (add only).
   * @param {number|string} turnValue - Initial turn value 'pr' (add only).
   * @param {string} turnFormula - Turn tracker formula applied each round (add only).
   * @param {string} controlTokID - Control token id stored as smartaoeid (add) or used to find the turn to remove
   *   (remove).
   * @param {string} pageID - Page id stored on the turn entry (add only).
   * @param {boolean} [linkToToken=true] - Whether to tag the added turn with smartaoeid so it is removed with the
   *   control token.
   */
  const modifyTurnTracker = function (
    operation,
    turnName,
    turnValue,
    turnFormula,
    controlTokID,
    pageID,
    linkToToken = true,
  ) {
    let turnOrder;
    if (Campaign().get('turnorder') !== '') {
      turnOrder = JSON.parse(Campaign().get('turnorder'));
    } else {
      turnOrder = [];
    }

    switch (operation) {
      case 'add': {
        //Add custom turn immediately after the current turn.
        //      NOTE: we add an additional parameter "smartaoeid". This is to allow removal of the turn when the controlTok is deleted
        //      We could have used the normal "id" parameter, but the turn tracker won't allow us to override the name if we do so. Defaulting to the name of the controlTok rather than the AoE effect name
        let newTurn;
        if (linkToToken) {
          newTurn = {
            id: '-1',
            pr: turnValue,
            custom: turnName,
            _pageid: pageID,
            formula: turnFormula,
            smartaoeid: controlTokID,
          };
        } else {
          newTurn = { id: '-1', pr: turnValue, custom: turnName, _pageid: pageID, formula: turnFormula };
        }
        turnOrder.splice(1, 0, newTurn);
        Campaign().set('turnorder', JSON.stringify(turnOrder));
        break;
      }
      case 'remove': {
        const turnIndex = turnOrder.findIndex((t) => t.smartaoeid === controlTokID);
        if (turnIndex > -1) {
          turnOrder.splice(turnIndex, 1);
          Campaign().set('turnorder', JSON.stringify(turnOrder));
        }
        break;
      }
    }
  };

  /**
   * Splits text wherever a run of whitespace is followed by a flag such as `--`, dropping the whitespace and the flag.
   * The same as `text.split(/\s+--/)`, without the regex's backtracking on long runs of spaces.
   *
   * @param {string} text - Text to split.
   * @param {string} flag - Flag that starts each new part, e.g. '--' or '--args'.
   * @returns {string[]} The parts, the first being any text before the first flag.
   */
  const splitBeforeFlag = function (text, flag) {
    const parts = [];
    let start = 0;
    let at = text.indexOf(flag);
    while (at !== -1) {
      let space = at;
      while (space > start && /\s/.test(text[space - 1])) {
        space -= 1;
      }
      if (space < at) {
        parts.push(text.slice(start, space));
        start = at + flag.length;
        at = text.indexOf(flag, start);
      } else {
        at = text.indexOf(flag, at + 1);
      }
    }
    parts.push(text.slice(start));
    return parts;
  };

  /**
   * Replaces each `{{…}}` on one line with its contents padded by a space, as `replaceAll(/\{\{(.*?)\}\}/g, ' $1 ')`
   * does, without the regex's backtracking.
   *
   * @param {string} text - Text such as a !smartaoe command.
   * @returns {string} The text with the double braces taken away.
   */
  const unwrapDoubleBraces = function (text) {
    let out = '';
    let pos = 0;
    let open = text.indexOf('{{');
    while (open !== -1) {
      const close = text.indexOf('}}', open + 2);
      if (close === -1) {
        break;
      }
      const newline = text.indexOf('\n', open + 2);
      if (newline !== -1 && newline < close) {
        open = text.indexOf('{{', open + 1);
        continue;
      }
      out += `${text.slice(pos, open)} ${text.slice(open + 2, close)} `;
      pos = close + 2;
      open = text.indexOf('{{', pos);
    }
    return out + text.slice(pos);
  };

  // ————— EVENT HANDLERS —————
  //Move DL path to remain under source token

  /**
   * 'change:graphic' handler. When a token linked to an AoE is moved, optionally snaps it to a grid intersection,
   * plays the move sound and redraws the linked AoE(s) via updateMapWithAoE. Ignores changes that do not alter
   * left/top.
   *
   * @param {object} obj - Roll20 graphic (token) after the change.
   * @param {object} prev - Previous attribute values of the graphic (plain object).
   * @returns {Promise<void>}
   */
  async function smartAoE_handleTokenChange(obj, prev) {
    let whisperString;
    //find all paths linked to token, returns an array of aoeLinks objects or undefined
    //aoeLinks object looks like {links:[{aoeType, originTokID, controlTokID, pathIDs[], pageID}], indices:[]}

    //only trigger when token is moved
    if (obj.get('left') === prev.left && obj.get('top') === prev.top) {
      return;
    }

    const tokID = obj.get('id');
    const aoeLinks = getAoELinks(tokID);

    //potentially force the AoEControlToken to snap to grid intersection for floating AoE squares
    let tempLinks = [];
    if (aoeLinks) {
      tempLinks = aoeLinks.links.filter((link) => {
        return (
          link.forceIntersection &&
          (link.controlTokID === tokID || (link.originTokID === tokID && obj.get('name') === 'AoEControlToken'))
        );
      });
    }

    if (tempLinks.length > 0) {
      snapToIntersection(obj);
    }

    if (aoeLinks && obj) {
      //optional sound fx during move
      const trackName = aoeLinks.links[0].moveSound;
      if (trackName !== '') {
        whisperString = aoeLinks.links[0].whisperString || '';
        playJukeboxTrack(trackName, whisperString);
      }
      updateMapWithAoE(aoeLinks);
    }
  }

  /**
   * Tears down every AoE linked to a token: removes any turn-tracker entry for it, deletes the linked paths,
   * splices the links out of state, removes associated control tokens (and the second token spawned for walls),
   * and plays the delete sound.
   *
   * @param {object} obj - Roll20 graphic (token) being removed; may be an origin or control token.
   */
  const deleteAoELinksAndControlToks = function (obj) {
    const controlToks = [];
    const tokID = obj['id'];

    //Possibly remove a value from the turn tracker
    modifyTurnTracker('remove', '', '', '', tokID, '');

    const aoeLinks = getAoELinks(obj.get('id'));

    if (aoeLinks) {
      //aoeLinks.indices.forEach((index) => {
      for (let i = aoeLinks.indices.length - 1; i > -1; i--) {
        //delete the linked paths and clear the the associated links arrays from the state object
        const stateLinkIndex = aoeLinks.indices[i];
        deleteLinkedPaths(state[scriptName].links[stateLinkIndex].pathIDs);

        //If deleted token is a source token, remove all control tokens associated with that source token
        if (tokID === aoeLinks.links[i].originTokID && tokID !== aoeLinks.links[i].controlTokID) {
          controlToks.push(aoeLinks.links[i].controlTokID);
        }

        //for walls (for which we spawned *two* controlToks), delete the "origin tok" also
        if (aoeLinks.links[i].aoeType.match(/wall/i)) {
          controlToks.push(aoeLinks.links[i].originTokID);
        }

        state[scriptName].links.splice(stateLinkIndex, 1);
      }
      controlToks.forEach((id) => {
        removeToken(id);
      });
      const trackName = aoeLinks.links[0].deleteSound;
      if (trackName !== '') {
        const whisperString = aoeLinks.links[0].whisperString || '';
        playJukeboxTrack(trackName, whisperString);
      }
    }
  };

  /**
   * 'destroy:graphic' handler. Cleans up any AoE links, paths and control tokens tied to the deleted token.
   *
   * @param {object} obj - Roll20 graphic (token) that was destroyed.
   */
  const smartAoE_handleRemoveToken = function (obj) {
    deleteAoELinksAndControlToks(obj);
  };

  // ————— SPELL TEMPLATES —————
  // Ready-made AoE shapes for common area spells and attacks from the D&D 5e Player's Handbooks (2014 and 2024) and
  // Tasha's Cauldron of Everything. Only names, shapes and sizes are stored, never rules text: the GM adds the save,
  // damage and markers for their own game with extra --parameters (see the Help handout).

  /**
   * The templates. `size` is in feet: a number, or { 2014, 2024 } when the editions differ. `lasting` marks an area
   * that stays and affects creatures that enter it or start their turn in it (trigger it with Trigger-Target);
   * other templates are removed once triggered. `fx` is a Roll20 effect drawn on each square.
   */
  const SPELL_TEMPLATES = [
    // Cantrips and traits
    { key: 'swordBurst', name: 'Sword Burst', books: ['tce'], shape: 'emanation', size: 5, fx: 'burst-magic' },
    { key: 'wordOfRadiance', name: 'Word of Radiance', books: ['2024'], shape: 'emanation', size: 5, fx: 'burst-holy' },
    {
      key: 'breathCone',
      name: 'Dragonborn Breath Weapon (cone)',
      books: ['2014', '2024'],
      shape: 'cone',
      size: 15,
      fx: 'burn-fire',
    },
    {
      key: 'breathLine',
      name: 'Dragonborn Breath Weapon (line)',
      books: ['2014', '2024'],
      shape: 'line',
      size: 30,
      fx: 'burn-fire',
    },
    // Level 1
    { key: 'burningHands', name: 'Burning Hands', books: ['2014', '2024'], shape: 'cone', size: 15, fx: 'burn-fire' },
    { key: 'colorSpray', name: 'Color Spray', books: ['2014', '2024'], shape: 'cone', size: 15, fx: 'burst-magic' },
    { key: 'thunderwave', name: 'Thunderwave', books: ['2014', '2024'], shape: 'cube', size: 15, fx: 'burst-smoke' },
    { key: 'faerieFire', name: 'Faerie Fire', books: ['2014', '2024'], shape: 'cube', size: 20, fx: 'glow-magic' },
    {
      key: 'entangle',
      name: 'Entangle',
      books: ['2014', '2024'],
      shape: 'cube',
      size: 20,
      fx: 'burst-slime',
      lasting: true,
    },
    {
      key: 'grease',
      name: 'Grease',
      books: ['2014', '2024'],
      shape: 'cube',
      size: 10,
      fx: 'burst-slime',
      lasting: true,
    },
    {
      key: 'fogCloud',
      name: 'Fog Cloud',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-smoke',
      lasting: true,
    },
    {
      key: 'sleep',
      name: 'Sleep',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: { 2014: 20, 2024: 5 },
      fx: 'glow-charm',
    },
    {
      key: 'armsOfHadar',
      name: 'Arms of Hadar',
      books: ['2014', '2024'],
      shape: 'emanation',
      size: 10,
      fx: 'burst-death',
    },
    // Level 2
    { key: 'shatter', name: 'Shatter', books: ['2014', '2024'], shape: 'sphere', size: 10, fx: 'explode-magic' },
    {
      key: 'darkness',
      name: 'Darkness',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 15,
      fx: 'burst-smoke',
      lasting: true,
    },
    {
      key: 'silence',
      name: 'Silence',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'glow-magic',
      lasting: true,
    },
    {
      key: 'spikeGrowth',
      name: 'Spike Growth',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-blood',
      lasting: true,
    },
    { key: 'web', name: 'Web', books: ['2014', '2024'], shape: 'cube', size: 20, fx: 'burst-smoke', lasting: true },
    {
      key: 'cloudOfDaggers',
      name: 'Cloud of Daggers',
      books: ['2014', '2024'],
      shape: 'cube',
      size: 5,
      fx: 'burst-blood',
      lasting: true,
    },
    {
      key: 'moonbeam',
      name: 'Moonbeam',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 5,
      fx: 'glow-holy',
      lasting: true,
    },
    {
      key: 'gustOfWind',
      name: 'Gust of Wind',
      books: ['2014', '2024'],
      shape: 'wideLine',
      size: 60,
      width: 10,
      fx: 'burst-smoke',
      lasting: true,
    },
    {
      key: 'calmEmotions',
      name: 'Calm Emotions',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'glow-charm',
    },
    { key: 'dragonsBreath', name: "Dragon's Breath", books: ['2024'], shape: 'cone', size: 15, fx: 'burn-fire' },
    {
      key: 'causticBrew',
      name: "Tasha's Caustic Brew",
      books: ['tce'],
      shape: 'line',
      size: 30,
      fx: 'burn-acid',
    },
    // Level 3
    { key: 'fireball', name: 'Fireball', books: ['2014', '2024'], shape: 'sphere', size: 20, fx: 'burst-fire' },
    {
      key: 'lightningBolt',
      name: 'Lightning Bolt',
      books: ['2014', '2024'],
      shape: 'line',
      size: 100,
      fx: 'burn-holy',
    },
    {
      key: 'hypnoticPattern',
      name: 'Hypnotic Pattern',
      books: ['2014', '2024'],
      shape: 'cube',
      size: 30,
      fx: 'glow-charm',
    },
    { key: 'fear', name: 'Fear', books: ['2014', '2024'], shape: 'cone', size: 30, fx: 'burst-death' },
    { key: 'slow', name: 'Slow', books: ['2014', '2024'], shape: 'cube', size: 40, fx: 'glow-magic' },
    {
      key: 'stinkingCloud',
      name: 'Stinking Cloud',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-slime',
      lasting: true,
    },
    {
      key: 'spiritGuardians',
      name: 'Spirit Guardians',
      books: ['2014', '2024'],
      shape: 'emanation',
      size: 15,
      fx: 'glow-holy',
      lasting: true,
    },
    {
      key: 'sleetStorm',
      name: 'Sleet Storm',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 40,
      fx: 'burst-frost',
      lasting: true,
    },
    {
      key: 'hungerOfHadar',
      name: 'Hunger of Hadar',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-death',
      lasting: true,
    },
    {
      key: 'callLightning',
      name: 'Call Lightning',
      books: ['2014'],
      shape: 'sphere',
      size: 5,
      fx: 'burst-holy',
      lasting: true,
    },
    { key: 'conjureBarrage', name: 'Conjure Barrage', books: ['2014'], shape: 'cone', size: 60, fx: 'burst-blood' },
    {
      key: 'spiritShroud',
      name: 'Spirit Shroud',
      books: ['tce'],
      shape: 'emanation',
      size: 10,
      fx: 'glow-death',
      lasting: true,
    },
    {
      key: 'eldritchCannonFlame',
      name: 'Eldritch Cannon: Flamethrower',
      books: ['tce'],
      shape: 'cone',
      size: 15,
      fx: 'burn-fire',
    },
    {
      key: 'eldritchCannonDetonate',
      name: 'Explosive Cannon: Detonate',
      books: ['tce'],
      shape: 'sphere',
      size: 20,
      fx: 'explode-fire',
    },
    // Level 4
    { key: 'iceStorm', name: 'Ice Storm', books: ['2014', '2024'], shape: 'sphere', size: 20, fx: 'burst-frost' },
    {
      key: 'blackTentacles',
      name: "Evard's Black Tentacles",
      books: ['2014', '2024'],
      shape: 'cube',
      size: 20,
      fx: 'burst-death',
      lasting: true,
    },
    { key: 'confusion', name: 'Confusion', books: ['2014', '2024'], shape: 'sphere', size: 10, fx: 'glow-charm' },
    { key: 'vitriolicSphere', name: 'Vitriolic Sphere', books: ['2024'], shape: 'sphere', size: 20, fx: 'burst-acid' },
    { key: 'synapticStatic', name: 'Synaptic Static', books: ['2024'], shape: 'sphere', size: 20, fx: 'explode-magic' },
    // Level 5
    {
      key: 'cloudkill',
      name: 'Cloudkill',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-slime',
      lasting: true,
    },
    { key: 'coneOfCold', name: 'Cone of Cold', books: ['2014', '2024'], shape: 'cone', size: 60, fx: 'burn-frost' },
    {
      key: 'insectPlague',
      name: 'Insect Plague',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-blood',
      lasting: true,
    },
    {
      key: 'flameStrike',
      name: 'Flame Strike',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 10,
      fx: 'explode-fire',
    },
    {
      key: 'massCureWounds',
      name: 'Mass Cure Wounds',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 30,
      fx: 'glow-holy',
    },
    {
      key: 'destructiveWave',
      name: 'Destructive Wave',
      books: ['2014', '2024'],
      shape: 'emanation',
      size: 30,
      fx: 'nova-holy',
    },
    { key: 'conjureVolley', name: 'Conjure Volley', books: ['2014'], shape: 'sphere', size: 40, fx: 'burst-blood' },
    {
      key: 'jallarzisStorm',
      name: "Jallarzi's Storm of Radiance",
      books: ['2024'],
      shape: 'sphere',
      size: 10,
      fx: 'glow-holy',
      lasting: true,
    },
    {
      key: 'yolandesPresence',
      name: "Yolande's Regal Presence",
      books: ['2024'],
      shape: 'emanation',
      size: 10,
      fx: 'glow-charm',
      lasting: true,
    },
    // Level 6 and higher
    {
      key: 'circleOfDeath',
      name: 'Circle of Death',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 60,
      fx: 'burst-death',
    },
    { key: 'sunbeam', name: 'Sunbeam', books: ['2014', '2024'], shape: 'line', size: 60, fx: 'burn-holy' },
    {
      key: 'prismaticSpray',
      name: 'Prismatic Spray',
      books: ['2014', '2024'],
      shape: 'cone',
      size: 60,
      fx: 'burst-magic',
    },
    {
      key: 'incendiaryCloud',
      name: 'Incendiary Cloud',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 20,
      fx: 'burst-fire',
      lasting: true,
    },
    { key: 'sunburst', name: 'Sunburst', books: ['2014', '2024'], shape: 'sphere', size: 60, fx: 'nova-holy' },
    {
      key: 'earthquake',
      name: 'Earthquake',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 100,
      fx: 'burst-smoke',
      lasting: true,
    },
    {
      key: 'meteorSwarm',
      name: 'Meteor Swarm',
      books: ['2014', '2024'],
      shape: 'sphere',
      size: 40,
      fx: 'explode-fire',
    },
  ];

  /**
   * Finds a template by its key (case-insensitive), or by its name with spaces and punctuation ignored.
   *
   * @param {string} text - Key or name.
   * @returns {object|undefined} The template.
   */
  const findSpellTemplate = function (text) {
    const plain = (s) =>
      String(s ?? '')
        .toLowerCase()
        .replaceAll(/[^a-z0-9]/g, '');
    const wanted = plain(text);
    if (!wanted) return undefined;
    return SPELL_TEMPLATES.find((s) => plain(s.key) === wanted || plain(s.name) === wanted);
  };

  /**
   * The templates a rules edition offers: those in its Player's Handbook, plus Tasha's.
   *
   * @param {string} rules - '2014' or '2024'.
   * @returns {object[]} Templates, in list order.
   */
  const spellsForRules = (rules) => SPELL_TEMPLATES.filter((s) => s.books.includes(rules) || s.books.includes('tce'));

  /**
   * A template's size in feet under a rules edition.
   *
   * @param {object} spell - Template.
   * @param {string} rules - '2014' or '2024'.
   * @returns {number} Size in feet.
   */
  const spellSize = (spell, rules) =>
    typeof spell.size === 'number' ? spell.size : (spell.size[rules] ?? spell.size['2024']);

  /**
   * The grid rule for a shape: 2024 rules count a square that is at least half covered; the 2014 DMG gives that rule
   * for circular areas only, so other 2014 shapes keep SmartAoE's default.
   *
   * @param {string} shape - Template shape.
   * @param {string} rules - '2014' or '2024'.
   * @returns {string[]} `--minGridArea` lines (none for the default).
   */
  const gridRuleLines = function (shape, rules) {
    const round = shape === 'sphere' || shape === 'emanation';
    return rules === '2024' || round ? ['--minGridArea|0.5'] : [];
  };

  /** The `!smartaoe` lines that draw each shape, before the grid rule and effect. */
  const SHAPE_LINES = {
    sphere: (size) => ['--aoeType|circle, float', `--radius|${size}ft`],
    cube: (size) => ['--aoeType|square, float', `--radius|${size / 2}ft`],
    cone: (size) => ['--aoeType|5econe', `--radius|${size}ft`, '--origin|nearest, face'],
    line: (size) => ['--aoeType|line', `--radius|${size}ft`],
    wideLine: (size, spell) => ['--aoeType|wall', `--width|${spell.width}ft`],
    emanation: (size) => [
      '--aoeType|circle, float',
      '--controlTokName|self',
      `--radius|${size}ft`,
      '--forceIntersection|0',
    ],
  };

  /**
   * Builds the `!smartaoe` parameter lines for a template: shape, size, grid rule, effect, card title, and
   * `--instant` for an area that does not last.
   *
   * @param {object} spell - Template.
   * @param {string} rules - '2014' or '2024'.
   * @returns {string[]} Parameter lines such as '--radius|20ft'.
   */
  const spellParameterLines = function (spell, rules) {
    const size = spellSize(spell, rules);
    return [
      ...SHAPE_LINES[spell.shape](size, spell),
      ...gridRuleLines(spell.shape, rules),
      `--fx|${spell.fx}`,
      `--title|${spell.name}`,
      ...(spell.lasting ? [] : ['--instant|true']),
    ];
  };

  /**
   * Builds the full `!smartaoe {{ … }}` command for a template, with the GM's extra parameters after it (later
   * parameters win, so an extra --radius or --fx replaces the template's).
   *
   * @param {object} spell - Template.
   * @param {string} rules - '2014' or '2024'.
   * @param {string} [extra=''] - More parameters, such as '--dc|15 --saveFormula|5eDEX'.
   * @returns {string} The command.
   */
  const spellCommand = function (spell, rules, extra = '') {
    const lines = spellParameterLines(spell, rules).map((l) => `  ${l}`);
    const more = String(extra).trim();
    return ['!smartaoe {{', ...lines, ...(more ? [`  ${more}`] : []), '}}'].join('\n');
  };

  // ————— HELP HANDOUT —————
  // The GM-only Help & Reference handout, in the house style (reference: GMEyesOnly src/handouts.js and
  // src/journals.js) and the GM's language.

  const HANDOUT_NAME = HANDOUT_HELP_NAME;

  /** Chat commands for the help handout: [command, text key]. Keep in step with COMMAND_HANDLERS and the README. */
  const HANDOUT_COMMANDS = [
    [`${COMMAND} {{ --param|value … }}`, 'create'],
    [`${COMMAND} menu`, 'menu'],
    [`${COMMAND} spells [2014|2024|tce|all|macro]`, 'spells'],
    [`${COMMAND} spell <name> [--param|value …]`, 'spell'],
    [`${COMMAND} set [<setting> <value>]`, 'set'],
    [`${COMMAND} help`, 'help'],
    ['!smarttrigger [controlTokenID]', 'trigger'],
    ['!smartquery <tokenID>', 'query'],
    ['!smartrotateorigin cw|ccw', 'rotate'],
    ['!smartremove', 'remove'],
    ['!smartclearcache', 'clearCache'],
    ['!smarthelp', 'help'],
    ['!smartapply --args|…', 'apply'],
  ];

  /** `!smartaoe` parameters for the help handout, grouped: [group key, [[parameter, text key], …]]. */
  const HANDOUT_PARAMS = [
    [
      'shape',
      [
        ['--aoeType', 'aoeType'],
        ['--radius', 'radius'],
        ['--width', 'width'],
        ['--origin', 'origin'],
        ['--offset', 'offset'],
        ['--forceIntersection', 'forceIntersection'],
        ['--minGridArea / --minTokArea', 'minArea'],
        ['--instant', 'instant'],
        ['--affectsCaster', 'affectsCaster'],
        ['--blockedBy', 'blockedBy'],
        ['--aoeLayer', 'aoeLayer'],
        ['--selectedID / --playerID', 'ids'],
      ],
    ],
    [
      'control',
      [
        ['--controlTokName', 'controlTokName'],
        ['--controlTokSize / --controlTokSide', 'controlTokSize'],
        ['--isDrawing / --tooltip', 'isDrawing'],
        ['--aoeColor / --aoeOutlineColor', 'aoeColor'],
        ['--gridColor / --outlineOnly', 'gridColor'],
        ['--fx', 'fx'],
        ['--spawnSound / --moveSound / --triggerSound / --deleteSound', 'sounds'],
        ['--turnorder', 'turnorder'],
      ],
    ],
    [
      'saves',
      [
        ['--dc / --saveFormula', 'dc'],
        ['--noSave / --ignore', 'noSave'],
        ['--damageFormula1 / --damageFormula2', 'damageFormula'],
        ['--damageType1 / --damageType2', 'damageType'],
        ['--damageSaveRule', 'damageSaveRule'],
        ['--bar / --autoApply', 'bar'],
        ['--resistAttr / --vulnerableAttr / --immunityAttr', 'defences'],
        ['--resistanceRule / --vulnerableRule', 'rules'],
        ['--resource', 'resource'],
        ['--conditionFail / --conditionPass', 'conditions'],
        ['--zeroHPmarker / --removeAtZero', 'zeroHP'],
        ['--casterCondition', 'casterCondition'],
      ],
    ],
    [
      'card',
      [
        ['--title / --leftSub / --rightSub / --desc', 'cardText'],
        ['--hideNames', 'hideNames'],
        ['--whisperAll / --whisperResults', 'whisper'],
        ['--chatAvatarsEnabled', 'chatAvatars'],
        ['--titleCardBackground …', 'styling'],
      ],
    ],
  ];

  /** Example macros for the help handout: [title key, macro text]. */
  const HANDOUT_EXAMPLES = [
    ['cube', '!smartaoe {{\n  --aoeType|square, float\n  --radius|10ft\n}}'],
    ['cone', '!smartaoe {{\n  --aoeType|5econe\n  --radius|30ft\n  --minGridArea|0.25\n  --origin|nearest, face\n}}'],
    [
      'fireball',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|20ft\n  --dc|@{selected|spell_save_dc}\n  --saveFormula|5eDEX\n  --damageFormula1|[[8d6]]\n  --damageType1|fire\n  --zeroHPmarker|dead\n  --fx|burst-fire\n}}',
    ],
    [
      'healing',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|15ft\n  --noSave|true\n  --damageFormula1|-10\n  --autoApply|true\n}}',
    ],
  ];

  /**
   * Inline styles for the help handout (house layout: dark slate with light text, so it reads the same in Roll20's
   * light and dark themes; SmartAoE's orange accent). Roll20 strips <style> blocks, so every element sets its own.
   */
  const HANDOUT_STYLE = {
    outer: `background:${COLOR_CARD_BG_BOTTOM};color:${COLOR_TEXT};padding:14px 18px;border:1px solid ${COLOR_BORDER};border-radius:6px;font-family:Arial,sans-serif;font-size:13px;line-height:1.5;`,
    header: `background:${COLOR_HEADER_BG};padding:12px;border-radius:4px;text-align:center;border-bottom:3px solid ${COLOR_ACCENT};margin-bottom:12px;`,
    h1: `color:${COLOR_HEADER_TEXT};margin:0;font-size:1.8em;letter-spacing:0.05em;`,
    subtitle: `color:${COLOR_MUTED};margin:4px 0 0 0;font-size:0.9em;`,
    h2: `color:${COLOR_ACCENT};border-bottom:1px solid ${COLOR_BORDER};padding-bottom:3px;margin:18px 0 8px 0;font-size:1.25em;`,
    h3: `color:${COLOR_ACCENT};margin:12px 0 4px 0;font-size:1.05em;`,
    p: `color:${COLOR_TEXT};margin:6px 0;`,
    li: `color:${COLOR_TEXT};margin:3px 0;`,
    table: 'width:100%;border-collapse:collapse;margin:6px 0;font-size:0.92em;',
    th: `background:${COLOR_HEADER_BG};color:${COLOR_HEADER_TEXT};padding:5px 8px;text-align:left;border:1px solid ${COLOR_BORDER};`,
    td: `padding:5px 8px;border:1px solid ${COLOR_BORDER};vertical-align:top;color:${COLOR_TEXT};`,
    code: 'font-family:monospace;color:#ffd58a;',
    pre: `font-family:monospace;color:#ffd58a;background:${COLOR_HEADER_BG};border:1px solid ${COLOR_BORDER};padding:6px;white-space:pre-wrap;margin:4px 0 10px 0;`,
    link: `color:${COLOR_ACCENT};`,
    footer: `color:${COLOR_MUTED};font-size:0.85em;text-align:center;margin-top:16px;border-top:1px solid ${COLOR_BORDER};padding-top:8px;`,
    btn: `background:${COLOR_BUTTON_BG};color:${COLOR_BUTTON_TEXT};padding:3px 9px;border-radius:3px;text-decoration:none;font-size:0.9em;display:inline-block;margin:2px 3px;font-weight:bold;`,
    btnDark: `background:${COLOR_BUTTON_ALT_BG};color:${COLOR_TEXT};border:1px solid ${COLOR_BUTTON_ALT_BORDER};padding:3px 9px;border-radius:3px;text-decoration:none;font-size:0.9em;display:inline-block;margin:2px 3px;`,
  };

  /**
   * Escapes text for handout HTML, including the characters Roll20 reads as attribute, ability and query syntax.
   *
   * @param {*} text - Value to escape.
   * @returns {string} HTML-safe text.
   */
  const escapeHandoutHtml = function (text) {
    return String(text ?? '').replaceAll(
      /[&<>"'{}|@]/g,
      (ch) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
          '{': '&#123;',
          '}': '&#125;',
          '|': '&#124;',
          '@': '&#64;',
        })[ch],
    );
  };

  /**
   * Builds a handout table.
   *
   * @param {string[]}   headings - Column headings (plain text).
   * @param {string[][]} rows     - Cell HTML per row.
   * @returns {string} Table HTML.
   */
  const handoutTable = function (headings, rows) {
    const S = HANDOUT_STYLE;
    const head = headings.map((h) => `<th style="${S.th}">${escapeHandoutHtml(h)}</th>`).join('');
    const cell = (c) => `<td style="${S.td}">${c}</td>`;
    const body = rows.map((cells) => `<tr>${cells.map(cell).join('')}</tr>`).join('');
    return `<table style="${S.table}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
  };

  /**
   * Wraps text as inline code in the handout.
   *
   * @param {string} text - Plain text.
   * @returns {string} HTML.
   */
  const handoutCode = function (text) {
    return `<span style="${HANDOUT_STYLE.code}">${escapeHandoutHtml(text)}</span>`;
  };

  /**
   * Escapes text for the handout, showing the parts in `backticks` as inline code that doesn't break across lines
   * and **bold** as bold.
   *
   * @param {string} text - Plain text with optional `code` spans.
   * @returns {string} HTML.
   */
  const handoutText = function (text) {
    return String(text ?? '')
      .split('`')
      .map((part, i) =>
        i % 2 === 1
          ? `<span style="${HANDOUT_STYLE.code}white-space:nowrap;">${escapeHandoutHtml(part)}</span>`
          : escapeHandoutHtml(part).replaceAll(/\*\*([^*]+)\*\*/g, '<b>$1</b>'),
      )
      .join('');
  };

  /**
   * Builds the handout's header: the title and a line of small print. The Mod's icon is the handout's journal avatar,
   * which Roll20 shows above the notes and in the Journal list, so the header does not repeat it.
   *
   * @param {string} title - Title text.
   * @param {string} subtitle - Small print.
   * @returns {string} HTML.
   */
  const handoutHeader = function (title, subtitle) {
    const S = HANDOUT_STYLE;
    return `<div style="${S.header}"><h1 style="${S.h1}">${escapeHandoutHtml(title)}</h1><p style="${S.subtitle}">${escapeHandoutHtml(subtitle)}</p></div>`;
  };

  /**
   * Builds a flag image for a locale (Roll20 on Windows shows emoji flags as letter pairs).
   *
   * @param {object} locale - Locale metadata.
   * @returns {string} HTML.
   */
  const buildLocaleFlag = function (locale) {
    const codepoints = Array.from(String(locale.flag || '').trim())
      .map((c) => c.codePointAt(0).toString(16))
      .join('-');
    if (!codepoints) return '';
    const label = escapeHandoutHtml(locale.flagLabel || locale.name);
    return `<img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${codepoints}.svg" alt="${label}" title="${label}" style="width:1.1em;height:1.1em;vertical-align:-0.15em;margin-right:4px;" />`;
  };

  /**
   * Builds the first cell of a Languages table row: the flag and code as a button that switches the Mod to that
   * language. The language in use is a primary button; the others are secondary ones.
   *
   * @param {object} locale - Locale metadata.
   * @param {string} current - Locale code in use.
   * @returns {string} HTML anchor.
   */
  const buildLocaleButton = function (locale, current) {
    const style = locale.code === current ? HANDOUT_STYLE.btn : HANDOUT_STYLE.btnDark;
    const command = `${COMMAND} set language ${locale.code}`;
    return `<a href="${escapeHandoutHtml(command)}" style="${style}white-space:nowrap;">${buildLocaleFlag(locale)}${escapeHandoutHtml(locale.code)}</a>`;
  };

  /**
   * A spell template's shape in words, such as "20-ft radius".
   *
   * @param {object} spell - Template.
   * @param {string} rules - '2014' or '2024'.
   * @param {string} lang - Locale.
   * @returns {string} Text.
   */
  const spellShapeText = (spell, rules, lang) =>
    t(`spells.shapes.${spell.shape}`, lang, { size: spellSize(spell, rules), width: spell.width ?? '' });

  /**
   * Builds the spell templates section: how to use them, the command one template makes, and a table of every
   * template.
   *
   * @param {string} lang - Locale.
   * @param {string} rules - The spellRules setting.
   * @returns {string} HTML.
   */
  const buildSpellsSection = function (lang, rules) {
    const S = HANDOUT_STYLE;
    const usage = (tRaw('handout.spells.usage', lang) || []).map((x) => `<li style="${S.li}">${handoutText(x)}</li>`);
    const rows = SPELL_TEMPLATES.map((spell) => {
      const sizes = typeof spell.size === 'number' ? '' : ` (2014: ${spell.size['2014']} ft)`;
      return [
        `${escapeHandoutHtml(spell.name)}${spell.lasting ? ' ⟳' : ''}`,
        escapeHandoutHtml(spellShapeText(spell, '2024', lang) + sizes),
        escapeHandoutHtml(spell.books.map((b) => t(`spells.books.${b}`, lang)).join(', ')),
        handoutCode(`${COMMAND} spell ${spell.key}`),
      ];
    });
    return (
      `<p style="${S.p}">${handoutText(t('handout.spells.intro', lang))}</p>` +
      `<ul>${usage.join('')}</ul>` +
      `<pre style="${S.pre}">${escapeHandoutHtml(spellCommand(findSpellTemplate('fireball'), rules))}</pre>` +
      handoutTable(
        ['colSpell', 'colShape', 'colBooks', 'colCommand'].map((k) => t(`handout.spells.${k}`, lang)),
        rows,
      )
    );
  };

  /**
   * Generates the help handout HTML.
   *
   * @param {string} [locale] - Locale code (default: the language setting).
   * @returns {string} Handout notes HTML.
   */
  const buildHandoutHtml = function (locale = getConfig().language) {
    const lang = getLocale(locale);
    const S = HANDOUT_STYLE;
    const tx = (key, vars) => t(`handout.${key}`, lang, vars);
    const p = (key) => `<p style="${S.p}">${handoutText(tx(key))}</p>`;
    const list = (key, tag = 'ul') =>
      `<${tag}>${(tRaw(`handout.${key}`, lang) || []).map((x) => `<li style="${S.li}">${handoutText(x)}</li>`).join('')}</${tag}>`;
    const section = (key, body) => `<h2 style="${S.h2}">${escapeHandoutHtml(tx(`${key}.heading`))}</h2>${body}`;
    const pairs = (key) => tRaw(`handout.${key}`, lang) || [];

    const commands = handoutTable(
      [tx('commands.colCommand'), tx('commands.colDesc')],
      HANDOUT_COMMANDS.map(([cmd, key]) => [handoutCode(cmd), handoutText(tx(`commands.${key}`))]),
    );
    const params =
      p('params.intro') +
      HANDOUT_PARAMS.map(
        ([group, rows]) =>
          `<h3 style="${S.h3}">${escapeHandoutHtml(tx(`params.groups.${group}`))}</h3>` +
          handoutTable(
            [tx('params.colParameter'), tx('params.colValues'), tx('params.colDefault')],
            rows.map(([name, key]) => [
              handoutCode(name),
              escapeHandoutHtml(tx(`params.rows.${key}.values`)),
              escapeHandoutHtml(tx(`params.rows.${key}.def`)),
            ]),
          ),
      ).join('');
    const examples = HANDOUT_EXAMPLES.map(
      ([key, macro]) =>
        `<h3 style="${S.h3}">${escapeHandoutHtml(tx(`examples.${key}`))}</h3><pre style="${S.pre}">${escapeHandoutHtml(macro)}</pre>`,
    ).join('');
    const grid =
      p('grid.intro') +
      handoutTable(
        [tx('grid.colRules'), tx('grid.colSettings')],
        pairs('grid.rows').map(([rules, settings]) => [handoutText(rules), handoutText(settings)]),
      ) +
      p('grid.ruling') +
      p('grid.size') +
      p('grid.note');
    const tips = `<ul>${pairs('tips.rows')
      .map(([title, text]) => `<li style="${S.li}"><b>${escapeHandoutHtml(title)}:</b> ${handoutText(text)}</li>`)
      .join('')}</ul>`;
    const settings =
      p('settings.intro') +
      handoutTable(
        [tx('settings.colKey'), tx('settings.colName'), tx('settings.colDesc')],
        SETTINGS.map(([key]) => [
          handoutCode(key),
          escapeHandoutHtml(t(`settings.${key}.label`, lang)),
          escapeHandoutHtml(t(`settings.${key}.desc`, lang)),
        ]),
      );
    const languages =
      `<p style="${S.p}">${handoutText(tx('languages.body'))} ${handoutText(tx('languages.switch'))}</p>` +
      handoutTable(
        [tx('languages.colCode'), tx('languages.colName'), tx('languages.colNative')],
        LOCALE_DEFINITIONS.map((l) => [
          buildLocaleButton(l, lang),
          escapeHandoutHtml(l.name),
          escapeHandoutHtml(l.nativeName || l.name),
        ]),
      );
    const { original, maintainer } = AUTHOR_LINKS;
    const credits =
      `<p style="${S.p}">${escapeHandoutHtml(tx('credits.original'))} <a href="${original.profile}" style="${S.link}">${escapeHandoutHtml(original.name)}</a></p>` +
      `<p style="${S.p}">${escapeHandoutHtml(tx('credits.maintainer'))} <a href="${maintainer.profile}" style="${S.link}">${maintainer.name}</a> • <a href="${maintainer.github}" style="${S.link}">GitHub</a></p>`;

    return [
      `<div style="${S.outer}${getDirectionStyle(lang)}">`,
      handoutHeader(scriptName, `${tx('versionLabel')} ${version} • ${tx('subtitle')}`),
      section('overview', p('overview.body')),
      section('quickStart', list('quickStart.steps', 'ol')),
      section('spells', buildSpellsSection(lang, getConfig().spellRules)),
      section('commands', commands),
      section('params', params),
      section('examples', examples),
      section('grid', grid),
      section('integration', p('integration.body')),
      section('tips', tips),
      section('settings', settings),
      section('languages', languages),
      section('credits', credits),
      `<div style="${S.footer}">${scriptName} ${version} • ${escapeHandoutHtml(tx('footer'))}</div>`,
      '</div>',
    ].join('');
  };

  /**
   * Creates the GM-only help handout, or rewrites its notes when it already exists. It keeps the Mod's icon as its
   * journal avatar. Extra handouts with the same name are left alone (only the first is updated).
   *
   * @returns {object|undefined} The Roll20 handout, or undefined if it could not be written.
   */
  const installHandout = function () {
    try {
      const handout =
        findObjs({ _type: 'handout', name: HANDOUT_NAME })[0] ||
        createObj('handout', {
          name: HANDOUT_NAME,
          inplayerjournals: '',
          controlledby: '',
          ...(HANDOUT_ICON ? { avatar: HANDOUT_ICON } : {}),
        });
      if (!handout) return undefined;
      handout.set({ inplayerjournals: '', controlledby: '' });
      if (HANDOUT_ICON && !String(handout.get('avatar') || '').includes(HANDOUT_ICON_PATH)) {
        handout.set('avatar', HANDOUT_ICON);
      }
      handout.set('notes', buildHandoutHtml());
      return handout;
    } catch (err) {
      log(`${scriptName}: could not update the help handout: ${err?.message || err}`);
      return undefined;
    }
  };

  /**
   * Identifies who sent a chat command, for whispering replies back to them.
   *
   * @param {object} msg - Roll20 chat message.
   * @param {string} [fallback=''] - Whisper prefix to use when the player can't be found (e.g. '/w gm').
   * @returns {{who:(string|undefined), whisperString:string}} The player's display name and '/w "name"' prefix.
   */
  const getCaller = function (msg, fallback = '') {
    const player = getObj('player', msg.playerid);
    const who = player ? player.get('_displayname') : undefined;
    return { who, whisperString: who === undefined ? fallback : `/w "${who}"` };
  };

  // ————— CHAT COMMANDS —————
  //Finds the token to trigger from the chat selection. In Jumpgate the AoE squares can sit on top of the
  //control token, so clicking it may select one of the squares instead: map a selected AoE square back to
  //its link's control token. Returns undefined when nothing usable is selected.

  /**
   * Picks the token to trigger from the chat selection. If an AoE grid square (path) is selected instead, as can
   * happen in Jumpgate where squares sit over the control token, it maps the path back to its link's control token.
   *
   * @param {object[]} selected - msg.selected entries ({_type, _id}).
   * @returns {object|undefined} Roll20 graphic to trigger, or undefined if nothing usable is selected.
   */
  const findTriggerToken = function (selected) {
    if (!selected || selected.length === 0) {
      return undefined;
    }
    for (const sel of selected) {
      if (sel._type === 'graphic') {
        const g = getObj('graphic', sel._id);
        if (g) {
          return g;
        }
      } else if (sel._type === 'path') {
        const link = state[scriptName].links.find((l) => (l.pathIDs || []).includes(sel._id));
        if (link) {
          const ctl = getObj('graphic', link.controlTokID);
          if (ctl) {
            return ctl;
          }
        }
      }
    }
    return undefined;
  };

  /**
   * Handles `!smartremove [tokenID]`. Deletes the AoE links, paths and control tokens for the given token, or the
   * first selected token if no ID is passed; whispers an error if neither is available.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleRemoveCommand = async function (msg) {
    let tok;

    const { whisperString } = getCaller(msg);
    let tokID;

    const args = msg.content.split(/\s+/);

    if (args.length > 1) {
      tokID = args[1];
    } else if (msg.selected) {
      tokID = msg.selected[0]._id;
    } else {
      sayError(whisperString, tr('errors.selectToken'));
      return;
    }

    tok = getObj('graphic', tokID);
    if (!tok) {
      sayError(whisperString, tr('errors.noToken', { id: tokID }));
      return;
    }
    deleteAoELinksAndControlToks(tok);
  };

  /**
   * Handles `!smartquery [targetTokenID]`. Finds every AoE that covers the target token (or the first selected
   * token) and sends `!smarttrigger controlTokenID targetTokenID` for each one, so the target alone is resolved.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleQueryCommand = async function (msg) {
    const { whisperString } = getCaller(msg);
    let targetTok;
    let targetTokID;

    const args = msg.content.split(/\s+/);

    if (args.length > 1) {
      targetTokID = args[1];
    } else if (msg.selected && msg.selected.length > 0) {
      targetTokID = msg.selected[0]._id;
    } else {
      sayError(whisperString, tr('errors.selectToken'));
      return;
    }
    targetTok = getObj('graphic', targetTokID);

    if (targetTok) {
      const aoeLinks = getAoELinks(targetTokID, true);

      if (aoeLinks) {
        aoeLinks.links.forEach((link) => {
          sendChat('', `!smarttrigger ${link.controlTokID} ${targetTok.get('_id')}`);
        });
      }
    } else {
      sayError(whisperString, tr('errors.noToken', { id: targetTokID }));
    }
  };

  /**
   * Handles the chat-card button command `!smartapply
   * --args|tokenID|"name"|bars|damage|marker|zeroHPmarker|removeAtZero|gmWhisper|whisperString`.
   * Restores %apostrophe%/%backtick% escapes and %% as ::, applies the damage via applyDamage, adds the condition
   * marker, and reports the result in chat (GM whisper if gmWhisper is true). "n/a" means no marker; damage is
   * "/"-separated.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleApplyCommand = async function (msg) {
    //Before parsing, Un-replace any temporary special character replacements made when the button event text was created
    let args = splitBeforeFlag(msg.content.replaceAll('%apostrophe%', "'").replaceAll('%backtick%', '`'), '--args');
    if (args.length > 1) {
      args = args[1].split(/\|/);
    }
    log(args);
    let damageMsg = '';

    const tokenID = args[1];
    const name = args[2];
    const bar = args[3].split(',').map((b) => b.trim());
    const damageArr = args[4].split('/').map((e) => Number.parseInt(e));
    const marker = args[5].replaceAll('%%', '::').replace('n/a', '') || ''; //not all commands will include status marker(s)
    const zeroHPmarker = args[6].replaceAll('%%', '::').replace('n/a', '') || ''; //not all commands will include seroHPmarker(s)
    const removeAtZero = args[7].includes('true');
    const gmWhisper = args[8].includes('true');
    const whisperString = args[9];

    const token = getObj('graphic', tokenID);
    if (token) {
      damageMsg = applyDamage(tokenID, name, bar, damageArr, zeroHPmarker, removeAtZero);

      sayLine(gmWhisper ? '/w gm' : whisperString, damageMsg);

      if (marker) {
        addStatusMarkers(tokenID, marker);
      }
    } else {
      sayError(whisperString, tr('errors.noTokenMaybeDeleted', { id: tokenID }));
    }
  };

  /**
   * Handles `!smartpinggm tokenID` and `!smartpingall tokenID`. Pings the token's location and moves the view there,
   * for all players (pingall) or only the caller (pinggm).
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handlePingCommand = async function (msg) {
    const { whisperString } = getCaller(msg);

    const args = msg.content.split(/\s+/);
    //the chat card buttons pass the token id; typed by hand, the selected token is pinged
    const tokenID = args[1] || msg.selected?.[0]?._id;
    if (tokenID === undefined) {
      sayError(whisperString, tr('errors.selectTokenToPing'));
      return;
    }

    const token = getObj('graphic', tokenID);
    if (token) {
      const page = getObj('page', token.get('_pageid'));
      if (msg.content.includes('smartpingall')) {
        sendPing(token.get('left'), token.get('top'), page.get('_id'), msg.playerid, true);
      } else {
        sendPing(token.get('left'), token.get('top'), page.get('_id'), msg.playerid, true, msg.playerid);
      }
    } else {
      sayError(whisperString, tr('errors.noTokenMaybeDeleted', { id: tokenID }));
    }
  };

  /**
   * Handles `!smartrotateorigin cw|ccw` with a token selected. Moves each linked non-floating AoE (or wall) to the
   * next or previous candidate origin point and redraws it. "ccw" rotates counter-clockwise; anything else rotates
   * clockwise.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleRotateOriginCommand = async function (msg) {
    const { whisperString } = getCaller(msg);
    const cmd = msg.content.split(/\s+/);
    if (cmd.length <= 1) {
      return;
    }
    const tok = msg.selected?.[0] ? getObj('graphic', msg.selected[0]._id) : undefined;
    if (!tok) {
      sayError(whisperString, tr('errors.selectTokenToRotate'));
      return;
    }
    //"ccw" rotates the originPt counter-clockwise; anything else clockwise
    const direction = /ccw/i.exec(cmd[1]) ? -1 : 1;
    const aoeLinks = getAoELinks(tok.get('id'));
    if (!aoeLinks) {
      return;
    }
    //for each link associated with selected token (could be originTok or controlTok)
    aoeLinks.links.forEach((link, a) => {
      //if floating AoE, rotating the origin point has no meaning (unless it is a wall, lol)
      if (link.aoeFloat !== false && !/wall/i.exec(link.aoeType)) {
        return;
      }
      //find new index (recycle through array of potential originPts)
      const count = link.originPts.length;
      link.originIndex = (((link.originIndex + direction) % count) + count) % count;

      const oTok = getObj('graphic', link.originTokID);
      if (!oTok) return; //the caster token was deleted
      const offsetX = link.originPts[link.originIndex].x - oTok.get('left');
      const offsetY = link.originPts[link.originIndex].y - oTok.get('top');
      //Re-draw this AoE only (it used to redraw every linked AoE with this one's offsets)
      updateMapWithAoE({ links: [link], indices: [aoeLinks.indices[a]] }, false, offsetX, offsetY);
    });
  };

  // ————— SAVES & INLINE ROLLS —————

  const saveList = {
    '5estr': {
      name: 'STR Save',
      formula:
        '[[d20 + ([[d0 + @{strength_save_bonus}@{pbd_safe}]]*(1-@{npc})) [PC] + (@{npc_str_save}*@{npc}) [NPC]]]',
    },
    '5edex': {
      name: 'DEX Save',
      formula:
        '[[d20 + ([[d0 + @{dexterity_save_bonus}@{pbd_safe}]]*(1-@{npc})) [PC] + (@{npc_dex_save}*@{npc}) [NPC]]]',
    },
    '5econ': {
      name: 'CON Save',
      formula:
        '[[d20 + ([[d0 + @{constitution_save_bonus}@{pbd_safe}]]*(1-@{npc})) [PC] + (@{npc_con_save}*@{npc}) [NPC]]]',
    },
    '5eint': {
      name: 'INT Save',
      formula:
        '[[d20 + ([[d0 + @{intelligence_save_bonus}@{pbd_safe}]]*(1-@{npc})) [PC] + (@{npc_int_save}*@{npc}) [NPC]]]',
    },
    '5ewis': {
      name: 'WIS Save',
      formula: '[[d20 + ([[d0 + @{wisdom_save_bonus}@{pbd_safe}]]*(1-@{npc})) [PC] + (@{npc_wis_save}*@{npc}) [NPC]]]',
    },
    '5echa': {
      name: 'CHA Save',
      formula:
        '[[d20 + ([[d0 + @{charisma_save_bonus}@{pbd_safe}]]*(1-@{npc})) [PC] + (@{npc_cha_save}*@{npc}) [NPC]]]',
    },
    pf1fort: {
      name: 'FORT Save',
      formula: '[[1d20+@{fortitude}[MOD]+(@{saves_condition})[CONDITION]+@{rollmod_save}[QUERY]]]',
    },
    pf1ref: {
      name: 'REF Save',
      formula: '[[1d20+@{reflex}[MOD]+(@{saves_condition})[CONDITION]+@{rollmod_save}[QUERY]]]',
    },
    pf1will: {
      name: 'WILL Save',
      formula: '[[1d20+@{will}[MOD]+(@{saves_condition})[CONDITION]+@{rollmod_save}[QUERY]]]',
    },
    pf2fort: {
      name: 'FORT Save',
      formula:
        '[[1d20cs20cf1 + [@{saving_throws_fortitude_proficiency_display}] (@{saving_throws_fortitude})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]',
    },
    pf2ref: {
      name: 'REF Save',
      formula:
        '[[1d20cs20cf1 + [@{saving_throws_reflex_proficiency_display}] (@{saving_throws_reflex})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]',
    },
    pf2will: {
      name: 'WILL Save',
      formula:
        '[[1d20cs20cf1 + [@{saving_throws_will_proficiency_display}] (@{saving_throws_will})[@{text_modifier}] + (@{query_roll_bonus})[@{text_bonus}]]]',
    },
    pfcfort: {
      name: 'FORT Save',
      formula:
        '[[1d20+@{total-Fort}[tot]+@{Fort-ability-mod}[mod]+@{Fort-trait}[trait]+@{Fort-resist}[res]+@{Fort-misc-mod}[misc]+@{saves-cond}[cond]+@{buff_Fort-total}[buff1]+@{buff_saves-total}[buff2]]]',
    },
    pfcref: {
      name: 'REF Save',
      formula:
        '[[1d20+@{total-Ref}[tot]+@{Ref-ability-mod}[mod]+@{Ref-trait}[trait]+@{Ref-resist}[res]+@{Ref-misc-mod}[misc]+@{saves-cond}[cond]+@{buff_Ref-total}[buff1]+@{buff_saves-total}[buff2]]]',
    },
    pfcwill: {
      name: 'WILL Save',
      formula:
        '[[1d20+@{total-Will}[tot]+@{Will-ability-mod}[mod]+@{Will-trait}[trait]+@{Will-resist}[res]+@{Will-misc-mod}[misc]+@{saves-cond}[cond]+@{buff_Will-total}[buff1]+@{buff_saves-total}[buff2]]]',
    },
    custom: {
      name: '',
      formula: '',
    },
  };
  /**
   * Escapes characters that Roll20 chat would otherwise read as HTML, roll or macro syntax, replacing them with HTML
   * entities.
   *
   * @param {string} str - Text to escape.
   * @param {boolean} [weak] - If true, leave '<' and '>' unescaped.
   * @returns {string} The escaped text.
   */
  const htmlReplace = (str, weak) => {
    const entities = {
      '<': 'lt',
      '>': 'gt',
      "'": '#39',
      '@': '#64',
      '{': '#123',
      '|': '#124',
      '}': '#125',
      '[': '#91',
      '"': 'quot',
      ']': '#93',
      '*': '#42',
      '&': 'amp',
    };
    const regExp = /[<>'"@{|}[*&\]]/g;
    return str.replace(regExp, (c) => '&' + entities[c] + ';');
  };

  /**
   * Renders a rolled expression as a Roll20-style inline-roll span showing the total, with a hover tooltip of the
   * formula and dice. The border colour marks a crit (green), fumble (red) or both (blue).
   *
   * @param {object} roll - Inline roll from msg.inlinerolls (needs expression and results).
   * @param {boolean} hideformula - If true, omit the tooltip so the formula is hidden.
   * @returns {string} HTML <span> for the inline roll.
   */
  const makeInlineroll = (roll, hideformula) => {
    const boundary = (results) => {
      switch (detectCritical(results)) {
        case 'crit':
          return ';border:2px solid #3FB315';
        case 'mixed':
          return ';border:2px solid #4A57ED';
        case 'fumble':
          return ';border:2px solid #B31515';
        default:
          return '';
      }
    };
    const background = 'background-color: #FEF68E';
    return (
      '<span ' +
      `class="showtip tipsy" title="Rolling ${htmlReplace(roll.expression)} = ${rollToText(roll.results)}" ` +
      `style="display:inline-block;min-width:1em;color:#000000;font-size:1.2em;font-weight:bold;padding:0 3px;vertical-align:middle;${background}; ` +
      `cursor:${'help'}${boundary(roll.results)}">${roll.results.total || '0'}</span>`
    );
  };
  /**
   * Recursively converts a Roll20 roll result tree into tooltip text, wrapping individual dice in crit/fumble styled
   * spans.
   *
   * @param {object} roll - Roll20 roll result node (type 'R' dice, 'M' math, 'V' roll set, 'G' group).
   * @returns {string} Text/HTML describing the roll; '' for unknown node types.
   */
  const rollToText = (roll) => {
    switch (roll.type) {
      case 'R': {
        const c = roll.mods?.customCrit || [
            {
              comp: '==',
              point: roll.sides,
            },
          ],
          f = roll.mods?.customFumble || [
            {
              comp: '==',
              point: 1,
            },
          ],
          styledRolls = roll.results.map((r) => {
            let style = '';
            if (rollIsCrit(r.v, c[0].comp, c[0].point)) {
              style = ' critsuccess';
            } else if (rollIsCrit(r.v, f[0].comp, f[0].point)) {
              style = ' critfail';
            }
            return `<span class='basicdiceroll${style}'>${r.v}</span>`;
          });
        return `(${styledRolls.join('+')})`;
      }
      case 'M':
        return roll.expr
          .toString()
          .replaceAll(/([+-])/g, '$1 ')
          .replaceAll('*', '&' + 'ast' + ';');
      case 'V':
        return roll.rolls.map(rollToText).join(' ');
      case 'G':
        return `'(${roll.rolls.map((a) => a.map(rollToText).join(' ')).join(' ')})`;
      default:
        return '';
    }
  };
  /**
   * Recursively checks a Roll20 roll result tree for critical successes and fumbles, honouring custom crit/fumble
   * ranges (cs/cf).
   *
   * @param {object} roll - Roll20 roll result node.
   * @returns {('crit'|'fumble'|'mixed'|false)} 'mixed' if both occur, 'crit' or 'fumble' if only one does, otherwise
   *   false.
   */
  const detectCritical = (roll) => {
    let s = [];
    if (roll.type === 'V') s = (roll.rolls || []).map(detectCritical);
    if (roll.type === 'G') s = (roll.rolls || []).flat(Infinity).map(detectCritical);
    if (roll.type === 'R') {
      const crit = roll.mods?.customCrit || [
        {
          comp: '==',
          point: roll.sides || 0,
        },
      ];
      const fumble = roll.mods?.customFumble || [
        {
          comp: '==',
          point: 1,
        },
      ];
      if (roll.results.some((r) => rollIsCrit(r.v, crit[0].comp, crit[0].point))) s.push('crit');
      if (roll.results.some((r) => rollIsCrit(r.v, fumble[0].comp, fumble[0].point))) s.push('fumble');
    }
    const c = s.includes('crit'),
      f = s.includes('fumble'),
      m = s.includes('mixed') || (c && f);
    if (m) return 'mixed';
    if (c) return 'crit';
    return f ? 'fumble' : false;
  };
  /**
   * Compares one die value against a crit/fumble threshold.
   *
   * @param {number} value - Die result.
   * @param {string} comp - Comparison operator: '==', '<=' or '>='.
   * @param {number} point - Threshold value.
   * @returns {boolean|undefined} Result of the comparison; undefined for an unknown operator.
   */
  const rollIsCrit = (value, comp, point) => {
    switch (comp) {
      case '==':
        return value == point;
      case '<=':
        return value <= point;
      case '>=':
        return value >= point;
    }
  };

  // ————— ROLL PARSING —————
  //returns character object for given name

  /**
   * Looks up a character in the journal by name (case-insensitive). Used to find the character whose default
   * token is spawned as the AoE control token.
   *
   * @param {string} charName - Character name to find.
   * @returns {object|undefined} First matching Roll20 character, or undefined if none.
   */
  const getCharacterFromName = function (charName) {
    const character = findObjs(
      {
        _type: 'character',
        name: charName,
      },
      { caseInsensitive: true },
    )[0];
    return character;
  };

  //libInline HTML-encodes roll expressions (e.g. "*" -> "&#42;", "{" -> "&#123;", "<" -> "&#xFF1C;").
  //Decode them all before re-rolling, otherwise [[2*13d6]] was re-rolled as [[2&#42;13d6]] = 2.
  /**
   * Decodes the HTML entities libInline puts into roll expressions (e.g. &#42; for *) so the expression can be
   * re-rolled correctly; without this [[2*13d6]] would be re-rolled as [[2&#42;13d6]].
   *
   * @param {string} expr - Encoded inline-roll expression (falsy values are treated as an empty string).
   * @returns {string} Decoded expression.
   */
  const codePointText = (whole, code) => (code <= 0x10ffff ? String.fromCodePoint(code) : whole);

  const decodeInlineExpression = function (expr) {
    return String(expr || '')
      .replaceAll(/&#x([0-9a-f]+);/gi, (whole, hex) => codePointText(whole, Number.parseInt(hex, 16)))
      .replaceAll(/&#(\d+);/g, (whole, dec) => codePointText(whole, Number.parseInt(dec, 10)))
      .replaceAll('&lt;', '<')
      .replaceAll('&gt;', '>')
      .replaceAll('&quot;', '"')
      .replaceAll('&amp;', '&')
      .replaceAll('\uFF1C', '<'); //fullwidth <
  };

  /**
   * Replaces each $[[n]] placeholder in a string with that roll's total from libInline data, and collects the
   * roll objects that were used.
   *
   * A placeholder with no roll data means the message lost its inline rolls on the way, which happens when another
   * Mod such as SelectManager's !forselected sends the command on with sendChat. That is thrown as a message for the
   * caller rather than crashing on the missing total.
   *
   * @param {string} [str] - Text containing $[[n]] placeholders (missing when an argument has no "|value").
   * @param {object[]} parsedInlines - Inline roll data from libInline.getRollData.
   * @returns {{text: string, inlines: object[]}} Substituted text and the inline rolls it referenced.
   * @throws {string} When a placeholder has no matching inline roll.
   */
  const substituteInlineRolls = function (str, parsedInlines) {
    let index;
    const inlineArr = [];
    const reg = /\$\[\[\d+\]\]/g;

    str = str === undefined || str === null ? '' : String(str);
    const foundInlines = str.match(reg) || [];

    foundInlines.forEach((inline) => {
      index = inline.replace(/\$\[\[/, '').replace(/\]\]/, '');
      if (parsedInlines[index]?.total === undefined) {
        //Square brackets are sent as entities: sendChat would try to roll a literal [[formula]] and crash the sandbox
        throw new ChatError(tr('errors.inlineRoll', { index: Number(index) + 1 }));
      }
      str = str.replace(inline, parsedInlines[index].total);
      inlineArr.push(parsedInlines[index]);
    });
    return { text: str, inlines: inlineArr };
  };

  /**
   * Parses a !smartaoe chat message into "--cmd|value" arguments, flattening {{ }} wrappers and <br/> line breaks and
   * substituting inline-roll totals. Mutates msg.content as a side effect.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {{cmd: string, params: string, inlines: object[]}[]} One entry per argument; cmd is lower-cased.
   */
  const parseArgs = function (msg) {
    msg.content = unwrapDoubleBraces(msg.content.replaceAll('<br/>\n', ' '));

    const parsedInlines = libInline.getRollData(msg) || [];

    //Check for inline rolls
    let args = splitBeforeFlag(msg.content, '--');
    args.shift();
    args = args.map((arg) => {
      const cmds = arg.split('|');
      const retVals = substituteInlineRolls(cmds[1], parsedInlines);

      return {
        cmd: cmds.shift().toLowerCase().trim(),
        params: retVals.text,
        inlines: retVals.inlines,
      };
    });
    return args;
  };

  /**
   * Turns a value read from a character sheet into text. Beacon sheets can return numbers, booleans (true/false
   * become '1'/'0' so they work in roll formulas) and arrays (joined with commas).
   *
   * @param {*} value - Value from getSheetItem or an attribute's 'current'.
   * @returns {string} The value as text ('' when missing).
   */
  const sheetValueToString = function (value) {
    if (value === null || value === undefined) return '';
    if (typeof value === 'boolean') return value ? '1' : '0';
    if (Array.isArray(value)) return value.map(sheetValueToString).join(',');
    if (typeof value === 'object') return '';
    return String(value);
  };

  /**
   * Reads a character sheet item with getSheetItem, which also sees Beacon (e.g. D&D 2024) computed properties that
   * findObjs and getAttrByName miss. Tries the name as given, then the Beacon custom-attribute form "user.<name>"
   * only if the sheet has no such item: an item that exists but is empty (e.g. an NPC with no resistances) stops
   * there, because Roll20 logs an error to the API console for every missing user.* attribute.
   *
   * @param {string} charID - Roll20 character ID.
   * @param {string} attrName - Attribute or computed property name.
   * @param {string} [type='current'] - 'current' or 'max'.
   * @returns {Promise<{name: string, value: *}|undefined>} The name that matched and its value, or undefined if
   *   getSheetItem is unavailable or nothing matched (or the value is empty).
   */
  const getSheetValue = async function (charID, attrName, type = 'current') {
    if (typeof getSheetItem !== 'function') return undefined;
    for (const name of [attrName, `user.${attrName}`]) {
      let value;
      try {
        value = await getSheetItem(charID, name, type);
      } catch (err) {
        continue; //not found on this sheet; try the next name
      }
      if (value === '') return undefined;
      if (value !== null && value !== undefined) return { name, value };
    }
    return undefined;
  };

  /**
   * Reads one value of a character's attribute: the legacy attribute object if there is one (case-insensitive name),
   * otherwise the sheet item (Beacon sheets). An empty legacy attribute doesn't hide a sheet item: Beacon characters
   * can carry leftover legacy attributes (e.g. from a 2014 sheet or another mod) with the same name.
   *
   * @param {string} charID - Roll20 character ID.
   * @param {string} attrName - Attribute name.
   * @param {string} [type='current'] - 'current' or 'max'.
   * @returns {Promise<{attr: object|undefined, sheetName: string|undefined, raw: string}|undefined>} The legacy
   *   attribute or the sheet item name that matched, and the value as text; undefined if neither exists.
   */
  const readCharacterValue = async function (charID, attrName, type = 'current') {
    const attr = findObjs(
      {
        _type: 'attribute',
        name: attrName,
        _characterid: charID,
      },
      { caseInsensitive: true },
    )[0];
    const legacyRaw = attr ? sheetValueToString(attr.get(type)) : '';
    if (attr && legacyRaw !== '') return { attr, sheetName: undefined, raw: legacyRaw };
    const sheetValue = await getSheetValue(charID, attrName, type);
    if (sheetValue) return { attr: undefined, sheetName: sheetValue.name, raw: sheetValueToString(sheetValue.value) };
    if (attr) return { attr, sheetName: undefined, raw: legacyRaw };
    return undefined;
  };

  //replaceAttributes and processTokenRolls modified from Jakob's group-check script
  /**
   * Recursively expands @{attribute} references in a roll formula using the given character's attribute values.
   * Reads through getSheetItem first (works for legacy and Beacon sheets), then getAttrByName (legacy sheet
   * defaults). Missing attributes become empty strings.
   *
   * @param {string} formula - Roll formula containing @{attrName} references.
   * @param {string} charID - Roll20 character ID to read attributes from.
   * @returns {Promise<string>} Formula with all attribute references replaced.
   */
  const replaceAttributes = async function (formula, charID) {
    const myGetAttrByName = async (attrName) => {
      const sheetValue = await getSheetValue(charID, attrName);
      if (sheetValue) return sheetValueToString(sheetValue.value);
      return sheetValueToString(getAttrByName(charID, attrName));
    };

    //a pass replaces every reference; repeat while values themselves contain references
    while (/@{(.*?)}/.test(formula)) {
      const names = [...new Set([...formula.matchAll(/@{(.*?)}/g)].map((m) => m[1]))];
      const values = {};
      for (const name of names) values[name] = await myGetAttrByName(name);
      formula = formula.replaceAll(/@{(.*?)}/g, (_, attrName) => values[attrName]);
    }
    return formula;
  };

  /**
   * Sorts target entries by layer name in descending order, so "objects" targets come before "gmlayer" ones
   * (keeps hidden-name numbering from leaking GM-layer targets). Sorts in place.
   *
   * @param {object[]} tokenRolls - Target entries from processTokenRolls (each with a layer property).
   * @returns {object[]} The same array, sorted.
   */
  const sortTokenRollsByLayer = function (tokenRolls) {
    //sorts in descending order ("objects", then "gmlayer")
    tokenRolls.sort((a, b) => {
      const layerA = a.layer.toLowerCase(),
        layerB = b.layer.toLowerCase();

      if (layerA > layerB) {
        return -1;
      }
      if (layerA < layerB) {
        return 1;
      }
      return 0;
    });
    return tokenRolls;
  };

  /**
   * Removes the damage types that only apply to nonmagical attacks from a resistance, vulnerability or immunity list
   * (e.g. 2014 stat blocks' "bludgeoning, piercing, and slashing from nonmagical attacks that aren't silvered"). AoEs
   * are treated as magical, as for Magic Resistance, so these mustn't match a bludgeoning AoE.
   *
   * @param {string} text - Lower-cased damage type list.
   * @returns {string} The list without the nonmagical damage types.
   */
  const removeNonmagicalDamage = function (text) {
    //"bludgeoning, piercing, and slashing", "bludgeoning or piercing", ...
    const physical = String.raw`(?:(?:bludgeoning|piercing|slashing)(?:\s*,\s*(?:and\s+|or\s+)?|\s+(?:and|or)\s+)?)+`;
    return text
      .replaceAll(new RegExp(String.raw`${physical}\s*(?:damage\s+)?from\s+non-?magical[^;]*`, 'g'), '')
      .replaceAll(new RegExp(String.raw`non-?magical\s+${physical}[^;]*`, 'g'), '');
  };

  /**
   * Checks a Beacon (D&D 2024) sheet's "store" attribute for an enabled Magic Resistance feature. Only feature names
   * are checked: the whole store also holds item and spell text, which can mention magic resistance.
   *
   * @param {*} store - The current value of the character's "store" attribute (an object on Beacon sheets).
   * @returns {boolean} True if the sheet has an enabled feature named Magic Resistance.
   */
  const hasBeaconMagicResistance = function (store) {
    let data = store;
    if (typeof data === 'string') {
      try {
        data = JSON.parse(data);
      } catch (err) {
        return false;
      }
    }
    const integrants = data?.integrants?.integrants;
    if (!integrants || typeof integrants !== 'object') return false;
    return Object.values(integrants).some(
      (item) =>
        item &&
        item._enabled !== false &&
        typeof item.name === 'string' &&
        item.name.toLowerCase().includes('magic resistance'),
    );
  };

  /**
   * Builds the saving-throw entry for one target token: reads its resistances, vulnerabilities and immunities from the
   * link's configured attributes, detects Magic Resistance (roll twice), and expands the save formula with the
   * character's attributes ([[0]] when the AoE has no save). Attributes not found as legacy attribute objects are
   * read from the sheet with getSheetItem (Beacon sheets); Magic Resistance is read from a Beacon sheet's features.
   *
   * @param {object} token - Roll20 graphic (token) hit by the AoE.
   * @param {object} link - AoE link from state.
   * @returns {Promise<object|null>} Target entry (pic, name, layer, saveName, DC, roll2x, formula, id, RVI strings),
   *   or null if the token has no character.
   */
  const processTokenRolls = async function (token, link) {
    const charID = token.get('represents'),
      character = getObj('character', charID),
      displayName = token.get('name');
    const tokenPic = token.get('imgsrc').replace(/(?:max|original|med)\.png/, 'thumb.png');
    const layer = token.get('layer');

    const attrs = findObjs(
      {
        _type: 'attribute',
        _characterid: charID,
      },
      { caseInsensitive: true },
    );

    let resistances = '';
    let vulnerabilities = '';
    let immunities = '';
    let roll2x = false;

    /**
     * Joins the lower-cased values of the named attributes: legacy attribute objects where they have a value,
     * otherwise the sheet item of that name (an empty leftover legacy attribute must not hide a Beacon sheet's value).
     *
     * @param {string[]} attrNames - Attribute names configured on the link (e.g. resistAttrs).
     * @returns {Promise<string>} The values joined, '' when none are found.
     */
    const readDamageAttrs = async (attrNames) => {
      const values = [];
      for (const attrName of attrNames) {
        const legacyValues = (attrs || [])
          .filter((att) => att.get('name') === attrName)
          .map((e) => sheetValueToString(e.get('current')).toLowerCase())
          .filter((v) => v !== '');
        if (legacyValues.length > 0) {
          values.push(...legacyValues);
        } else {
          const sheetValue = await getSheetValue(charID, attrName);
          if (sheetValue) values.push(sheetValueToString(sheetValue.value).toLowerCase());
        }
      }
      return values.map(removeNonmagicalDamage).join('');
    };

    if (!character) return null;

    resistances = await readDamageAttrs(link.resistAttrs);
    vulnerabilities = await readDamageAttrs(link.vulnerableAttrs);
    immunities = await readDamageAttrs(link.immunityAttrs);

    if (attrs) {
      //Magic Resistance (likely 5e-only)
      const tempAttrs = attrs.filter((att) => {
        const current = att.get('current');
        if (att.get('name') === 'store') return hasBeaconMagicResistance(current);
        return sheetValueToString(current).toLowerCase().includes('magic resist');
      });
      if (tempAttrs.length > 0) {
        roll2x = true;
      }
    }

    let computedFormula;
    if (link.noSave === true) {
      computedFormula = '[[0]]';
    } else {
      computedFormula = await replaceAttributes(link.saveFormula, charID);
    }

    return {
      pic: tokenPic,
      name: displayName,
      layer: layer,
      //"roll2": (ro === "roll2"),
      saveName: link.saveName,
      DC: link.DC,
      //"damage": damage,
      roll2x: roll2x,
      formula: computedFormula,
      id: token.id,
      resistances: resistances,
      vulnerabilities: vulnerabilities,
      immunities: immunities,
    };
  };

  // Format inline rolls
  /**
   * Recursively sums the raw dice values in a Roll20 roll result, ignoring dropped dice and non-dice terms.
   *
   * @param {object} roll - Roll20 roll result node (type V, G or R).
   * @returns {number} Sum of kept dice results (0 for other node types).
   */
  const extractDiceRoll = (roll) => {
    if (roll.type === 'V' && roll.rolls) {
      return roll.rolls.map(extractDiceRoll).reduce((m, x) => m + x, 0);
    }
    if (roll.type === 'G' && roll.rolls) {
      return roll.rolls
        .flat(Infinity)
        .map(extractDiceRoll)
        .reduce((m, x) => m + x, 0);
    }
    if (roll.type === 'R') {
      return roll.results
        .filter((x) => x.v && !x.d)
        .map((x) => x.v)
        .reduce((m, x) => m + x, 0);
    } else {
      return 0;
    }
  };

  /**
   * Copies roll results from sendChat callback messages into the matching rows (damage rolls or targets), adding
   * result_n (totals), raw_n (dice only) and styled_n (inline-roll HTML) for each line n of the rolled text.
   *
   * @param {object[][]} messages - Message arrays returned by sendChat callbacks, one per row.
   * @param {object[]} rows - Rows to populate, in the same order (mutated).
   * @returns {object[]} The populated rows.
   */
  const attachRollResults = function (messages, rows) {
    messages.forEach((msgList, j) => {
      const inlinerollData = (msgList[0].inlinerolls || []).map((roll) => {
        return {
          raw: extractDiceRoll(roll.results),
          result: roll.results.total || 0,
          styled: makeInlineroll(roll), //convert to variable later
        };
      });
      msgList[0].content.split('<br>').forEach((str, n) => {
        rows[j][`result_${n + 1}`] = [];
        rows[j][`raw_${n + 1}`] = [];
        rows[j][`styled_${n + 1}`] = str.replaceAll(/\$\[\[(\d+)\]\]/g, (_, number) => {
          rows[j][`result_${n + 1}`].push(inlinerollData[Number.parseInt(number)].result);
          rows[j][`raw_${n + 1}`].push(inlinerollData[Number.parseInt(number)].raw);
          return inlinerollData[Number.parseInt(number)].styled;
        });
      });
    });
    return rows;
  };

  //this was modified from Jakob's group-check api script

  // ————— !smartaoe OPTIONS —————
  // Every --option of !smartaoe, its default, and how its value is read. The table replaces one long switch: each
  // entry gets the options object being built, the option's text and the context of the command.

  /**
   * The options of a new AoE before any --option is read.
   *
   * @returns {object} Default options; cardParameters is a fresh copy of the default chat card style.
   */
  const aoeDefaults = () => ({
    whisperAll: false,
    whisperResults: false,
    selectedID: undefined,
    playerID: undefined, //which player called the script. Will determine who gets whispered results
    radius: 'variable', //maximum radius, in pixels
    wallWidth: 70,
    originType: 'center', //"nearest" corner/face, "center"
    aoeType: 'line',
    offsetX: 0,
    offsetY: 0,
    forceIntersection: undefined,
    coneWidth: undefined,
    minGridArea: 0.01, //from 0 to 1, minimum fraction of grid cell to be "counted" as within AoE (ignored for lines)
    minTokArea: 0.01, //from 0 to 1, minimum fraction of token area in order to be "counted" as within AoE
    fxType: '',
    controlTokName: 'AoEControlToken',
    controlTokSize: 1,
    controlTokSide: -999,
    aoeColor: '#ff000050',
    aoeOutlineColor: '#ff0000',
    gridColor: '#000000',
    instant: false,
    isDrawing: false,
    ignoreAttr: '',
    ignoreVal: '',
    outlineOnly: false,
    blockedBy: 'none', //'none', 'line' (stops at walls) or 'spread' (also flows round corners)
    aoeLayer: 'objects',
    DC: 0,
    noSave: false,
    saveFormula: '',
    saveName: '',
    damageFormula1: 'damageFormula1',
    damageFormula2: 'damageFormula2',
    rollDamage1: false,
    rollDamage2: false,
    damageBase1: 0,
    damageBase2: 0,
    damageType1: '',
    damageType2: '',
    damageBar: [1],
    conditionFail: '',
    conditionPass: '',
    zeroHPmarker: '',
    removeAtZero: false,
    autoApply: false,
    aoeFloat: false,
    tooltip: '',
    damageSaveRule: '*0.5',
    resistanceRule: '*0.5',
    vulnerableRule: '*2',
    immunityRule: '*0',
    resistAttrs: ['npc_resistances'],
    vulnerableAttrs: ['npc_vulnerabilities'],
    immunityAttrs: ['npc_immunities'],
    convertRadius: '', //unit to convert the radius from ("u" or a page unit such as "ft"), or '' for pixels
    convertWidth: '', //the same for the wall width
    hideNames: false,
    getFillColor: false,
    getOutlineColor: false,
    resourceName: '',
    resourceCost: 0,
    resourceAlias: '',
    resourceLimit: '',
    spawnSound: '',
    moveSound: '',
    triggerSound: '',
    deleteSound: '',
    turnName: '',
    turnValue: 0,
    turnFormula: 0,
    linkTurnToToken: true,
    casterCondition: '',
    casterConditionOnFail: false,
    affectsCaster: false,
    cardParameters: { ...defaultParameters },
  });

  /** Whether an option's text means yes. */
  const isYes = (param) => _.contains(['true', 'yes', '1'], param.toLowerCase());

  /** Whether an option's text means no. */
  const isNo = (param) => _.contains(['false', 'no', '0'], param.toLowerCase());

  /** A comma list without spaces round the commas (as the statusmarkers property needs). */
  const markerList = (param) =>
    param
      .split(',')
      .map((s) => s.trim())
      .join(',');

  /** A comma list as an array of trimmed names. */
  const nameList = (param) => param.split(',').map((s) => s.trim());

  /** A rule such as "* 0.5" without its spaces. */
  const rule = (param) => param.replaceAll(/\s+/g, '');

  /** A <<formula>> written for SmartAoE to roll, turned into a Roll20 inline roll: "<<1d20 +a{dodge}>>" → "[[1d20+@{dodge}]]". */
  const customFormula = (param) =>
    param.replaceAll('<<', '[[').replaceAll('>>', ']]').replaceAll('a{', '@{').replaceAll(/\s+/g, '');

  /** Reads a number with an optional unit ("30ft", "6u") into a value and the unit to convert from. */
  const sizeWithUnit = (valueKey, unitKey) => (o, param) => {
    o[valueKey] = Number.parseFloat(param);
    //if not an empty string, we will use page settings to convert radius to "u" or other map-defined units
    const unit = param.match(/[a-z]+/gi);
    if (unit !== null) {
      o[unitKey] = unit[0];
    }
  };

  /** Sets an option to the text as given. */
  const text = (key) => (o, param) => {
    o[key] = param;
  };

  /** Sets a chat card style setting to the text as given. */
  const cardText = (key) => (o, param) => {
    o.cardParameters[key] = param;
  };

  /** Sets an option to true when the text means yes, and leaves it alone otherwise. */
  const onlyYes = (key) => (o, param) => {
    if (isYes(param)) {
      o[key] = true;
    }
  };

  /** Sets an option to whether the text means yes. */
  const yesNo = (key) => (o, param) => {
    o[key] = isYes(param);
  };

  /**
   * Reads a cone --aoeType: a 5e cone, a Pathfinder cone, or a cone with its width in degrees (90 when none is given).
   *
   * @param {object} o - Options being built.
   * @param {string} w - The option text in lower case.
   * @param {string} param - Option text, e.g. "cone, 60".
   * @param {object} ctx - Command context (whisperString).
   */
  const readConeType = (o, w, param, ctx) => {
    if (w.includes('5econe')) {
      o.aoeType = '5econe';
      o.coneWidth = 53.14;
    } else if (w.includes('pfcone')) {
      o.aoeType = 'PFcone';
      o.coneWidth = 90;
    } else {
      o.aoeType = 'cone';
      const tempType = param.split(',').map((layer) => layer.trim());
      //a plain "cone" is a 90deg cone; only a width that is given but unreadable is worth a warning
      o.coneWidth = tempType.length > 1 && tempType[1] !== '' ? Number.parseFloat(tempType[1]) : 90;
      if (!isNumber(o.coneWidth)) {
        sayLine(ctx.whisperString, tr('messages.coneWidth'));
        o.coneWidth = 90;
      }
    }
  };

  /**
   * Reads --aoeType: the shape, and for a circle or square whether it floats (is placed by its control token).
   *
   * @param {object} o - AoE options.
   * @param {string} param - The value as written, e.g. "circle, float" or "cone, 60".
   * @param {object} ctx - Includes whisperString.
   */
  const readAoeType = (o, param, ctx) => {
    const w = param.toLowerCase();
    if (w.includes('circle') || w.includes('sq')) {
      if (w.includes('circle')) {
        o.aoeType = w.includes('pfcircle') ? 'PFcircle' : 'circle';
      } else {
        o.aoeType = 'square';
      }
      if (w.includes('float')) {
        o.aoeFloat = true;
      }
    } else if (w.includes('cone')) {
      readConeType(o, w, param, ctx);
    } else if (w.includes('wall')) {
      o.aoeType = 'wall';
      o.aoeFloat = true;
      o.originType = 'nearest,face';
    } else {
      //default
      o.aoeType = 'line';
    }
  };

  /**
   * Reads a fill or outline colour: an HTML colour, or "player" for the caller's colour (looked up later when another
   * Mod called SmartAoE).
   *
   * @param {string} key - 'aoeColor' or 'aoeOutlineColor'.
   * @param {string} laterFlag - Option that asks for the player's colour once --playerID is known.
   * @returns {Function} The option reader.
   */
  const playerColour = (key, laterFlag) => (o, param, ctx) => {
    //user passed an html color
    if (param.includes('#')) {
      o[key] = toFullColor(param.split('#')[1]);
    } else if (param.includes('player') && 'API' !== ctx.msg.playerid) {
      if (ctx.player) {
        //player was obtained from msg.playerid. Will fail when called from API
        o[key] = ctx.player.get('color') + '50';
      } else {
        sayLine(ctx.whisperString, tr('messages.playerColour', { key }));
      }
    } else if ('API' === ctx.msg.playerid) {
      //attempt to get player color later in the script (after all args have been parsed - user should have passed a playerID)
      o[laterFlag] = true;
    }
  };

  /**
   * Reads --damageFormula1 or 2: a <<formula>> for SmartAoE to roll, an inline roll, or a fixed number.
   *
   * @param {number} n - 1 or 2.
   * @returns {Function} The option reader.
   */
  const damageFormula = (n) => (o, param, ctx) => {
    const d = param.toLowerCase();
    if (d.includes('<<')) {
      //custom formula, user-defined: "<<(8+?{Cast at what level?|3,0|4,1})d6>>" becomes something like "[[(8+1)d6]]"
      o[`damageFormula${n}`] = customFormula(param);
      o[`rollDamage${n}`] = true;
    } else if (ctx.inlines[0] === undefined) {
      o[`damageBase${n}`] = Number.parseInt(d);
    } else {
      o[`damageFormula${n}`] = `[[${decodeInlineExpression(ctx.inlines[0].expression)}]]`;
      o[`rollDamage${n}`] = true;
    }
  };

  /** Reads --resource|attrName, cost, alias, limit. */
  const readResource = (o, param, ctx) => {
    const r = param.split(',');
    o.resourceName = r[0].trim();
    if (r.length > 1) {
      o.resourceCost = Number.parseFloat(r[1].trim());
      if (!isNumber(o.resourceCost)) {
        ctx.errors.push(tr('errors.resourceCost', { value: r[1] }));
      }
    } else {
      o.resourceCost = 1;
    }
    o.resourceAlias = r.length > 2 && r[2].trim() !== '' ? r[2].trim() : o.resourceName;
    //a limit makes the resource count up (uses so far, e.g. 2024 sheet *_slots_expended) instead of down
    o.resourceLimit = r.length > 3 ? r[3].trim() : '';
  };

  /** Reads --turnorder|name, value, formula, linked. */
  const readTurnOrder = (o, param, ctx) => {
    const t = nameList(param);
    o.turnName = t[0];
    if (t.length > 1) {
      if (Number.isNaN(Number.parseInt(t[1]))) {
        ctx.errors.push(tr('errors.turnValue'));
      } else {
        o.turnValue = Number.parseInt(t[1]);
      }
    }
    if (t.length > 2) {
      if (Number.isNaN(Number.parseInt(t[2]))) {
        ctx.errors.push(tr('errors.turnFormula'));
      } else {
        o.turnFormula = Number.parseInt(t[2]);
      }
    }
    if (t.length > 3) {
      o.linkTurnToToken = !isNo(t[3]);
    }
  };

  /** Reads --blockedBy|walls, "walls, spread" or none. */
  const readBlockedBy = (o, param, ctx) => {
    const words = nameList(param.toLowerCase());
    if (_.contains(['none', 'off', 'false', 'no', '0'], words[0])) {
      o.blockedBy = 'none';
    } else if (words[0].startsWith('wall')) {
      o.blockedBy = words.includes('spread') ? 'spread' : 'line';
    } else {
      ctx.errors.push(tr('errors.blockedBy'));
    }
  };

  /** Reads --aoeLayer: the objects, GM or map layer. */
  const readLayer = (o, param, ctx) => {
    if (/obj|tok/i.test(param)) {
      o.aoeLayer = 'objects';
    } else if (/gm/i.test(param)) {
      o.aoeLayer = 'gmlayer';
    } else if (/map/i.test(param)) {
      o.aoeLayer = 'map';
    } else {
      ctx.errors.push(tr('errors.layer'));
    }
  };

  /** Reads --saveFormula: a named save (5eDEX …) or a formula of the GM's own. */
  const readSaveFormula = (o, param) => {
    const s = param.toLowerCase();
    if (Object.hasOwn(saveList, s)) {
      o.saveFormula = saveList[s].formula;
      o.saveName = saveList[s].name;
    } else {
      //custom formula, user-defined: "<<1d20 +a{dodge}[DODGE]>>" becomes "[[1d20+@{dodge}[DODGE]]]"
      o.saveFormula = customFormula(param);
    }
  };

  const CARD_TEXT_OPTIONS = [
    'title',
    'leftsub',
    'rightsub',
    'titlecardbackground',
    'titlefontface',
    'titlefontcolor',
    'titlefontsize',
    'titlefontlineheight',
    'subtitlefontface',
    'subtitlefontcolor',
    'subtitlefontsize',
    'bodyfontface',
    'bodyfontsize',
    'tablebgcolor',
    'tableborder',
    'tableborderradius',
    'tableshadow',
    'titlecardbottomborder',
    'evenrowbackground',
    'oddrowbackground',
    'evenrowfontcolor',
    'oddrowfontcolor',
  ];

  const describe = (o, param) => {
    o.cardParameters.descriptiontext = param.replaceAll(/%(.*?)%/g, '<$1>');
  };

  const hideNames = onlyYes('hideNames');

  /** How each lower-cased --option is read. */
  const OPTION_READERS = {
    selectedid: text('selectedID'),
    playerid: text('playerID'),
    radius: sizeWithUnit('radius', 'convertRadius'),
    width: sizeWithUnit('wallWidth', 'convertWidth'),
    controltokname: text('controlTokName'),
    controltoksize: (o, param) => {
      o.controlTokSize = Number.parseFloat(param);
    },
    controltokside: text('controlTokSide'),
    aoetype: readAoeType,
    origin: text('originType'),
    offset: (o, param) => {
      const direction = param.split(',');
      o.offsetX = Number.parseFloat(direction[0]); //converted to pixels later
      o.offsetY = Number.parseFloat(direction[1]);
    },
    forceintersection: (o, param) => {
      if (isYes(param)) {
        o.forceIntersection = true;
        o.isDrawing = true;
      } else if (isNo(param)) {
        o.forceIntersection = false;
      }
    },
    mingridarea: (o, param) => {
      o.minGridArea = Number.parseFloat(param);
    },
    mintokarea: (o, param) => {
      o.minTokArea = Number.parseFloat(param);
    },
    fx: text('fxType'),
    aoecolor: playerColour('aoeColor', 'getFillColor'),
    aoeoutlinecolor: playerColour('aoeOutlineColor', 'getOutlineColor'),
    gridcolor: (o, param) => {
      if (param.includes('#')) {
        o.gridColor = toFullColor(param.split('#')[1]);
      }
    },
    instant: yesNo('instant'),
    isdrawing: (o, param) => {
      if (o.aoeFloat || isYes(param)) {
        o.isDrawing = true;
      }
    },
    ignore: (o, param) => {
      const ig = nameList(param);
      if (ig.length < 2) {
        throw new ChatError(tr('errors.ignore'));
      }
      o.ignoreAttr = ig[0];
      o.ignoreVal = ig[1];
    },
    dc: (o, param) => {
      o.DC = Number.parseInt(param);
    },
    nosave: (o, param) => {
      if (isYes(param)) {
        o.noSave = true;
        o.DC = 999999;
      }
    },
    saveformula: readSaveFormula,
    bar: (o, param) => {
      o.damageBar = param.split(',').map((b) => Number.parseInt(b.trim()));
    },
    autoapply: onlyYes('autoApply'),
    damageformula1: damageFormula(1),
    damageformula2: damageFormula(2),
    damagetype1: text('damageType1'),
    damagetype2: text('damageType2'),
    conditionfail: (o, param) => {
      o.conditionFail = markerList(param);
    },
    conditionpass: (o, param) => {
      o.conditionPass = markerList(param);
    },
    zerohpmarker: (o, param) => {
      o.zeroHPmarker = markerList(param);
    },
    removeatzero: onlyYes('removeAtZero'),
    resistattr: (o, param) => {
      o.resistAttrs = nameList(param);
    },
    vulnerableattr: (o, param) => {
      o.vulnerableAttrs = nameList(param);
    },
    immunityattr: (o, param) => {
      o.immunityAttrs = nameList(param);
    },
    damagesaverule: (o, param) => {
      o.damageSaveRule = rule(param);
    },
    resistancerule: (o, param) => {
      o.resistanceRule = rule(param);
    },
    vulnerablerule: (o, param) => {
      o.vulnerableRule = rule(param);
    },
    hidename: hideNames,
    hidenames: hideNames,
    desc: describe,
    description: describe,
    ...Object.fromEntries(CARD_TEXT_OPTIONS.map((key) => [key, cardText(key)])),
    chatavatarsenabled: (o, param) => {
      o.cardParameters.leftmargin = isYes(param) ? '-42px' : '-12px';
    },
    resource: readResource,
    spawnsound: text('spawnSound'),
    movesound: text('moveSound'),
    triggersound: text('triggerSound'),
    deletesound: text('deleteSound'),
    whisperall: yesNo('whisperAll'),
    whisperresults: yesNo('whisperResults'),
    turnorder: readTurnOrder,
    tooltip: text('tooltip'),
    blockedby: readBlockedBy,
    outlineonly: yesNo('outlineOnly'),
    aoelayer: readLayer,
    castercondition: (o, param) => {
      const c = nameList(param);
      o.casterCondition = c[0];
      if (c.length > 1) {
        o.casterConditionOnFail = /onfail/i.test(param);
      }
    },
    affectscaster: yesNo('affectsCaster'),
  };

  /**
   * Reads every --option of a !smartaoe command into an options object.
   *
   * @param {{cmd:string, params:string, inlines:object[]}[]} args - Arguments from parseArgs.
   * @param {object} ctx - Command context: msg, player (the caller, for --aoeColor|player) and whisperString.
   * @returns {{options: object, errors: string[]}} The options, and any problems to report before going on.
   */
  const readAoeOptions = function (args, ctx) {
    const options = aoeDefaults();
    const errors = [];
    for (const arg of args) {
      const option = arg.cmd.toLowerCase().trim();
      const reader = Object.hasOwn(OPTION_READERS, option) ? OPTION_READERS[option] : undefined;
      if (reader) {
        reader(options, arg.params.trim(), { ...ctx, inlines: arg.inlines, errors });
      } else {
        errors.push(tr('errors.unknownParameter', { name: option }));
      }
    }
    return { options, errors };
  };

  // ————— !smartaoe —————

  /**
   * Converts an `--offset` value from grid squares to pixels. On a token bigger than one square the offset is
   * measured from the token's edge, so half the token's size is added in the offset's direction.
   *
   * @param {number} offset - Offset in grid squares (may be negative).
   * @param {number} size - Origin token width or height in pixels.
   * @param {number} gridIncrement - Page snapping increment.
   * @returns {number} Offset in pixels.
   */
  const offsetToPixels = function (offset, size, gridIncrement) {
    const px = offset * 70 * gridIncrement;
    if (size <= 70 * gridIncrement || offset === 0) return px;
    return offset > 0 ? px + size / 2 : px - size / 2;
  };

  /**
   * Finds the caster (origin) token and who controls the AoE: from the selection or --selectedID when a player sends
   * the command, or from --selectedID and --playerID when another Mod does. Whispers the reason when it cannot.
   *
   * @param {object} msg - Roll20 chat message.
   * @param {object} o - AoE options (may be given the player's colours).
   * @param {object} caller - who and whisperString from getCaller.
   * @returns {{oTok: object, who: string, controlledby: string}|undefined} The caster, or undefined.
   */
  const findOrigin = function (msg, o, caller) {
    const { who, whisperString } = caller;
    if (o.selectedID === undefined && msg.selected === undefined) {
      sayError(whisperString, tr('errors.selectCaster'));
      return undefined;
    }
    if ('API' === msg.playerid) {
      //SmartAoE WAS CALLED BY ANOTHER API SCRIPT
      if (o.playerID === undefined || o.selectedID === undefined) {
        sayError('', tr('errors.apiNeedsIds'));
        return undefined;
      }
      const p = getObj('player', o.playerID);
      if (o.getFillColor) {
        o.aoeColor = p.get('color') + '50';
      }
      if (o.getOutlineColor) {
        o.aoeOutlineColor = p.get('color');
      }
      return { oTok: getObj('graphic', o.selectedID), who: p.get('_displayname'), controlledby: o.playerID };
    }

    //SmartAoE WAS CALLED DIRECTLY BY A PLAYER VIA CHAT. Get values from msg *IF* they weren't explicitly passed
    let oTok = getObj('graphic', o.selectedID === undefined ? msg.selected[0]._id : o.selectedID);
    //controlledby decides who can move the control token
    const controlledby = o.playerID === undefined ? msg.playerid : o.playerID;
    if (oTok === undefined) {
      //may have passed the character_id instead of token_id. Attempt to get oTok from the player page
      oTok = findObjs({ _pageid: Campaign().get('playerpageid'), _type: 'graphic', represents: o.selectedID })[0];
      if (oTok === undefined) {
        sayError('', tr('errors.noOrigin'));
        return undefined;
      }
    }
    return { oTok, who, controlledby };
  };

  /**
   * The --resourceLimit to use. 2024 (Beacon) spell slots count the slots used, so lvlN_slots_expended with no limit
   * uses the sheet's slot total.
   *
   * @param {string} charID - Caster's character id.
   * @param {object} resource - The resource as readCharacterValue found it.
   * @param {object} o - AoE options (resourceName, resourceLimit).
   * @returns {Promise<string>} The limit as written, '' for none.
   */
  const defaultResourceLimit = async function (charID, resource, o) {
    //2014 sheets keep lvlN_slots_expended as a legacy attribute holding the slots left, so they still count down
    const slotMatch = resource.sheetName && /^lvl(\d)_slots_expended$/i.exec(o.resourceName);
    if (o.resourceLimit === '' && slotMatch) {
      const slotTotalName = `lvl${slotMatch[1]}_slots_total`;
      if (await readCharacterValue(charID, slotTotalName)) return slotTotalName;
    }
    return o.resourceLimit;
  };

  /**
   * Reads the limit of a resource that counts up: a number, "max" (the resource's own max) or another attribute.
   *
   * @param {string} charID - Caster's character id.
   * @param {object} resource - The resource as readCharacterValue found it.
   * @param {object} o - AoE options (resourceName, resourceLimit, resourceAlias).
   * @param {Function} whisperResource - Whispers the caller.
   * @returns {Promise<{ok: boolean, limit: (number|undefined)}>} ok is false when the limit cannot be read.
   */
  const readResourceLimit = async function (charID, resource, o, whisperResource) {
    const resourceLimit = await defaultResourceLimit(charID, resource, o);
    if (resourceLimit === '') {
      return { ok: true, limit: undefined };
    }
    let rawLimit = resourceLimit;
    if (!isNumber(Number(resourceLimit))) {
      const ownName = resource.attr ? resource.attr.get('name') : resource.sheetName;
      const limitValue =
        resourceLimit.toLowerCase() === 'max'
          ? await readCharacterValue(charID, ownName, 'max')
          : await readCharacterValue(charID, resourceLimit);
      rawLimit = limitValue ? limitValue.raw : undefined;
    }
    const limit = Number.parseFloat(rawLimit);
    if (!isNumber(limit)) {
      const shown = rawLimit ? ` (${rawLimit})` : '';
      whisperResource(tr('errors.resourceLimit', { alias: o.resourceAlias, limit: resourceLimit, shown }), true);
      return { ok: false, limit: undefined };
    }
    return { ok: true, limit };
  };

  /**
   * Writes a resource's new value: to the legacy attribute, or to the sheet item on Beacon sheets.
   *
   * @param {string} charID - Caster's character id.
   * @param {object} resource - The resource as readCharacterValue found it.
   * @param {number} newVal - The new value.
   * @param {object} o - AoE options (resourceName, resourceAlias).
   * @param {Function} whisperResource - Whispers the caller.
   * @returns {Promise<boolean>} False when the sheet would not take it.
   */
  const writeResource = async function (charID, resource, newVal, o, whisperResource) {
    if (resource.attr) {
      resource.attr.set('current', newVal);
      return true;
    }
    try {
      await setSheetItem(charID, resource.sheetName, newVal, 'current', { allowThrow: true });
      return true;
    } catch (err) {
      whisperResource(tr('errors.resourceWrite', { alias: o.resourceAlias, name: o.resourceName }), true);
      log(`${scriptName}: setSheetItem failed for ${o.resourceName}: ${err?.message ? err.message : err}`);
      return false;
    }
  };

  /**
   * Checks and spends the caster's --resource (a spell slot, ki and so on), counting down to 0 or, with a limit, up
   * to it. Whispers the result.
   *
   * @param {object} oTok - Caster token.
   * @param {object} o - AoE options.
   * @param {string} whisperString - Whisper prefix for the caller.
   * @returns {Promise<boolean>} False when the AoE must not be made (not enough, or the value cannot be changed).
   */
  const spendResource = async function (oTok, o, whisperString) {
    if (o.resourceName === '') {
      return true;
    }
    const oChar = getObj('character', oTok.get('represents'));
    if (!oChar) {
      return true;
    }
    const charID = oChar.get('_id');
    const whisperResource = (msgText, isError = false) => (isError ? sayError : sayLine)(whisperString, msgText);
    //legacy attribute object, or a sheet item on Beacon sheets (e.g. D&D 2024)
    const resource = await readCharacterValue(charID, o.resourceName);
    if (!resource) {
      whisperResource(tr('errors.resourceMissing', { name: o.resourceName }), true);
      return false;
    }
    const current = Number.parseFloat(resource.raw);
    if (!isNumber(current)) {
      whisperResource(tr('errors.resourceNotNumber', { name: o.resourceName, value: resource.raw }), true);
      return false;
    }
    const { ok, limit } = await readResourceLimit(charID, resource, o, whisperResource);
    if (!ok) {
      return false;
    }

    const alias = o.resourceAlias;
    const countsUp = limit !== undefined;
    const newVal = countsUp ? current + o.resourceCost : current - o.resourceCost;
    if (countsUp && newVal > limit) {
      whisperResource(tr('errors.notEnoughUp', { alias, current, limit, cost: o.resourceCost }), true);
      return false;
    }
    if (!countsUp && newVal < 0) {
      whisperResource(tr('errors.notEnoughDown', { alias, current, cost: o.resourceCost }), true);
      return false;
    }
    if (!(await writeResource(charID, resource, newVal, o, whisperResource))) {
      return false;
    }
    whisperResource(
      countsUp
        ? tr('messages.resourceSpentUp', { alias, cost: o.resourceCost, value: newVal, limit })
        : tr('messages.resourceSpentDown', { alias, cost: o.resourceCost, value: newVal }),
    );
    return true;
  };

  /**
   * Converts a radius or wall width written with a unit ("6u", "30ft") into pixels using the page's grid and scale.
   *
   * @param {number} value - The number as written.
   * @param {string} unit - Its unit, or '' when it is already in pixels.
   * @param {number} gridIncrement - Page snapping increment (0 on a gridless map).
   * @param {number} scale - Page scale number (units per square).
   * @param {string} whisperString - Whisper prefix, for the gridless "u" warning.
   * @returns {number} The value in pixels.
   */
  const toPixels = function (value, unit, gridIncrement, scale, whisperString) {
    if (unit === '') {
      return value;
    }
    if (gridIncrement !== 0) {
      return unit === 'u' ? value * 70 * gridIncrement : (value * 70 * gridIncrement) / scale;
    }
    //gridless map, only use page settings
    if (unit === 'u') {
      sayLine(whisperString, tr('messages.gridlessUnits'));
      return value;
    }
    return (value * 70) / scale;
  };

  /**
   * Decides --forceIntersection when the command did not: an even-width wall, and a floating circle or square bigger
   * than one square, snap their control tokens to grid intersections.
   *
   * @param {object} o - AoE options (changed in place).
   * @param {number} gridIncrement - Page snapping increment.
   */
  const defaultForceIntersection = function (o, gridIncrement) {
    if (o.forceIntersection !== undefined) {
      return;
    }
    if (o.aoeType === 'wall') {
      //If wall width is even number of squares, ControlToks should snap to intersection
      const wallWidthSquares = o.wallWidth / (70 * gridIncrement);
      o.forceIntersection = wallWidthSquares % 2 === 0;
      if (o.forceIntersection) {
        o.isDrawing = true;
      }
    } else if (
      o.aoeFloat === true &&
      ['circle', 'PFcircle', 'square'].includes(o.aoeType) &&
      o.radius > 35 / gridIncrement
    ) {
      o.forceIntersection = true;
      o.isDrawing = true;
    }
  };

  /**
   * Draws the first square of the AoE under the control token and sends the tokens to the back, so the AoE squares
   * drawn later sit under them.
   *
   * @param {object[]} controlToks - Control token(s); a wall has two.
   * @param {object} oTok - Caster token.
   * @param {object} o - AoE options.
   * @param {string} pageID - Page id.
   * @param {number} gridIncrement - Page snapping increment.
   * @returns {object|undefined} The path, or undefined when Roll20 did not make it.
   */
  const drawFirstSquare = function (controlToks, oTok, o, pageID, gridIncrement) {
    const square = 70 * gridIncrement;
    const path = createPath({
      pathstring: buildSquarePath(35 * gridIncrement),
      pageID,
      layer: o.aoeLayer,
      fillColor: o.aoeColor,
      strokeColor: o.gridColor,
      strokeWidth: 2,
      height: square,
      width: square,
      left: controlToks[0].get('left'),
      top: controlToks[0].get('top'),
    });
    if (!path) {
      return undefined;
    }
    controlToks.forEach((tok) => toBack(tok));
    //a control token bigger than a square (the caster itself, or a large one) covers the caster already
    if (controlToks[0].get('width') <= square && oTok.get('_id') !== controlToks[0].get('_id')) {
      toBack(oTok);
    }
    toBack(path);
    return path;
  };

  /**
   * Records the AoE in state and draws it at once when the caster is its own control token (--controlTokName|self).
   *
   * @param {object} oTok - Caster token.
   * @param {object} o - AoE options.
   * @param {object} ctx - pageID, gridIncrement and whisperString.
   */
  const createSelfAoE = function (oTok, o, ctx) {
    const controlTok = getObj('graphic', oTok.get('_id'));
    //Possibly add a value to the turn tracker
    if (o.turnName !== '') {
      modifyTurnTracker('add', o.turnName, o.turnValue, o.turnFormula, oTok.get('_id'), ctx.pageID, o.linkTurnToToken);
    }
    const path = drawFirstSquare([controlTok], oTok, o, ctx.pageID, ctx.gridIncrement);
    if (!path) {
      sayError(ctx.whisperString, tr('errors.createFailed'));
      return;
    }
    makeAoELink({
      ...o,
      controlTokID: controlTok.get('_id'),
      originPt: new pt(oTok.get('left'), oTok.get('top')),
      originTokID: oTok.get('_id'),
      pathID: path.get('_id'),
      pageID: controlTok.get('_pageid'),
      whisperString: ctx.whisperString,
    });
    //Immediately trigger a "change:graphic" event on the origin/controlTok to generate the AoE
    smartAoE_handleTokenChange(controlTok, controlTok);
  };

  /**
   * Spawns the control token(s) from the --controlTokName character's default token, draws the first square and
   * records the AoE in state. A wall gets two control tokens, the second being its origin.
   *
   * @param {object} defaultToken - The character's default token (JSON text).
   * @param {object} origin - The caster: oTok, who and controlledby.
   * @param {object} o - AoE options.
   * @param {object} ctx - pageID, gridIncrement, whisperString and the spawn point (spawnX, spawnY).
   * @returns {Promise<void>}
   */
  const spawnControlAoE = async function (defaultToken, origin, o, ctx) {
    let { spawnX, spawnY } = ctx;
    let numSpawns = 1;
    if (o.aoeType === 'wall') {
      numSpawns = 2;
      if (o.forceIntersection === true) {
        //for even width walls that snap to intersections, we will pre-snap them to the lower right corner
        spawnX = spawnX + 35 * ctx.gridIncrement;
        spawnY = spawnY + 35 * ctx.gridIncrement;
      }
    }

    const controlToks = await spawnTokenAtXY({
      who: origin.who,
      tokenJSON: defaultToken,
      pageID: ctx.pageID,
      spawnX,
      spawnY,
      size: o.controlTokSize,
      controlledby: origin.controlledby,
      isDrawing: o.isDrawing,
      currentSideNew: o.controlTokSide,
      tooltip: o.tooltip,
      numSpawns,
    });
    if (!controlToks || controlToks.length === 0) {
      return; //spawnTokenAtXY has already whispered the reason
    }

    //Possibly add a value to the turn tracker
    if (o.turnName !== '') {
      const turnTokID = controlToks[0].get('_id');
      modifyTurnTracker('add', o.turnName, o.turnValue, o.turnFormula, turnTokID, ctx.pageID, o.linkTurnToToken);
    }

    const path = drawFirstSquare(controlToks, origin.oTok, o, ctx.pageID, ctx.gridIncrement);
    if (!path) {
      sayError(ctx.whisperString, tr('errors.createFailed'));
      return;
    }
    //a wall's origin is the second control token spawned
    const originTok = controlToks.length > 1 ? controlToks[1] : origin.oTok;
    makeAoELink({
      ...o,
      controlTokID: controlToks[0].get('_id'),
      originPt: new pt(originTok.get('left'), originTok.get('top')),
      originTokID: originTok.get('_id'),
      pathID: path.get('_id'),
      pageID: controlToks[0].get('_pageid'),
      whisperString: ctx.whisperString,
    });
  };

  /**
   * Checks the options that do not depend on the page: the offset, and whether there is a save. With no --saveFormula
   * and no --noSave, each target used to send an empty roll that Roll20 never answers, so the AoE silently did
   * nothing when triggered; it is now treated as no save (full damage to every target), like --noSave|true.
   *
   * @param {object} o - AoE options (changed in place).
   * @param {string[]} errors - Problems found so far (added to).
   */
  const checkOptions = function (o, errors) {
    if (Number.isNaN(o.offsetX) || Number.isNaN(o.offsetY)) {
      errors.push(tr('errors.offsetNotNumber'));
    } else if (o.offsetX > 50 * 70 || o.offsetY > 50 * 70) {
      //In case the offset was entered in pixels
      errors.push(tr('errors.offsetRange'));
    }
    if (!o.noSave && o.saveFormula === '') {
      o.noSave = true;
      o.DC = 999999;
    }
  };

  /** Shapes whose fixed radius is measured from the caster's edge rather than its centre. */
  const FROM_CASTER_EDGE = new Set(['square', 'circle', 'PFcircle', 'line']);

  /**
   * Whether a point lies off the page.
   *
   * @param {object} page - Roll20 page.
   * @param {number} x - Left in pixels.
   * @param {number} y - Top in pixels.
   * @returns {boolean} True when the point is off the page.
   */
  const offPage = function (page, x, y) {
    const pageWidth = Number.parseInt(page.get('width')) * 70; //page size in pixels
    const pageHeight = Number.parseInt(page.get('height')) * 70;
    return x < 0 || x > pageWidth || y < 0 || y > pageHeight;
  };

  /**
   * Whether --controlTokName|self can be used: only a floating circle or square with a radius in numbers.
   *
   * @param {object} o - AoE options.
   * @returns {boolean} True when the AoE may use the caster as its control token.
   */
  const selfAllowed = (o) =>
    ['circle', 'PFcircle', 'square'].includes(o.aoeType) && o.aoeFloat === true && isNumber(o.radius);

  /**
   * Converts the AoE's sizes to pixels for the caster's page, checks where the control token goes, and creates the AoE:
   * around the caster for --controlTokName|self, otherwise with a control token spawned from the named character.
   *
   * @param {object} origin - The caster: oTok, who and controlledby.
   * @param {object} o - AoE options (sizes are converted in place).
   * @param {string} whisperString - Whisper prefix for the caller.
   * @returns {boolean} False when the AoE cannot be placed (the reason is whispered).
   */
  const placeAoE = function (origin, o, whisperString) {
    const { oTok } = origin;
    const pageID = oTok.get('pageid');
    const thePage = getObj('page', pageID);
    const scale = thePage.get('scale_number');
    const gridIncrement = thePage.get('snapping_increment');

    //convert user input to pixels using current grid size & origin token size
    const spawnX = oTok.get('left') + offsetToPixels(o.offsetX, oTok.get('width'), gridIncrement);
    const spawnY = oTok.get('top') + offsetToPixels(o.offsetY, oTok.get('height'), gridIncrement);
    if (offPage(thePage, spawnX, spawnY)) {
      sayError(whisperString, tr('errors.offMap'));
      return false;
    }

    o.radius = toPixels(o.radius, o.convertRadius, gridIncrement, scale, whisperString);
    o.wallWidth = toPixels(o.wallWidth, o.convertWidth, gridIncrement, scale, whisperString);
    defaultForceIntersection(o, gridIncrement);

    const isSelf = o.controlTokName.toLowerCase() === 'self';
    if (isSelf && !selfAllowed(o)) {
      sayError(whisperString, tr('errors.selfShape'));
      return false;
    }

    //a fixed radius is measured from the caster's edge, so a caster bigger than a square makes the AoE bigger
    if (o.radius !== 'variable' && (o.aoeFloat !== true || isSelf) && FROM_CASTER_EDGE.has(o.aoeType)) {
      o.radius = o.radius + oTok.get('width') / 2;
    }
    o.controlTokSize = o.controlTokSize * 70 * gridIncrement;

    const ctx = { pageID, gridIncrement, whisperString, spawnX, spawnY };
    if (isSelf) {
      createSelfAoE(oTok, o, ctx);
    } else {
      const spawnObj = getCharacterFromName(o.controlTokName);
      if (spawnObj === undefined) {
        sayError(whisperString, tr('errors.noControlCharacter', { name: o.controlTokName }));
        return false;
      }
      spawnObj.get('_defaulttoken', (defaultToken) => spawnControlAoE(defaultToken, origin, o, ctx));
    }
    return true;
  };

  /**
   * Handles `!smartaoe {{ --param|value ... }}`. Reads the AoE definition, finds the caster token (selected or via
   * --selectedID/--playerID when called by another script), and checks and spends any resource. It then spawns the
   * control token(s) from the controlTokName character's default token (or uses the caster for "self"), draws the
   * first square, and stores the link in state. Also applies a caster condition and plays the spawn sound.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleCreateAoeCommand = async function (msg) {
    const caller = getCaller(msg);
    const { whisperString } = caller;
    const player = getObj('player', msg.playerid); //for --aoeColor|player
    const { options: o, errors } = readAoeOptions(parseArgs(msg), { msg, player, whisperString });

    const origin = findOrigin(msg, o, caller);
    if (!origin) {
      return;
    }
    const { oTok } = origin;
    checkOptions(o, errors);
    if (errors.length > 0) {
      sayError(whisperString, errors.join(' '));
      return;
    }

    if (!(await spendResource(oTok, o, whisperString))) {
      return;
    }

    if (!placeAoE(origin, o, whisperString)) {
      return;
    }

    if (o.casterCondition && !o.casterConditionOnFail) {
      addStatusMarkers(oTok.get('_id'), o.casterCondition);
    }
    //Possibly play sound fx when the control token is spawned
    if (o.spawnSound !== '') {
      playJukeboxTrack(o.spawnSound, whisperString);
    }
  };

  // ————— INSTALL —————

  /**
   * Abilities given to the AoEControlToken character SmartAoE creates on first run: [name, macro action, token
   * action?]. The AoEGenerator macro links to the AoE ones by name.
   */
  const CONTROL_TOKEN_ABILITIES = [
    ['CW', '!smartrotateorigin cw', true],
    ['CCW', '!smartrotateorigin ccw', true],
    ['Trigger-ALL', '!smarttrigger', true],
    ['Trigger-Target', '!smartquery @{target|Choose a Target|token_id}', true],
    //Square, float
    ['5ft-Square', '!smartaoe {{\n  --aoeType|square, float\n  --radius|2.5ft\n  --fx|burn-fire\n}}', false],
    ['10ft-Square', '!smartaoe {{\n  --aoeType|square, float\n  --radius|5ft\n  --fx|burn-fire\n}}', false],
    ['20ft-Square', '!smartaoe {{\n  --aoeType|square, float\n  --radius|10ft\n  --fx|burn-fire\n}}', false],
    ['30ft-Square', '!smartaoe {{\n  --aoeType|square, float\n  --radius|15ft\n  --fx|burn-fire\n}}', false],
    ['40ft-Square', '!smartaoe {{\n  --aoeType|square, float\n  --radius|20ft\n  --fx|burn-fire\n}}', false],
    ['Variable-Square', '!smartaoe {{\n  --aoeType|square\n  --fx|burn-fire\n}}', false],
    //Circle, float
    [
      '5ft-Circle',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|2.5ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '10ft-Circle',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|5ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '20ft-Circle',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|10ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-Circle',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|15ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '40ft-Circle',
      '!smartaoe {{\n  --aoeType|circle, float\n  --radius|20ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    ['Variable-Circle', '!smartaoe {{\n  --aoeType|circle\n  --minGridArea|0.5\n  --fx|burn-fire\n}}', false],
    //PF circle, float
    [
      '5ft-PF-Circle',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --radius|2.5ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '10ft-PF-Circle',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --radius|5ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '20ft-PF-Circle',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --radius|10ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-PF-Circle',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --radius|15ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '40ft-PF-Circle',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --radius|20ft\n  --minGridArea|0.5\n  --fx|burn-fire\n}}',
      false,
    ],
    ['Variable-PF-Circle', '!smartaoe {{\n  --aoeType|PFcircle\n  --minGridArea|0.5\n  --fx|burn-fire\n}}', false],
    //Centered on Caster, square
    [
      '5ft-Square-Caster',
      '!smartaoe {{\n  --aoeType|square, float\n  --controlTokName|self\n  --radius|5ft\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '10ft-Square-Caster',
      '!smartaoe {{\n  --aoeType|square, float\n  --controlTokName|self\n  --radius|10ft\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '15ft-Square-Caster',
      '!smartaoe {{\n  --aoeType|square, float\n  --controlTokName|self\n  --radius|15ft\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '20ft-Square-Caster',
      '!smartaoe {{\n  --aoeType|square, float\n  --controlTokName|self\n  --radius|20ft\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-Square-Caster',
      '!smartaoe {{\n  --aoeType|square, float\n  --controlTokName|self\n  --radius|30ft\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '40ft-Square-Caster',
      '!smartaoe {{\n  --aoeType|square, float\n  --controlTokName|self\n  --radius|40ft\n  --forceIntersection|0\n}}',
      false,
    ],
    //Centered on Caster, circle
    [
      '5ft-Circle-Caster',
      '!smartaoe {{\n  --aoeType|circle, float\n  --controlTokName|self\n  --radius|5ft\n  --minGridArea|0.5\n --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '10ft-Circle-Caster',
      '!smartaoe {{\n  --aoeType|circle, float\n  --controlTokName|self\n  --radius|10ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '15ft-Circle-Caster',
      '!smartaoe {{\n  --aoeType|circle, float\n  --controlTokName|self\n  --radius|15ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '20ft-Circle-Caster',
      '!smartaoe {{\n  --aoeType|circle, float\n  --controlTokName|self\n  --radius|20ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-Circle-Caster',
      '!smartaoe {{\n  --aoeType|circle, float\n  --controlTokName|self\n  --radius|30ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '40ft-Circle-Caster',
      '!smartaoe {{\n  --aoeType|circle, float\n  --controlTokName|self\n  --radius|40ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    //Centered on Caster, PF circle
    [
      '5ft-PF-Circle-Caster',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --controlTokName|self\n  --radius|5ft\n  --minGridArea|0.5\n --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '10ft-PF-Circle-Caster',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --controlTokName|self\n  --radius|10ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '15ft-PF-Circle-Caster',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --controlTokName|self\n  --radius|15ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '20ft-PF-Circle-Caster',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --controlTokName|self\n  --radius|20ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-PF-Circle-Caster',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --controlTokName|self\n  --radius|30ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '40ft-PF-Circle-Caster',
      '!smartaoe {{\n  --aoeType|PFcircle, float\n  --controlTokName|self\n  --radius|40ft\n  --minGridArea|0.5\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    //Lines
    ['30ft-Line', '!smartaoe {{\n  --aoeType|line\n  --radius|30ft\n  --fx|burn-fire\n}}', false],
    ['60ft-Line', '!smartaoe {{\n  --aoeType|line\n  --radius|60ft\n  --fx|burn-fire\n}}', false],
    ['100ft-Line', '!smartaoe {{\n  --aoeType|line\n  --radius|100ft\n  --fx|burn-fire\n}}', false],
    ['Variable-Line', '!smartaoe {{\n  --aoeType|line\n  --fx|burn-fire\n}}', false],
    //5e cones
    [
      '15ft-5eCone',
      '!smartaoe {{\n  --aoeType|5econe\n  --radius|15ft\n  --origin|nearest, face\n  --minGridArea|0.25\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-5eCone',
      '!smartaoe {{\n  --aoeType|5econe\n  --radius|30ft\n  --origin|nearest, face\n  --minGridArea|0.25\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '60ft-5eCone',
      '!smartaoe {{\n  --aoeType|5econe\n  --radius|60ft\n  --origin|nearest, face\n  --minGridArea|0.25\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      'Variable-5eCone',
      '!smartaoe {{\n  --aoeType|5econe\n  --origin|nearest,face\n  --minGridArea|0.25\n  --fx|burn-fire\n}}',
      false,
    ],
    //PF cones
    [
      '15ft-PFCone',
      '!smartaoe {{\n  --aoeType|PFcone\n  --radius|15ft\n  --origin|nearest, face\n  --forceIntersection|0\n  --minGridArea|0.50\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-PFCone',
      '!smartaoe {{\n  --aoeType|PFcone\n  --radius|30ft\n  --origin|nearest\n  --forceIntersection|1\n --minGridArea|0.50\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '60ft-PFCone',
      '!smartaoe {{\n  --aoeType|PFcone\n  --radius|60ft\n  --origin|nearest\n  --forceIntersection|1\n --minGridArea|0.50\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      'Variable-PFCone',
      '!smartaoe {{\n  --aoeType|PFcone\n  --origin|nearest\n  --forceIntersection|1\n --minGridArea|0.50\n  --fx|burn-fire\n}}',
      false,
    ],
    //Normal cones, user enters cone angle
    [
      '15ft-Cone',
      '!smartaoe {{\n  --aoeType|cone, ?{Enter cone angle|90}\n  --radius|15ft\n  --minGridArea|0.50\n  --origin|nearest, face\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '30ft-Cone',
      '!smartaoe {{\n  --aoeType|cone, ?{Enter cone angle|90}\n  --radius|30ft\n  --minGridArea|0.50\n  --origin|nearest, face\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      '60ft-Cone',
      '!smartaoe {{\n  --aoeType|cone, ?{Enter cone angle|90}\n  --radius|60ft\n  --minGridArea|0.50\n  --origin|nearest, face\n  --forceIntersection|0\n  --fx|burn-fire\n}}',
      false,
    ],
    [
      'Variable-Cone',
      '!smartaoe {{\n  --aoeType|cone, ?{Enter cone angle|90}\n  --minGridArea|0.50\n  --origin|nearest, face\n  --forceIntersection|1\n  --fx|burn-fire\n}}',
      false,
    ],
  ];

  /** Stored schema versions that only need their version number updated (anything else is reset). */
  const UPGRADABLE_SCHEMAS = new Set([0.1, 'UpdateSchemaVersion']);

  /**
   * Creates the control token character (reticle default token plus CW/CCW/Trigger token actions and the preset AoE
   * abilities) when the journal has none, and tells the GM.
   *
   * @param {string} charName - The character's name.
   */
  const ensureControlTokenCharacter = function (charName) {
    const URL = 'https://s3.amazonaws.com/files.d20.io/images/219939338/Q-RiO5B4NhyaPGwc1YMz9w/max.png?1620037815'; //reticle image

    const controlTokenChars =
      findObjs(
        {
          _type: 'character',
          name: charName,
        },
        { caseInsensitive: true },
      ) || [];

    if (controlTokenChars.length === 0) {
      log(`====> From ${scriptName}: The default ${charName} character does not exist! Creating now.`);

      const charObj = {
        avatar: URL,
        name: charName,
        inplayerjournals: 'all',
        controlledby: 'all',
      };
      const newChar = createObj('character', charObj);
      if (newChar) {
        const charID = newChar.get('_id');
        const pageID = Campaign().get('playerpageid');

        //create/set the default token for the control token character
        const tokObj = {
          imgsrc: getCleanImgsrc(URL),
          represents: charID,
          name: charName,
          has_bright_light_vision: true, //UDL
          light_hassight: true, //LDL
          width: 70,
          height: 70,
          left: 100,
          top: 100,
          layer: 'objects',
          pageid: pageID,
        };

        const newTok = createObj('graphic', tokObj);
        if (newTok) {
          setDefaultTokenForCharacter(newChar, newTok);
          newTok.remove();
        }

        //create common abilities for the new character
        CONTROL_TOKEN_ABILITIES.forEach(([name, action, istokenaction]) => {
          createObj('ability', { characterid: charID, name, action, istokenaction });
        });

        log(`====> From ${scriptName}: Character (${charName}) was created.`);
        sayLine('/w gm', tr('messages.characterMade', { name: charName }));
      }
    }
  };

  /**
   * The AoE Generator macro's text: a whispered menu of plain shapes (squares, circles, lines and cones of set sizes)
   * that run the AoEControlToken character's abilities.
   *
   * @returns {string} Macro action text.
   */
  const buildGeneratorMacroText = function () {
    const arrow = `🏹`;
    const explosion = `💥`;
    return (
      `/w gm &{template:default}{{name=AoE Generator}} {{${arrow}${arrow}&nbsp;***CAST AT RANGE*** ${arrow}${arrow}&nbsp;\n` +
      `**_____Square / Cube______**&nbsp;\n` +
      `[5ft](~AoEControlToken|5ft-Square) [10ft](~AoEControlToken|10ft-Square) [20ft](~AoEControlToken|20ft-Square) [30ft](~AoEControlToken|30ft-Square) [40ft](~AoEControlToken|40ft-Square)\n` +
      `**_____Circle / Sphere______**&nbsp;\n` +
      `[5ft](~AoEControlToken|5ft-Circle) [10ft](~AoEControlToken|10ft-Circle) [20ft](~AoEControlToken|20ft-Circle) [30ft](~AoEControlToken|30ft-Circle) [40ft](~AoEControlToken|40ft-Circle)\n` +
      `**____PF Circle / Sphere____**&nbsp;\n` +
      `[5ft](~AoEControlToken|5ft-PF-Circle) [10ft](~AoEControlToken|10ft-PF-Circle) [20ft](~AoEControlToken|20ft-PF-Circle) [30ft](~AoEControlToken|30ft-PF-Circle) [40ft](~AoEControlToken|40ft-PF-Circle)\n` +
      `------------------------------------------\n` +
      `((${explosion})) ***FROM CASTER*** ((${explosion}))&nbsp;&nbsp;\n` +
      `**_____Square / Cube______**&nbsp;\n` +
      `[5ft](~AoEControlToken|5ft-Square-Caster) [10ft](~AoEControlToken|10ft-Square-Caster) [15ft](~AoEControlToken|15ft-Square-Caster) [20ft](~AoEControlToken|20ft-Square-Caster) [30ft](~AoEControlToken|30ft-Square-Caster)\n` +
      `[40ft](~AoEControlToken|40ft-Square-Caster) [Variable](~AoEControlToken|Variable-Square)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n` +
      `**_____Circle / Sphere______**&nbsp;\n` +
      `[5ft](~AoEControlToken|5ft-Circle-Caster) [10ft](~AoEControlToken|10ft-Circle-Caster) [15ft](~AoEControlToken|15ft-Circle-Caster) [20ft](~AoEControlToken|20ft-Circle-Caster) [30ft](~AoEControlToken|30ft-Circle-Caster)\n` +
      `[40ft](~AoEControlToken|40ft-Circle-Caster) [Variable](~AoEControlToken|Variable-Circle)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n` +
      `**____PF Circle / Sphere____**&nbsp;\n` +
      `[5ft](~AoEControlToken|5ft-PF-Circle-Caster) [10ft](~AoEControlToken|10ft-PF-Circle-Caster) [15ft](~AoEControlToken|15ft-PF-Circle-Caster) [20ft](~AoEControlToken|20ft-PF-Circle-Caster) [30ft](~AoEControlToken|30ft-PF-Circle-Caster)\n` +
      `[40ft](~AoEControlToken|40ft-PF-Circle-Caster) [Variable](~AoEControlToken|Variable-PF-Circle)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\n` +
      `**__________Line__________**&nbsp;\n` +
      `[30ft](~AoEControlToken|30ft-Line) [60ft](~AoEControlToken|60ft-Line) [100ft](~AoEControlToken|100ft-Line) [Variable](~AoEControlToken|Variable-Line)\n` +
      `**_______Cone (Query)______**\n` +
      `[15ft](~AoEControlToken|15ft-Cone) [30ft](~AoEControlToken|30ft-Cone) [60ft](~AoEControlToken|60ft-Cone) [Variable](~AoEControlToken|Variable-Cone)\n` +
      `**_________5e-Cone________**\n` +
      `[15ft](~AoEControlToken|15ft-5eCone) [30ft](~AoEControlToken|30ft-5eCone) [60ft](~AoEControlToken|60ft-5eCone) [Variable](~AoEControlToken|Variable-5eCone)\n` +
      `**_________PF-Cone________**\n` +
      `[15ft](~AoEControlToken|15ft-PFCone) [30ft](~AoEControlToken|30ft-PFCone) [60ft](~AoEControlToken|60ft-PFCone) [Variable](~AoEControlToken|Variable-PFCone)\n` +
      `}}`
    );
  };

  /**
   * Creates the GM's AoE Generator collections macro when there is none, and tells the GM.
   *
   * @param {string} macroName - The macro's name.
   */
  const ensureGeneratorMacro = function (macroName) {
    const menuMacros =
      findObjs(
        {
          _type: 'macro',
          name: macroName,
        },
        { caseInsensitive: true },
      ) || [];

    if (menuMacros.length === 0) {
      log(`====> From ${scriptName}: Creating collections macro: ${macroName}`);

      const actionText = buildGeneratorMacroText();

      const players = findObjs({ _type: 'player' }).filter((p) => playerIsGM(p.get('_id')));
      if (players.length === 0) {
        log(`====> From ${scriptName}: No GM found, so the collections macro (${macroName}) was not created.`);
        return;
      }
      const gmID = players[0].get('_id');

      const macro = createObj('macro', { playerid: gmID, name: macroName, visibleto: gmID, action: actionText });

      if (macro) {
        log(`====> From ${scriptName}: Collections macro (${macroName}) was created.`);
        sayLine('/w gm', tr('messages.macroMade', { name: macroName }));
      } else {
        log(`====> From ${scriptName}: Failed to create collections macro (${macroName}).`);
        sayError('/w gm', tr('messages.macroFailed', { name: macroName }));
      }
    }
  };

  /**
   * Runs on startup: logs the version, creates or resets state[scriptName] when the schema version changes, and sets
   * up the default helpers.
   * If missing, creates the 'AoEControlToken' character (reticle default token plus CW/CCW/Trigger token actions and
   * many preset AoE abilities) and the GM 'AoEGenerator' collections macro, and whispers the GM about what was
   * created. Errors are logged.
   *
   * @returns {Promise<void>} Resolves when setup is complete.
   */
  async function checkInstall() {
    log(scriptName + ' v' + version + ' initialized.');

    //delete state[scriptName];

    if (!_.has(state, scriptName) || state[scriptName].version !== schemaVersion) {
      log('  > Updating Schema to v' + schemaVersion + ' <');
      if (UPGRADABLE_SCHEMAS.has(state[scriptName]?.version)) {
        state[scriptName].version = schemaVersion;
      } else {
        resetLinks();
      }
    }

    //----------------------------------------------------------------------------------
    //  Check for existence of the default control token. Create it if it doesn't exist
    //  Also creates multiple abilities/token actions, plus a collections macro for calling up an AoE Generator chat menu
    //----------------------------------------------------------------------------------
    //declared outside the try block so the catch handler can name them (it threw a ReferenceError and hid the real error)
    const charName = 'AoEControlToken';
    const macroName = 'AoEGenerator';
    try {
      ensureControlTokenCharacter(charName);
      ensureGeneratorMacro(macroName);
    } catch (err) {
      log(`Error creating character ${charName} and/or macro ${macroName}: ${err.message}`);
    }
  }

  // ————— MENU, SETTINGS, SPELL TEMPLATES AND HELP COMMANDS —————
  // `!smartaoe menu | spells | spell | set | help` (and `!smarthelp`). A `!smartaoe` with --parameters still creates
  // an AoE (create.js).

  /** Name of the GM macro that opens the spell templates menu. */
  const SPELL_MACRO_NAME = 'AoESpells';

  /** Lists the spell templates menu can show, besides a rules edition. */
  const SPELL_LISTS = ['2014', '2024', 'tce', 'all'];

  /**
   * Sends a card to the caller of a command.
   *
   * @param {string} whisperString - '/w "name"', '/w gm' or ''.
   * @param {string} title - Card title.
   * @param {string[]} parts - Body HTML parts.
   * @returns {void}
   */
  const sayCard = function (whisperString, title, parts) {
    sendChat(scriptName, `${whisperString} ${buildCard(title, parts.join(''))}`.trim(), null, { noarchive: true });
  };

  /**
   * Whether the command came from a GM (or from another Mod).
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {boolean} True for a GM or the API.
   */
  const fromGM = (msg) => msg.playerid === 'API' || playerIsGM(msg.playerid);

  /**
   * The words after `!smartaoe` (or another command word).
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {string[]} Words, the sub-command first.
   */
  const commandWords = (msg) => msg.content.trim().split(/\s+/).slice(1);

  /**
   * A button that opens the Help handout, or runs `help` when the handout is missing.
   *
   * @returns {string} HTML anchor.
   */
  const helpButton = function () {
    const handout = findObjs({ _type: 'handout', name: HANDOUT_HELP_NAME })[0];
    const target = handout ? `http://journal.roll20.net/handout/${handout.id}` : `${COMMAND} help`;
    return buildSecondaryButton(tr('buttons.help'), target);
  };

  /**
   * Sends the main menu: spell templates, the plain shapes macro, settings and help.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const sendMainMenu = function (msg) {
    const { whisperString } = getCaller(msg, '/w gm');
    const gm = fromGM(msg);
    const parts = [
      `<div>${chatText(tr('menu.body'))}</div>`,
      buildButtonGrid(
        [
          buildButton(tr('buttons.spells'), `${COMMAND} spells`),
          buildSecondaryButton(tr('buttons.generator'), `${COMMAND} shapes`),
          helpButton(),
          gm ? buildSecondaryButton(tr('buttons.settings'), `${COMMAND} set`) : '',
        ],
        2,
      ),
    ];
    if (gm) {
      parts.push(
        buildSectionLabel(tr('menu.tools')),
        buildButtonGrid(
          [
            buildSecondaryButton(tr('buttons.macro'), `${COMMAND} spells macro`),
            buildSecondaryButton(
              tr('buttons.clearCache'),
              `!smartclearcache ?{${queryText(tr('menu.clearConfirm'))}|NO}`,
            ),
          ],
          2,
        ),
      );
    }
    sayCard(whisperString, tr('titles.menu'), parts);
  };

  /**
   * Sends the settings menu (GM only).
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const sendSettingsMenu = function (msg) {
    const { whisperString } = getCaller(msg, '/w gm');
    const config = getConfig();
    const rows = SETTINGS.map(([key, kind]) => {
      const value = config[key];
      const label = tr(`settings.${key}.label`);
      const ask = (choices) => `${COMMAND} set ${key} ?{${queryText(label)}|${choices}}`;
      let control;
      if (kind === 'boolean') {
        control = buildSecondaryButton(
          tr(value ? 'values.on' : 'values.off'),
          `${COMMAND} set ${key} ${value ? 'off' : 'on'}`,
        );
      } else if (kind === 'locale') {
        const options = LOCALE_DEFINITIONS.map((l) => `${queryText(l.nativeName || l.name)},${l.code}`).join('|');
        control = buildSecondaryButton(value, ask(options));
      } else {
        const optionLabel = (o) => tr(`settings.${key}.options.${o}`);
        const options = kind.map((o) => `${queryText(optionLabel(o))},${o}`).join('|');
        control = buildSecondaryButton(optionLabel(value), ask(options));
      }
      return buildRow(label, control, true);
    });
    sayCard(whisperString, tr('titles.settings'), [
      ...rows,
      buildButtonGrid([buildButton(tr('buttons.menu'), `${COMMAND} menu`), helpButton()], 2),
    ]);
  };

  /**
   * Handles `!smartaoe set [<setting> <value>]` (GM only): shows the settings, or changes one and shows them again.
   * Changing the language or the spell rules rebuilds the Help handout.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const handleSetCommand = function (msg) {
    const { whisperString } = getCaller(msg, '/w gm');
    if (!fromGM(msg)) {
      sayError(whisperString, tr('errors.gmOnly'));
      return;
    }
    const [, key, ...rest] = commandWords(msg);
    if (key === 'reset') {
      resetConfig();
      installHandout();
    } else if (key) {
      const value = rest.join(' ');
      if (!setConfigValue(key, value).ok) {
        sayError(whisperString, `${tr('errors.badSetting', { key, value })} ${tr('errors.badSettingHint')}`);
        return;
      }
      if (key === 'language' || key === 'spellRules') installHandout();
    }
    sendSettingsMenu(msg);
  };

  /**
   * Builds one spell template's button for the menu: its name (⟳ when it lasts) and its shape as the tooltip.
   *
   * @param {object} spell - Template.
   * @param {string} rules - '2014' or '2024'.
   * @returns {string} HTML anchor.
   */
  const spellButton = function (spell, rules) {
    const html = buildSecondaryButton(`${spell.name}${spell.lasting ? ' ⟳' : ''}`, `${COMMAND} spell ${spell.key}`);
    return html.replace('<a ', `<a title="${escapeHtml(spellShapeText(spell, rules, getConfig().language))}" `);
  };

  /**
   * Sends the spell templates menu for a list: a rules edition (its Player's Handbook and Tasha's), Tasha's alone, or
   * every book.
   *
   * @param {object} msg - Roll20 chat message.
   * @param {string} [list] - '2014', '2024', 'tce' or 'all' (default: the spellRules setting).
   * @returns {void}
   */
  const sendSpellsMenu = function (msg, list) {
    const { whisperString } = getCaller(msg, '/w gm');
    const rules = getConfig().spellRules;
    const chosen = SPELL_LISTS.includes(list) ? list : rules;
    let spells;
    if (chosen === 'all') spells = SPELL_TEMPLATES;
    else if (chosen === 'tce') spells = SPELL_TEMPLATES.filter((s) => s.books.includes('tce'));
    else spells = spellsForRules(chosen);
    const shownRules = SPELL_RULES_OPTIONS.includes(chosen) ? chosen : rules;
    const listName = chosen === 'tce' ? tr('spells.books.tce') : tr(`spells.lists.${chosen}`);
    sayCard(whisperString, tr('titles.spells'), [
      `<div>${chatText(tr('spells.intro'))}</div>`,
      buildNote(tr('spells.listFor', { list: listName })),
      buildButtonGrid(
        spells.map((s) => spellButton(s, shownRules)),
        2,
      ),
      buildButtonGrid(
        [
          buildSecondaryButton(tr('buttons.rules2024'), `${COMMAND} spells 2024`),
          buildSecondaryButton(tr('buttons.rules2014'), `${COMMAND} spells 2014`),
          buildSecondaryButton(tr('spells.books.tce'), `${COMMAND} spells tce`),
          buildSecondaryButton(tr('buttons.allBooks'), `${COMMAND} spells all`),
        ],
        4,
      ),
    ]);
  };

  /**
   * Creates or updates the GM's AoESpells macro, which opens the spell templates menu.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const makeSpellMacro = function (msg) {
    const { whisperString } = getCaller(msg, '/w gm');
    if (!fromGM(msg)) {
      sayError(whisperString, tr('errors.gmOnly'));
      return;
    }
    const action = `${COMMAND} spells`;
    const existing = findObjs({ _type: 'macro', name: SPELL_MACRO_NAME })[0];
    if (existing) {
      existing.set('action', action);
      sayLine(whisperString, tr('spells.macroUpdated', { macro: SPELL_MACRO_NAME }));
      return;
    }
    const playerid =
      msg.playerid === 'API' ? findObjs({ _type: 'player' }).find((p) => playerIsGM(p.id))?.id : msg.playerid;
    if (!playerid) return;
    createObj('macro', { playerid, name: SPELL_MACRO_NAME, visibleto: playerid, action, istokenaction: true });
    sayLine(whisperString, tr('spells.macroMade', { macro: SPELL_MACRO_NAME }));
  };

  /**
   * Handles `!smartaoe spells [2014|2024|tce|all|macro]`.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const handleSpellsCommand = function (msg) {
    const [, list] = commandWords(msg);
    if (list?.toLowerCase() === 'macro') {
      makeSpellMacro(msg);
      return;
    }
    sendSpellsMenu(msg, list?.toLowerCase());
  };

  /**
   * Handles `!smartaoe spell <name> [--param|value …]`: creates the template's AoE for the selected token, with the
   * extra parameters after the template's own (so they can replace them).
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleSpellCommand = async function (msg) {
    const { whisperString } = getCaller(msg);
    const rest = msg.content.trim().replace(/^\S+\s+spell\s*/i, '');
    const flag = rest.indexOf('--');
    const name = (flag === -1 ? rest : rest.slice(0, flag)).trim();
    const extra = flag === -1 ? '' : rest.slice(flag);
    const spell = findSpellTemplate(name);
    if (!spell) {
      sayError(whisperString, tr('spells.unknown', { name }));
      return;
    }
    //one line: the parser only unwraps {{ }} that has no line breaks inside
    const params = spellParameterLines(spell, getConfig().spellRules).join(' ');
    await handleCreateAoeCommand({ ...msg, content: `${COMMAND} ${params} ${extra}`.trim() });
  };

  /**
   * Handles `!smartaoe help` and `!smarthelp`: rebuilds the help handout and whispers the caller a link to it.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const handleHelpCommand = function (msg) {
    const { whisperString } = getCaller(msg, '/w gm');
    const handout = installHandout();
    if (!handout) {
      sayError(whisperString, tr('messages.helpMissing'));
      return;
    }
    const link = `<a href="http://journal.roll20.net/handout/${handout.id}" style="color:${COLOR_ACCENT};background:${COLOR_CARD_BG_BOTTOM}">${chatText(tr('messages.helpLink'))}</a>`;
    sendChat(scriptName, `${whisperString} ${buildLine(link)}`.trim(), null, { noarchive: true });
  };

  /**
   * Handles `!smartclearcache`. Resets SmartAoE's links, unlinking every AoE in the campaign (existing paths and control
   * tokens are left on the board), and tells the caller. From the menu's button the GM must type YES first.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const handleClearCacheCommand = function (msg) {
    const { whisperString } = getCaller(msg);
    const [answer] = commandWords(msg);
    if (answer !== undefined && answer.toUpperCase() !== 'YES') return;
    resetLinks();
    sayLine(whisperString, tr('messages.cacheCleared'));
  };

  /**
   * Handles `!smartaoe shapes`: whispers the AoE Generator menu of plain shapes (the same as the AoEGenerator macro).
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {void}
   */
  const sendShapesMenu = function (msg) {
    const { whisperString } = getCaller(msg, '/w gm');
    sendChat(scriptName, buildGeneratorMacroText().replace(/^\/w gm/, whisperString || '/w gm'), null, {
      noarchive: true,
    });
  };

  /** Sub-commands of `!smartaoe`, matched on the first word after it. */
  const SUB_COMMANDS = {
    menu: sendMainMenu,
    shapes: sendShapesMenu,
    spells: handleSpellsCommand,
    spell: handleSpellCommand,
    set: handleSetCommand,
    settings: handleSetCommand,
    help: handleHelpCommand,
  };

  /**
   * The `!smartaoe` sub-command a message asks for, if any.
   *
   * @param {string} content - Lower-cased message text.
   * @returns {Function|undefined} Its handler.
   */
  const findSubCommand = function (content) {
    const m = /^!smartaoe\s+([a-z]+)(?:\s|$)/.exec(content);
    return m && Object.hasOwn(SUB_COMMANDS, m[1]) ? SUB_COMMANDS[m[1]] : undefined;
  };

  // ————— WELCOME AND READY CARDS —————
  // The welcome card (first install) and the ready card (each sandbox start, when the GM turns on "Show the ready
  // message at load"). House pattern for every Mod (reference: GMEyesOnly src/ready.js): off by default; Menu, Help,
  // Settings and Hide-at-load buttons.

  /**
   * Builds the ready card's body.
   *
   * @returns {string} HTML.
   */
  const buildReadyBody = function () {
    return [
      `<div>${rich('ready.body', { version })}</div>`,
      buildButtonGrid(
        [
          buildButton(tr('buttons.menu'), `${COMMAND} menu`),
          helpButton(),
          buildSecondaryButton(tr('buttons.settings'), `${COMMAND} set`),
          buildSecondaryButton(tr('buttons.hideReady'), `${COMMAND} set showReadyMessage off`),
        ],
        2,
      ),
    ].join('');
  };

  /**
   * Builds the welcome card's body (first install only).
   *
   * @returns {string} HTML.
   */
  const buildWelcomeBody = function () {
    return [
      `<div>${rich('welcome.body', { version })}</div>`,
      buildButtonGrid(
        [
          buildButton(tr('buttons.menu'), `${COMMAND} menu`),
          buildButton(tr('buttons.spells'), `${COMMAND} spells`),
          helpButton(),
          buildSecondaryButton(tr('buttons.settings'), `${COMMAND} set`),
        ],
        2,
      ),
      buildNote(tr('ready.hint', { setting: tr('settings.showReadyMessage.label') })),
    ].join('');
  };

  /**
   * Whispers the GM the welcome card on first install, or the ready card when the setting is on. Call once from the
   * ready handler, after the Help handout is made (so the Help button can open it).
   *
   * @returns {'welcome'|'ready'|''} Which card was sent.
   */
  const sendStartMessage = function () {
    const s = getState();
    let body = '';
    let sent = '';
    if (!s.notices.installed) {
      s.notices.installed = true;
      body = buildWelcomeBody();
      sent = 'welcome';
    } else if (getConfig().showReadyMessage) {
      body = buildReadyBody();
      sent = 'ready';
    }
    if (body) sendChat(scriptName, `/w gm ${buildCard(scriptName, body)}`, null, { noarchive: true });
    return sent;
  };

  // ————— CHAT CARD OUTPUT —————

  /**
   * Builds the opening HTML of the chat card: the outer container and the title/subtitle header.
   * The subtitle is leftsub and rightsub joined by subtitleseperator, or whichever one is non-empty. Style
   * placeholders are filled from cardParameters.
   *
   * @param {object} cardParameters - Chat card style/content settings (title, leftsub, rightsub, subtitleseperator,
   *   colours, fonts).
   * @returns {string} HTML for the card header (outer divs are closed later by buildTableBody/buildGMOutput).
   */
  const buildTitle = function (cardParameters) {
    let subtitle = '';
    if (cardParameters.leftsub !== '' && cardParameters.rightsub !== '') {
      subtitle = cardParameters.leftsub + cardParameters.subtitleseperator + cardParameters.rightsub;
    }
    if (cardParameters.leftsub !== '' && cardParameters.rightsub === '') {
      subtitle = cardParameters.leftsub;
    }
    if (cardParameters.leftsub === '' && cardParameters.rightsub !== '') {
      subtitle = cardParameters.rightsub;
    }

    const icon = HANDOUT_ICON
      ? `<img src="${HANDOUT_ICON}" alt="" style="width:18px;height:18px;vertical-align:middle;margin:-2px 6px 0 0;border:none;border-radius:3px">`
      : '';
    let output =
      `<div style="margin-left:!{leftmargin};width:272px;background:!{tablebgcolor};color:!{oddrowfontcolor};border-radius:!{tableborderradius}">` +
      `<div style="display: table; border: !{tableborder}; background-color: !{tablebgcolor}; width: 270px; text-align: left; border-radius: !{tableborderradius}; border-collapse: separate; box-shadow: !{tableshadow}">` +
      `<div style="display: table-header-group; background-image: !{titlecardbackground}; border-bottom: !{titlecardbottomborder};">` +
      `<div style="display: table-row;">` +
      `<div style="display: table-cell; padding: 2px 2px; text-align: center; border-bottom: !{titlecardbottomborder}border-top-left-radius: !{tableborderradius};border-top-right-radius: !{tableborderradius};">` +
      `<span style="font-family: !{titlefontface}; font-style:normal; font-size: !{titlefontsize}; line-height: !{titlefontlineheight}; font-weight: bold; color: !{titlefontcolor}; text-shadow: -1px 1px 0 #000, 1px 1px 0 #000, 1px -1px 0 #000, -1px -1px 0 #000;">${icon}${cardParameters.title}</span>` +
      `<br><span style="font-family: !{subtitlefontface}; font-variant: normal; font-size: !{subtitlefontsize}; font-style:normal; font-weight: bold; color: !{subtitlefontcolor}; ">${subtitle}</span>` +
      `</div>` +
      `</div>` +
      `</div>`;
    output = replaceStyleInformation(output, cardParameters);
    return output;
  };

  //Inline roll for a plain-number damage formula. Roll20 can't start an inline roll with a negative number,
  //so healing amounts are written as "0 - n". Non-numeric values count as 0.
  /**
   * Turns a plain-number damage value into an inline-roll string. Negative (healing) values are written as '0 - n'
   * because Roll20 inline rolls cannot start with a negative number.
   *
   * @param {number} base - Flat damage amount; non-finite values are treated as 0.
   * @returns {string} Inline-roll string such as '[[5]]' or '[[0 - 5]]'.
   */
  const baseDamageFormula = function (base) {
    const n = Number.isFinite(base) ? base : 0;
    return n < 0 ? `[[0 - ${Math.abs(n)}]]` : `[[${n}]]`;
  };

  //Damage row(s) for the chat card: every damage roll with a non-zero result is shown, so formula 2
  //still appears when formula 1 is absent. Returns '' when there is no damage to show.
  /**
   * Builds the damage section of the chat card from the rolled damage results. Every roll with a non-zero result is
   * shown, so damage 2 still appears when damage 1 is absent.
   *
   * @param {object[]} damageRolls - Damage roll results, each with styled_1 (inline-roll HTML) and result_1 (array of
   *   totals).
   * @param {object} aoeLink - AoE link object from state; supplies damageType1/damageType2 and cardParameters.
   * @returns {string} HTML for the damage row, or '' when there is no damage to show.
   */
  const buildDamageRows = function (damageRolls, aoeLink) {
    const shown = damageRolls
      .map((r, idx) => {
        return {
          styled: r.styled_1,
          type: idx === 0 ? aoeLink.damageType1 : aoeLink.damageType2,
          value: r.result_1 ? r.result_1[0] : 0,
        };
      })
      .filter((r) => r.value);
    if (shown.length === 0) {
      return '';
    }
    const second = shown[1] || { styled: '', type: '' };
    return buildDamageRow(aoeLink.cardParameters, shown[0].styled, shown[0].type, second.styled, second.type);
  };

  /**
   * Builds a one-row HTML table showing one or two damage rolls with their damage types.
   *
   * @param {object} cardParameters - Chat card style settings used to fill placeholders.
   * @param {string} damRoll1 - Inline-roll HTML for the first damage roll.
   * @param {string} damType1 - Damage type label for the first roll.
   * @param {string} [damRoll2=''] - Inline-roll HTML for the second damage roll; omitted from the row when empty.
   * @param {string} [damType2=''] - Damage type label for the second roll.
   * @returns {string} HTML table for the damage row.
   */
  const buildDamageRow = function (cardParameters, damRoll1, damType1, damRoll2 = '', damType2 = '') {
    const damageCell = (roll, type) =>
      `<td style="width:270px;padding:3px;line-height: !{lineheight};width:100%;vertical-align:middle;text-align:center;font-weight:bold; font-size:!{bodyfontsize}; font-family: !{bodyfontface}">` +
      `<span>${escapeHtml(tr('card.dmg'))}</span>` +
      `${roll}` +
      `<span>${type}</span>` +
      `</td>`;

    let rowData = damageCell(damRoll1, damType1);
    if (damRoll2 !== '') {
      rowData = rowData + damageCell(damRoll2, damType2);
    }

    let output =
      `<table style="width:270px; border-collapse:collapse; table-layout:fixed; width 270px; font-size:!{bodyfontsize}; font-family: !{bodyfontface}; border-bottom: 1px solid #4f6276;">` +
      `<tr style="background: !{tablebgcolor}; text-align:center">${rowData}</tr>` +
      `</table>`;

    output = replaceStyleInformation(output, cardParameters);
    return output;
  };

  /**
   * Colours for the next row of the saving-throw table, alternating odd/even rows via the shared row counter.
   *
   * @param {object} cardParameters - Chat card style settings, including odd/even row colours.
   * @returns {{rowBackground:string, fontColor:string}} Background and text colour for the row.
   */
  const nextRowColors = function (cardParameters) {
    cardCounters.rows += 1;
    return cardCounters.rows % 2 === 0
      ? { rowBackground: cardParameters.evenrowbackground, fontColor: cardParameters.evenrowfontcolor }
      : { rowBackground: cardParameters.oddrowbackground, fontColor: cardParameters.oddrowfontcolor };
  };

  /**
   * Builds the header row (Target / Roll / P/F? / Dam.) of the saving-throw table.
   * Increments the shared row counter to choose the odd/even row colours.
   *
   * @param {object} cardParameters - Chat card style settings, including odd/even row colours.
   * @returns {string} HTML <tr> for the save table header.
   */
  const buildSaveHeaderRow = function (cardParameters) {
    const { rowBackground, fontColor } = nextRowColors(cardParameters);

    let output =
      `<tr style="background: ${rowBackground}; color:${fontColor}; text-align:center;border-bottom: 1px solid #4f6276;">` +
      `<td style="width:150px;padding:3px;width:85%;vertical-align:middle;text-align:left;font-weight:bolder;">${escapeHtml(tr('card.target'))}</td>` +
      `<td style="width:30px;text-align:center;font-weight:bold;padding: 2px 2px">${escapeHtml(tr('card.roll'))}</td>` +
      `<td style="width:40px;text-align:center; font-weight:bold; padding: 2px 2px">${escapeHtml(tr('card.passFail'))}</td>` +
      `<td style="width:50px;font-weight:bold; padding: 2px 2px">${escapeHtml(tr('card.damage'))}</td>` +
      `</tr>`;
    output = replaceStyleInformation(output, cardParameters);
    return output;
  };

  /**
   * Wraps the GM-only save rows (e.g. tokens on the GM layer) in their own table for a separate whisper to the GM.
   * Closes the outer card divs opened by buildTitle.
   *
   * @param {string} saveRows - Concatenated HTML <tr> rows for GM-only targets.
   * @param {object} cardParameters - Chat card style settings used to fill placeholders.
   * @returns {string} HTML table for the GM whisper.
   */
  const buildGMOutput = function (saveRows, cardParameters) {
    let output =
      `<div style="margin-left:!{leftmargin};width:272px;background:!{tablebgcolor};color:!{oddrowfontcolor};border:!{tableborder}border-radius:!{tableborderradius}">` +
      `<table style="width:270px; border-collapse:collapse; table-layout:fixed; font-size:!{bodyfontsize}; font-family: !{bodyfontface}">` +
      `<tr>` +
      `<td style="width:150px;padding:3px;width:85%;vertical-align:middle;text-align:left;font-weight:bolder;"></td>` +
      `<td style="width:30px;text-align:center;font-weight:bold;padding: 2px 2px"></td>` +
      `<td style="width:40px;text-align:center; font-weight:bold; padding: 2px 2px"></td>` +
      `<td style="width:50px;font-weight:bold; padding: 2px 2px"></td>` +
      `</tr>` +
      `${saveRows}` +
      `</table></div></div>`;

    output = replaceStyleInformation(output, cardParameters);
    return output;
  };

  /**
   * Assembles the saving-throw table from the header row, the save rows and the description row, and closes the outer
   * card divs opened by buildTitle.
   *
   * @param {string} saveHeaderRow - HTML header row ('' to omit).
   * @param {string} saveRows - Concatenated HTML save rows ('' to omit).
   * @param {string} descRow - HTML description row ('' to omit).
   * @param {object} cardParameters - Chat card style settings used to fill placeholders.
   * @returns {string} HTML for the table body and card closing tags.
   */
  const buildTableBody = function (saveHeaderRow, saveRows, descRow, cardParameters) {
    let output =
      `<table style="width:270px; border-collapse:collapse; table-layout:fixed; font-size:!{bodyfontsize}; font-family: !{bodyfontface}">` +
      `${saveHeaderRow}` +
      `${saveRows}` +
      `${descRow}` +
      `</table></div></div>`;

    output = replaceStyleInformation(output, cardParameters);
    return output;
  };

  /**
   * Builds one target's row in the saving-throw table: token image (ping-pull link), name, save roll(s), a P/F badge
   * and the damage taken.
   * Unless damage is auto-applied, the P/F badge is a button that runs !smartapply with the damage details.
   * Increments the shared row counter for row colours.
   *
   * @param {object} target - The target, from processTokenRolls: pic, id, layer ('gmlayer' makes the ping GM-only and
   *   the damage message a GM whisper), styled_1 and styled_2 (save roll HTML) and roll2x (show the second roll).
   * @param {object} row - What happened: name (shown), success (passed its save), damage (amounts, joined with '/'),
   *   marker (status markers to apply, '::' separators) and RVI (resist/vulnerable/immune letters).
   * @param {object} aoeLink - The AoE: autoApply (no !smartapply link when damage was applied already), damageBar,
   *   zeroHPmarker, removeAtZero, cardParameters and whisperResults.
   * @param {string} whisperString - Whisper prefix passed to !smartapply.
   * @returns {{layer:string, output:string}} The token layer and the row HTML.
   */
  const buildSaveRow = function (target, row, aoeLink, whisperString) {
    const { pic: imageURL, id, layer, styled_1: saveInline1, styled_2: saveInline2, roll2x } = target;
    const { name, success, damage: dam, RVI } = row;
    const { autoApply, damageBar: bar, removeAtZero, cardParameters, whisperResults } = aoeLink;
    let markerString = row.marker;
    let zeroHPmarker = aoeLink.zeroHPmarker;
    let damString = dam.join('/');
    markerString = markerString.replaceAll('::', '%%');
    zeroHPmarker = zeroHPmarker.replaceAll('::', '%%');
    if (markerString === '') {
      markerString = 'n/a';
    }
    if (zeroHPmarker === '') {
      zeroHPmarker = 'n/a';
    }
    const gmWhisperDamageMsg = layer === 'gmlayer' || whisperResults ? 'true' : 'false';

    const removeAtZeroMsg = removeAtZero ? 'true' : 'false';
    const barString = bar.join(',');

    //replace some problem characters before creating the !smartapply button action text. These will get un-replaced when triggered
    const tempName = name.replaceAll("'", '%apostrophe%').replaceAll('`', '%backtick%');

    const applyDamLink = autoApply
      ? ''
      : ` href='!smartapply --args|${id}|"${tempName}"|${barString}|${damString}|${markerString}|${zeroHPmarker}|${removeAtZeroMsg}|${gmWhisperDamageMsg}|${whisperString}'`;
    damString = damString.replaceAll('/', ' / ');

    let RVI_output = '';
    if (RVI.length > 0) {
      RVI_output = `<span style="font-size: 10px; vertical-align: super">${RVI}</span>`;
    }

    const { rowBackground, fontColor } = nextRowColors(cardParameters);

    //P/F badge: green "P" for a pass, red "F" for a fail; a button for !smartapply unless damage was auto-applied
    const result = `<td style="text-align:center"><a style="font-weight:bold;color:#ffffff;background:${success ? '#3FB315' : '#b50e0c'};border:1px solid #4f6276;padding:2px;cursor:pointer"${applyDamLink}>${escapeHtml(tr(success ? 'card.pass' : 'card.fail'))}</a></td>`;

    //ping-pull for tokens on gm layer will only be visible to gm. Otherwise, all players see ping-pull
    const pingCmd = layer === 'gmlayer' ? '!smartpinggm' : '!smartpingall';

    let output =
      `<tr style="background: ${rowBackground}; color:${fontColor}">` +
      `<td style="padding:3px;height:25px">` +
      `<div style ="float:left;">` +
      `<a style="display:inline-block;vertical-align:middle;margin-right:4px;border-style:none;margin:0px;padding:0px;background: ${rowBackground}; cursor:pointer;" href="${pingCmd} ${id}">` +
      `<img style ="height:25px;width:25px;" src ="${imageURL}"></img>` +
      `</a>` +
      `</div>` +
      `<span style="vertical-align:middle;font-weight:bolder">${name}</span>` +
      RVI_output +
      `</td>` +
      `<td style="text-align:center">` +
      `${saveInline1}${roll2x ? saveInline2 : ''}` +
      `</td>` +
      `${result}` +
      `<td style="text-align:center; font-weight:bold">${damString}</td>` +
      `</tr>`;

    output = replaceStyleInformation(output, cardParameters);

    return { layer: layer, output: output };
  };

  /**
   * Builds the description row shown at the bottom of the saving-throw table.
   *
   * @param {string} descText - Description text or HTML.
   * @param {object} cardParameters - Chat card style settings used to fill placeholders.
   * @returns {string} HTML for the description row.
   */
  const buildDescRow = function (descText, cardParameters) {
    let output =
      `<desc style="background: !{tablebgcolor}; border-bottom-left-radius: !{tableborderradius};border-bottom-right-radius: !{tableborderradius};">` +
      `<td colspan="4">` +
      `<div style="text-align:justify;text-justify:inter-word; margin:2px 2px 2px 2px;border-top: 1px solid #4f6276;">${descText}</div>` +
      `</td>` +
      `</desc>`;

    output = replaceStyleInformation(output, cardParameters);
    return output;
  };

  /**
   * Replaces every !{styleName} placeholder in an HTML string with the matching value from cardParameters.
   *
   * @param {string} outputLine - HTML containing !{...} placeholders.
   * @param {object} cardParmeters - Chat card style settings keyed by placeholder name.
   * @returns {string} HTML with the known placeholders filled in.
   */
  const replaceStyleInformation = function (outputLine, cardParmeters) {
    const styleList = [
      'tableborder',
      'tablebgcolor',
      'tableborderradius',
      'tableshadow',
      'titlecardbackground',
      'titlecardbottomborder',
      'titlefontsize',
      'titlefontlineheight',
      'titlefontcolor',
      'bodyfontsize',
      'subtitlefontsize',
      'subtitlefontcolor',
      'titlefontface',
      'bodyfontface',
      'subtitlefontface',
      'buttonbackground',
      'buttontextcolor',
      'buttonbordercolor',
      'dicefontcolor',
      'dicefontsize',
      'descriptiontext',
      'leftmargin',
      'oddrowfontcolor',
    ];

    for (const style of styleList) {
      outputLine = outputLine.replaceAll('!{' + style + '}', cardParmeters[style]);
    }
    return outputLine;
  };

  // ————— RESULTS OUTPUT —————
  //this was modified from Jakob's group-check api script

  //roll results arrive as arrays (one entry per inline roll in the line). Turn them into numbers before doing maths:
  //"[5] + 2" used to give "52", and a line with two rolls compared as NaN
  const lineTotal = (vals) => [vals].flat().reduce((sum, v) => sum + (Number(v) || 0), 0);
  const firstRoll = (vals) => Number([vals].flat()[0]) || 0;

  /**
   * The save roll that counts. With advantage (roll2x) the higher of the two counts and the other is greyed out.
   *
   * @param {object} o - The target's roll entry (its styled rolls may be greyed out).
   * @param {string[]} RVI - Letters for the card (gets 'A' with advantage).
   * @returns {number} The save roll.
   */
  const countedSaveRoll = function (o, RVI) {
    let saveRoll = firstRoll(o.result_1);
    if (o.roll2x) {
      RVI.push('A'); //rolling with advantage
      if (o.result_1[0] >= o.result_2[0]) {
        o.styled_2 = o.styled_2.replace('color:#000000', 'color:#999999');
      } else if (o.result_2[0] > o.result_1[0]) {
        saveRoll = firstRoll(o.result_2);
        o.styled_1 = o.styled_1.replace('color:#000000', 'color:#999999');
      }
    }
    return saveRoll;
  };

  /** The target lists checked for a damage type, the letter shown on the card, and the rule that applies. */
  const RVI_RULES = [
    ['vulnerabilities', 'V', 'vulnerableRule'],
    ['resistances', 'R', 'resistanceRule'],
    ['immunities', 'I', 'immunityRule'],
  ];

  /**
   * Applies the target's vulnerability, resistance and immunity (in that order) to one damage type.
   *
   * @param {number} damage - The damage rolled.
   * @param {string} damageType - The damage type (lower case), or '' for none.
   * @param {object} o - The target's roll entry.
   * @param {object} aoeLink - The AoE link (its rules).
   * @param {string[]} RVI - Letters for the card (added to).
   * @returns {number} The damage after the rules.
   */
  const applyRVI = function (damage, damageType, o, aoeLink, RVI) {
    if (damageType === '') {
      return damage;
    }
    let result = damage;
    RVI_RULES.forEach(([list, letter, rule]) => {
      if (o[list].includes(damageType)) {
        result = applyMathRule(result, aoeLink[rule]);
        pushUniqueElementToArray(RVI, letter);
      }
    });
    return result;
  };

  /**
   * Works out one target's result: its save, the damage of each type after resistances and the save rule, and the
   * pass or fail marker (applied now with --autoApply, and the damage too). Damage messages are added to the public
   * or GM list.
   *
   * @param {object} o - The target's roll entry.
   * @param {object[]} damageRolls - The rolled damage.
   * @param {object} aoeLink - The AoE link.
   * @param {object} out - publicDamage and gmDamage message lists, and whisperString.
   * @returns {{row: object, failed: boolean}} The card row and whether the save failed.
   */
  const resolveTarget = function (o, damageRolls, aoeLink, out) {
    const RVI = []; //Resistances, Vulnerabilities, Immunities
    const saveRoll = countedSaveRoll(o, RVI);
    const damages = [applyRVI(lineTotal(damageRolls[0].result_1), aoeLink.damageType1.toLowerCase(), o, aoeLink, RVI)];
    if (damageRolls.length > 1) {
      damages.push(applyRVI(lineTotal(damageRolls[1].result_1), aoeLink.damageType2.toLowerCase(), o, aoeLink, RVI));
    }

    const success = saveRoll >= o.DC;
    const thisDamage = success ? damages.map((d) => applyMathRule(d, aoeLink.damageSaveRule)) : damages;
    const marker = success ? aoeLink.conditionPass : aoeLink.conditionFail;
    if (marker && aoeLink.autoApply) {
      addStatusMarkers(o.id, marker);
    }

    let name = o.name; //override for ApplyDamage function
    if (aoeLink.hideNames) {
      cardCounters.targets += 1;
      name = tr('card.unnamed', { n: cardCounters.targets });
    }

    if (aoeLink.autoApply) {
      const damMsg = applyDamage(o.id, name, aoeLink.damageBar, thisDamage, aoeLink.zeroHPmarker, aoeLink.removeAtZero);
      if (damMsg !== '') {
        const toGM = o.layer === 'gmlayer' || aoeLink.whisperResults;
        (toGM ? out.gmDamage : out.publicDamage).push(damMsg);
      }
    }

    const row = buildSaveRow(
      o,
      { name, success, damage: thisDamage, marker, RVI: RVI.join(',') },
      aoeLink,
      out.whisperString,
    );
    return { row, failed: !success };
  };

  /**
   * Takes the rolled saving throws, works out each target's damage (save rule plus resistances, vulnerabilities and
   * immunities) and pass/fail markers, optionally auto-applies damage and markers, applies any caster condition, and
   * sends the public chat card plus GM-whispered rows and damage summaries.
   *
   * @param {object[][]} messages - sendChat callback messages for the save rolls, one per target.
   * @param {object[]} damageRolls - Formatted damage roll entries.
   * @param {object[]} tokenRolls - Target entries from processTokenRolls (mutated with roll results).
   * @param {object} aoeLink - AoE link from state.
   */
  const processFinalMessages = function (messages, damageRolls, tokenRolls, aoeLink) {
    const whisperString = aoeLink.whisperAll ? aoeLink.whisperString || '' : '';
    const out = { publicDamage: [], gmDamage: [], whisperString };

    attachRollResults(messages, tokenRolls);

    // Format rows of output
    const outputNew = buildTitle(aoeLink.cardParameters) + buildDamageRows(damageRolls, aoeLink);
    const saveHeaderRow = buildSaveHeaderRow(aoeLink.cardParameters);

    //Calculate damage and status markers based on individual saving throws
    const results = tokenRolls.map((o) => resolveTarget(o, damageRolls, aoeLink, out));
    const saveRolls = results.map((r) => r.row);

    //the caster's own marker goes on every time, or with "onFail" only when somebody failed their save
    if (aoeLink.casterCondition && (!aoeLink.casterConditionOnFail || results.some((r) => r.failed))) {
      addStatusMarkers(aoeLink.originTokID, aoeLink.casterCondition);
    }

    const toGM = (r) => r.layer === 'gmlayer' || aoeLink.whisperResults;
    const publicSaveRolls = saveRolls
      .filter((r) => !toGM(r))
      .map((e) => e.output)
      .join('');
    const gmSaveRolls = saveRolls
      .filter(toGM)
      .map((e) => e.output)
      .join('');

    const descRow = buildDescRow(aoeLink.cardParameters.descriptiontext, aoeLink.cardParameters);
    const publicOutput = outputNew + buildTableBody(saveHeaderRow, publicSaveRolls, descRow, aoeLink.cardParameters);

    //public output
    sendChat(scriptName, `${whisperString} ${publicOutput}`);
    if (out.publicDamage.length > 0) {
      sendChat(scriptName, `${whisperString} ${damageLines(out.publicDamage)}`.trim());
    }

    //GM output
    if (gmSaveRolls) {
      sendChat(scriptName, `/w gm ${buildGMOutput(gmSaveRolls, aoeLink.cardParameters)}`);
    }
    if (out.gmDamage.length > 0) {
      sendChat(scriptName, `/w gm ${damageLines(out.gmDamage)}`);
    }
  };

  /**
   * Posts a public chat message reporting an error that happened while processing rolls.
   *
   * @param {*} err - Error or message from the failed roll promise.
   */
  const sendErrorMessage = function (err) {
    sayError('', tr('errors.rollsFailed', { message: err?.message ?? err }));
  };

  /**
   * Formats rolled damage results, then either rolls every target's save (and continues in processFinalMessages) or,
   * if there are no targets, sends the damage-only chat card. Mutates damageRolls.
   *
   * @param {object[][]} messages - sendChat callback messages for the damage rolls.
   * @param {object[]} damageRolls - Damage roll entries ({formula}) to populate.
   * @param {object[]} tokenRolls - Target entries from processTokenRolls.
   * @param {object} aoeLink - AoE link from state (card parameters, whisper settings, etc.).
   */
  const processMessagesMaster = function (messages, damageRolls, tokenRolls, aoeLink) {
    //takes all the rolls that were processed thru the Roll20 die roller for all tokens and formats them.
    //   then, we will format the final chat output
    let whisperString = '';
    attachRollResults(messages, damageRolls);

    if (tokenRolls.length > 0) {
      Promise.all(
        tokenRolls.map(
          (o) =>
            new Promise((resolve) => {
              const rollText = o.roll2x ? `${o.formula}<br>${o.formula}` : o.formula;
              sendChat('', `${rollText}`, resolve);
            }),
        ),
      )
        .then(async (messages) => processFinalMessages(messages, damageRolls, tokenRolls, aoeLink))
        .catch((err) => sendErrorMessage(err));
    } else {
      let output = buildTitle(aoeLink.cardParameters);
      const damageOutput = buildDamageRows(damageRolls, aoeLink);

      if (damageOutput) {
        output = output + damageOutput;

        const descRow = buildDescRow(aoeLink.cardParameters.descriptiontext, aoeLink.cardParameters);
        output = output + buildTableBody('', '', descRow, aoeLink.cardParameters);

        if (aoeLink.whisperAll) {
          whisperString = aoeLink.whisperString;
        }
        sendChat(scriptName, `${whisperString} ${output}`);
      }
    }
  };

  /**
   * Builds the damage and healing lines posted after a results card as one-line messages.
   *
   * @param {string[]} lines - Plain-text lines.
   * @returns {string} HTML.
   */
  const damageLines = (lines) => buildLine(lines.map(chatText).join('<br>'));

  // ————— !smarttrigger —————

  /**
   * Whispers a short notice to the caller without archiving it.
   *
   * @param {string} whisperString - Whisper prefix for the caller.
   * @param {string} text - The notice.
   */
  const whisperNotice = (whisperString, text) => sayError(whisperString, text);

  /**
   * Reads `!smarttrigger [controlTokenID] [targetTokenID]`: the AoE's token (selected, or by id) and, for a single
   * target trigger, the target token. Whispers the reason when one cannot be found.
   *
   * @param {object} msg - Roll20 chat message.
   * @param {string} whisperString - Whisper prefix for the caller.
   * @returns {{tok: object, targetTok: (object|undefined)}|undefined} The tokens, or undefined.
   */
  const readTriggerTokens = function (msg, whisperString) {
    const args = msg.content.split(/\s+/);
    let tok;
    let targetTok;
    if (args.length === 1) {
      //no ids passed - standard trigger that affects all toks in range
      tok = findTriggerToken(msg.selected);
    } else {
      tok = getObj('graphic', args[1]);
      if (args[2]) {
        //target id passed, this is a trigger for a single target (e.g. effect that happens on the targets turn rather than one a caster's turn)
        targetTok = getObj('graphic', args[2]);
        if (!targetTok) {
          whisperNotice(whisperString, tr('errors.noToken', { id: args[2] }));
          return undefined;
        }
      }
      //"!smarttrigger <controlTokenID>" with no target triggers everything in range (it used to crash)
    }
    if (!tok) {
      whisperNotice(whisperString, tr('errors.selectControlToken'));
      return undefined;
    }
    return { tok, targetTok };
  };

  /**
   * Lists the tokens an AoE may hit: the single target, or every token on the page's objects or GM layer that
   * represents a character. Each comes with its centre, size, area and corners.
   *
   * @param {string} pageID - Page id.
   * @param {object|undefined} targetTok - The single target, if any.
   * @returns {object[]} The candidate tokens.
   */
  const candidateTokens = function (pageID, targetTok) {
    const toks = targetTok
      ? [targetTok]
      : findObjs({ _pageid: pageID, _type: 'graphic' }).filter(
          (t) => t.get('represents') !== '' && (t.get('layer') === 'objects' || t.get('layer') === 'gmlayer'),
        );
    return toks.map((t) => ({
      tok: t,
      center: new pt(t.get('left'), t.get('top')),
      width: t.get('width'),
      height: t.get('height'),
      area: t.get('width') * t.get('height'),
      corners: getCellCoords(t.get('left'), t.get('top'), t.get('width'), t.get('height')),
    }));
  };

  /**
   * Picks the candidates this AoE may hit: not its control token, not ignored by --ignore (legacy attribute objects,
   * else the sheet item on Beacon sheets), not the caster unless --affectsCaster, and overlapping the AoE's bounding
   * box. Each gets its own overlap total, so two AoEs triggered together no longer add to each other's.
   *
   * @param {object[]} candidates - From candidateTokens.
   * @param {object} link - The AoE link.
   * @returns {Promise<object[]>} Copies of the candidates, with overlapArea 0.
   */
  const tokensInRange = async function (candidates, link) {
    const toks = [];
    const ignoreVal = link.ignoreVal.toString();
    for (const obj of candidates) {
      const represents = obj.tok.get('represents');
      if (!represents || obj.tok.get('name') === link.controlTokName) continue;
      const ignoreValue = link.ignoreAttr !== '' ? await readCharacterValue(represents, link.ignoreAttr) : undefined;
      if (!ignoreValue || ignoreValue.raw !== ignoreVal) toks.push({ ...obj, overlapArea: 0 });
    }
    return toks.filter(
      (obj) =>
        (link.affectsCaster || obj.tok.get('_id') !== link.originTokID) &&
        rectanglesOverlap(obj.corners[0], obj.corners[2], link.boundingBox[0], link.boundingBox[2]),
    );
  };

  /**
   * Adds up how much of each token every grid square of the AoE covers, spawning the AoE's FX on each square (a
   * single target trigger spawns it on the target instead, and a beam fires once along a line).
   *
   * @param {object} link - The AoE link (its paths are sorted by distance to the origin).
   * @param {object[]} toks - Tokens in range (their overlapArea is added to).
   * @param {object} ctx - pageID, gridIncrement and targetTok.
   */
  const measureOverlap = function (link, toks, ctx) {
    const originPt = link.originPts[link.originIndex];
    link.pathIDs = sortPathsByDistanceToOrigin(link.pathIDs, originPt);
    const controlTok = getObj('graphic', link.controlTokID);
    const controlPt = new pt(controlTok.get('left'), controlTok.get('top'));

    //beam is a special fx, only fired once
    if (/beam/i.exec(link.fxType) && link.aoeType === 'line') {
      spawnFxBetweenPoints(originPt, controlPt, link.fxType, ctx.pageID);
    } else if (ctx.targetTok && link.fxType !== '') {
      //if a singeTarget trigger, only spawn fx at target location
      spawnFx(ctx.targetTok.get('left'), ctx.targetTok.get('top'), link.fxType, ctx.pageID);
    }

    link.pathIDs.forEach((pathID) => {
      const square = getObj('path', pathID);
      //only the grid squares count, not the AoE's outline
      if (!square || square.get('width') > 70 * ctx.gridIncrement) return;
      if (link.fxType !== '' && !ctx.targetTok) {
        spawnFx(square.get('left'), square.get('top'), link.fxType, ctx.pageID);
      }
      const squareRect = getCellCoords(square.get('left'), square.get('top'), square.get('width'));
      toks.forEach((obj) => {
        obj.overlapArea += calcRectangleOverlapArea(squareRect, obj.corners);
      });
    });
  };

  /**
   * The damage rolls for an AoE: formula 1 always, formula 2 when it is a roll or a number other than 0. Each may be
   * a roll or a plain number, independently (formula 2 used to be dropped unless both were rolls).
   *
   * @param {object} link - The AoE link.
   * @returns {{formula: string}[]} The rolls to send.
   */
  const damageRollsFor = function (link) {
    const damageRolls = [{ formula: link.rollDamage1 ? link.damageFormula1 : baseDamageFormula(link.damageBase1) }];
    if (link.rollDamage2) {
      damageRolls.push({ formula: link.damageFormula2 });
    } else if (Number.isFinite(link.damageBase2) && link.damageBase2 !== 0) {
      damageRolls.push({ formula: baseDamageFormula(link.damageBase2) });
    }
    return damageRolls;
  };

  /**
   * Rolls the save for every token the AoE covers by at least --minTokArea, sorted so GM-layer tokens come last (so
   * a hidden target's number gives nothing away when --hideNames is used).
   *
   * @param {object[]} toks - Tokens in range with their overlap totals.
   * @param {object} link - The AoE link.
   * @returns {Promise<object[]>} One roll entry per token hit.
   */
  const rollTargets = async function (toks, link) {
    const tokenRolls = [];
    for (const obj of toks) {
      const id = obj.tok.get('_id');
      if (obj.overlapArea >= link.minTokArea * obj.area && !tokenRolls.some((e) => e.id === id)) {
        const roll = await processTokenRolls(obj.tok, link);
        if (roll) tokenRolls.push(roll); //null when the token's character no longer exists
      }
    }
    return tokenRolls.length > 0 ? sortTokenRollsByLayer(tokenRolls) : tokenRolls;
  };

  /**
   * Resolves one AoE: finds the tokens it hits, spawns its FX, rolls damage and saves, and posts its own results card
   * (rolls and targets used to pile up across the AoEs of one trigger).
   *
   * @param {object} link - The AoE link.
   * @param {object[]} candidates - From candidateTokens.
   * @param {object} ctx - pageID, gridIncrement, targetTok and whisperString.
   * @returns {Promise<boolean>} False when the AoE has no squares yet, so was not triggered.
   */
  const triggerLink = async function (link, candidates, ctx) {
    //an AoE whose control token hasn't moved yet has no squares (or bounding box) to test against
    if (!link.boundingBox || link.boundingBox.length === 0) {
      whisperNotice(ctx.whisperString, tr('messages.moveFirst'));
      return false;
    }
    const toks = await tokensInRange(candidates, link);
    measureOverlap(link, toks, ctx);
    const damageRolls = damageRollsFor(link);
    const tokenRolls = await rollTargets(toks, link);

    Promise.all(damageRolls.map((o) => new Promise((resolve) => sendChat('', `${o.formula}`, resolve))))
      .then(async (messages) => processMessagesMaster(messages, damageRolls, tokenRolls, link))
      .catch((err) => sendErrorMessage(err));
    return true;
  };

  /**
   * Handles `!smarttrigger [controlTokenID] [targetTokenID]`. Resolves the AoE linked to the selected (or given) token:
   * finds character tokens covered by it (respecting ignore attributes, affectsCaster and minTokArea), spawns FX,
   * plays the trigger sound, rolls damage and saves, and continues in processMessagesMaster. With a target ID only that
   * token is resolved. Instant AoEs are deleted afterwards.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  const handleTriggerCommand = async function (msg) {
    const { whisperString } = getCaller(msg);
    const found = readTriggerTokens(msg, whisperString);
    if (!found) {
      return;
    }
    const { tok, targetTok } = found;

    resetCardCounters();
    const pageID = tok.get('pageid');
    const gridIncrement = getObj('page', pageID).get('snapping_increment');

    //find links associated with the aoeControlToken
    const aoeLinks = getAoELinks(tok.get('id'));
    if (!aoeLinks) {
      whisperNotice(whisperString, tr('errors.notAnAoE'));
      return;
    }
    if (aoeLinks.indices.length === 0) {
      return;
    }

    const candidates = candidateTokens(pageID, targetTok);
    const trackName = aoeLinks.links[0].triggerSound;
    if (trackName !== '') {
      playJukeboxTrack(trackName, whisperString);
    }
    const ctx = { pageID, gridIncrement, targetTok, whisperString };
    //for each link associated with selected token (could be originTok or controlTok)
    const triggered = [];
    for (const link of aoeLinks.links) {
      if (await triggerLink(link, candidates, ctx)) triggered.push(link);
    }

    //if the AoE settings are set to instant, remove the AoE after triggering
    if (triggered.some((link) => link.instant)) {
      if (triggered.some((link) => tok.get('id') === link.originTokID)) {
        deleteAoELinksAndControlToks(tok);
      } else {
        tok.remove();
      }
    }
  };

  // saves, apply damage and markers, and post a results card. Requires libInline.
  //
  // AUTHORS:
  //  - David M. (djmoorehead): https://app.roll20.net/users/3987469 (original author, 0.x)
  //  - MidNiteShadow7: https://app.roll20.net/users/16506286/midniteshadow7 (1.x fixes and refactor)

  /* global on log state sendChat sendPing getObj findObjs createObj Campaign playerIsGM spawnFx spawnFxBetweenPoints toBack toFront getAttrByName getSheetItem setSheetItem setDefaultTokenForCharacter randomInteger _ libInline */

  /** Chat commands handled by SmartAoE, in the order they are checked. */
  const COMMAND_HANDLERS = [
    { match: (content) => content.indexOf('!smarthelp') === 0, run: handleHelpCommand },
    { match: (content) => content.indexOf('!smartclearcache') === 0, run: handleClearCacheCommand },
    { match: (content) => content.indexOf('!smartremove') === 0, run: handleRemoveCommand },
    { match: (content) => content.indexOf('!smartquery') === 0, run: handleQueryCommand },
    { match: (content) => content.indexOf('!smartapply') === 0, run: handleApplyCommand },
    { match: (content) => /^!smartping(gm|all)\b/.test(content), run: handlePingCommand },
    { match: (content) => content.indexOf('!smartrotateorigin') === 0, run: handleRotateOriginCommand },
    { match: (content) => content.indexOf('!smarttrigger') === 0, run: handleTriggerCommand },
    {
      match: (content) => findSubCommand(content) !== undefined,
      run: (msg) => findSubCommand(msg.content.toLowerCase())(msg),
    },
    { match: (content) => content.indexOf('!smartaoe') === 0, run: handleCreateAoeCommand },
  ];

  /**
   * 'chat:message' handler. Runs each COMMAND_HANDLERS entry whose matcher accepts the lower-cased content of an API
   * message. Errors are whispered to the caller; thrown non-Error values are sent as-is, and real errors also log a
   * stack trace to the API console.
   *
   * @param {object} msg - Roll20 chat message.
   * @returns {Promise<void>}
   */
  async function smartAoE_handleInput(msg) {
    if (msg.type !== 'api') return;
    const content = msg.content.toLowerCase();
    try {
      for (const { match, run } of COMMAND_HANDLERS) {
        if (match(content)) {
          await run(msg);
          break; //one command per message
        }
      }
    } catch (err) {
      const { whisperString } = getCaller(msg);
      if (err instanceof ChatError) {
        sayError(whisperString, err.message); //a message for the caller, thrown on purpose
      } else if (err.message === undefined) {
        sayError(whisperString, String(err)); //sent err code via throw
      } else {
        sayError(whisperString, tr('errors.unexpected', { message: err.message }));
        log(`${scriptName} error: ${err.stack || err.message}`); //stack trace in the API console for diagnosis
      }
    }
  }

  // ————— BOOTSTRAP —————
  /**
   * Fills tokenMarkerURLs with a tag-to-image-URL lookup built from the campaign's token markers, used when
   * drawing markers in chat cards.
   */
  const populateTokenMarkerURLs = function () {
    // Retrieve list of token/status markers from the Campaign and create a URL lookup array based on name
    const tokenMarkers = JSON.parse(Campaign().get('token_markers'));

    tokenMarkers.forEach((marker) => {
      tokenMarkerURLs[marker.tag] = marker.url;
    });
  };

  /**
   * Registers SmartAoE's Roll20 event handlers: chat commands, token movement (redraws AoEs) and token deletion
   * (cleans up links).
   */
  const registerEventHandlers = function () {
    on('chat:message', smartAoE_handleInput);
    on('change:graphic', smartAoE_handleTokenChange);
    on('destroy:graphic', smartAoE_handleRemoveToken);
  };

  on('ready', () => {
    checkInstall();
    getState();
    applyGlobalConfig();
    installHandout();
    registerEventHandlers();
    populateTokenMarkerURLs();
    sendStartMessage();
  });

  // Public API for other Mods, published as globalThis.SmartAoE (the bundle itself is SmartAoEMod)
  globalThis.SmartAoE = {
    ObserveTokenChange: observeTokenChange,
    //Public: marker tags SmartAoE has used as --zeroHPmarker this session (e.g. so HealthColors doesn't add its own)
    ZeroHPMarkers: () => [...knownZeroHPMarkers],
  };
})();
