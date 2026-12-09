const TRANSLATION = {
  titles: {
    error: 'Fehler',
    noTokenSelected: 'Kein Token ausgewählt',
    tokenError: 'Token-Fehler',
    missingDirection: 'Fehlende Richtung',
    invalidDirection: 'Ungültige Richtung',
    missingState: 'Fehlender Zustand',
    invalidState: 'Ungültiger Zustand',
    missingAction: 'Fehlende Aktion',
    invalidAction: 'Ungültige Aktion',
    accessDenied: 'Zugriff verweigert',
    invalidValue: 'Ungültiger Wert',
    unknownCommand: 'Unbekannter Befehl',
    moveError: 'Bewegungsfehler',
    macroExists: 'Makro vorhanden',
    macroInstalled: 'Makro installiert',
    invalidUsage: 'Ungültige Verwendung',
    profileAssigned: 'Profil zugewiesen',
    profileRemoved: 'Profil entfernt',
    unknownProfile: 'Unbekanntes Profil',
    configuration: 'Konfiguration',
    settingsReset: 'Einstellungen zurückgesetzt',
    scriptReady: 'Mod bereit',
    versionInfo: 'Versionsinfo',
    creditsTitle: 'Credits',
    adamsMenu: 'A.D.A.M.-Steuerpult',
    adamsHelp: 'A.D.A.M.-Hilfe',
    adamsSettings: 'A.D.A.M.-Einstellungen',
    profiles: 'Konfigurierte Profile',
    tokenProfile: 'Token-Profil',
    success: 'Erfolg',
    langSet: 'Sprache festgelegt',
    langInvalid: 'Ungültige Sprache',
    profileCreated: 'Profil erstellt',
    profileUpdated: 'Profil aktualisiert',
    profileDeleted: 'Profil gelöscht',
    profileRenamed: 'Profil umbenannt',
    draftSubmitted: 'Entwurf eingereicht',
    draftApproved: 'Entwurf genehmigt',
    draftRejected: 'Entwurf abgelehnt',
    pendingDrafts: 'Ausstehende Profilentwürfe',
    profileCreationMode: 'Profilerstellungsmodus',
    draftNotification: 'Profilentwurf ausstehend',
    welcome: 'Willkommen bei A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      'Kein Token ausgewählt. Wähle zuerst einen Token aus und klicke dann auf eine Richtungsschaltfläche.',
    noTokenSelectedStill: 'Immer noch kein Token ausgewählt.',
    noTokenSelectedPersistent: 'Ich bewundere deine Beharrlichkeit. Wähle zuerst einen Token aus.',
    tokenNotFound: 'Der ausgewählte Token wurde nicht gefunden.',
    missingDirection:
      'Bitte gib eine Richtung an. Beispiel: <code>!adam --move n</code><br><em>Richtungen: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Unbekannte Richtung: <strong>{value}</strong><br><br>Gültig: n, ne, e, se, s, sw, w, nw (oder ausgeschriebene Namen wie north, northeast)',
    missingState: 'Bitte gib einen Zustand an.<br>Gültig: {states}',
    invalidState: 'Unbekannter Zustand: <strong>{value}</strong><br><br>Gültig: {states}',
    missingAction:
      'Bitte gib eine Aktion an. Beispiele: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction:
      'Unbekannte Aktion: <strong>{value}</strong><br><br>Bekannte Aktionen: {actions}',
    accessDeniedConfig: 'Nur die SL kann die Konfiguration ändern.',
    accessDeniedProfileAssign: 'Nur die SL kann Profile zuweisen.',
    accessDeniedProfileRemove: 'Nur die SL kann Profile entfernen.',
    accessDeniedMacro: 'Nur die SL kann das Makro installieren.',
    accessDeniedReset: 'Nur die SL kann die Einstellungen zurücksetzen.',
    unknownCommand:
      'Unbekannter Befehl. Mit <code>!adam --help</code> erhältst du eine Liste der verfügbaren Befehle.',
    moveFailed: 'Die Bewegung ist fehlgeschlagen.',
    gridSizeInvalid: 'Die Rastergröße muss eine Ganzzahl zwischen 10 und 1000 (Pixel) sein.',
    moveDistanceInvalid: 'Die Bewegungsweite muss eine Ganzzahl zwischen 1 und 20 (Felder) sein.',
    autoFaceInvalid: 'Der Wert für automatisches Ausrichten muss on oder off sein.',
    humourInvalid: 'Der Wert für Humor muss on oder off sein.',
    langInvalid: 'Ungültige Sprache. Unterstützt: {locales}',
    profileUsage:
      'Verwendung: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Verwendung: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'Das Profil <strong>{id}</strong> existiert nicht. Mit <code>!adam --profile list</code> siehst du die verfügbaren Profile.',
    profileUnknownSub:
      'Unbekannter Profil-Unterbefehl: <strong>{sub}</strong><br><br>Gültig: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'Ungültige Profil-ID: <strong>{id}</strong>. Verwende nur Buchstaben, Ziffern, Bindestriche und Unterstriche (höchstens 50 Zeichen).',
    profileAlreadyExists:
      'Das Profil <strong>{id}</strong> existiert bereits. Verwende <code>!adam --profile edit-side</code>, um es zu ändern, oder lösche es zuerst.',
    profileNotFound: 'Profil <strong>{id}</strong> nicht gefunden.',
    profileCreateUsage:
      'Verwendung: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Verwendung: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Verwendung: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Verwendung: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Verwendung: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Verwendung: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Für <strong>{id}</strong> wurde kein ausstehender Entwurf gefunden. Reiche einen mit <code>!adam --profile draft</code> ein.',
    profileGmOnly: 'Nur die SL kann Profile erstellen.',
    profileEditGmOnly: 'Nur die SL kann dieses Profil ändern.',
    profileDeleteGmOnly: 'Nur die SL kann dieses Profil löschen.',
    profileGlobalReadOnly:
      'Das Profil <strong>{id}</strong> ist ein globales Profil und kann nur von der SL geändert werden.',
    profileNotOwned:
      'Das Profil <strong>{id}</strong> gehört dir nicht, daher kannst du es nicht ändern.',
    profileModeRequiresDraft:
      'In diesem Spiel muss die SL neue Profile genehmigen. Verwende <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code>, um einen Entwurf einzureichen.',
    profileAssignNoControl:
      'Du kannst persönliche Profile nur Tokens zuweisen, die du kontrollierst.',
    profileAssignNotOwned:
      'Du kannst deine eigenen Profile nur Tokens zuweisen, die du kontrollierst. Das Profil <strong>{id}</strong> gehört einem anderen Spieler.',
    profileCreationModeInvalid:
      'Ungültiger Profilerstellungsmodus. Gültig: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Nur die SL kann ausstehende Entwürfe prüfen.',
    profileApproveGmOnly: 'Nur die SL kann Profilentwürfe genehmigen.',
    profileRejectGmOnly: 'Nur die SL kann Profilentwürfe ablehnen.',
    invalidAnimSet: 'Der Animationssatz muss north oder south sein.',
    invalidSideNumber: 'Die Seitennummer muss eine positive Ganzzahl sein (1 oder größer).',
    noDrafts: 'Keine ausstehenden Profilentwürfe.',
    profileDraftConflict:
      'Ein ausstehender Entwurf für <strong>{id}</strong> existiert bereits und gehört einem anderen Spieler.',
    profileDraftNotGmApproved:
      'Entwürfe können nur eingereicht werden, wenn der Profilerstellungsmodus <code>gm-approved</code> ist.',
    profileApproveConflict:
      'Ein aktives Profil namens <strong>{id}</strong> existiert bereits. Lösche es, bevor du diesen Entwurf genehmigst.',
    macroExists: 'Ein Makro namens „<strong>{name}</strong>“ existiert bereits.',
    showReadyMessageInvalid: 'Der Wert für die Bereit-Meldung muss on oder off sein.',
    simonUnknown:
      'Simon weiß nicht, wie man das macht: <em>{command}</em><br><br>Versuch es mit: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> blickt jetzt nach <strong>{direction}</strong>.',
    stateSet: 'Zustand von <strong>{token}</strong> auf <strong>{state}</strong> gesetzt.',
    actionSet:
      '<strong>{token}</strong> Aktion: <strong>{action}</strong> → Zustand: <strong>{state}</strong>.',
    profileAssigned: 'Profil <strong>{id}</strong> wurde <strong>{token}</strong> zugewiesen.',
    profileRemoved: 'Profil von <strong>{token}</strong> entfernt.',
    profileCreated: 'Profil <strong>{id}</strong> erstellt.',
    profileSideSet: 'Profil <strong>{id}</strong>: {state}/{animSet} → Seite {number}.',
    profileRenamed: 'Profil <strong>{id}</strong> wurde in <strong>{name}</strong> umbenannt.',
    profileDeleted: 'Profil <strong>{id}</strong> gelöscht.',
    profileDraftSubmitted:
      'Entwurf für Profil <strong>{id}</strong> zur Genehmigung durch die SL eingereicht.',
    profileDraftApproved:
      'Profilentwurf <strong>{id}</strong> genehmigt und zu den aktiven Profilen hinzugefügt.',
    profileDraftRejected: 'Der Profilentwurf <strong>{id}</strong> wurde abgelehnt.',
    macroInstalled:
      'Das globale Makro „<strong>{name}</strong>“ wurde erstellt und ist für alle Spieler sichtbar.',
    configUpdated: 'Einstellungen aktualisiert.',
    settingsReset: '<strong>Einstellungen auf Werkseinstellungen zurückgesetzt.</strong>',
    langSet: 'Sprache auf {locale} festgelegt.',
  },
  settings: {
    gridSize: 'Rastergröße',
    gridSizeDesc: '{size} px pro Feld',
    moveDistance: 'Bewegungsweite',
    moveDistanceDesc: '{squares} Feld(er) – {pixels} px pro Bewegung',
    autoFace: 'Beim Bewegen automatisch ausrichten',
    humour: 'Humor (Easter Eggs)',
    language: 'Sprache',
    profileCreationMode: 'Profilerstellungsmodus',
    on: 'An',
    off: 'Aus',
    showReadyMessage: {
      label: 'Bereit-Meldung beim Laden zeigen',
      desc: 'Flüstert der SL bei jedem Start der API-Sandbox eine kurze Karte mit den Schaltflächen Menü, Hilfe und Einstellungen.',
    },
    moreInHelp: 'Das Hilfe-Handout listet alle Befehle und Einstellungen auf.',
  },
  profiles: {
    none: 'Es sind keine animierten Token-Profile konfiguriert.',
    noProfile: 'Dem ausgewählten Token ist kein Profil zugewiesen.',
    id: 'Profil-ID',
    displayName: 'Anzeigename',
    mappedStates: 'Zugeordnete Zustände',
    noneValue: '(keine)',
    personal: 'persönlich',
    owner: 'Besitzer',
    submittedBy: 'eingereicht von',
    approveHint:
      'Verwende !adam --profile approve &lt;id&gt; zum Genehmigen oder reject &lt;id&gt; zum Ablehnen.',
  },
  menu: {
    title: 'A.D.A.M.-Steuerpult',
    movement: 'Bewegung',
    facing: 'Blickrichtung',
    state: 'Zustand',
    stateLabel: 'Zustand',
    facingLabel: 'Blickrichtung',
    profileLabel: 'Profil',
    noProfile: 'Kein Profil',
    help: 'Hilfe',
    config: 'Einstellungen',
    states: {
      idle: 'Ruhe',
      combat: 'Kampf',
      walk: 'Gehen',
      dash: 'Spurt',
      sneak: 'Schleichen',
      rage: 'Kampfrausch',
      spellcasting: 'Zaubern',
      help: 'Helfen',
    },
  },
  info: {
    subtitle: 'Animierte Richtung und Bewegung',
    versionLabel: 'Version',
    updatedLabel: 'Aktualisiert',
    creditsBody:
      'A.D.A.M.<br>Animierte Richtung und Bewegung<br><br>Angetrieben von SIMON.<br>Heißt ganz sicher nicht Simon.',
    ready: 'MOD BEREIT',
  },
  buttons: {
    menu: 'Menü',
    help: 'Hilfe',
    settings: 'Einstellungen',
    hideReady: 'Beim Laden ausblenden',
    installMacro: 'Makro installieren',
    helpHandout: 'Hilfe-Handout öffnen',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> ist bereit.',
    hint: 'Um bei jedem Start der API-Sandbox eine kurze Bereit-Karte zu sehen, schalte „{setting}“ in den Einstellungen ein.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> ist bereit. Wähle einen Token aus und öffne das Menü, um ihn zu bewegen, auszurichten und zu animieren, oder installiere das Makro ADAM-Menu für deine Spieler.',
  },
  handout: {
    intro:
      'A.D.A.M. bewegt, dreht und animiert Tokens per Chatbefehl, über das Steuerpult-Menü oder über Schaltflächen in deinen eigenen Journaleinträgen.',
    commands: {
      heading: 'Befehle',
      note: 'Befehle und ihre Beschreibungen sind in jeder Sprache auf Englisch.',
      colCommand: 'Befehl',
      colDescription: 'Funktion',
    },
    settings: {
      heading: 'Einstellungen',
      body: 'Nur die SL kann Einstellungen ändern. Die meisten lassen sich auch in den One-Click-Optionen der Mod festlegen.',
      colSetting: 'Einstellung',
      colCommand: 'Befehl',
      colDefault: 'Standard',
    },
    languages: {
      heading: 'Sprachen',
      body: 'Wähle die Sprache mit !adam --config language <code>.',
      switch: 'Klicke auf einen Code, um zu dieser Sprache zu wechseln.',
      colCode: 'Code',
      colName: 'Sprache',
      colNative: 'Eigener Name',
    },
  },
};

export default TRANSLATION;
