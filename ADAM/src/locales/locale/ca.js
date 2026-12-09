const TRANSLATION = {
  titles: {
    error: 'Error',
    noTokenSelected: 'Cap fitxa seleccionada',
    tokenError: 'Error de fitxa',
    missingDirection: 'Falta la direcció',
    invalidDirection: 'Direcció no vàlida',
    missingState: "Falta l'estat",
    invalidState: 'Estat no vàlid',
    missingAction: "Falta l'acció",
    invalidAction: 'Acció no vàlida',
    accessDenied: 'Accés denegat',
    invalidValue: 'Valor no vàlid',
    unknownCommand: 'Ordre desconeguda',
    moveError: 'Error de moviment',
    macroExists: 'La macro ja existeix',
    macroInstalled: 'Macro instal·lada',
    invalidUsage: 'Ús no vàlid',
    profileAssigned: 'Perfil assignat',
    profileRemoved: 'Perfil eliminat',
    unknownProfile: 'Perfil desconegut',
    configuration: 'Configuració',
    settingsReset: 'Configuració restablerta',
    scriptReady: 'Mod a punt',
    versionInfo: 'Informació de la versió',
    creditsTitle: 'Crèdits',
    adamsMenu: 'A.D.A.M. Tauler de control',
    adamsHelp: 'A.D.A.M. Ajuda',
    adamsSettings: 'A.D.A.M. Configuració',
    profiles: 'Perfils configurats',
    tokenProfile: 'Perfil de la fitxa',
    success: 'Fet',
    langSet: 'Idioma establert',
    langInvalid: 'Idioma no vàlid',
    profileCreated: 'Perfil creat',
    profileUpdated: 'Perfil actualitzat',
    profileDeleted: 'Perfil suprimit',
    profileRenamed: 'Perfil reanomenat',
    draftSubmitted: 'Esborrany enviat',
    draftApproved: 'Esborrany aprovat',
    draftRejected: 'Esborrany rebutjat',
    pendingDrafts: 'Esborranys de perfil pendents',
    profileCreationMode: 'Mode de creació de perfils',
    draftNotification: 'Esborrany de perfil pendent',
    welcome: 'Benvingut a A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      'No hi ha cap fitxa seleccionada. Selecciona primer una fitxa i després fes clic en un botó de direcció.',
    noTokenSelectedStill: 'Encara no hi ha cap fitxa seleccionada.',
    noTokenSelectedPersistent: 'Admiro la teva perseverança. Selecciona primer una fitxa.',
    tokenNotFound: "No s'ha trobat la fitxa seleccionada.",
    missingDirection:
      'Indica una direcció. Exemple: <code>!adam --move n</code><br><em>Direccions: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Direcció desconeguda: <strong>{value}</strong><br><br>Vàlides: n, ne, e, se, s, sw, w, nw (o noms complets com north, northeast)',
    missingState: 'Indica un estat.<br>Vàlids: {states}',
    invalidState: 'Estat desconegut: <strong>{value}</strong><br><br>Vàlids: {states}',
    missingAction: 'Indica una acció. Exemples: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction:
      'Acció desconeguda: <strong>{value}</strong><br><br>Accions conegudes: {actions}',
    accessDeniedConfig: 'Només el DJ pot canviar la configuració.',
    accessDeniedProfileAssign: 'Només el DJ pot assignar perfils.',
    accessDeniedProfileRemove: 'Només el DJ pot eliminar perfils.',
    accessDeniedMacro: 'Només el DJ pot instal·lar macros.',
    accessDeniedReset: 'Només el DJ pot restablir la configuració.',
    unknownCommand:
      "Ordre desconeguda. Prova <code>!adam --help</code> per veure una llista d'ordres disponibles.",
    moveFailed: 'El moviment ha fallat.',
    gridSizeInvalid: 'La mida de la graella ha de ser un nombre enter entre 10 i 1000 (píxels).',
    moveDistanceInvalid:
      'La distància de moviment ha de ser un nombre enter entre 1 i 20 (caselles).',
    autoFaceInvalid: "El valor de l'orientació automàtica ha de ser on o off.",
    humourInvalid: "El valor de l'humor ha de ser on o off.",
    langInvalid: 'Idioma no vàlid. Admesos: {locales}',
    profileUsage:
      'Ús: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Ús: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'El perfil <strong>{id}</strong> no existeix. Fes servir <code>!adam --profile list</code> per veure els perfils disponibles.',
    profileUnknownSub:
      'Subordre de perfil desconeguda: <strong>{sub}</strong><br><br>Vàlides: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'Identificador de perfil no vàlid: <strong>{id}</strong>. Fes servir només lletres, números, guions i guions baixos (màxim 50 caràcters).',
    profileAlreadyExists:
      'El perfil <strong>{id}</strong> ja existeix. Fes servir <code>!adam --profile edit-side</code> per modificar-lo, o suprimeix-lo primer.',
    profileNotFound: "No s'ha trobat el perfil <strong>{id}</strong>.",
    profileCreateUsage:
      'Ús: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Ús: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Ús: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Ús: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Ús: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Ús: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      "No s'ha trobat cap esborrany pendent per a <strong>{id}</strong>. Envia'n un amb <code>!adam --profile draft</code>.",
    profileGmOnly: 'Només el DJ pot crear perfils.',
    profileEditGmOnly: 'Només el DJ pot modificar aquest perfil.',
    profileDeleteGmOnly: 'Només el DJ pot suprimir aquest perfil.',
    profileGlobalReadOnly:
      'El perfil <strong>{id}</strong> és un perfil global i només el pot modificar el DJ.',
    profileNotOwned: 'El perfil <strong>{id}</strong> no és teu i no el pots modificar.',
    profileModeRequiresDraft:
      "En aquesta partida, crear perfils requereix l'aprovació del DJ. Fes servir <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> per enviar un esborrany.",
    profileAssignNoControl: 'Només pots assignar perfils personals a fitxes que controles.',
    profileAssignNotOwned:
      'Només pots assignar els teus propis perfils a fitxes que controles. El perfil <strong>{id}</strong> pertany a un altre jugador.',
    profileCreationModeInvalid:
      'Mode de creació de perfils no vàlid. Vàlids: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Només el DJ pot revisar els esborranys pendents.',
    profileApproveGmOnly: 'Només el DJ pot aprovar esborranys de perfil.',
    profileRejectGmOnly: 'Només el DJ pot rebutjar esborranys de perfil.',
    invalidAnimSet: "El conjunt d'animació ha de ser north o south.",
    invalidSideNumber: 'El número de cara ha de ser un enter positiu (1 o més).',
    noDrafts: 'No hi ha cap esborrany de perfil pendent.',
    profileDraftConflict:
      'Ja existeix un esborrany pendent per a <strong>{id}</strong> i pertany a un altre jugador.',
    profileDraftNotGmApproved:
      'Només es poden enviar esborranys quan el mode de creació de perfils és <code>gm-approved</code>.',
    profileApproveConflict:
      "Ja existeix un perfil actiu anomenat <strong>{id}</strong>. Suprimeix-lo abans d'aprovar aquest esborrany.",
    macroExists: 'Ja existeix una macro anomenada «<strong>{name}</strong>».',
    showReadyMessageInvalid: 'El valor del missatge de preparat ha de ser on o off.',
    simonUnknown:
      'Simon no sap com fer això: <em>{command}</em><br><br>Prova: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> ara mira cap a <strong>{direction}</strong>.',
    stateSet: "L'estat de <strong>{token}</strong> s'ha establert a <strong>{state}</strong>.",
    actionSet:
      '<strong>{token}</strong> acció: <strong>{action}</strong> → estat: <strong>{state}</strong>.',
    profileAssigned: 'Perfil <strong>{id}</strong> assignat a <strong>{token}</strong>.',
    profileRemoved: "S'ha eliminat el perfil de <strong>{token}</strong>.",
    profileCreated: "S'ha creat el perfil <strong>{id}</strong>.",
    profileSideSet: 'Perfil <strong>{id}</strong>: {state}/{animSet} → cara {number}.',
    profileRenamed: 'Perfil <strong>{id}</strong> reanomenat a <strong>{name}</strong>.',
    profileDeleted: "S'ha suprimit el perfil <strong>{id}</strong>.",
    profileDraftSubmitted:
      "S'ha enviat l'esborrany del perfil <strong>{id}</strong> perquè l'aprovi el DJ.",
    profileDraftApproved:
      "S'ha aprovat l'esborrany de perfil <strong>{id}</strong> i s'ha afegit als perfils actius.",
    profileDraftRejected: "S'ha rebutjat l'esborrany de perfil <strong>{id}</strong>.",
    macroInstalled:
      "S'ha creat la macro global «<strong>{name}</strong>» i és visible per a tots els jugadors.",
    configUpdated: "S'ha actualitzat la configuració.",
    settingsReset: "<strong>S'ha restablert la configuració als valors de fàbrica.</strong>",
    langSet: "S'ha establert l'idioma a {locale}.",
  },
  settings: {
    gridSize: 'Mida de la graella',
    gridSizeDesc: '{size}px per casella',
    moveDistance: 'Distància de moviment',
    moveDistanceDesc: '{squares} casella(es) — {pixels}px per moviment',
    autoFace: 'Orientació automàtica en moure',
    humour: 'Humor (ous de Pasqua)',
    language: 'Idioma',
    profileCreationMode: 'Mode de creació de perfils',
    on: 'Activat',
    off: 'Desactivat',
    showReadyMessage: {
      label: 'Mostra el missatge de preparat en carregar',
      desc: "Xiuxiueja al DJ una targeta breu amb els botons Menú, Ajuda i Configuració cada vegada que s'inicia el sandbox de l'API.",
    },
    moreInHelp: "El document d'Ajuda recull totes les ordres i opcions de configuració.",
  },
  profiles: {
    none: 'No hi ha cap perfil de fitxa animada configurat.',
    noProfile: 'La fitxa seleccionada no té cap perfil assignat.',
    id: 'ID del perfil',
    displayName: 'Nom visible',
    mappedStates: 'Estats assignats',
    noneValue: '(cap)',
    personal: 'personal',
    owner: 'Propietari',
    submittedBy: 'enviat per',
    approveHint:
      'Fes servir !adam --profile approve &lt;id&gt; per aprovar-lo o reject &lt;id&gt; per rebutjar-lo.',
  },
  menu: {
    title: 'A.D.A.M. Tauler de control',
    movement: 'Moviment',
    facing: 'Orientació',
    state: 'Estat',
    stateLabel: 'Estat',
    facingLabel: 'Orientació',
    profileLabel: 'Perfil',
    noProfile: 'Sense perfil',
    help: 'Ajuda',
    config: 'Configuració',
    states: {
      idle: 'En repòs',
      combat: 'Combat',
      walk: 'Caminar',
      dash: 'Córrer',
      sneak: 'Sigil',
      rage: 'Ràbia',
      spellcasting: 'Llançar conjur',
      help: 'Ajuda',
    },
  },
  info: {
    subtitle: 'Direcció i moviment animats',
    versionLabel: 'Versió',
    updatedLabel: 'Actualitzat',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>Funciona amb SIMON.<br>Segur que no es diu Simon.',
    ready: 'MOD A PUNT',
  },
  buttons: {
    menu: 'Menú',
    help: 'Ajuda',
    settings: 'Configuració',
    hideReady: 'Amaga en carregar',
    installMacro: 'Instal·la la macro',
    helpHandout: "Obre el document d'Ajuda",
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> està a punt.',
    hint: "Per veure una targeta breu cada vegada que s'inicia el sandbox de l'API, activa «{setting}» a Configuració.",
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> està a punt. Selecciona una fitxa i obre el menú per moure-la, orientar-la i animar-la, o instal·la la macro ADAM-Menu per als teus jugadors.',
  },
  handout: {
    intro:
      'A.D.A.M. mou, gira i anima fitxes amb ordres de xat, el menú del tauler de control o botons a les teves pròpies entrades del diari.',
    commands: {
      heading: 'Ordres',
      note: 'Les ordres i les seves descripcions són en anglès en tots els idiomes.',
      colCommand: 'Ordre',
      colDescription: 'Què fa',
    },
    settings: {
      heading: 'Configuració',
      body: "Només el DJ pot canviar la configuració. La majoria d'opcions també es poden definir a les opcions One-Click del Mod.",
      colSetting: 'Opció',
      colCommand: 'Ordre',
      colDefault: 'Per defecte',
    },
    languages: {
      heading: 'Idiomes',
      body: "Tria l'idioma amb !adam --config language <codi>.",
      switch: 'Fes clic en un codi per canviar a aquella llengua.',
      colCode: 'Codi',
      colName: 'Idioma',
      colNative: 'Nom original',
    },
  },
};

export default TRANSLATION;
