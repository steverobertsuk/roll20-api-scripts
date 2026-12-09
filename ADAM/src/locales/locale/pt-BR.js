const TRANSLATION = {
  titles: {
    error: 'Erro',
    noTokenSelected: 'Nenhum token selecionado',
    tokenError: 'Erro de token',
    missingDirection: 'Direção ausente',
    invalidDirection: 'Direção inválida',
    missingState: 'Estado ausente',
    invalidState: 'Estado inválido',
    missingAction: 'Ação ausente',
    invalidAction: 'Ação inválida',
    accessDenied: 'Acesso negado',
    invalidValue: 'Valor inválido',
    unknownCommand: 'Comando desconhecido',
    moveError: 'Erro de movimento',
    macroExists: 'A macro já existe',
    macroInstalled: 'Macro instalada',
    invalidUsage: 'Uso inválido',
    profileAssigned: 'Perfil atribuído',
    profileRemoved: 'Perfil removido',
    unknownProfile: 'Perfil desconhecido',
    configuration: 'Configurações',
    settingsReset: 'Configurações redefinidas',
    scriptReady: 'Mod pronto',
    versionInfo: 'Informações da versão',
    creditsTitle: 'Créditos',
    adamsMenu: 'A.D.A.M. – Painel de controle',
    adamsHelp: 'A.D.A.M. – Ajuda',
    adamsSettings: 'A.D.A.M. – Configurações',
    profiles: 'Perfis configurados',
    tokenProfile: 'Perfil do token',
    success: 'Sucesso',
    langSet: 'Idioma definido',
    langInvalid: 'Idioma inválido',
    profileCreated: 'Perfil criado',
    profileUpdated: 'Perfil atualizado',
    profileDeleted: 'Perfil excluído',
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
      'Nenhum token selecionado. Selecione um token primeiro e depois clique em um botão de direção.',
    noTokenSelectedStill: 'Ainda nenhum token selecionado.',
    noTokenSelectedPersistent: 'Admiro sua persistência. Selecione um token primeiro.',
    tokenNotFound: 'Não foi possível encontrar o token selecionado.',
    missingDirection:
      'Informe uma direção. Exemplo: <code>!adam --move n</code><br><em>Direções: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Direção desconhecida: <strong>{value}</strong><br><br>Válidas: n, ne, e, se, s, sw, w, nw (ou nomes completos como north, northeast)',
    missingState: 'Informe um estado.<br>Válidos: {states}',
    invalidState: 'Estado desconhecido: <strong>{value}</strong><br><br>Válidos: {states}',
    missingAction: 'Informe uma ação. Exemplos: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction: 'Ação desconhecida: <strong>{value}</strong><br><br>Ações conhecidas: {actions}',
    accessDeniedConfig: 'Só o GM pode alterar as configurações.',
    accessDeniedProfileAssign: 'Só o GM pode atribuir perfis.',
    accessDeniedProfileRemove: 'Só o GM pode remover perfis.',
    accessDeniedMacro: 'Só o GM pode instalar macros.',
    accessDeniedReset: 'Só o GM pode redefinir as configurações.',
    unknownCommand:
      'Comando desconhecido. Tente <code>!adam --help</code> para ver a lista de comandos disponíveis.',
    moveFailed: 'O movimento falhou.',
    gridSizeInvalid: 'O tamanho da grade deve ser um número inteiro entre 10 e 1000 (pixels).',
    moveDistanceInvalid:
      'A distância de movimento deve ser um número inteiro entre 1 e 20 (quadrados).',
    autoFaceInvalid: 'O valor de orientação automática deve ser: on ou off.',
    humourInvalid: 'O valor de humor deve ser: on ou off.',
    langInvalid: 'Código de idioma inválido. Suportados: {locales}',
    profileUsage:
      'Uso: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Uso: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'O perfil <strong>{id}</strong> não existe. Use <code>!adam --profile list</code> para ver os perfis disponíveis.',
    profileUnknownSub:
      'Subcomando de perfil desconhecido: <strong>{sub}</strong><br><br>Válidos: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'ID de perfil inválido: <strong>{id}</strong>. Use apenas letras, números, hifens e sublinhados (máximo de 50 caracteres).',
    profileAlreadyExists:
      'O perfil <strong>{id}</strong> já existe. Use <code>!adam --profile edit-side</code> para modificá-lo ou exclua-o primeiro.',
    profileNotFound: 'Perfil <strong>{id}</strong> não encontrado.',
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
      'Nenhum rascunho pendente encontrado para <strong>{id}</strong>. Envie um com <code>!adam --profile draft</code>.',
    profileGmOnly: 'Só o GM pode criar perfis.',
    profileEditGmOnly: 'Só o GM pode modificar este perfil.',
    profileDeleteGmOnly: 'Só o GM pode excluir este perfil.',
    profileGlobalReadOnly:
      'O perfil <strong>{id}</strong> é um perfil global e só pode ser modificado pelo GM.',
    profileNotOwned: 'Você não é o dono do perfil <strong>{id}</strong> e não pode modificá-lo.',
    profileModeRequiresDraft:
      'Neste jogo, a criação de perfis requer aprovação do GM. Use <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> para enviar um rascunho.',
    profileAssignNoControl: 'Você só pode atribuir perfis pessoais a tokens que você controla.',
    profileAssignNotOwned:
      'Você só pode atribuir seus próprios perfis a tokens que você controla. O perfil <strong>{id}</strong> pertence a outro jogador.',
    profileCreationModeInvalid:
      'Modo de criação de perfis inválido. Válidos: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Só o GM pode revisar rascunhos pendentes.',
    profileApproveGmOnly: 'Só o GM pode aprovar rascunhos de perfil.',
    profileRejectGmOnly: 'Só o GM pode rejeitar rascunhos de perfil.',
    invalidAnimSet: 'O conjunto de animação deve ser: north ou south.',
    invalidSideNumber: 'O número do lado deve ser um número inteiro positivo (1 ou maior).',
    noDrafts: 'Nenhum rascunho de perfil pendente.',
    profileDraftConflict:
      'Já existe um rascunho pendente para <strong>{id}</strong>, e ele pertence a outro jogador.',
    profileDraftNotGmApproved:
      'O envio de rascunhos só está disponível quando o modo de criação de perfis é <code>gm-approved</code>.',
    profileApproveConflict:
      'Já existe um perfil ativo chamado <strong>{id}</strong>. Exclua-o antes de aprovar este rascunho.',
    macroExists: "Já existe uma macro chamada '<strong>{name}</strong>'.",
    showReadyMessageInvalid: 'O valor de mostrar a mensagem de pronto deve ser: on ou off.',
    simonUnknown:
      'Simon não sabe fazer isso: <em>{command}</em><br><br>Tente: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> agora está virado para <strong>{direction}</strong>.',
    stateSet: 'Estado de <strong>{token}</strong> definido como <strong>{state}</strong>.',
    actionSet:
      '<strong>{token}</strong> – ação: <strong>{action}</strong> → estado: <strong>{state}</strong>.',
    profileAssigned: 'Perfil <strong>{id}</strong> atribuído a <strong>{token}</strong>.',
    profileRemoved: 'Perfil removido de <strong>{token}</strong>.',
    profileCreated: 'Perfil <strong>{id}</strong> criado.',
    profileSideSet: 'Perfil <strong>{id}</strong>: {state}/{animSet} → lado {number}.',
    profileRenamed: 'Perfil <strong>{id}</strong> renomeado para <strong>{name}</strong>.',
    profileDeleted: 'Perfil <strong>{id}</strong> excluído.',
    profileDraftSubmitted: 'Rascunho do perfil <strong>{id}</strong> enviado para aprovação do GM.',
    profileDraftApproved:
      'Rascunho de perfil <strong>{id}</strong> aprovado e adicionado aos perfis ativos.',
    profileDraftRejected: 'O rascunho de perfil <strong>{id}</strong> foi rejeitado.',
    macroInstalled:
      "A macro global '<strong>{name}</strong>' foi criada e está visível para todos os jogadores.",
    configUpdated: 'Configurações atualizadas.',
    settingsReset:
      '<strong>As configurações foram redefinidas para os padrões de fábrica.</strong>',
    langSet: 'Idioma definido como {locale}.',
  },
  settings: {
    gridSize: 'Tamanho da grade',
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
      desc: 'Sussurra ao GM um cartão curto com os botões Menu, Ajuda e Configurações sempre que o sandbox da API inicia.',
    },
    moreInHelp: 'O handout de Ajuda lista todos os comandos e configurações.',
  },
  profiles: {
    none: 'Nenhum perfil de token animado configurado.',
    noProfile: 'O token selecionado não tem perfil atribuído.',
    id: 'ID do perfil',
    displayName: 'Nome de exibição',
    mappedStates: 'Estados mapeados',
    noneValue: '(nenhum)',
    personal: 'pessoal',
    owner: 'Dono',
    submittedBy: 'enviado por',
    approveHint:
      'Use !adam --profile approve &lt;id&gt; para aprovar ou reject &lt;id&gt; para rejeitar.',
  },
  menu: {
    title: 'A.D.A.M. – Painel de controle',
    movement: 'Movimento',
    facing: 'Orientação',
    state: 'Estado',
    stateLabel: 'Estado',
    facingLabel: 'Orientação',
    profileLabel: 'Perfil',
    noProfile: 'Sem perfil',
    help: 'Ajuda',
    config: 'Configurações',
    states: {
      idle: 'Parado',
      combat: 'Combate',
      walk: 'Andar',
      dash: 'Disparada',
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
    settings: 'Configurações',
    hideReady: 'Ocultar ao carregar',
    installMacro: 'Instalar macro',
    helpHandout: 'Abrir o handout de Ajuda',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> está pronto.',
    hint: 'Para ver um cartão curto de pronto sempre que o sandbox da API iniciar, ative "{setting}" em Configurações.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> está pronto. Selecione um token e abra o menu para movê-lo, orientá-lo e animá-lo, ou instale a macro ADAM-Menu para seus jogadores.',
  },
  handout: {
    intro:
      'O A.D.A.M. move, gira e anima tokens com comandos de chat, o menu do painel de controle ou botões nas suas próprias entradas do diário.',
    commands: {
      heading: 'Comandos',
      note: 'Os comandos e suas descrições ficam em inglês em todos os idiomas.',
      colCommand: 'Comando',
      colDescription: 'O que faz',
    },
    settings: {
      heading: 'Configurações',
      body: 'Só o GM pode alterar as configurações. A maioria também pode ser definida nas opções One-Click do Mod.',
      colSetting: 'Configuração',
      colCommand: 'Comando',
      colDefault: 'Padrão',
    },
    languages: {
      heading: 'Idiomas',
      body: 'Escolha o idioma com !adam --config language <código>.',
      switch: 'Clique em um código para mudar para esse idioma.',
      colCode: 'Código',
      colName: 'Idioma',
      colNative: 'Nome nativo',
    },
  },
};

export default TRANSLATION;
