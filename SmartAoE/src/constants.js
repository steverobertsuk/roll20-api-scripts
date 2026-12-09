// ————— CONSTANTS & STATE —————
// Build-time placeholders replaced by rollup.config.js inject-build-metadata plugin.

export const scriptName = '__SCRIPT_NAME__';
export const version = '__BUILD_VERSION__';
export const schemaVersion = '0.1';

export const tokenMarkerURLs = {};

export const defaultParameters = {
  leftmargin: '-42px',
  tableborder: '2px solid #000000;',
  tablebgcolor: '#EEEEEE',
  tableborderradius: '6px;',
  tableshadow: '5px 3px 3px 0px #aaa;',
  title: 'SmartAoE',
  titlecardbackground: 'linear-gradient(red, yellow)',
  titlecardbottomborder: '2px solid #444444;',
  titlefontface: 'Contrail One',
  titlefontsize: '1.2em',
  titlefontlineheight: '1.2em',
  descriptiontext: '',
  lineheight: 'normal',
  titlefontcolor: '#EEEEEE',
  subtitlefontsize: '13px',
  subtitlefontface: 'Tahoma',
  subtitlefontcolor: '#333333',
  subtitleseperator: ' &' + '#x2666; ',
  bodyfontsize: '14px;',
  bodyfontface: 'Helvetica',
  oddrowbackground: '#FFFFFF',
  evenrowbackground: '#DDDDDD',
  oddrowfontcolor: '#000000',
  evenrowfontcolor: '#000000',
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
  buttonbackground: '#1C6EA4',
  buttontextcolor: '#FFFFFF',
  buttonbordercolor: '#999999',
  dicefontcolor: '#1C6EA4',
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
export const cardCounters = { rows: 0, targets: 0 };

/** Starts the row and target counters again for a new results card. */
export const resetCardCounters = function () {
  cardCounters.rows = 0;
  cardCounters.targets = 0;
};
