const TRANSLATION = {
  titles: {
    error: 'Erro',
    noTokenSelected: 'Nenhum token selecionado',
    tokenError: 'Erro de token',
    missingDirection: 'Direção em falta',
    invalidDirection: 'Direção inválida',
    missingState: 'Estado em falta',
    invalidState: 'Estado inválido',
    missingAction: 'Ação em falta',
    invalidAction: 'Ação inválida',
    accessDenied: 'Acesso negado',
    invalidValue: 'Valor inválido',
    unknownCommand: 'Comando desconhecido',
    moveError: 'Erro de movimento',
    macroExists: 'A macro já existe',
    macroInstalled: 'Macro instalada',
    invalidUsage: 'Utilização inválida',
    profileAssigned: 'Perfil atribuído',
    profileRemoved: 'Perfil retirado',
    unknownProfile: 'Perfil desconhecido',
    configuration: 'Definições',
    settingsReset: 'Definições repostas',
    scriptReady: 'Mod pronto',
    versionInfo: 'Informações da versão',
    creditsTitle: 'Créditos',
    adamsMenu: 'A.D.A.M. – Painel de controlo',
    adamsHelp: 'A.D.A.M. – Ajuda',
    adamsSettings: 'A.D.A.M. – Definições',
    profiles: 'Perfis configurados',
    tokenProfile: 'Perfil do token',
    success: 'Sucesso',
    langSet: 'Idioma definido',
    langInvalid: 'Idioma inválido',
    profileCreated: 'Perfil criado',
    profileUpdated: 'Perfil atualizado',
    profileDeleted: 'Perfil eliminado',
    profileRenamed: 'Perfil renomeado',
    draftSubmitted: 'Rascunho enviado',
    draftApproved: 'Rascunho aprovado',
    draftRejected: 'Rascunho rejeitado',
    pendingDrafts: 'Rascunhos de perfil pendentes',
    profileCreationMode: 'Modo de criação de perfis',
    draftNotification: 'Rascunho de perfil pendente',
    welcome: 'Bem-vindo ao A.D.A.M.',
  },
  errors: {
    noTokenSelected:
      'Nenhum token selecionado. Selecione primeiro um token e depois clique num botão de direção.',
    noTokenSelectedStill: 'Continua sem nenhum token selecionado.',
    noTokenSelectedPersistent: 'Admiro a sua persistência. Selecione primeiro um token.',
    tokenNotFound: 'Não foi possível encontrar o token selecionado.',
    missingDirection:
      'Indique uma direção. Exemplo: <code>!adam --move n</code><br><em>Direções: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Direção desconhecida: <strong>{value}</strong><br><br>Válidas: n, ne, e, se, s, sw, w, nw (ou nomes completos como north, northeast)',
    missingState: 'Indique um estado.<br>Válidos: {states}',
    invalidState: 'Estado desconhecido: <strong>{value}</strong><br><br>Válidos: {states}',
    missingAction: 'Indique uma ação. Exemplos: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction: 'Ação desconhecida: <strong>{value}</strong><br><br>Ações conhecidas: {actions}',
    accessDeniedConfig: 'Só o GM pode alterar as definições.',
    accessDeniedProfileAssign: 'Só o GM pode atribuir perfis.',
    accessDeniedProfileRemove: 'Só o GM pode retirar perfis.',
    accessDeniedMacro: 'Só o GM pode instalar macros.',
    accessDeniedReset: 'Só o GM pode repor as definições.',
    unknownCommand:
      'Comando desconhecido. Experimente <code>!adam --help</code> para ver a lista de comandos disponíveis.',
    moveFailed: 'O movimento falhou.',
    gridSizeInvalid: 'O tamanho da grelha tem de ser um número inteiro entre 10 e 1000 (píxeis).',
    moveDistanceInvalid:
      'A distância de movimento tem de ser um número inteiro entre 1 e 20 (quadrados).',
    autoFaceInvalid: 'O valor de orientação automática tem de ser: on ou off.',
    humourInvalid: 'O valor de humor tem de ser: on ou off.',
    langInvalid: 'Código de idioma inválido. Suportados: {locales}',
    profileUsage:
      'Utilização: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Utilização: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'O perfil <strong>{id}</strong> não existe. Utilize <code>!adam --profile list</code> para ver os perfis disponíveis.',
    profileUnknownSub:
      'Subcomando de perfil desconhecido: <strong>{sub}</strong><br><br>Válidos: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'ID de perfil inválido: <strong>{id}</strong>. Utilize apenas letras, números, hífenes e sublinhados (máximo de 50 caracteres).',
    profileAlreadyExists:
      'O perfil <strong>{id}</strong> já existe. Utilize <code>!adam --profile edit-side</code> para o modificar ou elimine-o primeiro.',
    profileNotFound: 'Perfil <strong>{id}</strong> não encontrado.',
    profileCreateUsage:
      'Utilização: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Utilização: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Utilização: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Utilização: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Utilização: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Utilização: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Não foi encontrado nenhum rascunho pendente para <strong>{id}</strong>. Envie um com <code>!adam --profile draft</code>.',
    profileGmOnly: 'Só o GM pode criar perfis.',
    profileEditGmOnly: 'Só o GM pode modificar este perfil.',
    profileDeleteGmOnly: 'Só o GM pode eliminar este perfil.',
    profileGlobalReadOnly:
      'O perfil <strong>{id}</strong> é um perfil global e só pode ser modificado pelo GM.',
    profileNotOwned: 'Não é o dono do perfil <strong>{id}</strong> e não o pode modificar.',
    profileModeRequiresDraft:
      'Neste jogo, a criação de perfis requer a aprovação do GM. Utilize <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> para enviar um rascunho.',
    profileAssignNoControl: 'Só pode atribuir perfis pessoais a tokens que controla.',
    profileAssignNotOwned:
      'Só pode atribuir os seus próprios perfis a tokens que controla. O perfil <strong>{id}</strong> pertence a outro jogador.',
    profileCreationModeInvalid:
      'Modo de criação de perfis inválido. Válidos: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Só o GM pode rever rascunhos pendentes.',
    profileApproveGmOnly: 'Só o GM pode aprovar rascunhos de perfil.',
    profileRejectGmOnly: 'Só o GM pode rejeitar rascunhos de perfil.',
    invalidAnimSet: 'O conjunto de animação tem de ser: north ou south.',
    invalidSideNumber: 'O número do lado tem de ser um número inteiro positivo (1 ou superior).',
    noDrafts: 'Não há rascunhos de perfil pendentes.',
    profileDraftConflict:
      'Já existe um rascunho pendente para <strong>{id}</strong> e pertence a outro jogador.',
    profileDraftNotGmApproved:
      'O envio de rascunhos só está disponível quando o modo de criação de perfis é <code>gm-approved</code>.',
    profileApproveConflict:
      'Já existe um perfil ativo chamado <strong>{id}</strong>. Elimine-o antes de aprovar este rascunho.',
    macroExists: "Já existe uma macro chamada '<strong>{name}</strong>'.",
    showReadyMessageInvalid: 'O valor de mostrar a mensagem de pronto tem de ser: on ou off.',
    simonUnknown:
      'O Simon não sabe fazer isto: <em>{command}</em><br><br>Experimente: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> está agora virado para <strong>{direction}</strong>.',
    stateSet: 'Estado de <strong>{token}</strong> definido como <strong>{state}</strong>.',
    actionSet:
      '<strong>{token}</strong> – ação: <strong>{action}</strong> → estado: <strong>{state}</strong>.',
    profileAssigned: 'Perfil <strong>{id}</strong> atribuído a <strong>{token}</strong>.',
    profileRemoved: 'Perfil retirado de <strong>{token}</strong>.',
    profileCreated: 'Perfil <strong>{id}</strong> criado.',
    profileSideSet: 'Perfil <strong>{id}</strong>: {state}/{animSet} → lado {number}.',
    profileRenamed: 'Perfil <strong>{id}</strong> renomeado para <strong>{name}</strong>.',
    profileDeleted: 'Perfil <strong>{id}</strong> eliminado.',
    profileDraftSubmitted: 'Rascunho do perfil <strong>{id}</strong> enviado para aprovação do GM.',
    profileDraftApproved:
      'Rascunho de perfil <strong>{id}</strong> aprovado e adicionado aos perfis ativos.',
    profileDraftRejected: 'O rascunho de perfil <strong>{id}</strong> foi rejeitado.',
    macroInstalled:
      "A macro global '<strong>{name}</strong>' foi criada e está visível para todos os jogadores.",
    configUpdated: 'Definições atualizadas.',
    settingsReset: '<strong>As definições foram repostas para os valores de fábrica.</strong>',
    langSet: 'Idioma definido como {locale}.',
  },
  settings: {
    gridSize: 'Tamanho da grelha',
    gridSizeDesc: '{size}px por quadrado',
    moveDistance: 'Distância de movimento',
    moveDistanceDesc: '{squares} quadrado(s) — {pixels}px por movimento',
    autoFace: 'Orientação automática ao mover',
    humour: 'Humor (easter eggs)',
    language: 'Idioma',
    profileCreationMode: 'Modo de criação de perfis',
    on: 'Ligado',
    off: 'Desligado',
    showReadyMessage: {
      label: 'Mostrar a mensagem de pronto ao carregar',
      desc: 'Sussurra ao GM um cartão curto com os botões Menu, Ajuda e Definições sempre que a sandbox da API arranca.',
    },
    moreInHelp: 'O folheto de Ajuda lista todos os comandos e definições.',
  },
  profiles: {
    none: 'Não há perfis de token animado configurados.',
    noProfile: 'O token selecionado não tem nenhum perfil atribuído.',
    id: 'ID do perfil',
    displayName: 'Nome a mostrar',
    mappedStates: 'Estados mapeados',
    noneValue: '(nenhum)',
    personal: 'pessoal',
    owner: 'Dono',
    submittedBy: 'enviado por',
    approveHint:
      'Utilize !adam --profile approve &lt;id&gt; para aprovar ou reject &lt;id&gt; para rejeitar.',
  },
  menu: {
    title: 'A.D.A.M. – Painel de controlo',
    movement: 'Movimento',
    facing: 'Orientação',
    state: 'Estado',
    stateLabel: 'Estado',
    facingLabel: 'Orientação',
    profileLabel: 'Perfil',
    noProfile: 'Sem perfil',
    help: 'Ajuda',
    config: 'Definições',
    states: {
      idle: 'Parado',
      combat: 'Combate',
      walk: 'Andar',
      dash: 'Corrida',
      sneak: 'Furtivo',
      rage: 'Fúria',
      spellcasting: 'Conjurar',
      help: 'Ajudar',
    },
  },
  info: {
    subtitle: 'Direção e movimento animados',
    versionLabel: 'Versão',
    updatedLabel: 'Atualizado',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>Movido a SIMON.<br>Definitivamente não se chama Simon.',
    ready: 'MOD PRONTO',
  },
  buttons: {
    menu: 'Menu',
    help: 'Ajuda',
    settings: 'Definições',
    hideReady: 'Ocultar ao carregar',
    installMacro: 'Instalar macro',
    helpHandout: 'Abrir o folheto de Ajuda',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> está pronto.',
    hint: 'Para ver um cartão curto de pronto sempre que a sandbox da API arrancar, ative "{setting}" nas Definições.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> está pronto. Selecione um token e abra o menu para o mover, orientar e animar, ou instale a macro ADAM-Menu para os seus jogadores.',
  },
  handout: {
    intro:
      'O A.D.A.M. move, roda e anima tokens com comandos de chat, o menu do painel de controlo ou botões nas suas próprias entradas do diário.',
    commands: {
      heading: 'Comandos',
      note: 'Os comandos e as suas descrições estão em inglês em todos os idiomas.',
      colCommand: 'Comando',
      colDescription: 'O que faz',
    },
    settings: {
      heading: 'Definições',
      body: 'Só o GM pode alterar as definições. A maioria também pode ser definida nas opções One-Click do Mod.',
      colSetting: 'Definição',
      colCommand: 'Comando',
      colDefault: 'Predefinição',
    },
    languages: {
      heading: 'Idiomas',
      body: 'Escolha o idioma com !adam --config language <código>.',
      switch: 'Clique num código para mudar para esse idioma.',
      colCode: 'Código',
      colName: 'Idioma',
      colNative: 'Nome nativo',
    },
  },
};

export default TRANSLATION;
