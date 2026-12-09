// ————— RESULTS OUTPUT —————
//this was modified from Jakob's group-check api script

import {
  buildDamageRows,
  buildDescRow,
  buildGMOutput,
  buildSaveHeaderRow,
  buildSaveRow,
  buildTableBody,
  buildTitle,
} from './cards.js';
import { cardCounters, scriptName } from './constants.js';
import { addStatusMarkers, applyDamage, applyMathRule } from './damage.js';
import { pushUniqueElementToArray } from './geometry.js';
import { attachRollResults } from './parsing.js';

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
export const processFinalMessages = function (messages, damageRolls, tokenRolls, aoeLink) {
  let success, publicOutput, gmOutput;
  //roll results arrive as arrays (one entry per inline roll in the line). Turn them into numbers before doing maths:
  //"[5] + 2" used to give "52", and a line with two rolls compared as NaN
  const lineTotal = (vals) => [vals].flat().reduce((sum, v) => sum + (Number(v) || 0), 0);
  const firstRoll = (vals) => Number([vals].flat()[0]) || 0;
  //takes all the rolls that were processed thru the Roll20 die roller for all tokens and formats them.
  //   then, we will format the final chat output
  const publicDamageMessages = [];
  const gmDamageMessages = [];
  let autoApplyMsg = '';
  let name; //override for ApplyDamage function
  let whisperString = '';
  let atLeastOneFailedSave = false;

  if (aoeLink.whisperAll) {
    whisperString = aoeLink.whisperString || '';
  }

  attachRollResults(messages, tokenRolls);

  // Format rows of output
  const outputNew = buildTitle(aoeLink.cardParameters) + buildDamageRows(damageRolls, aoeLink);

  const saveHeaderRow = buildSaveHeaderRow(aoeLink.cardParameters);

  //Calculate damage and status markers based on individual saving throws
  const saveRolls = tokenRolls.map((o) => {
    let tempDam1, tempDam2;
    const thisDamage = [];
    let thisMarker = '';
    let thisSaveRoll;
    const RVI = []; //Resistances, Vulnerabilities, Immunities
    let RVI_string = '';

    tempDam1 = lineTotal(damageRolls[0].result_1);

    const damType1 = aoeLink.damageType1.toLowerCase();
    const damType2 = aoeLink.damageType2.toLowerCase();

    thisSaveRoll = firstRoll(o.result_1);
    if (o.roll2x) {
      RVI.push('A'); //rolling with advantage
      if (o.result_1[0] >= o.result_2[0]) {
        o.styled_2 = o.styled_2.replace('color:#000000', 'color:#999999');
      } else if (o.result_2[0] > o.result_1[0]) {
        thisSaveRoll = firstRoll(o.result_2);
        o.styled_1 = o.styled_1.replace('color:#000000', 'color:#999999');
      }
    }

    //Account for Vulnerabilities, resistances, and immunities for damage types 1 & 2
    if (damType1 !== '' && o.vulnerabilities.includes(damType1)) {
      tempDam1 = applyMathRule(tempDam1, aoeLink.vulnerableRule);
      pushUniqueElementToArray(RVI, 'V');
    }
    if (damType1 !== '' && o.resistances.includes(damType1)) {
      tempDam1 = applyMathRule(tempDam1, aoeLink.resistanceRule);
      pushUniqueElementToArray(RVI, 'R');
    }
    if (damType1 !== '' && o.immunities.includes(damType1)) {
      tempDam1 = applyMathRule(tempDam1, aoeLink.immunityRule);
      pushUniqueElementToArray(RVI, 'I');
    }
    if (damageRolls.length > 1) {
      tempDam2 = lineTotal(damageRolls[1].result_1);
      if (damType2 !== '' && o.vulnerabilities.includes(damType2)) {
        tempDam2 = applyMathRule(tempDam2, aoeLink.vulnerableRule);
        pushUniqueElementToArray(RVI, 'V');
      }
      if (damType2 !== '' && o.resistances.includes(damType2)) {
        tempDam2 = applyMathRule(tempDam2, aoeLink.resistanceRule);
        pushUniqueElementToArray(RVI, 'R');
      }
      if (damType2 !== '' && o.immunities.includes(damType2)) {
        tempDam2 = applyMathRule(tempDam2, aoeLink.immunityRule);
        pushUniqueElementToArray(RVI, 'I');
      }
    }
    if (RVI.length > 0) {
      RVI_string = RVI.join(',');
    }

    //check save result
    if (thisSaveRoll >= o.DC) {
      success = true;
      tempDam1 = applyMathRule(tempDam1, aoeLink.damageSaveRule);

      thisDamage.push(tempDam1);
      //check for 2nd damage type
      if (damageRolls.length > 1) {
        tempDam2 = applyMathRule(tempDam2, aoeLink.damageSaveRule);
        thisDamage.push(tempDam2);
      }
      if (aoeLink.conditionPass && aoeLink.autoApply) {
        addStatusMarkers(o.id, aoeLink.conditionPass);
      }
      thisMarker = aoeLink.conditionPass;
    } else {
      success = false;
      atLeastOneFailedSave = true;
      thisDamage.push(tempDam1);
      if (damageRolls.length > 1) {
        thisDamage.push(tempDam2);
      }
      if (aoeLink.conditionFail && aoeLink.autoApply) {
        addStatusMarkers(o.id, aoeLink.conditionFail);
      }

      thisMarker = aoeLink.conditionFail;
    }

    if (aoeLink.hideNames) {
      cardCounters.targets += 1;
      name = `Target_${cardCounters.targets}`;
    } else {
      name = o.name;
    }

    if (aoeLink.autoApply) {
      const damMsg = applyDamage(o.id, name, aoeLink.damageBar, thisDamage, aoeLink.zeroHPmarker, aoeLink.removeAtZero);
      if (damMsg !== '') {
        if (o.layer === 'gmlayer' || aoeLink.whisperResults) {
          gmDamageMessages.push(damMsg);
        } else {
          publicDamageMessages.push(damMsg);
        }
      }
    }

    return buildSaveRow(
      o.pic,
      o.id,
      o.layer,
      name,
      success,
      o.styled_1,
      o.styled_2,
      o.roll2x,
      thisDamage,
      aoeLink.autoApply,
      aoeLink.damageBar,
      thisMarker,
      RVI_string,
      aoeLink.zeroHPmarker,
      aoeLink.removeAtZero,
      aoeLink.cardParameters,
      whisperString,
      aoeLink.whisperResults,
    );
  });

  //the caster's own marker goes on every time, or with "onFail" only when somebody failed their save
  if (aoeLink.casterCondition && (!aoeLink.casterConditionOnFail || atLeastOneFailedSave)) {
    addStatusMarkers(aoeLink.originTokID, aoeLink.casterCondition);
  }

  const publicSaveRolls = saveRolls
    .filter((r) => {
      return r.layer !== 'gmlayer' && !aoeLink.whisperResults;
    })
    .map((e) => {
      return e.output;
    })
    .join('');

  const gmSaveRolls = saveRolls
    .filter((r) => {
      return r.layer === 'gmlayer' || aoeLink.whisperResults;
    })
    .map((e) => {
      return e.output;
    })
    .join('');

  const descRow = buildDescRow(aoeLink.cardParameters.descriptiontext, aoeLink.cardParameters);

  publicOutput = outputNew + buildTableBody(saveHeaderRow, publicSaveRolls, descRow, aoeLink.cardParameters);

  //public output
  sendChat(scriptName, `${whisperString} ${publicOutput}`);

  if (publicDamageMessages.length > 0) {
    autoApplyMsg = `${whisperString} <br>${publicDamageMessages.join('<br>')}`;
    sendChat(scriptName, autoApplyMsg);
  }

  //GM output
  if (gmSaveRolls) {
    gmOutput = buildGMOutput(gmSaveRolls, aoeLink.cardParameters);
    sendChat(scriptName, `/w gm ${gmOutput}`);
  }
  if (gmDamageMessages.length > 0) {
    autoApplyMsg = '/w gm <br>' + gmDamageMessages.join('<br>');
    sendChat(scriptName, autoApplyMsg);
  }
};

/**
 * Posts a public chat message reporting an error that happened while processing rolls.
 *
 * @param {*} err - Error or message from the failed roll promise.
 */
export const sendErrorMessage = function (err) {
  const errorMessage =
    'Something went wrong when processing rolls.<br>' + `The error message generated by Roll20 is:<br>${err}`;
  sendChat('SmartAoE', errorMessage);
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
export const processMessagesMaster = function (messages, damageRolls, tokenRolls, aoeLink) {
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
