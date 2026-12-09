const TRANSLATION = {
  titles: {
    error: 'Ошибка',
    noTokenSelected: 'Токен не выбран',
    tokenError: 'Ошибка токена',
    missingDirection: 'Не указано направление',
    invalidDirection: 'Неверное направление',
    missingState: 'Не указано состояние',
    invalidState: 'Неверное состояние',
    missingAction: 'Не указано действие',
    invalidAction: 'Неверное действие',
    accessDenied: 'Доступ запрещён',
    invalidValue: 'Неверное значение',
    unknownCommand: 'Неизвестная команда',
    moveError: 'Ошибка перемещения',
    macroExists: 'Макрос уже существует',
    macroInstalled: 'Макрос установлен',
    invalidUsage: 'Неверное использование',
    profileAssigned: 'Профиль назначен',
    profileRemoved: 'Профиль снят',
    unknownProfile: 'Неизвестный профиль',
    configuration: 'Настройки',
    settingsReset: 'Настройки сброшены',
    scriptReady: 'Мод готов',
    versionInfo: 'Сведения о версии',
    creditsTitle: 'Авторы',
    adamsMenu: 'A.D.A.M. — пульт управления',
    adamsHelp: 'A.D.A.M. — справка',
    adamsSettings: 'A.D.A.M. — настройки',
    profiles: 'Настроенные профили',
    tokenProfile: 'Профиль токена',
    success: 'Готово',
    langSet: 'Язык установлен',
    langInvalid: 'Неверный язык',
    profileCreated: 'Профиль создан',
    profileUpdated: 'Профиль обновлён',
    profileDeleted: 'Профиль удалён',
    profileRenamed: 'Профиль переименован',
    draftSubmitted: 'Черновик отправлен',
    draftApproved: 'Черновик одобрен',
    draftRejected: 'Черновик отклонён',
    pendingDrafts: 'Черновики профилей на рассмотрении',
    profileCreationMode: 'Режим создания профилей',
    draftNotification: 'Черновик профиля ждёт рассмотрения',
    welcome: 'Добро пожаловать в A.D.A.M.',
  },
  errors: {
    noTokenSelected: 'Токен не выбран. Сначала выберите токен, затем нажмите кнопку направления.',
    noTokenSelectedStill: 'Токен по-прежнему не выбран.',
    noTokenSelectedPersistent: 'Восхищаюсь вашим упорством. Сначала выберите токен.',
    tokenNotFound: 'Выбранный токен не найден.',
    missingDirection:
      'Укажите направление. Пример: <code>!adam --move n</code><br><em>Направления: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Неизвестное направление: <strong>{value}</strong><br><br>Допустимо: n, ne, e, se, s, sw, w, nw (или полные названия, например north, northeast)',
    missingState: 'Укажите состояние.<br>Допустимо: {states}',
    invalidState: 'Неизвестное состояние: <strong>{value}</strong><br><br>Допустимо: {states}',
    missingAction: 'Укажите действие. Примеры: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction:
      'Неизвестное действие: <strong>{value}</strong><br><br>Известные действия: {actions}',
    accessDeniedConfig: 'Менять настройки может только ведущий.',
    accessDeniedProfileAssign: 'Назначать профили может только ведущий.',
    accessDeniedProfileRemove: 'Снимать профили может только ведущий.',
    accessDeniedMacro: 'Устанавливать макросы может только ведущий.',
    accessDeniedReset: 'Сбрасывать настройки может только ведущий.',
    unknownCommand:
      'Неизвестная команда. Введите <code>!adam --help</code>, чтобы увидеть список доступных команд.',
    moveFailed: 'Не удалось переместить токен.',
    gridSizeInvalid: 'Размер сетки должен быть целым числом от 10 до 1000 (пикселей).',
    moveDistanceInvalid: 'Дальность перемещения должна быть целым числом от 1 до 20 (клеток).',
    autoFaceInvalid: 'Значение автоповорота должно быть: on или off.',
    humourInvalid: 'Значение юмора должно быть: on или off.',
    langInvalid: 'Неверная локаль. Поддерживаются: {locales}',
    profileUsage:
      'Использование: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Использование: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'Профиль <strong>{id}</strong> не существует. Введите <code>!adam --profile list</code>, чтобы увидеть доступные профили.',
    profileUnknownSub:
      'Неизвестная подкоманда профиля: <strong>{sub}</strong><br><br>Допустимо: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'Неверный ID профиля: <strong>{id}</strong>. Используйте только буквы, цифры, дефисы и подчёркивания (не более 50 символов).',
    profileAlreadyExists:
      'Профиль <strong>{id}</strong> уже существует. Измените его командой <code>!adam --profile edit-side</code> или сначала удалите.',
    profileNotFound: 'Профиль <strong>{id}</strong> не найден.',
    profileCreateUsage:
      'Использование: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Использование: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Использование: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Использование: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Использование: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Использование: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Для <strong>{id}</strong> нет черновика на рассмотрении. Отправьте его командой <code>!adam --profile draft</code>.',
    profileGmOnly: 'Создавать профили может только ведущий.',
    profileEditGmOnly: 'Изменять этот профиль может только ведущий.',
    profileDeleteGmOnly: 'Удалять этот профиль может только ведущий.',
    profileGlobalReadOnly:
      'Профиль <strong>{id}</strong> — глобальный, изменять его может только ведущий.',
    profileNotOwned: 'Вы не владелец профиля <strong>{id}</strong> и не можете его изменять.',
    profileModeRequiresDraft:
      'В этой игре для создания профиля нужно одобрение ведущего. Отправьте черновик командой <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code>.',
    profileAssignNoControl:
      'Личные профили можно назначать только токенам, которыми вы управляете.',
    profileAssignNotOwned:
      'Свои профили можно назначать только токенам, которыми вы управляете. Профиль <strong>{id}</strong> принадлежит другому игроку.',
    profileCreationModeInvalid:
      'Неверный режим создания профилей. Допустимо: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Просматривать черновики на рассмотрении может только ведущий.',
    profileApproveGmOnly: 'Одобрять черновики профилей может только ведущий.',
    profileRejectGmOnly: 'Отклонять черновики профилей может только ведущий.',
    invalidAnimSet: 'Набор анимаций должен быть: north или south.',
    invalidSideNumber: 'Номер стороны должен быть целым положительным числом (1 или больше).',
    noDrafts: 'Нет черновиков профилей на рассмотрении.',
    profileDraftConflict:
      'Черновик для <strong>{id}</strong> уже ждёт рассмотрения и принадлежит другому игроку.',
    profileDraftNotGmApproved:
      'Отправлять черновики можно, только если режим создания профилей — <code>gm-approved</code>.',
    profileApproveConflict:
      'Активный профиль <strong>{id}</strong> уже существует. Удалите его, прежде чем одобрять этот черновик.',
    macroExists: 'Макрос с именем «<strong>{name}</strong>» уже существует.',
    showReadyMessageInvalid: 'Значение сообщения о готовности должно быть: on или off.',
    simonUnknown:
      'Саймон не умеет: <em>{command}</em><br><br>Попробуйте: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> теперь смотрит на <strong>{direction}</strong>.',
    stateSet: 'Состояние <strong>{token}</strong>: <strong>{state}</strong>.',
    actionSet:
      '<strong>{token}</strong>, действие: <strong>{action}</strong> → состояние: <strong>{state}</strong>.',
    profileAssigned: 'Профиль <strong>{id}</strong> назначен токену <strong>{token}</strong>.',
    profileRemoved: 'Профиль снят с токена <strong>{token}</strong>.',
    profileCreated: 'Профиль <strong>{id}</strong> создан.',
    profileSideSet: 'Профиль <strong>{id}</strong>: {state}/{animSet} → сторона {number}.',
    profileRenamed: 'Профиль <strong>{id}</strong> переименован в <strong>{name}</strong>.',
    profileDeleted: 'Профиль <strong>{id}</strong> удалён.',
    profileDraftSubmitted:
      'Черновик профиля <strong>{id}</strong> отправлен ведущему на одобрение.',
    profileDraftApproved:
      'Черновик профиля <strong>{id}</strong> одобрен и добавлен в активные профили.',
    profileDraftRejected: 'Черновик профиля <strong>{id}</strong> отклонён.',
    macroInstalled: 'Глобальный макрос «<strong>{name}</strong>» создан и виден всем игрокам.',
    configUpdated: 'Настройки обновлены.',
    settingsReset: '<strong>Настройки сброшены к заводским значениям.</strong>',
    langSet: 'Выбран язык {locale}.',
  },
  settings: {
    gridSize: 'Размер сетки',
    gridSizeDesc: '{size}px на клетку',
    moveDistance: 'Дальность перемещения',
    moveDistanceDesc: 'Клеток: {squares} — {pixels}px за ход',
    autoFace: 'Автоповорот при движении',
    humour: 'Юмор (пасхалки)',
    language: 'Язык',
    profileCreationMode: 'Режим создания профилей',
    on: 'Вкл.',
    off: 'Выкл.',
    showReadyMessage: {
      label: 'Показывать сообщение о готовности при загрузке',
      desc: 'При каждом запуске песочницы API шепчет ведущему короткую карточку с кнопками Меню, Справка и Настройки.',
    },
    moreInHelp: 'В раздаточном материале «Справка» перечислены все команды и настройки.',
  },
  profiles: {
    none: 'Профили анимированных токенов не настроены.',
    noProfile: 'Выбранному токену не назначен профиль.',
    id: 'ID профиля',
    displayName: 'Отображаемое имя',
    mappedStates: 'Привязанные состояния',
    noneValue: '(нет)',
    personal: 'личный',
    owner: 'Владелец',
    submittedBy: 'отправил',
    approveHint:
      'Введите !adam --profile approve &lt;id&gt;, чтобы одобрить, или reject &lt;id&gt;, чтобы отклонить.',
  },
  menu: {
    title: 'A.D.A.M. — пульт управления',
    movement: 'Движение',
    facing: 'Поворот',
    state: 'Состояние',
    stateLabel: 'Состояние',
    facingLabel: 'Поворот',
    profileLabel: 'Профиль',
    noProfile: 'Нет профиля',
    help: 'Справка',
    config: 'Настройки',
    states: {
      idle: 'Покой',
      combat: 'Бой',
      walk: 'Шаг',
      dash: 'Рывок',
      sneak: 'Скрытность',
      rage: 'Ярость',
      spellcasting: 'Заклинание',
      help: 'Помощь',
    },
  },
  info: {
    subtitle: 'Animated Direction And Movement',
    versionLabel: 'Версия',
    updatedLabel: 'Обновлено',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>Работает на SIMON.<br>И его точно не зовут Саймон.',
    ready: 'МОД ГОТОВ',
  },
  buttons: {
    menu: 'Меню',
    help: 'Справка',
    settings: 'Настройки',
    hideReady: 'Скрыть при загрузке',
    installMacro: 'Установить макрос',
    helpHandout: 'Открыть справку',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> готов.',
    hint: 'Чтобы при каждом запуске песочницы API видеть короткую карточку готовности, включите «{setting}» в Настройках.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> готов. Выберите токен и откройте меню, чтобы перемещать, поворачивать и анимировать его, или установите макрос ADAM-Menu для игроков.',
  },
  handout: {
    intro:
      'A.D.A.M. перемещает, поворачивает и анимирует токены командами в чате, через меню пульта управления или кнопками в ваших собственных записях журнала.',
    commands: {
      heading: 'Команды',
      note: 'Команды и их описания на всех языках даны на английском.',
      colCommand: 'Команда',
      colDescription: 'Что делает',
    },
    settings: {
      heading: 'Настройки',
      body: 'Менять настройки может только ведущий. Большинство из них также можно задать в параметрах One-Click мода.',
      colSetting: 'Настройка',
      colCommand: 'Команда',
      colDefault: 'По умолчанию',
    },
    languages: {
      heading: 'Языки',
      body: 'Выберите язык командой !adam --config language <code>.',
      switch: 'Нажмите на код, чтобы переключиться на этот язык.',
      colCode: 'Код',
      colName: 'Язык',
      colNative: 'Родное название',
    },
  },
};

export default TRANSLATION;
