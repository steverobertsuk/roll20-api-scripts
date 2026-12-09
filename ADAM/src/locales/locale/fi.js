const TRANSLATION = {
  titles: {
    error: 'Virhe',
    noTokenSelected: 'Tokenia ei ole valittu',
    tokenError: 'Token-virhe',
    missingDirection: 'Suunta puuttuu',
    invalidDirection: 'Virheellinen suunta',
    missingState: 'Tila puuttuu',
    invalidState: 'Virheellinen tila',
    missingAction: 'Toiminto puuttuu',
    invalidAction: 'Virheellinen toiminto',
    accessDenied: 'Pääsy estetty',
    invalidValue: 'Virheellinen arvo',
    unknownCommand: 'Tuntematon komento',
    moveError: 'Siirtovirhe',
    macroExists: 'Makro on jo olemassa',
    macroInstalled: 'Makro asennettu',
    invalidUsage: 'Virheellinen käyttö',
    profileAssigned: 'Profiili liitetty',
    profileRemoved: 'Profiili poistettu',
    unknownProfile: 'Tuntematon profiili',
    configuration: 'Määritykset',
    settingsReset: 'Asetukset palautettu',
    scriptReady: 'Modi valmis',
    versionInfo: 'Versiotiedot',
    creditsTitle: 'Tekijät',
    adamsMenu: 'A.D.A.M. Ohjauspaneeli',
    adamsHelp: 'A.D.A.M. Ohje',
    adamsSettings: 'A.D.A.M. Asetukset',
    profiles: 'Määritetyt profiilit',
    tokenProfile: 'Tokenin profiili',
    success: 'Onnistui',
    langSet: 'Kieli asetettu',
    langInvalid: 'Virheellinen kieli',
    profileCreated: 'Profiili luotu',
    profileUpdated: 'Profiili päivitetty',
    profileDeleted: 'Profiili poistettu',
    profileRenamed: 'Profiili nimetty uudelleen',
    draftSubmitted: 'Luonnos lähetetty',
    draftApproved: 'Luonnos hyväksytty',
    draftRejected: 'Luonnos hylätty',
    pendingDrafts: 'Odottavat profiililuonnokset',
    profileCreationMode: 'Profiilien luontitila',
    draftNotification: 'Profiililuonnos odottaa',
    welcome: 'A.D.A.M. toivottaa tervetulleeksi',
  },
  errors: {
    noTokenSelected:
      'Tokenia ei ole valittu. Valitse ensin token ja napsauta sitten suuntapainiketta.',
    noTokenSelectedStill: 'Tokenia ei ole vieläkään valittu.',
    noTokenSelectedPersistent: 'Ihailen sinnikkyyttäsi. Valitse ensin token.',
    tokenNotFound: 'Valittua tokenia ei löytynyt.',
    missingDirection:
      'Anna suunta. Esimerkki: <code>!adam --move n</code><br><em>Suunnat: n, ne, e, se, s, sw, w, nw</em>',
    invalidDirection:
      'Tuntematon suunta: <strong>{value}</strong><br><br>Kelvolliset: n, ne, e, se, s, sw, w, nw (tai koko nimet, kuten north, northeast)',
    missingState: 'Anna tila.<br>Kelvolliset: {states}',
    invalidState: 'Tuntematon tila: <strong>{value}</strong><br><br>Kelvolliset: {states}',
    missingAction: 'Anna toiminto. Esimerkkejä: help, spellcast, rage, dash, sneak, idle, combat',
    invalidAction:
      'Tuntematon toiminto: <strong>{value}</strong><br><br>Tunnetut toiminnot: {actions}',
    accessDeniedConfig: 'Vain pelinjohtaja voi muuttaa määrityksiä.',
    accessDeniedProfileAssign: 'Vain pelinjohtaja voi liittää profiileja.',
    accessDeniedProfileRemove: 'Vain pelinjohtaja voi poistaa profiileja.',
    accessDeniedMacro: 'Vain pelinjohtaja voi asentaa makroja.',
    accessDeniedReset: 'Vain pelinjohtaja voi palauttaa asetukset.',
    unknownCommand:
      'Tuntematon komento. Kokeile <code>!adam --help</code> nähdäksesi luettelon käytettävissä olevista komennoista.',
    moveFailed: 'Siirto epäonnistui.',
    gridSizeInvalid: 'Ruudukon koon on oltava kokonaisluku väliltä 10–1000 (pikseliä).',
    moveDistanceInvalid: 'Siirtomatkan on oltava kokonaisluku väliltä 1–20 (ruutua).',
    autoFaceInvalid: 'Automaattisen kääntymisen arvon on oltava on tai off.',
    humourInvalid: 'Huumorin arvon on oltava on tai off.',
    langInvalid: 'Virheellinen kieli. Tuetut: {locales}',
    profileUsage:
      'Käyttö: <code>!adam --profile &lt;list|show|create|edit-side|rename|delete|assign|remove&gt;</code>',
    profileAssignUsage: 'Käyttö: <code>!adam --profile assign &lt;profileId&gt;</code>',
    profileUnknown:
      'Profiilia <strong>{id}</strong> ei ole olemassa. Näet käytettävissä olevat profiilit komennolla <code>!adam --profile list</code>.',
    profileUnknownSub:
      'Tuntematon profiilin alikomento: <strong>{sub}</strong><br><br>Kelvolliset: list, show, create, edit-side, rename, delete, assign, remove, draft, draft-side, review, approve, reject',
    profileIdInvalid:
      'Virheellinen profiilin tunniste: <strong>{id}</strong>. Käytä vain kirjaimia, numeroita, yhdysmerkkejä ja alaviivoja (enintään 50 merkkiä).',
    profileAlreadyExists:
      'Profiili <strong>{id}</strong> on jo olemassa. Muokkaa sitä komennolla <code>!adam --profile edit-side</code> tai poista se ensin.',
    profileNotFound: 'Profiilia <strong>{id}</strong> ei löytynyt.',
    profileCreateUsage:
      'Käyttö: <code>!adam --profile create &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileEditSideUsage:
      'Käyttö: <code>!adam --profile edit-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileRenameUsage:
      'Käyttö: <code>!adam --profile rename &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDeleteUsage: 'Käyttö: <code>!adam --profile delete &lt;profileId&gt;</code>',
    profileDraftUsage:
      'Käyttö: <code>!adam --profile draft &lt;profileId&gt; &lt;displayName&gt;</code>',
    profileDraftSideUsage:
      'Käyttö: <code>!adam --profile draft-side &lt;profileId&gt; &lt;state&gt; &lt;north|south&gt; &lt;number&gt;</code>',
    profileDraftNotFound:
      'Profiilille <strong>{id}</strong> ei löytynyt odottavaa luonnosta. Lähetä luonnos komennolla <code>!adam --profile draft</code>.',
    profileGmOnly: 'Vain pelinjohtaja voi luoda profiileja.',
    profileEditGmOnly: 'Vain pelinjohtaja voi muokata tätä profiilia.',
    profileDeleteGmOnly: 'Vain pelinjohtaja voi poistaa tämän profiilin.',
    profileGlobalReadOnly:
      'Profiili <strong>{id}</strong> on yleinen profiili, ja vain pelinjohtaja voi muokata sitä.',
    profileNotOwned: 'Profiili <strong>{id}</strong> ei ole sinun, joten et voi muokata sitä.',
    profileModeRequiresDraft:
      'Tässä pelissä profiilien luominen vaatii pelinjohtajan hyväksynnän. Lähetä luonnos komennolla <code>!adam --profile draft &lt;id&gt; &lt;name&gt;</code>.',
    profileAssignNoControl:
      'Voit liittää henkilökohtaisia profiileja vain tokeneihin, joita hallitset.',
    profileAssignNotOwned:
      'Voit liittää omia profiilejasi vain tokeneihin, joita hallitset. Profiili <strong>{id}</strong> kuuluu toiselle pelaajalle.',
    profileCreationModeInvalid:
      'Virheellinen profiilien luontitila. Kelvolliset: gm-only, gm-approved, all-users.',
    profileReviewGmOnly: 'Vain pelinjohtaja voi tarkastaa odottavat luonnokset.',
    profileApproveGmOnly: 'Vain pelinjohtaja voi hyväksyä profiililuonnoksia.',
    profileRejectGmOnly: 'Vain pelinjohtaja voi hylätä profiililuonnoksia.',
    invalidAnimSet: 'Animaatiosarjan on oltava north tai south.',
    invalidSideNumber: 'Puolen numeron on oltava positiivinen kokonaisluku (1 tai suurempi).',
    noDrafts: 'Ei odottavia profiililuonnoksia.',
    profileDraftConflict:
      'Profiilille <strong>{id}</strong> on jo odottava luonnos, ja se kuuluu toiselle pelaajalle.',
    profileDraftNotGmApproved:
      'Luonnoksia voi lähettää vain, kun profiilien luontitila on <code>gm-approved</code>.',
    profileApproveConflict:
      'Aktiivinen profiili nimeltä <strong>{id}</strong> on jo olemassa. Poista se ennen tämän luonnoksen hyväksymistä.',
    macroExists: 'Makro nimeltä ”<strong>{name}</strong>” on jo olemassa.',
    showReadyMessageInvalid: 'Valmis-viestin arvon on oltava on tai off.',
    simonUnknown:
      'Simon ei osaa tehdä tätä: <em>{command}</em><br><br>Kokeile: <code>!simon says move n</code>',
  },
  confirm: {
    facing: '<strong>{token}</strong> katsoo nyt suuntaan <strong>{direction}</strong>.',
    stateSet: 'Tokenin <strong>{token}</strong> tilaksi asetettiin <strong>{state}</strong>.',
    actionSet:
      '<strong>{token}</strong> toiminto: <strong>{action}</strong> → tila: <strong>{state}</strong>.',
    profileAssigned: 'Profiili <strong>{id}</strong> liitettiin tokeniin <strong>{token}</strong>.',
    profileRemoved: 'Profiili poistettiin tokenista <strong>{token}</strong>.',
    profileCreated: 'Profiili <strong>{id}</strong> luotu.',
    profileSideSet: 'Profiili <strong>{id}</strong>: {state}/{animSet} → puoli {number}.',
    profileRenamed: 'Profiili <strong>{id}</strong> nimettiin uudelleen: <strong>{name}</strong>.',
    profileDeleted: 'Profiili <strong>{id}</strong> poistettu.',
    profileDraftSubmitted:
      'Profiilin <strong>{id}</strong> luonnos lähetettiin pelinjohtajan hyväksyttäväksi.',
    profileDraftApproved:
      'Profiililuonnos <strong>{id}</strong> hyväksyttiin ja lisättiin aktiivisiin profiileihin.',
    profileDraftRejected: 'Profiililuonnos <strong>{id}</strong> on hylätty.',
    macroInstalled:
      'Yleinen makro ”<strong>{name}</strong>” on luotu, ja se näkyy kaikille pelaajille.',
    configUpdated: 'Asetukset päivitetty.',
    settingsReset: '<strong>Asetukset palautettiin tehdasasetuksiin.</strong>',
    langSet: 'Kieleksi asetettiin {locale}.',
  },
  settings: {
    gridSize: 'Ruudukon koko',
    gridSizeDesc: '{size}px ruutua kohden',
    moveDistance: 'Siirtomatka',
    moveDistanceDesc: '{squares} ruutu(a) — {pixels}px siirtoa kohden',
    autoFace: 'Automaattinen kääntyminen liikkuessa',
    humour: 'Huumori (pääsiäismunat)',
    language: 'Kieli',
    profileCreationMode: 'Profiilien luontitila',
    on: 'Päällä',
    off: 'Pois',
    showReadyMessage: {
      label: 'Näytä valmis-viesti latauksessa',
      desc: 'Kuiskaa pelinjohtajalle lyhyen kortin Valikko-, Ohje- ja Asetukset-painikkeineen aina, kun API-hiekkalaatikko käynnistyy.',
    },
    moreInHelp: 'Ohje-moniste luettelee kaikki komennot ja asetukset.',
  },
  profiles: {
    none: 'Animoituja token-profiileja ei ole määritetty.',
    noProfile: 'Valitulle tokenille ei ole liitetty profiilia.',
    id: 'Profiilin tunniste',
    displayName: 'Näyttönimi',
    mappedStates: 'Liitetyt tilat',
    noneValue: '(ei mitään)',
    personal: 'henkilökohtainen',
    owner: 'Omistaja',
    submittedBy: 'lähettäjä',
    approveHint:
      'Hyväksy komennolla !adam --profile approve &lt;id&gt; tai hylkää komennolla reject &lt;id&gt;.',
  },
  menu: {
    title: 'A.D.A.M. Ohjauspaneeli',
    movement: 'Liike',
    facing: 'Katsesuunta',
    state: 'Tila',
    stateLabel: 'Tila',
    facingLabel: 'Katsesuunta',
    profileLabel: 'Profiili',
    noProfile: 'Ei profiilia',
    help: 'Ohje',
    config: 'Asetukset',
    states: {
      idle: 'Lepo',
      combat: 'Taistelu',
      walk: 'Kävely',
      dash: 'Ryntäys',
      sneak: 'Hiiviskely',
      rage: 'Raivo',
      spellcasting: 'Loitsiminen',
      help: 'Auttaminen',
    },
  },
  info: {
    subtitle: 'Animoitu suunta ja liike',
    versionLabel: 'Versio',
    updatedLabel: 'Päivitetty',
    creditsBody:
      'A.D.A.M.<br>Animated Direction And Movement<br><br>Voimanlähteenä SIMON.<br>Ei todellakaan nimeltään Simon.',
    ready: 'MODI VALMIS',
  },
  buttons: {
    menu: 'Valikko',
    help: 'Ohje',
    settings: 'Asetukset',
    hideReady: 'Piilota latauksessa',
    installMacro: 'Asenna makro',
    helpHandout: 'Avaa Ohje-moniste',
  },
  ready: {
    body: '<strong>A.D.A.M. {version}</strong> on valmis.',
    hint: 'Jos haluat nähdä lyhyen valmis-kortin aina, kun API-hiekkalaatikko käynnistyy, ota asetus ”{setting}” käyttöön Asetuksissa.',
  },
  welcome: {
    body: '<strong>A.D.A.M. {version}</strong> on valmis. Valitse token ja avaa valikko siirtääksesi, kääntääksesi ja animoidaksesi sitä, tai asenna pelaajillesi ADAM-Menu-makro.',
  },
  handout: {
    intro:
      'A.D.A.M. siirtää, kääntää ja animoi tokeneita chat-komennoilla, ohjauspaneelin valikolla tai omien päiväkirjamerkintöjesi painikkeilla.',
    commands: {
      heading: 'Komennot',
      note: 'Komennot ja niiden kuvaukset ovat englanniksi kaikilla kielillä.',
      colCommand: 'Komento',
      colDescription: 'Mitä se tekee',
    },
    settings: {
      heading: 'Asetukset',
      body: 'Vain pelinjohtaja voi muuttaa asetuksia. Useimmat voi asettaa myös Modin One-Click-asetuksissa.',
      colSetting: 'Asetus',
      colCommand: 'Komento',
      colDefault: 'Oletus',
    },
    languages: {
      heading: 'Kielet',
      body: 'Valitse kieli komennolla !adam --config language <code>.',
      switch: 'Napsauta koodia vaihtaaksesi siihen kieleen.',
      colCode: 'Koodi',
      colName: 'Kieli',
      colNative: 'Nimi omalla kielellä',
    },
  },
};

export default TRANSLATION;
