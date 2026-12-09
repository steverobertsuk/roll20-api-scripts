const TRANSLATION = {
  titles: {
    error: 'Hata',
    noTokenSelected: 'Token Seçilmedi',
    tokenError: 'Token Hatası',
    missingDirection: 'Yön Eksik',
    invalidDirection: 'Geçersiz Yön',
    missingState: 'Durum Eksik',
    invalidState: 'Geçersiz Durum',
    missingAction: 'Eylem Eksik',
    invalidAction: 'Geçersiz Eylem',
    accessDenied: 'Erişim Engellendi',
    invalidValue: 'Geçersiz Değer',
    unknownCommand: 'Bilinmeyen Komut',
    moveError: 'Hareket Hatası',
    macroExists: 'Makro Zaten Var',
    macroInstalled: 'Makro Yüklendi',
    invalidUsage: 'Geçersiz Kullanım',
    profileAssigned: 'Profil Atandı',
    profileRemoved: 'Profil Kaldırıldı',
    unknownProfile: 'Bilinmeyen Profil',
    configuration: 'Ayarlar',
    settingsReset: 'Ayarlar Sıfırlandı',
    scriptReady: 'Mod Hazır',
    versionInfo: 'Sürüm Bilgisi',
    creditsTitle: 'Emeği Geçenler',
    adamsMenu: 'A.D.A.M. Kontrol Paneli',
    adamsHelp: 'A.D.A.M. Yardım',
    adamsSettings: 'A.D.A.M. Ayarlar',
    profiles: 'Yapılandırılmış Profiller',
    tokenProfile: 'Token Profili',
    success: 'Tamam',
    langSet: 'Dil Ayarlandı',
    langInvalid: 'Geçersiz Dil',
    profileCreated: 'Profil Oluşturuldu',
    profileUpdated: 'Profil Güncellendi',
    profileDeleted: 'Profil Silindi',
    profileRenamed: 'Profil Yeniden Adlandırıldı',
    draftSubmitted: 'Taslak Gönderildi',
    draftApproved: 'Taslak Onaylandı',
    draftRejected: 'Taslak Reddedildi',
    pendingDrafts: 'Bekleyen Profil Taslakları',
    profileCreationMode: 'Profil Oluşturma Modu',
    draftNotification: 'Profil Taslağı Bekliyor',
    welcome: "A.D.A.M.'a Hoş Geldiniz",
  },
  errors: {
    noTokenSelected:
      'Token seçilmedi. Lütfen önce bir token seçin, ardından bir yön düğmesine tıklayın.',
    noTokenSelectedStill: 'Hâlâ token seçilmedi.',
    noTokenSelectedPersistent: 'Azminize hayranım. Önce bir token seçin.',
    tokenNotFound: 'Seçilen token bulunamadı.',
    missingDirection:
      'Lütfen bir yön belirtin. Örnek: <code>!adam --move n</code><br><em>Yönler: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Bilinmeyen yön: <strong>{value}</strong><br><br>Geçerli: n, ne, e, se, s, sw, w, nw (veya north, northeast gibi tam adlar)',
    missingState: 'Lütfen bir durum belirtin.<br>Geçerli: {states}',
    invalidState: 'Bilinmeyen durum: <strong>{value}</strong><br><br>Geçerli: {states}',
    missingAction:
      'Lütfen bir eylem belirtin. Örnekler: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction: 'Bilinmeyen eylem: <strong>{value}</strong><br><br>Bilinen eylemler: {actions}',
    accessDeniedConfig: 'Ayarları yalnızca GM değiştirebilir.',
    accessDeniedProfileAssign: 'Profilleri yalnızca GM atayabilir.',
    accessDeniedProfileRemove: 'Profilleri yalnızca GM kaldırabilir.',
    accessDeniedMacro: 'Makroları yalnızca GM yükleyebilir.',
    accessDeniedReset: 'Ayarları yalnızca GM sıfırlayabilir.',
    unknownCommand:
      'Bilinmeyen komut. Kullanılabilir komutların listesi için <code>!adam --help</code> komutunu deneyin.',
    moveFailed: 'Hareket başarısız oldu.',
    gridSizeInvalid: 'Izgara boyutu 10 ile 1000 (piksel) arasında bir tam sayı olmalıdır.',
    moveDistanceInvalid: 'Hareket mesafesi 1 ile 20 (kare) arasında bir tam sayı olmalıdır.',
    autoFaceInvalid: 'Otomatik yönelme değeri şunlardan biri olmalıdır: on veya off.',
    humourInvalid: 'Mizah değeri şunlardan biri olmalıdır: on veya off.',
    langInvalid: 'Geçersiz dil. Desteklenenler: {locales}',
    profileUsage:
      'Kullanım: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Kullanım: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      '<strong>{id}</strong> profili yok. Kullanılabilir profilleri görmek için <code>!adam --profile list</code> komutunu kullanın.',
    profileUnknownSub:
      'Bilinmeyen profil alt komutu: <strong>{sub}</strong><br><br>Geçerli: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'Geçersiz profil kimliği: <strong>{id}</strong>. Yalnızca harf, rakam, kısa çizgi ve alt çizgi kullanın (en fazla 50 karakter).',
    profileAlreadyExists:
      '<strong>{id}</strong> profili zaten var. Değiştirmek için <code>!adam --profile edit-side</code> komutunu kullanın ya da önce silin.',
    profileNotFound: '<strong>{id}</strong> profili bulunamadı.',
    profileCreateUsage:
      'Kullanım: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Kullanım: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Kullanım: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Kullanım: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Kullanım: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Kullanım: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      '<strong>{id}</strong> için bekleyen taslak bulunamadı. <code>!adam --profile draft</code> komutuyla bir taslak gönderin.',
    profileGmOnly: 'Profilleri yalnızca GM oluşturabilir.',
    profileEditGmOnly: 'Bu profili yalnızca GM değiştirebilir.',
    profileDeleteGmOnly: 'Bu profili yalnızca GM silebilir.',
    profileGlobalReadOnly:
      '<strong>{id}</strong> genel bir profildir ve yalnızca GM tarafından değiştirilebilir.',
    profileNotOwned: '<strong>{id}</strong> profilinin sahibi değilsiniz ve onu değiştiremezsiniz.',
    profileModeRequiresDraft:
      'Bu oyunda profil oluşturmak GM onayı gerektirir. Taslak göndermek için <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code> komutunu kullanın.',
    profileAssignNoControl:
      'Kişisel profilleri yalnızca kontrol ettiğiniz tokenlere atayabilirsiniz.',
    profileAssignNotOwned:
      'Kendi profillerinizi yalnızca kontrol ettiğiniz tokenlere atayabilirsiniz. <strong>{id}</strong> profili başka bir oyuncuya ait.',
    profileCreationModeInvalid:
      'Geçersiz profil oluşturma modu. Geçerli: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Bekleyen taslakları yalnızca GM inceleyebilir.',
    profileApproveGmOnly: 'Profil taslaklarını yalnızca GM onaylayabilir.',
    profileRejectGmOnly: 'Profil taslaklarını yalnızca GM reddedebilir.',
    invalidAnimSet: 'Animasyon seti şunlardan biri olmalıdır: north veya south.',
    invalidSideNumber: 'Yüz numarası pozitif bir tam sayı (1 veya daha büyük) olmalıdır.',
    noDrafts: 'Bekleyen profil taslağı yok.',
    profileDraftConflict:
      '<strong>{id}</strong> için bekleyen bir taslak zaten var ve başka bir oyuncuya ait.',
    profileDraftNotGmApproved:
      'Taslak gönderimi yalnızca profil oluşturma modu <code>gm-approved</code> olduğunda kullanılabilir.',
    profileApproveConflict:
      '<strong>{id}</strong> adlı etkin bir profil zaten var. Bu taslağı onaylamadan önce onu silin.',
    macroExists: "'<strong>{name}</strong>' adlı bir makro zaten var.",
    showReadyMessageInvalid: 'Hazır mesajı değeri şunlardan biri olmalıdır: on veya off.',
    simonUnknown:
      'Simon bunu yapmayı bilmiyor: <em>{command}</em><br><br>Deneyin: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> artık <strong>{direction}</strong> yönüne bakıyor.',
    stateSet: '<strong>{token}</strong> durumu <strong>{state}</strong> olarak ayarlandı.',
    actionSet:
      '<strong>{token}</strong> eylem: <strong>{action}</strong> → durum: <strong>{state}</strong>.',
    profileAssigned: '<strong>{id}</strong> profili <strong>{token}</strong> tokenine atandı.',
    profileRemoved: 'Profil <strong>{token}</strong> tokeninden kaldırıldı.',
    profileCreated: '<strong>{id}</strong> profili oluşturuldu.',
    profileSideSet: 'Profil <strong>{id}</strong>: {state}/{animSet} → yüz {number}.',
    profileRenamed:
      '<strong>{id}</strong> profili <strong>{name}</strong> olarak yeniden adlandırıldı.',
    profileDeleted: '<strong>{id}</strong> profili silindi.',
    profileDraftSubmitted: '<strong>{id}</strong> profil taslağı GM onayına gönderildi.',
    profileDraftApproved:
      '<strong>{id}</strong> profil taslağı onaylandı ve etkin profillere eklendi.',
    profileDraftRejected: '<strong>{id}</strong> profil taslağı reddedildi.',
    macroInstalled:
      "Genel makro '<strong>{name}</strong>' oluşturuldu ve tüm oyuncular tarafından görülebilir.",
    configUpdated: 'Ayarlar güncellendi.',
    settingsReset: '<strong>Ayarlar fabrika varsayılanlarına sıfırlandı.</strong>',
    langSet: 'Dil {locale} olarak ayarlandı.',
  },
  settings: {
    gridSize: 'Izgara Boyutu',
    gridSizeDesc: 'Kare başına {size}px',
    moveDistance: 'Hareket Mesafesi',
    moveDistanceDesc: '{squares} kare — hareket başına {pixels}px',
    autoFace: 'Harekette Otomatik Yönelme',
    humour: 'Mizah (Sürprizler)',
    language: 'Dil',
    profileCreationMode: 'Profil Oluşturma Modu',
    on: 'Açık',
    off: 'Kapalı',
    showReadyMessage: {
      label: 'Yüklemede hazır mesajını göster',
      desc: "API korumalı alanı her başladığında GM'ye Menü, Yardım ve Ayarlar düğmeli kısa bir kart fısıldar.",
    },
    moreInHelp: 'Yardım belgesinde tüm komutlar ve ayarlar listelenir.',
  },
  profiles: {
    none: 'Yapılandırılmış animasyonlu token profili yok.',
    noProfile: 'Seçilen tokene atanmış profil yok.',
    id: 'Profil Kimliği',
    displayName: 'Görünen Ad',
    mappedStates: 'Eşlenen Durumlar',
    noneValue: '(yok)',
    personal: 'kişisel',
    owner: 'Sahibi',
    submittedBy: 'gönderen',
    approveHint:
      'Onaylamak için !adam --profile approve &lt;id&gt;, reddetmek için reject &lt;id&gt; kullanın.',
  },
  menu: {
    title: 'A.D.A.M. Kontrol Paneli',
    movement: 'Hareket',
    facing: 'Bakış Yönü',
    state: 'Durum',
    stateLabel: 'Durum',
    facingLabel: 'Bakış Yönü',
    profileLabel: 'Profil',
    noProfile: 'Profil yok',
    help: 'Yardım',
    config: 'Ayarlar',
    states: {
      idle: 'Beklemede',
      combat: 'Savaş',
      walk: 'Yürüme',
      dash: 'Atılma',
      sneak: 'Gizlenme',
      rage: 'Öfke',
      spellcasting: 'Büyü Yapma',
      help: 'Yardım Etme',
    },
  },
  info: {
    subtitle: 'Animated Direction And Movement',
    versionLabel: 'Sürüm',
    updatedLabel: 'Güncellendi',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>SIMON ile çalışır.<br>Adı kesinlikle Simon değil.',
    ready: 'MOD HAZIR',
  },
  buttons: {
    menu: 'Menü',
    help: 'Yardım',
    settings: 'Ayarlar',
    hideReady: 'Yüklemede gizle',
    installMacro: 'Makroyu yükle',
    helpHandout: 'Yardım belgesini aç',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> hazır.',
    hint: 'API korumalı alanı her başladığında kısa bir hazır kartı görmek için Ayarlar\'da "{setting}" seçeneğini açın.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> hazır. Bir token seçip hareket ettirmek, döndürmek ve canlandırmak için menüyü açın ya da oyuncularınız için ADAM-Menu makrosunu yükleyin.',
  },
  handout: {
    intro:
      'A.D.A.M. tokenleri sohbet komutlarıyla, kontrol paneli menüsüyle veya kendi günlük girdilerinizdeki düğmelerle hareket ettirir, döndürür ve canlandırır.',
    commands: {
      heading: 'Komutlar',
      note: 'Komutlar ve açıklamaları her dilde İngilizcedir.',
      colCommand: 'Komut',
      colDescription: 'Ne yapar',
    },
    settings: {
      heading: 'Ayarlar',
      body: "Ayarları yalnızca GM değiştirebilir. Çoğu, Mod'un One-Click seçeneklerinden de ayarlanabilir.",
      colSetting: 'Ayar',
      colCommand: 'Komut',
      colDefault: 'Varsayılan',
    },
    languages: {
      heading: 'Diller',
      body: 'Dili !adam --config language <code> ile seçin.',
      switch: 'O dile geçmek için bir koda tıklayın.',
      colCode: 'Kod',
      colName: 'Dil',
      colNative: 'Yerel ad',
    },
  },
};

export default TRANSLATION;
