const TRANSLATION = {
  titles: {
    error: 'Fout',
    noTokenSelected: 'Geen token gekies nie',
    tokenError: 'Tokenfout',
    missingDirection: 'Rigting ontbreek',
    invalidDirection: 'Ongeldige rigting',
    missingState: 'Toestand ontbreek',
    invalidState: 'Ongeldige toestand',
    missingAction: 'Aksie ontbreek',
    invalidAction: 'Ongeldige aksie',
    accessDenied: 'Toegang geweier',
    invalidValue: 'Ongeldige waarde',
    unknownCommand: 'Onbekende opdrag',
    moveError: 'Skuiffout',
    macroExists: 'Makro bestaan reeds',
    macroInstalled: 'Makro geïnstalleer',
    invalidUsage: 'Ongeldige gebruik',
    profileAssigned: 'Profiel toegewys',
    profileRemoved: 'Profiel verwyder',
    unknownProfile: 'Onbekende profiel',
    configuration: 'Konfigurasie',
    settingsReset: 'Instellings teruggestel',
    scriptReady: 'Mod gereed',
    versionInfo: 'Weergawe-inligting',
    creditsTitle: 'Erkennings',
    adamsMenu: 'A.D.A.M. Beheerpaneel',
    adamsHelp: 'A.D.A.M. Hulp',
    adamsSettings: 'A.D.A.M. Instellings',
    profiles: 'Opgestelde profiele',
    tokenProfile: 'Tokenprofiel',
    success: 'Sukses',
    langSet: 'Taal gestel',
    langInvalid: 'Ongeldige taal',
    profileCreated: 'Profiel geskep',
    profileUpdated: 'Profiel opgedateer',
    profileDeleted: 'Profiel uitgevee',
    profileRenamed: 'Profiel hernoem',
    draftSubmitted: 'Konsep ingedien',
    draftApproved: 'Konsep goedgekeur',
    draftRejected: 'Konsep afgekeur',
    pendingDrafts: 'Hangende profielkonsepte',
    profileCreationMode: 'Profielskeppingsmodus',
    draftNotification: 'Profielkonsep hangende',
    welcome: 'Welkom by A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      "Geen token gekies nie. Kies asseblief eers 'n token en klik dan op 'n rigtingknoppie.",
    noTokenSelectedStill: 'Steeds geen token gekies nie.',
    noTokenSelectedPersistent: "Ek bewonder jou volharding. Kies eers 'n token.",
    tokenNotFound: 'Die gekose token kon nie gevind word nie.',
    missingDirection:
      "Gee asseblief 'n rigting. Voorbeeld: <code>!adam --move n</code><br><em>Rigtings: n, ne, e, se, s, sw, w, nw</em>",
    invalidDirection:
      'Onbekende rigting: <strong>{value}</strong><br><br>Geldig: n, ne, e, se, s, sw, w, nw (of volle name soos north, northeast)',
    missingState: "Gee asseblief 'n toestand.<br>Geldig: {states}",
    invalidState: 'Onbekende toestand: <strong>{value}</strong><br><br>Geldig: {states}',
    missingAction:
      "Gee asseblief 'n aksie. Voorbeelde: help, spellcast, rage, dash, sneak, idle, combat",
    invalidAction: 'Onbekende aksie: <strong>{value}</strong><br><br>Bekende aksies: {actions}',
    accessDeniedConfig: 'Slegs die SL kan die konfigurasie verander.',
    accessDeniedProfileAssign: 'Slegs die SL kan profiele toewys.',
    accessDeniedProfileRemove: 'Slegs die SL kan profiele verwyder.',
    accessDeniedMacro: 'Slegs die SL kan makro’s installeer.',
    accessDeniedReset: 'Slegs die SL kan die instellings terugstel.',
    unknownCommand:
      "Onbekende opdrag. Probeer <code>!adam --help</code> vir 'n lys van beskikbare opdragte.",
    moveFailed: 'Beweging het misluk.',
    gridSizeInvalid: "Roostergrootte moet 'n heelgetal tussen 10 en 1000 (pixels) wees.",
    moveDistanceInvalid: "Skuifafstand moet 'n heelgetal tussen 1 en 20 (blokke) wees.",
    autoFaceInvalid: 'Die waarde vir outomaties draai moet on of off wees.',
    humourInvalid: 'Die waarde vir humor moet on of off wees.',
    langInvalid: 'Ongeldige taal. Ondersteun: {locales}',
    profileUsage:
      'Gebruik: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Gebruik: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'Profiel <strong>{id}</strong> bestaan nie. Gebruik <code>!adam --profile list</code> om die beskikbare profiele te sien.',
    profileUnknownSub:
      'Onbekende profiel-subopdrag: <strong>{sub}</strong><br><br>Geldig: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'Ongeldige profiel-ID: <strong>{id}</strong>. Gebruik slegs letters, syfers, koppeltekens en onderstrepe (hoogstens 50 karakters).',
    profileAlreadyExists:
      'Profiel <strong>{id}</strong> bestaan reeds. Gebruik <code>!adam --profile edit-side</code> om dit te wysig, of vee dit eers uit.',
    profileNotFound: 'Profiel <strong>{id}</strong> nie gevind nie.',
    profileCreateUsage:
      'Gebruik: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Gebruik: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Gebruik: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Gebruik: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Gebruik: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Gebruik: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Geen hangende konsep vir <strong>{id}</strong> gevind nie. Dien een in met <code>!adam --profile draft</code>.',
    profileGmOnly: 'Slegs die SL kan profiele skep.',
    profileEditGmOnly: 'Slegs die SL kan hierdie profiel wysig.',
    profileDeleteGmOnly: 'Slegs die SL kan hierdie profiel uitvee.',
    profileGlobalReadOnly:
      "Profiel <strong>{id}</strong> is 'n globale profiel en kan slegs deur die SL gewysig word.",
    profileNotOwned:
      'Profiel <strong>{id}</strong> behoort nie aan jou nie en jy kan dit nie wysig nie.',
    profileModeRequiresDraft:
      "Om profiele te skep, is SL-goedkeuring in hierdie speletjie nodig. Gebruik <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> om 'n konsep in te dien.",
    profileAssignNoControl: 'Jy kan persoonlike profiele net aan tokens toewys wat jy beheer.',
    profileAssignNotOwned:
      "Jy kan net jou eie profiele aan tokens toewys wat jy beheer. Profiel <strong>{id}</strong> behoort aan 'n ander speler.",
    profileCreationModeInvalid:
      'Ongeldige profielskeppingsmodus. Geldig: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Slegs die SL kan hangende konsepte hersien.',
    profileApproveGmOnly: 'Slegs die SL kan profielkonsepte goedkeur.',
    profileRejectGmOnly: 'Slegs die SL kan profielkonsepte afkeur.',
    invalidAnimSet: 'Die animasiestel moet north of south wees.',
    invalidSideNumber: "Die kantnommer moet 'n positiewe heelgetal wees (1 of groter).",
    noDrafts: 'Geen hangende profielkonsepte nie.',
    profileDraftConflict:
      "'n Hangende konsep vir <strong>{id}</strong> bestaan reeds en behoort aan 'n ander speler.",
    profileDraftNotGmApproved:
      'Konsepte kan slegs ingedien word wanneer die profielskeppingsmodus <code>gm-approved</code> is.',
    profileApproveConflict:
      "'n Aktiewe profiel genaamd <strong>{id}</strong> bestaan reeds. Vee dit eers uit voordat jy hierdie konsep goedkeur.",
    macroExists: "'n Makro genaamd '<strong>{name}</strong>' bestaan reeds.",
    showReadyMessageInvalid: 'Die waarde vir die gereed-boodskap moet on of off wees.',
    simonUnknown:
      'Simon weet nie hoe om dit te doen nie: <em>{command}</em><br><br>Probeer: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> kyk nou na <strong>{direction}</strong>.',
    stateSet: '<strong>{token}</strong> se toestand is op <strong>{state}</strong> gestel.',
    actionSet:
      '<strong>{token}</strong> aksie: <strong>{action}</strong> → toestand: <strong>{state}</strong>.',
    profileAssigned: 'Profiel <strong>{id}</strong> is aan <strong>{token}</strong> toegewys.',
    profileRemoved: 'Profiel van <strong>{token}</strong> verwyder.',
    profileCreated: 'Profiel <strong>{id}</strong> geskep.',
    profileSideSet: 'Profiel <strong>{id}</strong>: {state}/{animSet} → kant {number}.',
    profileRenamed: 'Profiel <strong>{id}</strong> hernoem na <strong>{name}</strong>.',
    profileDeleted: 'Profiel <strong>{id}</strong> is uitgevee.',
    profileDraftSubmitted:
      'Konsep vir profiel <strong>{id}</strong> is vir SL-goedkeuring ingedien.',
    profileDraftApproved:
      'Profielkonsep <strong>{id}</strong> is goedgekeur en by die aktiewe profiele gevoeg.',
    profileDraftRejected: 'Profielkonsep <strong>{id}</strong> is afgekeur.',
    macroInstalled:
      "Globale makro '<strong>{name}</strong>' is geskep en is vir alle spelers sigbaar.",
    configUpdated: 'Instellings opgedateer.',
    settingsReset: '<strong>Instellings is na die fabrieksinstellings teruggestel.</strong>',
    langSet: 'Taal op {locale} gestel.',
  },
  settings: {
    gridSize: 'Roostergrootte',
    gridSizeDesc: '{size}px per blok',
    moveDistance: 'Skuifafstand',
    moveDistanceDesc: '{squares} blok(ke) — {pixels}px per skuif',
    autoFace: 'Draai outomaties by beweging',
    humour: 'Humor (paaseiers)',
    language: 'Taal',
    profileCreationMode: 'Profielskeppingsmodus',
    on: 'Aan',
    off: 'Af',
    showReadyMessage: {
      label: 'Wys die gereed-boodskap by laai',
      desc: "Fluister die SL 'n kort kaart met Kieslys-, Hulp- en Instellings-knoppies elke keer as die API-sandput begin.",
    },
    moreInHelp: 'Die Hulp-handout lys elke opdrag en instelling.',
  },
  profiles: {
    none: 'Geen geanimeerde tokenprofiele is opgestel nie.',
    noProfile: 'Die gekose token het geen profiel nie.',
    id: 'Profiel-ID',
    displayName: 'Vertoonnaam',
    mappedStates: 'Gekoppelde toestande',
    noneValue: '(geen)',
    personal: 'persoonlik',
    owner: 'Eienaar',
    submittedBy: 'ingedien deur',
    approveHint:
      'Gebruik !adam --profile approve &lt;id&gt; om goed te keur, of reject &lt;id&gt; om af te keur.',
  },
  menu: {
    title: 'A.D.A.M. Beheerpaneel',
    movement: 'Beweging',
    facing: 'Kykrigting',
    state: 'Toestand',
    stateLabel: 'Toestand',
    facingLabel: 'Kykrigting',
    profileLabel: 'Profiel',
    noProfile: 'Geen profiel',
    help: 'Hulp',
    config: 'Instellings',
    states: {
      idle: 'Rus',
      combat: 'Geveg',
      walk: 'Loop',
      dash: 'Hardloop',
      sneak: 'Sluip',
      rage: 'Woede',
      spellcasting: 'Towerspreuk',
      help: 'Hulp',
    },
  },
  info: {
    subtitle: 'Geanimeerde rigting en beweging',
    versionLabel: 'Weergawe',
    updatedLabel: 'Opgedateer',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>Aangedryf deur SIMON.<br>Beslis nie Simon genoem nie.',
    ready: 'MOD GEREED',
  },
  buttons: {
    menu: 'Kieslys',
    help: 'Hulp',
    settings: 'Instellings',
    hideReady: 'Versteek by laai',
    installMacro: 'Installeer makro',
    helpHandout: 'Maak die Hulp-handout oop',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> is gereed.',
    hint: 'Skakel "{setting}" in Instellings aan om elke keer as die API-sandput begin \'n kort gereed-kaart te sien.',
  },
  welcome: {
    body: "<strong>A.D.A.M. {version}</strong> is gereed. Kies 'n token en maak die kieslys oop om dit te skuif, te draai en te animeer, of installeer die ADAM-Menu-makro vir jou spelers.",
  },
  handout: {
    intro:
      'A.D.A.M. skuif, draai en animeer tokens met kletsopdragte, die beheerpaneel-kieslys of knoppies in jou eie joernaalinskrywings.',
    commands: {
      heading: 'Opdragte',
      note: 'Opdragte en hul beskrywings is in elke taal in Engels.',
      colCommand: 'Opdrag',
      colDescription: 'Wat dit doen',
    },
    settings: {
      heading: 'Instellings',
      body: 'Slegs die SL kan instellings verander. Die meeste kan ook in die Mod se One-Click-opsies gestel word.',
      colSetting: 'Instelling',
      colCommand: 'Opdrag',
      colDefault: 'Verstek',
    },
    languages: {
      heading: 'Tale',
      body: 'Kies die taal met !adam --config language <kode>.',
      switch: "Klik op 'n kode om na daardie taal oor te skakel.",
      colCode: 'Kode',
      colName: 'Taal',
      colNative: 'Eie naam',
    },
  },
};

export default TRANSLATION;
