const TRANSLATION = {
  titles: {
    error: 'Error',
    noTokenSelected: 'Ningún token seleccionado',
    tokenError: 'Error de token',
    missingDirection: 'Falta la dirección',
    invalidDirection: 'Dirección no válida',
    missingState: 'Falta el estado',
    invalidState: 'Estado no válido',
    missingAction: 'Falta la acción',
    invalidAction: 'Acción no válida',
    accessDenied: 'Acceso denegado',
    invalidValue: 'Valor no válido',
    unknownCommand: 'Comando desconocido',
    moveError: 'Error de movimiento',
    macroExists: 'La macro ya existe',
    macroInstalled: 'Macro instalada',
    invalidUsage: 'Uso no válido',
    profileAssigned: 'Perfil asignado',
    profileRemoved: 'Perfil quitado',
    unknownProfile: 'Perfil desconocido',
    configuration: 'Ajustes',
    settingsReset: 'Ajustes restablecidos',
    scriptReady: 'Mod listo',
    versionInfo: 'Información de versión',
    creditsTitle: 'Créditos',
    adamsMenu: 'A.D.A.M. – Panel de control',
    adamsHelp: 'A.D.A.M. – Ayuda',
    adamsSettings: 'A.D.A.M. – Ajustes',
    profiles: 'Perfiles configurados',
    tokenProfile: 'Perfil del token',
    success: 'Hecho',
    langSet: 'Idioma establecido',
    langInvalid: 'Idioma no válido',
    profileCreated: 'Perfil creado',
    profileUpdated: 'Perfil actualizado',
    profileDeleted: 'Perfil eliminado',
    profileRenamed: 'Perfil renombrado',
    draftSubmitted: 'Borrador enviado',
    draftApproved: 'Borrador aprobado',
    draftRejected: 'Borrador rechazado',
    pendingDrafts: 'Borradores de perfil pendientes',
    profileCreationMode: 'Modo de creación de perfiles',
    draftNotification: 'Borrador de perfil pendiente',
    welcome: 'Bienvenido a A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      'No hay ningún token seleccionado. Selecciona primero un token y luego haz clic en un botón de dirección.',
    noTokenSelectedStill: 'Sigue sin haber ningún token seleccionado.',
    noTokenSelectedPersistent: 'Admiro tu persistencia. Selecciona primero un token.',
    tokenNotFound: 'No se encontró el token seleccionado.',
    missingDirection:
      'Indica una dirección. Ejemplo: <code>!adam --move n</code><br><em>Direcciones: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Dirección desconocida: <strong>{value}</strong><br><br>Válidas: n, ne, e, se, s, sw, w, nw (o nombres completos como north, northeast)',
    missingState: 'Indica un estado.<br>Válidos: {states}',
    invalidState: 'Estado desconocido: <strong>{value}</strong><br><br>Válidos: {states}',
    missingAction: 'Indica una acción. Ejemplos: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction:
      'Acción desconocida: <strong>{value}</strong><br><br>Acciones conocidas: {actions}',
    accessDeniedConfig: 'Solo el DJ puede cambiar los ajustes.',
    accessDeniedProfileAssign: 'Solo el DJ puede asignar perfiles.',
    accessDeniedProfileRemove: 'Solo el DJ puede quitar perfiles.',
    accessDeniedMacro: 'Solo el DJ puede instalar macros.',
    accessDeniedReset: 'Solo el DJ puede restablecer los ajustes.',
    unknownCommand:
      'Comando desconocido. Prueba <code>!adam --help</code> para ver la lista de comandos disponibles.',
    moveFailed: 'No se pudo mover.',
    gridSizeInvalid:
      'El tamaño de la cuadrícula debe ser un número entero entre 10 y 1000 (píxeles).',
    moveDistanceInvalid:
      'La distancia de movimiento debe ser un número entero entre 1 y 20 (casillas).',
    autoFaceInvalid: 'El valor de orientación automática debe ser: on u off.',
    humourInvalid: 'El valor de humor debe ser: on u off.',
    langInvalid: 'Idioma no válido. Compatibles: {locales}',
    profileUsage:
      'Uso: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Uso: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'El perfil <strong>{id}</strong> no existe. Usa <code>!adam --profile list</code> para ver los perfiles disponibles.',
    profileUnknownSub:
      'Subcomando de perfil desconocido: <strong>{sub}</strong><br><br>Válidos: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'ID de perfil no válido: <strong>{id}</strong>. Usa solo letras, números, guiones y guiones bajos (máximo 50 caracteres).',
    profileAlreadyExists:
      'El perfil <strong>{id}</strong> ya existe. Usa <code>!adam --profile edit-side</code> para modificarlo, o elimínalo primero.',
    profileNotFound: 'No se encontró el perfil <strong>{id}</strong>.',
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
      'No hay ningún borrador pendiente para <strong>{id}</strong>. Envía uno con <code>!adam --profile draft</code>.',
    profileGmOnly: 'Solo el DJ puede crear perfiles.',
    profileEditGmOnly: 'Solo el DJ puede modificar este perfil.',
    profileDeleteGmOnly: 'Solo el DJ puede eliminar este perfil.',
    profileGlobalReadOnly:
      'El perfil <strong>{id}</strong> es un perfil global y solo el DJ puede modificarlo.',
    profileNotOwned: 'El perfil <strong>{id}</strong> no es tuyo y no puedes modificarlo.',
    profileModeRequiresDraft:
      'En esta partida, crear perfiles requiere la aprobación del DJ. Usa <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> para enviar un borrador.',
    profileAssignNoControl: 'Solo puedes asignar perfiles personales a los tokens que controlas.',
    profileAssignNotOwned:
      'Solo puedes asignar tus propios perfiles a los tokens que controlas. El perfil <strong>{id}</strong> pertenece a otro jugador.',
    profileCreationModeInvalid:
      'Modo de creación de perfiles no válido. Válidos: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Solo el DJ puede revisar los borradores pendientes.',
    profileApproveGmOnly: 'Solo el DJ puede aprobar borradores de perfil.',
    profileRejectGmOnly: 'Solo el DJ puede rechazar borradores de perfil.',
    invalidAnimSet: 'El conjunto de animación debe ser: north o south.',
    invalidSideNumber: 'El número de cara debe ser un número entero positivo (1 o mayor).',
    noDrafts: 'No hay borradores de perfil pendientes.',
    profileDraftConflict:
      'Ya existe un borrador pendiente para <strong>{id}</strong> y pertenece a otro jugador.',
    profileDraftNotGmApproved:
      'Solo se pueden enviar borradores cuando el modo de creación de perfiles es <code>gm-approved</code>.',
    profileApproveConflict:
      'Ya existe un perfil activo llamado <strong>{id}</strong>. Elimínalo antes de aprobar este borrador.',
    macroExists: "Ya existe una macro llamada '<strong>{name}</strong>'.",
    showReadyMessageInvalid: 'El valor del mensaje de listo debe ser: on u off.',
    simonUnknown:
      'Simon no sabe hacer: <em>{command}</em><br><br>Prueba: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> ahora mira hacia <strong>{direction}</strong>.',
    stateSet: 'Estado de <strong>{token}</strong> establecido en <strong>{state}</strong>.',
    actionSet:
      '<strong>{token}</strong> acción: <strong>{action}</strong> → estado: <strong>{state}</strong>.',
    profileAssigned: 'Perfil <strong>{id}</strong> asignado a <strong>{token}</strong>.',
    profileRemoved: 'Perfil quitado de <strong>{token}</strong>.',
    profileCreated: 'Perfil <strong>{id}</strong> creado.',
    profileSideSet: 'Perfil <strong>{id}</strong>: {state}/{animSet} → cara {number}.',
    profileRenamed: 'Perfil <strong>{id}</strong> renombrado a <strong>{name}</strong>.',
    profileDeleted: 'Perfil <strong>{id}</strong> eliminado.',
    profileDraftSubmitted:
      'Borrador del perfil <strong>{id}</strong> enviado para la aprobación del DJ.',
    profileDraftApproved:
      'Borrador de perfil <strong>{id}</strong> aprobado y añadido a los perfiles activos.',
    profileDraftRejected: 'El borrador de perfil <strong>{id}</strong> ha sido rechazado.',
    macroInstalled:
      "Se ha creado la macro global '<strong>{name}</strong>' y es visible para todos los jugadores.",
    configUpdated: 'Ajustes actualizados.',
    settingsReset: '<strong>Ajustes restablecidos a los valores de fábrica.</strong>',
    langSet: 'Idioma establecido en {locale}.',
  },
  settings: {
    gridSize: 'Tamaño de la cuadrícula',
    gridSizeDesc: '{size}px por casilla',
    moveDistance: 'Distancia de movimiento',
    moveDistanceDesc: '{squares} casilla(s) — {pixels}px por movimiento',
    autoFace: 'Orientación automática al moverse',
    humour: 'Humor (huevos de Pascua)',
    language: 'Idioma',
    profileCreationMode: 'Modo de creación de perfiles',
    on: 'Activado',
    off: 'Desactivado',
    showReadyMessage: {
      label: 'Mostrar el mensaje de listo al cargar',
      desc: 'Susurra al DJ una tarjeta breve con los botones Menú, Ayuda y Ajustes cada vez que se inicia el sandbox de la API.',
    },
    moreInHelp: 'El documento de Ayuda recoge todos los comandos y ajustes.',
  },
  profiles: {
    none: 'No hay perfiles de token animado configurados.',
    noProfile: 'El token seleccionado no tiene ningún perfil asignado.',
    id: 'ID de perfil',
    displayName: 'Nombre visible',
    mappedStates: 'Estados asignados',
    noneValue: '(ninguno)',
    personal: 'personal',
    owner: 'Propietario',
    submittedBy: 'enviado por',
    approveHint:
      'Usa !adam --profile approve &lt;id&gt; para aprobar o reject &lt;id&gt; para rechazar.',
  },
  menu: {
    title: 'A.D.A.M. – Panel de control',
    movement: 'Movimiento',
    facing: 'Orientación',
    state: 'Estado',
    stateLabel: 'Estado',
    facingLabel: 'Orientación',
    profileLabel: 'Perfil',
    noProfile: 'Sin perfil',
    help: 'Ayuda',
    config: 'Ajustes',
    states: {
      idle: 'Inactivo',
      combat: 'Combate',
      walk: 'Caminar',
      dash: 'Correr',
      sneak: 'Sigilo',
      rage: 'Furia',
      spellcasting: 'Lanzar conjuro',
      help: 'Ayudar',
    },
  },
  info: {
    subtitle: 'Animated Direction And Movement',
    versionLabel: 'Versión',
    updatedLabel: 'Actualizado',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>Funciona con SIMON.<br>Que definitivamente no se llama Simon.',
    ready: 'MOD LISTO',
  },
  buttons: {
    menu: 'Menú',
    help: 'Ayuda',
    settings: 'Ajustes',
    hideReady: 'Ocultar al cargar',
    installMacro: 'Instalar macro',
    helpHandout: 'Abrir el documento de Ayuda',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> está listo.',
    hint: 'Para ver una tarjeta breve cada vez que se inicie el sandbox de la API, activa «{setting}» en Ajustes.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> está listo. Selecciona un token y abre el menú para moverlo, orientarlo y animarlo, o instala la macro ADAM-Menu para tus jugadores.',
  },
  handout: {
    intro:
      'A.D.A.M. mueve, gira y anima tokens con comandos de chat, con el menú del panel de control o con botones en tus propias entradas del diario.',
    commands: {
      heading: 'Comandos',
      note: 'Los comandos y sus descripciones están en inglés en todos los idiomas.',
      colCommand: 'Comando',
      colDescription: 'Qué hace',
    },
    settings: {
      heading: 'Ajustes',
      body: 'Solo el DJ puede cambiar los ajustes. La mayoría también se pueden configurar en las opciones One-Click del Mod.',
      colSetting: 'Ajuste',
      colCommand: 'Comando',
      colDefault: 'Predeterminado',
    },
    languages: {
      heading: 'Idiomas',
      body: 'Elige el idioma con !adam --config language <code>.',
      switch: 'Haz clic en un código para cambiar a ese idioma.',
      colCode: 'Código',
      colName: 'Idioma',
      colNative: 'Nombre nativo',
    },
  },
};

export default TRANSLATION;
