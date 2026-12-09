const TRANSLATION = {
  titles: {
    error: 'Errore',
    noTokenSelected: 'Nessun token selezionato',
    tokenError: 'Errore del token',
    missingDirection: 'Direzione mancante',
    invalidDirection: 'Direzione non valida',
    missingState: 'Stato mancante',
    invalidState: 'Stato non valido',
    missingAction: 'Azione mancante',
    invalidAction: 'Azione non valida',
    accessDenied: 'Accesso negato',
    invalidValue: 'Valore non valido',
    unknownCommand: 'Comando sconosciuto',
    moveError: 'Errore di movimento',
    macroExists: 'Macro già esistente',
    macroInstalled: 'Macro installata',
    invalidUsage: 'Uso non valido',
    profileAssigned: 'Profilo assegnato',
    profileRemoved: 'Profilo rimosso',
    unknownProfile: 'Profilo sconosciuto',
    configuration: 'Configurazione',
    settingsReset: 'Impostazioni ripristinate',
    scriptReady: 'Mod pronto',
    versionInfo: 'Informazioni sulla versione',
    creditsTitle: 'Riconoscimenti',
    adamsMenu: 'Pannello di controllo A.D.A.M.',
    adamsHelp: 'Aiuto A.D.A.M.',
    adamsSettings: 'Impostazioni A.D.A.M.',
    profiles: 'Profili configurati',
    tokenProfile: 'Profilo del token',
    success: 'Fatto',
    langSet: 'Lingua impostata',
    langInvalid: 'Lingua non valida',
    profileCreated: 'Profilo creato',
    profileUpdated: 'Profilo aggiornato',
    profileDeleted: 'Profilo eliminato',
    profileRenamed: 'Profilo rinominato',
    draftSubmitted: 'Bozza inviata',
    draftApproved: 'Bozza approvata',
    draftRejected: 'Bozza rifiutata',
    pendingDrafts: 'Bozze di profilo in sospeso',
    profileCreationMode: 'Modalità di creazione dei profili',
    draftNotification: 'Bozza di profilo in sospeso',
    welcome: 'Benvenuto in A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      'Nessun token selezionato. Seleziona prima un token, poi fai clic su un pulsante di direzione.',
    noTokenSelectedStill: 'Ancora nessun token selezionato.',
    noTokenSelectedPersistent: 'Ammiro la tua tenacia. Seleziona prima un token.',
    tokenNotFound: 'Impossibile trovare il token selezionato.',
    missingDirection:
      'Indica una direzione. Esempio: <code>!adam --move n</code><br><em>Direzioni: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Direzione sconosciuta: <strong>{value}</strong><br><br>Valori validi: n, ne, e, se, s, sw, w, nw (o nomi completi come north, northeast)',
    missingState: 'Indica uno stato.<br>Valori validi: {states}',
    invalidState: 'Stato sconosciuto: <strong>{value}</strong><br><br>Valori validi: {states}',
    missingAction: "Indica un'azione. Esempi: help, spellcast, rage, dash, sneak, idle, combat",
    invalidAction:
      'Azione sconosciuta: <strong>{value}</strong><br><br>Azioni conosciute: {actions}',
    accessDeniedConfig: 'Solo il GM può modificare la configurazione.',
    accessDeniedProfileAssign: 'Solo il GM può assegnare i profili.',
    accessDeniedProfileRemove: 'Solo il GM può rimuovere i profili.',
    accessDeniedMacro: 'Solo il GM può installare la macro.',
    accessDeniedReset: 'Solo il GM può ripristinare le impostazioni.',
    unknownCommand:
      'Comando sconosciuto. Prova <code>!adam --help</code> per un elenco dei comandi disponibili.',
    moveFailed: 'Movimento non riuscito.',
    gridSizeInvalid:
      'La dimensione della griglia deve essere un numero intero compreso tra 10 e 1000 (pixel).',
    moveDistanceInvalid:
      'La distanza di movimento deve essere un numero intero compreso tra 1 e 20 (quadretti).',
    autoFaceInvalid: "Il valore dell'orientamento automatico deve essere: on oppure off.",
    humourInvalid: "Il valore dell'umorismo deve essere: on oppure off.",
    langInvalid: 'Lingua non valida. Lingue supportate: {locales}',
    profileUsage:
      'Uso: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Uso: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'Il profilo <strong>{id}</strong> non esiste. Usa <code>!adam --profile list</code> per vedere i profili disponibili.',
    profileUnknownSub:
      'Sottocomando di profilo sconosciuto: <strong>{sub}</strong><br><br>Valori validi: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'ID profilo non valido: <strong>{id}</strong>. Usa solo lettere, numeri, trattini e trattini bassi (massimo 50 caratteri).',
    profileAlreadyExists:
      'Il profilo <strong>{id}</strong> esiste già. Usa <code>!adam --profile edit-side</code> per modificarlo, oppure eliminalo prima.',
    profileNotFound: 'Profilo <strong>{id}</strong> non trovato.',
    profileCreateUsage:
      'Uso: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Uso: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Uso: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Uso: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Uso: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Uso: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Nessuna bozza in sospeso trovata per <strong>{id}</strong>. Inviane una con <code>!adam --profile draft</code>.',
    profileGmOnly: 'Solo il GM può creare profili.',
    profileEditGmOnly: 'Solo il GM può modificare questo profilo.',
    profileDeleteGmOnly: 'Solo il GM può eliminare questo profilo.',
    profileGlobalReadOnly:
      'Il profilo <strong>{id}</strong> è un profilo globale e può essere modificato solo dal GM.',
    profileNotOwned: 'Il profilo <strong>{id}</strong> non è tuo e non puoi modificarlo.',
    profileModeRequiresDraft:
      "In questa partita la creazione dei profili richiede l'approvazione del GM. Usa <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> per inviare una bozza.",
    profileAssignNoControl: 'Puoi assegnare profili personali solo ai token che controlli.',
    profileAssignNotOwned:
      'Puoi assegnare i tuoi profili solo ai token che controlli. Il profilo <strong>{id}</strong> appartiene a un altro giocatore.',
    profileCreationModeInvalid:
      'Modalità di creazione dei profili non valida. Valori validi: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Solo il GM può esaminare le bozze in sospeso.',
    profileApproveGmOnly: 'Solo il GM può approvare le bozze di profilo.',
    profileRejectGmOnly: 'Solo il GM può rifiutare le bozze di profilo.',
    invalidAnimSet: 'Il set di animazione deve essere: north oppure south.',
    invalidSideNumber: 'Il numero della faccia deve essere un intero positivo (1 o maggiore).',
    noDrafts: 'Nessuna bozza di profilo in sospeso.',
    profileDraftConflict:
      'Una bozza in sospeso per <strong>{id}</strong> esiste già e appartiene a un altro giocatore.',
    profileDraftNotGmApproved:
      "L'invio di bozze è disponibile solo quando la modalità di creazione dei profili è <code>gm-approved</code>.",
    profileApproveConflict:
      'Esiste già un profilo attivo chiamato <strong>{id}</strong>. Eliminalo prima di approvare questa bozza.',
    macroExists: 'Esiste già una macro chiamata «<strong>{name}</strong>».',
    showReadyMessageInvalid: 'Il valore del messaggio di pronto deve essere: on oppure off.',
    simonUnknown:
      'Simon non sa come fare: <em>{command}</em><br><br>Prova: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> ora è rivolto verso <strong>{direction}</strong>.',
    stateSet: 'Stato di <strong>{token}</strong> impostato su <strong>{state}</strong>.',
    actionSet:
      '<strong>{token}</strong> azione: <strong>{action}</strong> → stato: <strong>{state}</strong>.',
    profileAssigned: 'Profilo <strong>{id}</strong> assegnato a <strong>{token}</strong>.',
    profileRemoved: 'Profilo rimosso da <strong>{token}</strong>.',
    profileCreated: 'Profilo <strong>{id}</strong> creato.',
    profileSideSet: 'Profilo <strong>{id}</strong>: {state}/{animSet} → faccia {number}.',
    profileRenamed: 'Profilo <strong>{id}</strong> rinominato in <strong>{name}</strong>.',
    profileDeleted: 'Profilo <strong>{id}</strong> eliminato.',
    profileDraftSubmitted:
      "Bozza del profilo <strong>{id}</strong> inviata per l'approvazione del GM.",
    profileDraftApproved:
      'Bozza del profilo <strong>{id}</strong> approvata e aggiunta ai profili attivi.',
    profileDraftRejected: 'La bozza del profilo <strong>{id}</strong> è stata rifiutata.',
    macroInstalled:
      'La macro globale «<strong>{name}</strong>» è stata creata ed è visibile a tutti i giocatori.',
    configUpdated: 'Impostazioni aggiornate.',
    settingsReset: '<strong>Impostazioni ripristinate ai valori predefiniti.</strong>',
    langSet: 'Lingua impostata su {locale}.',
  },
  settings: {
    gridSize: 'Dimensione della griglia',
    gridSizeDesc: '{size}px per quadretto',
    moveDistance: 'Distanza di movimento',
    moveDistanceDesc: '{squares} quadretto/i — {pixels}px per movimento',
    autoFace: 'Orientamento automatico al movimento',
    humour: 'Umorismo (easter egg)',
    language: 'Lingua',
    profileCreationMode: 'Modalità di creazione dei profili',
    on: 'Attivo',
    off: 'Disattivo',
    showReadyMessage: {
      label: 'Mostra il messaggio di pronto al caricamento',
      desc: "Sussurra al GM una breve scheda con i pulsanti Menu, Aiuto e Impostazioni ogni volta che parte la sandbox dell'API.",
    },
    moreInHelp: "L'handout di Aiuto elenca tutti i comandi e le impostazioni.",
  },
  profiles: {
    none: 'Nessun profilo di token animato configurato.',
    noProfile: 'Al token selezionato non è assegnato alcun profilo.',
    id: 'ID profilo',
    displayName: 'Nome visualizzato',
    mappedStates: 'Stati mappati',
    noneValue: '(nessuno)',
    personal: 'personale',
    owner: 'Proprietario',
    submittedBy: 'inviato da',
    approveHint:
      'Usa !adam --profile approve &lt;id&gt; per approvare o reject &lt;id&gt; per rifiutare.',
  },
  menu: {
    title: 'Pannello di controllo A.D.A.M.',
    movement: 'Movimento',
    facing: 'Orientamento',
    state: 'Stato',
    stateLabel: 'Stato',
    facingLabel: 'Orientamento',
    profileLabel: 'Profilo',
    noProfile: 'Nessun profilo',
    help: 'Aiuto',
    config: 'Impostazioni',
    states: {
      idle: 'Inattivo',
      combat: 'Combattimento',
      walk: 'Camminata',
      dash: 'Scatto',
      sneak: 'Furtività',
      rage: 'Ira',
      spellcasting: 'Incantesimo',
      help: 'Aiuto',
    },
  },
  info: {
    subtitle: 'Direzione e movimento animati',
    versionLabel: 'Versione',
    updatedLabel: 'Aggiornato',
    creditsBody:
      'A.D.A.M.<br>Direzione e movimento animati<br><br>Alimentato da SIMON.<br>Che di sicuro non si chiama Simon.',
    ready: 'MOD PRONTO',
  },
  buttons: {
    menu: 'Menu',
    help: 'Aiuto',
    settings: 'Impostazioni',
    hideReady: 'Nascondi al caricamento',
    installMacro: 'Installa la macro',
    helpHandout: "Apri l'handout di Aiuto",
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> è pronto.',
    hint: "Per vedere una breve scheda di avvio ogni volta che parte la sandbox dell'API, attiva «{setting}» nelle Impostazioni.",
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> è pronto. Seleziona un token e apri il menu per muoverlo, orientarlo e animarlo, oppure installa la macro ADAM-Menu per i tuoi giocatori.',
  },
  handout: {
    intro:
      'A.D.A.M. muove, ruota e anima i token con comandi in chat, con il menu del pannello di controllo o con pulsanti nelle tue voci del diario.',
    commands: {
      heading: 'Comandi',
      note: 'I comandi e le loro descrizioni sono in inglese in tutte le lingue.',
      colCommand: 'Comando',
      colDescription: 'Cosa fa',
    },
    settings: {
      heading: 'Impostazioni',
      body: 'Solo il GM può modificare le impostazioni. La maggior parte si può impostare anche nelle opzioni One-Click del Mod.',
      colSetting: 'Impostazione',
      colCommand: 'Comando',
      colDefault: 'Predefinito',
    },
    languages: {
      heading: 'Lingue',
      body: 'Scegli la lingua con !adam --config language <code>.',
      switch: 'Fai clic su un codice per passare a quella lingua.',
      colCode: 'Codice',
      colName: 'Lingua',
      colNative: 'Nome nativo',
    },
  },
};

export default TRANSLATION;
