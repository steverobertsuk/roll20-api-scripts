import { defaultParameters, scriptName } from './constants.js';
import { addStatusMarkers } from './damage.js';
import { smartAoE_handleTokenChange } from './events.js';
import { getCaller } from './help.js';
import { makeAoELink, toFullColor } from './links.js';
import { decodeInlineExpression, getCharacterFromName, parseArgs, readCharacterValue } from './parsing.js';
import { buildSquarePath, createPath, spawnTokenAtXY } from './paths.js';
import { pt } from './points.js';
import { saveList } from './rolls.js';
import { isNumber, modifyTurnTracker, playJukeboxTrack } from './utils.js';

/**
 * Converts an `--offset` value from grid squares to pixels. On a token bigger than one square the offset is
 * measured from the token's edge, so half the token's size is added in the offset's direction.
 *
 * @param {number} offset - Offset in grid squares (may be negative).
 * @param {number} size - Origin token width or height in pixels.
 * @param {number} gridIncrement - Page snapping increment.
 * @returns {number} Offset in pixels.
 */
export const offsetToPixels = function (offset, size, gridIncrement) {
  const px = offset * 70 * gridIncrement;
  if (size <= 70 * gridIncrement || offset === 0) return px;
  return offset > 0 ? px + size / 2 : px - size / 2;
};

/**
 * Handles `!smartaoe {{ --param|value ... }}`. Parses the AoE definition (shape, size, origin, colours, save and
 * damage rules, markers, sounds, chat-card styling, resources, turn tracker), finds the caster token (selected or
 * via --selectedID/--playerID when called by another script), and checks and spends any resource. It then spawns the
 * control token(s) from the controlTokName character's default token (or uses the caster for "self"), draws the
 * initial path, and stores the link in state via makeAoELink. Also applies a caster condition and plays the spawn
 * sound.
 *
 * @param {object} msg - Roll20 chat message.
 * @returns {Promise<void>}
 */
export const handleCreateAoeCommand = async function (msg) {
  let pageGridIncrement, pageScaleNumber, controlledby, originWidth, originHeight, originX, originY;
  let who;
  let whisperString;
  let whisperAll = false;
  let whisperResults = false;
  let selectedID;
  let playerID; //which player called the script. Will determine who gets whispered results
  let pageID;
  let radius = 'variable'; //maximum radius, in pixels
  let wallWidth = 70;
  let originType = 'center'; //"nearest" corner/face, "center"
  let aoeType = 'line';
  let offsetX = 0;
  let offsetY = 0;
  let forceIntersection;
  let coneWidth;
  let controlToks = [];
  let controlTok = {}; //hoist to top so we can set from within a callback function
  let minGridArea = 0.01; //from 0 to 1, minimum fraction of grid cell to be "counted" as within AoE (ignored for line effects)
  let minTokArea = 0.01; //from 0 to 1, minimum fraction of token area in order to be "counted" as within AoE
  let fxType = '';
  let controlTokName = 'AoEControlToken';
  let controlTokSize = 1;
  let controlTokSide = -999;
  let aoeColor = '#ff000050';
  let aoeOutlineColor = '#ff0000';
  let gridColor = '#000000';
  let instant = false;
  let isDrawing = false;
  let ignoreAttr = '';
  let ignoreVal = '';
  let outlineOnly = false;
  let blockedBy = 'none'; //'none', 'line' (stops at walls) or 'spread' (also flows round corners)
  let aoeLayer = 'objects';
  let DC = 0;
  let noSave = false;
  let saveFormula = '';
  let saveName = '';
  let damageFormula1 = 'damageFormula1';
  let damageFormula2 = 'damageFormula2';
  let rollDamage1 = false;
  let rollDamage2 = false;
  let damageBase1 = 0;
  let damageBase2 = 0;
  let damageType1 = '';
  let damageType2 = '';
  let damageBar = [1];
  let conditionFail = '';
  let conditionPass = '';
  let zeroHPmarker = '';
  let removeAtZero = false;
  let autoApply = false;
  let aoeFloat = false;
  let tooltip = '';
  let damageSaveRule = '*0.5';
  let resistanceRule = '*0.5';
  let vulnerableRule = '*2';
  const immunityRule = '*0';
  let resistAttrs = ['npc_resistances'];
  let vulnerableAttrs = ['npc_vulnerabilities'];
  let immunityAttrs = ['npc_immunities'];
  let oTok; //origin token
  let convertRadius = ''; //will we need to convert range from pixels to "u" or another page-defined distance unit?
  let convertWidth = ''; //will we need to convert the wallWidth from pixels to "u" or another page-defined distance unit?
  let hideNames = false;
  let getFillColor = false;
  let getOutlineColor = false;
  let resourceName = '';
  let resourceCost = 0;
  let resourceAlias = '';
  let resourceLimit = '';
  let spawnSound = '';
  let moveSound = '';
  let triggerSound = '';
  let deleteSound = '';
  let turnName = '';
  let turnValue = 0;
  let turnFormula = 0;
  let linkTurnToToken = true;
  let casterCondition = '';
  let casterConditionOnFail = false;
  let affectsCaster = false;

  ({ who, whisperString } = getCaller(msg));
  const player = getObj('player', msg.playerid); //for --aoeColor|player

  const retVal = [];
  //Initialize output formatting
  const cardParameters = {};
  Object.assign(cardParameters, defaultParameters);

  //Parse msg into an array of argument objects [{cmd:params}]
  const args = parseArgs(msg);
  //assign values to our params arrray based on args
  args.forEach((arg) => {
    const option = arg['cmd'].toLowerCase().trim();
    const param = arg['params'].trim();
    const inlines = arg['inlines'];

    switch (option) {
      case 'selectedid':
        selectedID = param;
        break;
      case 'playerid':
        playerID = param;
        break;
      case 'radius':
        radius = Number.parseFloat(param);
        const u = param.match(/[a-zA-Z]+/gi); //if not an empty string, we will use page settings to convert radius to "u" or other map-defined units
        if (u !== null) {
          convertRadius = u[0];
        }
        break;
      case 'width':
        wallWidth = Number.parseFloat(param);
        const wu = param.match(/[a-zA-Z]+/gi); //if not an empty string, we will use page settings to convert radius to "u" or other map-defined units
        if (wu !== null) {
          convertWidth = wu[0];
        }
        break;
      case 'controltokname':
        controlTokName = param;
        break;
      case 'controltoksize':
        controlTokSize = Number.parseFloat(param);
        break;
      case 'controltokside':
        controlTokSide = param;
        break;
      case 'aoetype':
        const w = param.toLowerCase();
        if (w.includes('circle')) {
          if (w.includes('float')) {
            aoeFloat = true;
          }
          aoeType = w.includes('pfcircle') ? 'PFcircle' : 'circle';
        } else if (w.includes('sq')) {
          aoeType = 'square';
          if (w.includes('float')) {
            aoeFloat = true;
          }
        } else if (w.includes('5econe')) {
          aoeType = '5econe';
          coneWidth = 53.14;
        } else if (w.includes('pfcone')) {
          aoeType = 'PFcone';
          coneWidth = 90;
        } else if (w.includes('cone')) {
          aoeType = 'cone';
          const tempType = param.split(',').map((layer) => layer.trim());
          //a plain "cone" is a 90deg cone; only a width that is given but unreadable is worth a warning
          coneWidth = tempType.length > 1 && tempType[1] !== '' ? Number.parseFloat(tempType[1]) : 90;
          if (!isNumber(coneWidth)) {
            sendChat(scriptName, `${whisperString} Unable to determine cone width. 90deg cone will be used.`);
            coneWidth = 90;
          }
        } else if (w.includes('wall')) {
          aoeType = 'wall';
          aoeFloat = true;
          originType = 'nearest,face';
        } else {
          //default
          aoeType = 'line';
        }
        break;
      case 'origin':
        originType = param;
        break;
      case 'offset':
        const direction = param.split(',');
        offsetX = Number.parseFloat(direction[0]); //wil convert to pixels later
        offsetY = Number.parseFloat(direction[1]); //wil convert to pixels later
        break;
      case 'forceintersection':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          forceIntersection = true;
          isDrawing = true;
        } else if (_.contains(['false', 'no', '0'], param.toLowerCase())) {
          forceIntersection = false;
        }
        break;
      case 'mingridarea':
        minGridArea = Number.parseFloat(param);
        break;
      case 'mintokarea':
        minTokArea = Number.parseFloat(param);
        break;
      case 'fx':
        fxType = param;
        break;
      case 'aoecolor':
        //user passed an html color
        if (param.match(/#/)) {
          const f = param.split('#');
          aoeColor = toFullColor(f[1]);
        } else if (param.includes('player') && 'API' !== msg.playerid) {
          if (player) {
            //player was obtained above from msg.playerid. Will fail when called from API
            aoeColor = player.get('color') + '50';
          } else {
            sendChat(
              scriptName,
              `${whisperString} Error attempting to set aoeColor to player color, so default color will be used`,
            );
          }
          //if no player object already, attempt to get from a player id or player name argument
        } else if ('API' === msg.playerid) {
          //attempt to get player color later in the script (after all args have been parsed - user should have passed a playerID)
          getFillColor = true;
        }
        break;
      case 'aoeoutlinecolor':
        //user passed an html color
        if (param.match(/#/)) {
          const f = param.split('#');
          aoeOutlineColor = toFullColor(f[1]);
        } else if (param.includes('player') && 'API' !== msg.playerid) {
          if (player) {
            //player was obtained above from msg.playerid. Will fail when called from API
            aoeOutlineColor = player.get('color') + '50';
          } else {
            sendChat(
              scriptName,
              `${whisperString} Error attempting to set aoeOutlineColor to player color, so default color will be used`,
            );
          }
          //if no player object already, attempt to get from a player id or player name argument
        } else if ('API' === msg.playerid) {
          //attempt to get player color later in the script (after all args have been parsed - user should have passed a playerID)
          getOutlineColor = true;
        }
        break;
      case 'gridcolor':
        if (param.match(/#/)) {
          const f = param.split('#');
          gridColor = toFullColor(f[1]);
        }
        break;
      case 'instant':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          instant = true;
        }
        break;
      case 'isdrawing':
        if (aoeFloat || _.contains(['true', 'yes', '1'], param.toLowerCase())) {
          isDrawing = true;
        }
        break;
      case 'ignore':
        const ig = param.split(',').map((e) => e.trim());
        if (ig.length < 2) {
          throw 'Invalid argument syntax.<br>Structure is --ignore|attrName,value';
        } else {
          ignoreAttr = ig[0];
          ignoreVal = ig[1];
        }
        break;
      case 'dc':
        DC = Number.parseInt(param);
        break;
      case 'nosave':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          noSave = true;
          DC = 999999;
        }
        break; // (was missing: --noSave|false fell through and set the save formula to "false")
      case 'saveformula':
        const s = param.toLowerCase();
        if (saveList.hasOwnProperty(s)) {
          saveFormula = saveList[s].formula;
          saveName = saveList[s].name;
        } else {
          //custom formula, user-defined
          saveFormula = param
            .replaceAll(/<</g, '[[')
            .replaceAll(/>>/g, ']]')
            .replaceAll(/a{/g, '@{')
            .replaceAll(/\s+/g, '');
          //example: "<<1d20 +a{dodge}[DODGE]>>"" becomes "[[1d20 +@{dodge}[DODGE]]]"
        }
        break;
      case 'bar':
        damageBar = param.split(',').map((b) => Number.parseInt(b.trim()));
        break;
      case 'autoapply':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          autoApply = true;
        }
        break;
      case 'damageformula1':
        const d1 = param.toLowerCase();
        if (d1.search('<<') !== -1) {
          //custom formula, user-defined
          damageFormula1 = param
            .replaceAll(/<</g, '[[')
            .replaceAll(/>>/g, ']]')
            .replaceAll(/a{/g, '@{')
            .replaceAll(/\s+/g, '');
          rollDamage1 = true;
          //example: "<<(8+?{Cast at what level?|3,0|4,1|5,2|6,3|7,4|8,5|9,6})d6>>"" becomes something like "[[(8+1)d6]]"
        } else {
          if (inlines[0] === undefined) {
            damageBase1 = Number.parseInt(d1);
          } else {
            damageFormula1 = `[[${decodeInlineExpression(inlines[0].expression)}]]`;
            rollDamage1 = true;
          }
        }
        break;
      case 'damageformula2':
        const d2 = param.toLowerCase();
        if (d2.search('<<') !== -1) {
          //custom formula, user-defined
          damageFormula2 = param
            .replaceAll(/<</g, '[[')
            .replaceAll(/>>/g, ']]')
            .replaceAll(/a{/g, '@{')
            .replaceAll(/\s+/g, '');
          rollDamage2 = true;
          //example: "<<(8+?{Cast at what level?|3,0|4,1|5,2|6,3|7,4|8,5|9,6})d6>>"" becomes something like "[[(8+1)d6]]"
        } else {
          if (inlines[0] === undefined) {
            damageBase2 = Number.parseInt(d2); //was damageBase1, which overwrote formula 1's damage
          } else {
            damageFormula2 = `[[${decodeInlineExpression(inlines[0].expression)}]]`;
            rollDamage2 = true;
          }
        }
        break;
      case 'damagetype1':
        damageType1 = param;
        break;
      case 'damagetype2':
        damageType2 = param;
        break;
      case 'conditionfail':
        //ensure no spaces between commas (required for the statusmarkers property of graphic object)
        conditionFail = param
          .split(',')
          .map((s) => s.trim())
          .join(',');
        break;
      case 'conditionpass':
        //ensure no spaces between commas (required for the statusmarkers property of graphic object)
        conditionPass = param
          .split(',')
          .map((s) => s.trim())
          .join(',');
        break;
      case 'zerohpmarker':
        //ensure no spaces between commas (required for the statusmarkers property of graphic object)
        zeroHPmarker = param
          .split(',')
          .map((s) => s.trim())
          .join(',');
        break;
      case 'removeatzero':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          removeAtZero = true;
        }
        break;
      case 'resistattr':
        resistAttrs = param.split(',').map((s) => s.trim());
        break;
      case 'vulnerableattr':
        vulnerableAttrs = param.split(',').map((s) => s.trim());
        break;
      case 'immunityattr':
        immunityAttrs = param.split(',').map((s) => s.trim());
        break;
      case 'damagesaverule':
        damageSaveRule = param.replaceAll(/\s+/g, '');
        break;
      case 'resistancerule':
        resistanceRule = param.replaceAll(/\s+/g, '');
        break;
      case 'vulnerablerule':
        vulnerableRule = param.replaceAll(/\s+/g, '');
        break;
      case 'hidename':
      case 'hidenames':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          hideNames = true;
        }
        break;
      //Output formatting/content (CARD PARAMETERS)--------------------------------------
      case 'desc':
      case 'description':
        cardParameters.descriptiontext = param.replaceAll(/%(.*?)%/g, '<$1>');
        break;
      case 'title':
        cardParameters.title = param;
        break;
      case 'leftsub':
        cardParameters.leftsub = param;
        break;
      case 'rightsub':
        cardParameters.rightsub = param;
        break;
      case 'titlecardbackground':
        cardParameters.titlecardbackground = param;
        break;
      case 'titlefontface':
        cardParameters.titlefontface = param;
        break;
      case 'titlefontcolor':
        cardParameters.titlefontcolor = param;
        break;
      case 'titlefontsize':
        cardParameters.titlefontsize = param;
        break;
      case 'titlefontlineheight':
        cardParameters.titlefontlineheight = param;
        break;
      case 'subtitlefontface':
        cardParameters.subtitlefontface = param;
        break;
      case 'subtitlefontcolor':
        cardParameters.subtitlefontcolor = param;
        break;
      case 'subtitlefontsize':
        cardParameters.subtitlefontsize = param;
        break;
      case 'bodyfontface':
        cardParameters.bodyfontface = param;
        break;
      case 'bodyfontsize':
        cardParameters.bodyfontsize = param;
        break;
      case 'tablebgcolor':
        cardParameters.tablebgcolor = param;
        break;
      case 'tableborder':
        cardParameters.tableborder = param;
        break;
      case 'tableborderradius':
        cardParameters.tableborderradius = param;
        break;
      case 'tableshadow':
        cardParameters.tableshadow = param;
        break;
      case 'titlecardbottomborder':
        cardParameters.titlecardbottomborder = param;
        break;
      case 'evenrowbackground':
        cardParameters.evenrowbackground = param;
        break;
      case 'oddrowbackground':
        cardParameters.oddrowbackground = param;
        break;
      case 'evenrowfontcolor':
        cardParameters.evenrowfontcolor = param;
        break;
      case 'oddrowfontcolor':
        cardParameters.oddrowfontcolor = param;
        break;
      case 'chatavatarsenabled':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          cardParameters.leftmargin = '-42px';
        } else {
          cardParameters.leftmargin = '-12px';
        }
        break;
      case 'resource':
        const r = param.split(',');
        resourceName = r[0].trim();
        if (r.length > 1) {
          resourceCost = Number.parseFloat(r[1].trim());
          if (!isNumber(resourceCost)) {
            retVal.push('Non-numeric resource cost detected (' + r[1] + ').');
          }
        } else {
          resourceCost = 1;
        }
        if (r.length > 2 && r[2].trim() !== '') {
          resourceAlias = r[2].trim();
        } else {
          resourceAlias = resourceName;
        }
        //a limit makes the resource count up (uses so far, e.g. 2024 sheet *_slots_expended) instead of down
        resourceLimit = r.length > 3 ? r[3].trim() : '';
        break;
      case 'spawnsound':
        spawnSound = param;
        break;
      case 'movesound':
        moveSound = param;
        break;
      case 'triggersound':
        triggerSound = param;
        break;
      case 'deletesound':
        deleteSound = param;
        break;
      case 'whisperall':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          whisperAll = true;
        } else {
          whisperAll = false;
        }
        break;
      case 'whisperresults':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          whisperResults = true;
        } else {
          whisperResults = false;
        }
        break;
      case 'turnorder':
        const t = param.split(',').map((s) => s.trim());
        turnName = t[0];
        if (t.length > 1) {
          if (Number.isNaN(Number.parseInt(t[1]))) {
            retVal.push('Error: Non-numeric value detected in the turnOrder command. Value will be set to 0.');
          } else {
            turnValue = Number.parseInt(t[1]);
          }
        }
        if (t.length > 2) {
          if (Number.isNaN(Number.parseInt(t[2]))) {
            retVal.push('Error: Non-numeric formula detected in the turnOrder command. Formula will be ignored.');
          } else {
            turnFormula = Number.parseInt(t[2]);
          }
        }
        if (t.length > 3) {
          if (_.contains(['false', 'no', '0'], t[3].toLowerCase())) {
            linkTurnToToken = false;
          } else {
            linkTurnToToken = true;
          }
        }
        break;
      case 'tooltip':
        tooltip = param;
        break;
      case 'blockedby': {
        const words = param
          .toLowerCase()
          .split(',')
          .map((w) => w.trim());
        if (_.contains(['none', 'off', 'false', 'no', '0'], words[0])) {
          blockedBy = 'none';
        } else if (words[0].startsWith('wall')) {
          blockedBy = words.includes('spread') ? 'spread' : 'line';
        } else {
          retVal.push('Invalid --blockedBy value. Use "walls", "walls, spread" or "none"');
        }
        break;
      }
      case 'outlineonly':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          outlineOnly = true;
        } else {
          outlineOnly = false;
        }
        break;
      case 'aoelayer':
        //send token to object, gm, or map layer
        if (param.match(/obj/i) || param.match(/tok/i)) {
          aoeLayer = 'objects';
        } else if (param.match(/gm/i)) {
          aoeLayer = 'gmlayer';
        } else if (param.match(/map/i)) {
          aoeLayer = 'map';
        } else {
          retVal.push('Invalid layer requested. Valid layers are "object(s)", "token", "tok", "gm","map"');
        }
        break;
      case 'castercondition':
        //ensure no spaces between commas (required for the statusmarkers property of graphic object)
        const c = param.split(',').map((s) => s.trim());
        casterCondition = c[0];
        if (c.length > 1) {
          casterConditionOnFail = param.match(/onfail/i) ? true : false;
        }
        break;
      case 'affectscaster':
        if (_.contains(['true', 'yes', '1'], param.toLowerCase())) {
          affectsCaster = true;
        } else {
          affectsCaster = false;
        }
        break;
      default:
        retVal.push('Unexpected argument identifier (' + option + ').');
        break;
    }
  }); //end forEach arg

  //Token select or ID validation
  if (selectedID === undefined && msg.selected === undefined) {
    sendChat(scriptName, `${whisperString} You must either select a token or pass the tokenID via --selectedID`);
    return;
  }
  //Get the origin token object from either msg or an explicitly defined tokenID
  if ('API' === msg.playerid) {
    //SmartAoE WAS CALLED BY ANOTHER API SCRIPT
    if (playerID === undefined || selectedID === undefined) {
      sendChat(
        scriptName,
        'When SmartAoE is called by another script, it must pass both the selected token ID and the playerID',
      );
      return;
    }
    const p = getObj('player', playerID);
    if (getFillColor) {
      aoeColor = p.get('color') + '50';
    }
    if (getOutlineColor) {
      aoeOutlineColor = p.get('color');
    }

    who = p.get('_displayname');
    controlledby = playerID;
    oTok = getObj('graphic', selectedID);
  } else {
    //SmartAoE WAS CALLED DIRECTLY BY A PLAYER VIA CHAT. Get values from msg *IF* they weren't explicitly passed as arguments
    if (selectedID === undefined) {
      oTok = getObj('graphic', msg.selected[0]._id);
    } else {
      oTok = getObj('graphic', selectedID);
    }
    //Set controlledBy property of token to determine who can move the control token.
    if (playerID === undefined) {
      controlledby = msg.playerid;
    } else {
      controlledby = playerID;
    }

    if (oTok === undefined) {
      //may have passed the character_id instead of token_id. Attempt to get oTok from the player page
      const currentPageGraphics = findObjs({
        _pageid: Campaign().get('playerpageid'),
        _type: 'graphic',
        represents: selectedID,
      });

      oTok = currentPageGraphics[0];
      if (oTok === undefined) {
        sendChat(
          scriptName,
          'Unable to find the origin token from the selectedID<br>If a characterID was passed, check the player ribbon page.',
        );
        return;
      }
    }
  }

  //Check for valid offset X/Y (numeric)
  if (Number.isNaN(offsetX) || Number.isNaN(offsetY)) {
    retVal.push('Non-numeric offset detected. Format is "--offset|#,#" in Squares');
  } else if (offsetX > 50 * 70 || offsetY > 50 * 70) {
    //In case the offset was entered in pixels
    retVal.push('Offset out of range. Format is "--offset|#,#" in Squares (Max 50)');
  }

  //No --saveFormula and no --noSave: each target used to send an empty roll that Roll20 never answers, so the AoE
  //silently did nothing when triggered. Treat it as no save (full damage to every target), like --noSave|true.
  if (!noSave && saveFormula === '') {
    noSave = true;
    DC = 999999;
  }

  //First data validation checkpoint
  if (retVal.length > 0) {
    sendChat(scriptName, `${whisperString} ${retVal}`);
    return;
  }

  //----------------------------------------------------------------

  //Get token values and page settings
  originWidth = oTok.get('width');
  originHeight = oTok.get('height');

  pageID = oTok.get('pageid');

  originX = oTok.get('left');
  originY = oTok.get('top');

  //--------------RESOURCE MANAGEMENT----------------
  if (resourceName !== '') {
    const oChar = getObj('character', oTok.get('represents'));
    if (oChar) {
      const charID = oChar.get('_id');
      const whisperResource = (text) => sendChat(scriptName, `${whisperString} ${text}`, null, { noarchive: true });
      //legacy attribute object, or a sheet item on Beacon sheets (e.g. D&D 2024)
      const resource = await readCharacterValue(charID, resourceName);
      if (!resource) {
        whisperResource(`Resource '${resourceName}' is not found.`);
        return;
      }
      const resourceCurrent = Number.parseFloat(resource.raw);
      if (!isNumber(resourceCurrent)) {
        whisperResource(`Non-numeric current resource value detected (${resourceName} = ${resource.raw})`);
        return;
      }

      //count-up mode: the resource tracks uses (e.g. 2024 sheet lvl3_slots_expended) up to a limit, which is a
      //number, the resource's own max ("max"), or another attribute (e.g. lvl3_slots_total)
      let limit;
      //2024 (Beacon) spell slots count slots used, so without a limit use the sheet's slot total. 2014 sheets keep
      //lvlN_slots_expended as a legacy attribute holding the slots left, so they still count down
      const slotMatch = resource.sheetName && resourceName.match(/^lvl(\d)_slots_expended$/i);
      if (resourceLimit === '' && slotMatch) {
        const slotTotalName = `lvl${slotMatch[1]}_slots_total`;
        if (await readCharacterValue(charID, slotTotalName)) resourceLimit = slotTotalName;
      }
      if (resourceLimit !== '') {
        let rawLimit = resourceLimit;
        if (!isNumber(Number(resourceLimit))) {
          const limitValue =
            resourceLimit.toLowerCase() === 'max'
              ? await readCharacterValue(charID, resource.attr ? resource.attr.get('name') : resource.sheetName, 'max')
              : await readCharacterValue(charID, resourceLimit);
          rawLimit = limitValue ? limitValue.raw : undefined;
        }
        limit = Number.parseFloat(rawLimit);
        if (!isNumber(limit)) {
          whisperResource(
            `The limit for ${resourceAlias} ('${resourceLimit}') is not found or not a number${rawLimit ? ` (${rawLimit})` : ''}.`,
          );
          return;
        }
      }

      const countsUp = limit !== undefined;
      const newVal = countsUp ? resourceCurrent + resourceCost : resourceCurrent - resourceCost;
      if (countsUp ? newVal > limit : newVal < 0) {
        whisperResource(
          countsUp
            ? `Not enough ${resourceAlias}! <br> ${resourceAlias} used = ${resourceCurrent} of ${limit}, Cost = ${resourceCost}`
            : `Not enough ${resourceAlias}! <br> Current ${resourceAlias} = ${resourceCurrent}, Cost = ${resourceCost}`,
        );
        return;
      }
      if (resource.attr) {
        resource.attr.set('current', newVal);
      } else {
        try {
          await setSheetItem(charID, resource.sheetName, newVal, 'current', { allowThrow: true });
        } catch (err) {
          whisperResource(
            `Could not update ${resourceAlias} ('${resourceName}') on the sheet, so the AoE was not created. The sheet may not allow scripts to change it.`,
          );
          log(`${scriptName}: setSheetItem failed for ${resourceName}: ${err && err.message ? err.message : err}`);
          return;
        }
      }
      whisperResource(
        countsUp
          ? `${resourceAlias}: ${resourceCost} used. Now ${newVal} of ${limit} used.`
          : `${resourceAlias} reduced by ${resourceCost}. Current value = ${newVal}`,
      );
    }
  }

  const thePage = getObj('page', pageID);
  pageScaleNumber = thePage.get('scale_number');
  pageGridIncrement = thePage.get('snapping_increment');

  //convert user input to pixels using current grid size & origin token size
  offsetX = offsetToPixels(offsetX, originWidth, pageGridIncrement);
  offsetY = offsetToPixels(offsetY, originHeight, pageGridIncrement);

  const spawnX_max = Number.parseInt(thePage.get('width')) * 70; //page size in pixels
  const spawnY_max = Number.parseInt(thePage.get('height')) * 70;

  if (
    originX + offsetX < 0 ||
    originX + offsetX > spawnX_max ||
    originY + offsetY < 0 ||
    originY + offsetY > spawnY_max
  ) {
    sendChat(scriptName, `${whisperString} Error: The provided offsets would spawn the controlToken off the map!`);
    return;
  }

  //possibly convert the radius from user-supplied units to pixels
  if (convertRadius !== '') {
    if (pageGridIncrement !== 0) {
      //grid map
      if (convertRadius === 'u') {
        radius = radius * 70 * pageGridIncrement; //convert from "u" to pixels
      } else {
        radius = (radius * 70 * pageGridIncrement) / pageScaleNumber; //convert from page units to pixels
      }
    } else {
      //gridless map, only use page settings
      if (convertRadius === 'u') {
        sendChat(
          scriptName,
          `${whisperString} Warning: Units "u" selected on a gridless map. radius will be calculated in pixels and will probably be much smaller than expected`,
        );
      } else {
        radius = (radius * 70) / pageScaleNumber;
      }
    }
  }

  //This is a fix for wall AoE's
  //for fixed length "aoeType|line, float" we must reduce the effective length by one square.
  //      This is because the Bresenheim line algorithm always includes the origin square, and the way lines are calculated were originally "from the caster"

  //possibly convert the wallWidth from user-supplied units to pixels
  if (convertWidth !== '') {
    if (pageGridIncrement !== 0) {
      //grid map
      if (convertWidth === 'u') {
        wallWidth = wallWidth * 70 * pageGridIncrement; //convert from "u" to pixels
      } else {
        wallWidth = (wallWidth * 70 * pageGridIncrement) / pageScaleNumber; //convert from page units to pixels
      }
    } else {
      //gridless map, only use page settings
      if (convertWidth === 'u') {
        sendChat(
          scriptName,
          `${whisperString} Warning: Units "u" selected on a gridless map. radius will be calculated in pixels and will probably be much smaller than expected`,
        );
      } else {
        wallWidth = (wallWidth * 70) / pageScaleNumber;
      }
    }
  }

  //assign default forceIntersection behavior if undefined by user
  if (forceIntersection === undefined && aoeType === 'wall') {
    //If wall width is even number of squares, ControlToks should snap to intersection
    const sizeSq = 70 * pageGridIncrement;
    const wallWidthSquares = wallWidth / sizeSq;
    if (wallWidthSquares % 2 === 0) {
      forceIntersection = true;
      isDrawing = true;
    } else {
      forceIntersection = false;
    }
  } else if (forceIntersection === undefined) {
    //typically will forceIntersection for float AoE's, unless 1 square or smaller or if --forceIntersection was explicitly set by user
    if (
      aoeFloat === true &&
      (aoeType === 'circle' || aoeType === 'PFcircle' || aoeType === 'square') &&
      radius > 35 / pageGridIncrement
    ) {
      forceIntersection = true;
      isDrawing = true;
    }
  }

  //if controlTokName is 'Self', the aoeType must be "circle, float" or "square, float" with an explicit radius
  if (controlTokName.toLowerCase() === 'self') {
    if (
      (aoeType !== 'circle' || aoeType === 'PFcircle' || aoeType !== 'square') &&
      (aoeFloat !== true || isNumber(radius) === false)
    ) {
      sendChat(
        scriptName,
        `${whisperString} Config Error: Only AoE's of circle/square, with the float keyword, and with an explicit radius can use --controlTokName|self`,
      );
      return;
    }
  }

  //resize fixed-width radii if sourceToken is larger than one square
  if (
    radius !== 'variable' &&
    (aoeFloat !== true || controlTokName.toLowerCase() === 'self') &&
    (aoeType === 'square' || aoeType === 'circle' || aoeType === 'PFcircle' || aoeType === 'line')
  ) {
    radius = radius + originWidth / 2;
  }

  controlTokSize = controlTokSize * 70 * pageGridIncrement;

  if (controlTokName.toLowerCase() === 'self') {
    controlTok = getObj('graphic', oTok.get('_id'));

    //Possibly add a value to the turn tracker
    if (turnName !== '') {
      modifyTurnTracker('add', turnName, turnValue, turnFormula, oTok.get('_id'), pageID, linkTurnToToken);
    }

    const pathstring = buildSquarePath(35 * pageGridIncrement);
    const path = createPath(
      pathstring,
      pageID,
      aoeLayer,
      aoeColor,
      gridColor,
      2,
      70 * pageGridIncrement,
      70 * pageGridIncrement,
      controlTok.get('left'),
      controlTok.get('top'),
    );

    if (path) {
      if (controlTok.get('width') > 70 * pageGridIncrement) {
        toBack(controlTok);
        toBack(path);
      } else {
        toBack(controlTok);
        toBack(oTok);
        toBack(path);
      }

      //create a link between the source and control tokens (stored in state object)
      const oPt = new pt(oTok.get('left'), oTok.get('top'));

      makeAoELink(
        controlTokName,
        controlTok.get('_id'),
        aoeType,
        coneWidth,
        aoeFloat,
        instant,
        forceIntersection,
        aoeColor,
        aoeOutlineColor,
        gridColor,
        radius,
        wallWidth,
        originType,
        oPt,
        minGridArea,
        minTokArea,
        oTok.get('_id'),
        path.get('_id'),
        controlTok.get('_pageid'),
        fxType,
        saveFormula,
        saveName,
        ignoreAttr,
        ignoreVal,
        DC,
        noSave,
        damageBar,
        autoApply,
        damageFormula1,
        damageFormula2,
        damageBase1,
        damageBase2,
        damageType1,
        damageType2,
        rollDamage1,
        rollDamage2,
        damageSaveRule,
        resistanceRule,
        vulnerableRule,
        immunityRule,
        resistAttrs,
        vulnerableAttrs,
        immunityAttrs,
        conditionPass,
        conditionFail,
        zeroHPmarker,
        removeAtZero,
        hideNames,
        spawnSound,
        moveSound,
        triggerSound,
        deleteSound,
        cardParameters,
        whisperString,
        whisperAll,
        whisperResults,
        outlineOnly,
        aoeLayer,
        casterCondition,
        casterConditionOnFail,
        affectsCaster,
        blockedBy,
      );

      //Immediately trigger a "change:graphic" event on the origin/controlTok to generate the AoE
      smartAoE_handleTokenChange(controlTok, controlTok);
    } else {
      sendChat(scriptName, `${whisperString} Unknown error. createObj failed. AoE path not created.`);
      return;
    }
  } else {
    const spawnObj = getCharacterFromName(controlTokName);
    if (spawnObj === undefined) {
      sendChat(
        scriptName,
        `${whisperString} Error: Character "${controlTokName}" must be in the journal with a default token `,
      );
      return;
    }
    spawnObj.get('_defaulttoken', async function (defaultToken) {
      let spawnX = originX + offsetX;
      let spawnY = originY + offsetY;

      let numSpawns = 1;
      if (aoeType === 'wall') {
        numSpawns = 2;
        if (forceIntersection === true) {
          //for even width walls that snap to intersections, we will pre-snap them to the lower right corner
          spawnX = spawnX + 35 * pageGridIncrement;
          spawnY = spawnY + 35 * pageGridIncrement;
        }
      }

      controlToks = await spawnTokenAtXY(
        who,
        defaultToken,
        pageID,
        spawnX,
        spawnY,
        controlTokSize,
        controlledby,
        isDrawing,
        controlTokSide,
        tooltip,
        numSpawns,
      );
      if (!controlToks || controlToks.length === 0) {
        return; //spawnTokenAtXY has already whispered the reason
      }

      //Possibly add a value to the turn tracker
      if (turnName !== '') {
        modifyTurnTracker('add', turnName, turnValue, turnFormula, controlToks[0].get('_id'), pageID, linkTurnToToken);
      }

      const pathstring = buildSquarePath(35 * pageGridIncrement);
      const path = createPath(
        pathstring,
        pageID,
        aoeLayer,
        aoeColor,
        gridColor,
        2,
        70 * pageGridIncrement,
        70 * pageGridIncrement,
        controlToks[0].get('left'),
        controlToks[0].get('top'),
      );

      if (path) {
        if (controlToks[0].get('width') > 70 * pageGridIncrement) {
          toBack(controlToks[0]);
          if (controlToks.length > 1) {
            toBack(controlToks[1]);
          }
          toBack(path);
        } else {
          toBack(controlToks[0]);
          if (controlToks.length > 1) {
            toBack(controlToks[1]);
          }
          toBack(oTok);
          toBack(path);
        }

        if (controlToks.length > 1) {
          //create a link between the source and control tokens (stored in state object).
          //in this case, the origin token is now the 2nd "controlTok" spawned
          const oPt = new pt(controlToks[1].get('left'), controlToks[1].get('top'));
          makeAoELink(
            controlTokName,
            controlToks[0].get('_id'),
            aoeType,
            coneWidth,
            aoeFloat,
            instant,
            forceIntersection,
            aoeColor,
            aoeOutlineColor,
            gridColor,
            radius,
            wallWidth,
            originType,
            oPt,
            minGridArea,
            minTokArea,
            controlToks[1].get('_id'),
            path.get('_id'),
            controlToks[0].get('_pageid'),
            fxType,
            saveFormula,
            saveName,
            ignoreAttr,
            ignoreVal,
            DC,
            noSave,
            damageBar,
            autoApply,
            damageFormula1,
            damageFormula2,
            damageBase1,
            damageBase2,
            damageType1,
            damageType2,
            rollDamage1,
            rollDamage2,
            damageSaveRule,
            resistanceRule,
            vulnerableRule,
            immunityRule,
            resistAttrs,
            vulnerableAttrs,
            immunityAttrs,
            conditionPass,
            conditionFail,
            zeroHPmarker,
            removeAtZero,
            hideNames,
            spawnSound,
            moveSound,
            triggerSound,
            deleteSound,
            cardParameters,
            whisperString,
            whisperAll,
            whisperResults,
            outlineOnly,
            aoeLayer,
            casterCondition,
            casterConditionOnFail,
            affectsCaster,
            blockedBy,
          );
        } else {
          //create a link between the source and control tokens (stored in state object)
          const oPt = new pt(oTok.get('left'), oTok.get('top'));
          makeAoELink(
            controlTokName,
            controlToks[0].get('_id'),
            aoeType,
            coneWidth,
            aoeFloat,
            instant,
            forceIntersection,
            aoeColor,
            aoeOutlineColor,
            gridColor,
            radius,
            wallWidth,
            originType,
            oPt,
            minGridArea,
            minTokArea,
            oTok.get('_id'),
            path.get('_id'),
            controlToks[0].get('_pageid'),
            fxType,
            saveFormula,
            saveName,
            ignoreAttr,
            ignoreVal,
            DC,
            noSave,
            damageBar,
            autoApply,
            damageFormula1,
            damageFormula2,
            damageBase1,
            damageBase2,
            damageType1,
            damageType2,
            rollDamage1,
            rollDamage2,
            damageSaveRule,
            resistanceRule,
            vulnerableRule,
            immunityRule,
            resistAttrs,
            vulnerableAttrs,
            immunityAttrs,
            conditionPass,
            conditionFail,
            zeroHPmarker,
            removeAtZero,
            hideNames,
            spawnSound,
            moveSound,
            triggerSound,
            deleteSound,
            cardParameters,
            whisperString,
            whisperAll,
            whisperResults,
            outlineOnly,
            aoeLayer,
            casterCondition,
            casterConditionOnFail,
            affectsCaster,
            blockedBy,
          );
        }
      } else {
        sendChat(scriptName, `${whisperString} Unknown error. createObj failed. AoE path not created.`);
        return;
      }
    });
  }

  if (casterCondition && !casterConditionOnFail) {
    addStatusMarkers(oTok.get('_id'), casterCondition);
  }

  //Posiibly play sound fx when the control token is spawned
  if (spawnSound !== '') {
    playJukeboxTrack(spawnSound, whisperString);
  }
};
