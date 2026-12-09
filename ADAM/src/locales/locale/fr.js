const TRANSLATION = {
  titles: {
    error: 'Erreur',
    noTokenSelected: 'Aucun jeton sélectionné',
    tokenError: 'Erreur de jeton',
    missingDirection: 'Direction manquante',
    invalidDirection: 'Direction invalide',
    missingState: 'État manquant',
    invalidState: 'État invalide',
    missingAction: 'Action manquante',
    invalidAction: 'Action invalide',
    accessDenied: 'Accès refusé',
    invalidValue: 'Valeur invalide',
    unknownCommand: 'Commande inconnue',
    moveError: 'Erreur de déplacement',
    macroExists: 'Macro existante',
    macroInstalled: 'Macro installée',
    invalidUsage: 'Utilisation invalide',
    profileAssigned: 'Profil attribué',
    profileRemoved: 'Profil retiré',
    unknownProfile: 'Profil inconnu',
    configuration: 'Configuration',
    settingsReset: 'Réglages réinitialisés',
    scriptReady: 'Mod prêt',
    versionInfo: 'Informations de version',
    creditsTitle: 'Crédits',
    adamsMenu: 'Pupitre de commande A.D.A.M.',
    adamsHelp: 'Aide A.D.A.M.',
    adamsSettings: 'Réglages A.D.A.M.',
    profiles: 'Profils configurés',
    tokenProfile: 'Profil du jeton',
    success: 'Succès',
    langSet: 'Langue définie',
    langInvalid: 'Langue invalide',
    profileCreated: 'Profil créé',
    profileUpdated: 'Profil mis à jour',
    profileDeleted: 'Profil supprimé',
    profileRenamed: 'Profil renommé',
    draftSubmitted: 'Brouillon soumis',
    draftApproved: 'Brouillon approuvé',
    draftRejected: 'Brouillon rejeté',
    pendingDrafts: 'Brouillons de profil en attente',
    profileCreationMode: 'Mode de création de profil',
    draftNotification: 'Brouillon de profil en attente',
    welcome: 'Bienvenue dans A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      "Aucun jeton sélectionné. Sélectionnez d'abord un jeton, puis cliquez sur un bouton de direction.",
    noTokenSelectedStill: 'Toujours aucun jeton sélectionné.',
    noTokenSelectedPersistent: "J'admire votre persévérance. Sélectionnez d'abord un jeton.",
    tokenNotFound: 'Le jeton sélectionné est introuvable.',
    missingDirection:
      'Indiquez une direction. Exemple : <code>!adam --move n</code><br><em>Directions : n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Direction inconnue : <strong>{value}</strong><br><br>Valeurs valides : n, ne, e, se, s, sw, w, nw (ou les noms complets, comme north, northeast)',
    missingState: 'Indiquez un état.<br>Valeurs valides : {states}',
    invalidState: 'État inconnu : <strong>{value}</strong><br><br>Valeurs valides : {states}',
    missingAction:
      'Indiquez une action. Exemples : help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction: 'Action inconnue : <strong>{value}</strong><br><br>Actions connues : {actions}',
    accessDeniedConfig: 'Seul le MJ peut modifier la configuration.',
    accessDeniedProfileAssign: 'Seul le MJ peut attribuer des profils.',
    accessDeniedProfileRemove: 'Seul le MJ peut retirer des profils.',
    accessDeniedMacro: 'Seul le MJ peut installer la macro.',
    accessDeniedReset: 'Seul le MJ peut réinitialiser les réglages.',
    unknownCommand:
      'Commande inconnue. Essayez <code>!adam --help</code> pour la liste des commandes disponibles.',
    moveFailed: 'Le déplacement a échoué.',
    gridSizeInvalid:
      'La taille de la grille doit être un nombre entier compris entre 10 et 1000 (pixels).',
    moveDistanceInvalid:
      'La distance de déplacement doit être un nombre entier compris entre 1 et 20 (cases).',
    autoFaceInvalid: "La valeur de l'orientation automatique doit être : on ou off.",
    humourInvalid: "La valeur de l'humour doit être : on ou off.",
    langInvalid: 'Langue invalide. Langues prises en charge : {locales}',
    profileUsage:
      'Utilisation : <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Utilisation : <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      "Le profil <strong>{id}</strong> n'existe pas. Utilisez <code>!adam --profile list</code> pour voir les profils disponibles.",
    profileUnknownSub:
      'Sous-commande de profil inconnue : <strong>{sub}</strong><br><br>Valeurs valides : list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      "ID de profil invalide : <strong>{id}</strong>. Utilisez uniquement des lettres, des chiffres, des traits d'union et des tirets bas (50 caractères maximum).",
    profileAlreadyExists:
      "Le profil <strong>{id}</strong> existe déjà. Utilisez <code>!adam --profile edit-side</code> pour le modifier, ou supprimez-le d'abord.",
    profileNotFound: 'Profil <strong>{id}</strong> introuvable.',
    profileCreateUsage:
      'Utilisation : <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Utilisation : <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Utilisation : <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Utilisation : <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Utilisation : <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Utilisation : <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Aucun brouillon en attente pour <strong>{id}</strong>. Soumettez-en un avec <code>!adam --profile draft</code>.',
    profileGmOnly: 'Seul le MJ peut créer des profils.',
    profileEditGmOnly: 'Seul le MJ peut modifier ce profil.',
    profileDeleteGmOnly: 'Seul le MJ peut supprimer ce profil.',
    profileGlobalReadOnly:
      'Le profil <strong>{id}</strong> est un profil global et ne peut être modifié que par le MJ.',
    profileNotOwned:
      'Le profil <strong>{id}</strong> ne vous appartient pas et vous ne pouvez pas le modifier.',
    profileModeRequiresDraft:
      "Dans cette partie, la création de profil nécessite l'approbation du MJ. Utilisez <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> pour soumettre un brouillon.",
    profileAssignNoControl:
      "Vous ne pouvez attribuer des profils personnels qu'aux jetons que vous contrôlez.",
    profileAssignNotOwned:
      "Vous ne pouvez attribuer vos propres profils qu'aux jetons que vous contrôlez. Le profil <strong>{id}</strong> appartient à un autre joueur.",
    profileCreationModeInvalid:
      'Mode de création de profil invalide. Valeurs valides : gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Seul le MJ peut examiner les brouillons en attente.',
    profileApproveGmOnly: 'Seul le MJ peut approuver les brouillons de profil.',
    profileRejectGmOnly: 'Seul le MJ peut rejeter les brouillons de profil.',
    invalidAnimSet: "Le jeu d'animation doit être : north ou south.",
    invalidSideNumber: 'Le numéro de face doit être un entier positif (1 ou plus).',
    noDrafts: 'Aucun brouillon de profil en attente.',
    profileDraftConflict:
      'Un brouillon en attente pour <strong>{id}</strong> existe déjà et appartient à un autre joueur.',
    profileDraftNotGmApproved:
      'La soumission de brouillons n’est possible que si le mode de création de profil est <code>gm-approved</code>.',
    profileApproveConflict:
      'Un profil actif nommé <strong>{id}</strong> existe déjà. Supprimez-le avant d’approuver ce brouillon.',
    macroExists: 'Une macro nommée « <strong>{name}</strong> » existe déjà.',
    showReadyMessageInvalid: 'La valeur du message « prêt » doit être : on ou off.',
    simonUnknown:
      'Simon ne sait pas faire : <em>{command}</em><br><br>Essayez : <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> est maintenant orienté vers <strong>{direction}</strong>.',
    stateSet: "L'état de <strong>{token}</strong> est défini sur <strong>{state}</strong>.",
    actionSet:
      '<strong>{token}</strong> action : <strong>{action}</strong> → état : <strong>{state}</strong>.',
    profileAssigned: 'Profil <strong>{id}</strong> attribué à <strong>{token}</strong>.',
    profileRemoved: 'Profil retiré de <strong>{token}</strong>.',
    profileCreated: 'Profil <strong>{id}</strong> créé.',
    profileSideSet: 'Profil <strong>{id}</strong> : {state}/{animSet} → face {number}.',
    profileRenamed: 'Profil <strong>{id}</strong> renommé en <strong>{name}</strong>.',
    profileDeleted: 'Profil <strong>{id}</strong> supprimé.',
    profileDraftSubmitted:
      "Brouillon du profil <strong>{id}</strong> soumis à l'approbation du MJ.",
    profileDraftApproved:
      'Brouillon de profil <strong>{id}</strong> approuvé et ajouté aux profils actifs.',
    profileDraftRejected: 'Le brouillon du profil <strong>{id}</strong> a été rejeté.',
    macroInstalled:
      'La macro globale « <strong>{name}</strong> » a été créée et est visible par tous les joueurs.',
    configUpdated: 'Réglages mis à jour.',
    settingsReset: '<strong>Réglages réinitialisés aux valeurs par défaut.</strong>',
    langSet: 'Langue définie sur {locale}.',
  },
  settings: {
    gridSize: 'Taille de la grille',
    gridSizeDesc: '{size} px par case',
    moveDistance: 'Distance de déplacement',
    moveDistanceDesc: '{squares} case(s) — {pixels} px par déplacement',
    autoFace: 'Orientation automatique au déplacement',
    humour: 'Humour (easter eggs)',
    language: 'Langue',
    profileCreationMode: 'Mode de création de profil',
    on: 'Activé',
    off: 'Désactivé',
    showReadyMessage: {
      label: 'Afficher le message « prêt » au chargement',
      desc: "Chuchote au MJ une courte carte avec les boutons Menu, Aide et Réglages à chaque démarrage du bac à sable de l'API.",
    },
    moreInHelp: "Le document d'aide liste toutes les commandes et tous les réglages.",
  },
  profiles: {
    none: "Aucun profil de jeton animé n'est configuré.",
    noProfile: "Aucun profil n'est attribué au jeton sélectionné.",
    id: 'ID du profil',
    displayName: "Nom d'affichage",
    mappedStates: 'États associés',
    noneValue: '(aucun)',
    personal: 'personnel',
    owner: 'Propriétaire',
    submittedBy: 'soumis par',
    approveHint:
      'Utilisez !adam --profile approve &lt;id&gt; pour approuver ou reject &lt;id&gt; pour rejeter.',
  },
  menu: {
    title: 'Pupitre de commande A.D.A.M.',
    movement: 'Déplacement',
    facing: 'Orientation',
    state: 'État',
    stateLabel: 'État',
    facingLabel: 'Orientation',
    profileLabel: 'Profil',
    noProfile: 'Aucun profil',
    help: 'Aide',
    config: 'Réglages',
    states: {
      idle: 'Repos',
      combat: 'Combat',
      walk: 'Marche',
      dash: 'Course',
      sneak: 'Discrétion',
      rage: 'Rage',
      spellcasting: 'Incantation',
      help: 'Aider',
    },
  },
  info: {
    subtitle: 'Direction et mouvement animés',
    versionLabel: 'Version',
    updatedLabel: 'Mis à jour',
    creditsBody:
      'A.D.A.M.<br>Direction et mouvement animés<br><br>Propulsé par SIMON.<br>Qui ne s’appelle surtout pas Simon.',
    ready: 'MOD PRÊT',
  },
  buttons: {
    menu: 'Menu',
    help: 'Aide',
    settings: 'Réglages',
    hideReady: 'Masquer au chargement',
    installMacro: 'Installer la macro',
    helpHandout: "Ouvrir le document d'aide",
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> est prêt.',
    hint: "Pour voir une courte carte « prêt » à chaque démarrage du bac à sable de l'API, activez « {setting} » dans les Réglages.",
  },
  welcome: {
    body: "<strong>A.D.A.M. {version}</strong> est prêt. Sélectionnez un jeton et ouvrez le menu pour le déplacer, l'orienter et l'animer, ou installez la macro ADAM-Menu pour vos joueurs.",
  },
  handout: {
    intro:
      'A.D.A.M. déplace, oriente et anime les jetons grâce aux commandes de chat, au menu du pupitre de commande ou aux boutons de vos propres entrées de journal.',
    commands: {
      heading: 'Commandes',
      note: 'Les commandes et leurs descriptions sont en anglais dans toutes les langues.',
      colCommand: 'Commande',
      colDescription: 'Effet',
    },
    settings: {
      heading: 'Réglages',
      body: 'Seul le MJ peut modifier les réglages. La plupart peuvent aussi être définis dans les options One-Click du Mod.',
      colSetting: 'Réglage',
      colCommand: 'Commande',
      colDefault: 'Par défaut',
    },
    languages: {
      heading: 'Langues',
      body: 'Choisissez la langue avec !adam --config language <code>.',
      switch: 'Cliquez sur un code pour passer à cette langue.',
      colCode: 'Code',
      colName: 'Langue',
      colNative: 'Nom natif',
    },
  },
};

export default TRANSLATION;
