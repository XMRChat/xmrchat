export default {
  validations: {
    required: "Поле обязательно для заполнения",
    email: "Неверный адрес электронной почты",
    numberic: "Должно быть числом",
    minLength: "Минимум {length} символов.",
    maxLength: "Не должно превышать {length} символов.",
    minValue: "Минимальное значение {value}.",
    sameAs: "Должно совпадать с {otherName}",
    someFieldsAreIncorrect: "Некоторые поля заполнены неверно.",
    url: "Недопустимая ссылка.",
    notUrl: "Не должно быть ссылкой.",
    streamerSlug:
      "Путь может содержать только строчные буквы, цифры, подчеркивание и дефисы.",
    moneroPrimaryAddress:
      "Основной адрес недействителен. Он должен начинаться с {characters}.",
  },

  account: "Аккаунт",
  logout: "Выйти",
  login: "Войти",
  send: "Отправить",
  email: "Эл. почта",
  search: "Поиск",
  password: "Пароль",
  confirm: "Подтвердить",
  reconnect: "Переподключиться",
  confirmPassword: "Подтвердите пароль",
  signupInstead: "Зарегистрироваться",
  signupFailed: "Ошибка регистрации",
  signupSuccessfull: "Регистрация прошла успешно",
  noItems: "Нет элементов",
  signupSuccessfullDescription:
    "Пожалуйста, перейдите по ссылке, отправленной на вашу электронную почту, чтобы подтвердить аккаунт.",
  loginInstead: "Войти",
  loginFailed: "Ошибка входа",
  signup: "Регистрация",
  forgetPassword: "Забыли пароль?",
  loginDescription:
    "Войдите в аккаунт, чтобы получить доступ к вашей странице.",
  resetPassword: "Сбросить пароль",
  enterYourNewPassword: "Введите новый пароль",
  passwordResetFailed: "Ошибка сброса пароля",
  passwordUpdated: "Ваш пароль был успешно обновлен.",
  weSentYouAnEmail:
    "Мы отправили вам электронное письмо {email}, пожалуйста, следуйте ссылке в письме, чтобы сбросить пароль.",
  changeEmail: "Изменить электронную почту",
  enterEmailToResetPassword:
    "Введите вашу электронную почту для сброса пароля.",
  creatorLogin: "Вход для авторов",
  goToHomePage: "Перейти на главную страницу",
  searchCreators: {
    title: "Поиск Создателей",
    description: "Ищите создателей с публичными страницами на xmrchat.",
  },
  typePageName: "Введите название страницы...",
  contactUs: "Свяжитесь с нами",
  here: "здесь",
  backToHome: "Назад на главную",
  somethingWentWrong: "Что-то пошло не так!",
  donate: "Пожертвовать",
  copyText: "Копировать текст",

  xmrchat: "XMRChat",
  heroDescription:
    "Авторы контента, создайте собственную страницу для донатов всего за 0,01 XMR (${xmrToFiat}) и уже сегодня начните принимать криптосуперчаты на своём подкасте или в прямом эфире!",
  findCreators: "Найти авторов",
  creatorsStartHere: "Начало для авторов",
  fansTippingStats:
    "Поклонники отправили {tipsCount} суперчатов на общую сумму {totalAmount} Monero ({fiatAmount}) {pagesCount} создателям контента с помощью XMRChat!",

  FAQ: {
    title: "Часто задаваемые вопросы",
    whyTipWithXMRChat: "Почему стоит использовать XMRChat?",
    howToUseXMRChat: "Как использовать XMRChat?",
    whyUseMonero: "Почему XMRChat использует Monero?",
    whereToGetMonero: "Где купить Monero?",
  },

  earnMore: {
    title: "Зарабатывайте больше",
    description:
      "YouTube удерживает 30–50% с Superchats. Rumble — 20% с Rants. С XMRChat вы получаете 100% чаевых от фанатов прямо в свой Monero-кошелек.",
  },
  censorshipResistant: {
    title: "Устойчивость к цензуре",
    description:
      "Принимая чаевые в Monero, вы получаете доход, не связанный с большими технокомпаниями и их политиками.",
  },
  corruptionResistant: {
    title: "Устойчивость к коррупции",
    description:
      "Многие режимы конфискуют или блокируют счета оппозиции. Monero позволяет вам быть собственным банком и контролировать свои финансы.",
  },
  private: {
    title: "Конфиденциальность",
    description:
      "Зрители могут отправлять чаевые анонимно — без страха, что кто-то узнает о донатах.",
  },
  quickAndEasy: {
    title: "Быстро и просто",
    description:
      "Зрителям не нужно создавать учётную запись, подтверждать email или вводить данные кредитной карты. Фанаты заходят на вашу страницу чаевых, вводят своё имя, сообщение, сумму, сканируют QR-код для оплаты и отправляют чаевые в XMR.",
  },
  openSource: {
    title: "Открытый код",
    description:
      "XMRChat — это open source. Исходный код доступен на {github}.",
  },

  lowFees: {
    title: "Низкие комиссии",
    description: "Комиссии в сети Monero составляют считанные центы.",
  },
  privateMonero: {
    title: "Приватность",
    description:
      "В отличие от большинства криптовалют, Monero скрывает данные транзакций. Отправитель, получатель и сумма не видны в блокчейне.",
  },
  accepted: {
    title: "Принимается",
    description:
      "Избегайте хлопот с продажей криптовалюты на централизованной бирже. Покупайте товары и услуги напрямую у продавцов, принимающих Monero, на {xmrbazaar}, {monerica} или через консьерж-сервис {shopinbit}.",
  },
  andMore: {
    title: "И многое другое",
    description: "Узнайте больше о Monero на {getmonero}.",
  },
  forContentCreators: {
    title: "Для Создателей Контента",
    description: {
      main: `Нажмите кнопку "Начало для авторов". Создайте аккаунт XMRChat. Создайте Страницу Чаевых. Сообщите своей аудитории URL вашей страницы чаевых.`,
      tutorialLink:
        "У Алекса Анархо есть отличный урок по использованию XMRChat на {youtube}.",
      ifStreamyard: "Если вы используете Streamyard:",
      ifOBS: "Если вы используете OBS:",
      ifLiveJoiner: "Если вы используете LiveJoiner:",
      streamyard: `Перейдите в пункт меню "Редактировать страницу чаевых". Убедитесь, что вы добавили имя пользователя своего канала на Twitch. При запуске трансляции в Streamyard добавьте Twitch в качестве назначения. Бот XMRChat (xmr-chat на Twitch) будет отправлять сообщение о чаевых на Twitch, и вы сможете отображать его на экране через Streamyard. Проверьте настройки Automod на Twitch, так как они могут отфильтровывать нужные суперчаты. Отображаемый логотип бота xmrchat лучше всего смотрится с настройкой "Minimal".`,
      obs: `Перейдите в пункт меню "OBS". Нажмите "Копировать ссылку страницы OBS". Добавьте источник браузера в OBS и вставьте ссылку.`,
      liveJoiner:
        "Выберите XMRChat из списка поддерживаемых платформ и укажите путь или URL вашей страницы чаевых XMRChat.",
    },
  },
  forFans: {
    title: "Для Фанатов",
    description:
      "Перейдите по URL страницы чаевых вашего создателя контента. Введите имя пользователя и сообщение, выберите сумму чаевых, затем отправьте. Появится диалоговое окно с деталями чаевых. Ваш xmrchat будет отображаться на странице стримера после отправки чаевых.",
  },
  whereToGetMonero: {
    cakeWallet: "Купите или обменяйте крипту на Monero в {cakeWallet}.",
    stealthex:
      "Обменяйте криптовалюту на Monero (XMR) на {stealthex} и других платформах с {kycnot}.",
    haveno: "Купите Monero без KYC на {haveno}.",
    kraken: "Купите Monero с KYC на {kraken}.",
    xmrbazaar: "Продавайте товары или услуги за Monero на {xmrbazaar}.",
    gupax: "Добывайте его с помощью {gupax}.",
    kunoAnneMedia: "Создайте сбор средств в Monero на {kunoAnneMedia}.",
    monerica:
      "Принимайте Monero в своём бизнесе и появляйтесь в каталогах {monerica}, {monerodirectory} и на карте на {xmrbazaar} и {bankexit}.",
  },
  advertise: "Рекламируйтесь на XMRChat",

  tipName: "Имя",
  tipAmount: "Сумма",
  tipMessage: "Сообщение",
  tipPrivate: "Приватно",
  tipDate: "Дата",
  tipUpdated: "Совет обновлён!",
  tipPrivateTooltip: "Имя и сообщение будут видны только стримеру.",
  tipCoin: "Монета",
  tipCoinPlaceholder: "XMR",
  sendTip: "Отправить чаевые",
  tipCreationFailed: "Не удалось создать чаевые",
  tipNamePlaceholder: "Введите имя",
  tipAmountPlaceholder: "Введите сумму",
  tipMessagePlaceholder: "Введите сообщение",
  tipPrivatePlaceholder: "Приватно",
  tipSwapUnavailable: "Обмен сейчас недоступен.",
  tipSwapMinimum: "Минимум {min} для обмена",
  tipMinimum: "Минимум {min}",
  recentTips: "Последние чаевые",
  tipDisplayValueTooltip: "Показывать чаевые в XMR или {fiat}",
  noRecentTips: "Нет недавних чаевых!",
  pageDeactivatedAlert:
    "Ваша страница была деактивирована и не отображается для публичного просмотра. Пожалуйста, свяжитесь с поддержкой для получения дополнительной информации.",
  tipPrivateMessage: "личное сообщение",
  tipWalletWarningTitle: "Не отправляйте чаевые с кошелька стримера.",
  tipWalletWarningDescription:
    "Пожалуйста, не используйте зарегистрированный кошелек стримера — сдача может исказить отображаемую сумму.",
  tipWalletMinimum:
    "Пожалуйста, отправьте минимум {minimumAmount} XMR на следующий адрес, чтобы ваш донат отобразился на xmrchat.",
  partialAmountReceived:
    "{partialAmount} получено пока что, пожалуйста, отправьте оставшиеся {remainingAmount}.",
  openInMyWallet: "Открыть в моем кошельке",
  cancel: "Отмена",
  copyAddress: "Скопировать адрес",
  waitingForPayment: "Ожидание платежа",
  tipSwapFailed:
    "Обмен не удался. Перейдите по ссылке Trocador ниже, чтобы проверить статус и при необходимости отменить обмен.",
  paymentExpired:
    "Срок действия платежа истёк. Если вы уже отправили платеж, пожалуйста, свяжитесь с поддержкой.",
  sendTestTip: "Отправить тестовый донат",
  swapStatus: "Статус обмена: ",
  swapStatusMessage: {
    waiting: "Ожидание платежа.",
    confirming: "Ожидание подтверждения в блокчейне.",
    sending: "Обмен отправляется в XMRChat.",
    failed: "Обмен не удался. Пожалуйста, свяжитесь с поддержкой Trocador.",
  },
  paymentReceived: "Платёж получен.",
  exactly: "точно",
  swapPaymentSend:
    "Пожалуйста, отправьте {exactly} {amount} на этот адрес, чтобы ваш xmrchat отобразился.",
  swapETA: "Ожидаемое время обмена — около {eta} минут.",
  trackSwap: "Вы можете отслеживать свой обмен напрямую через {trocador}.",

  contactUsDescription: "Свяжитесь с нами по вопросам и отзывам.",
  contactUsForm: "Форма связи",
  contactUsFormDescription: "Свяжитесь с нами по вопросам и отзывам.",
  contactUsFormButton: "Связаться с нами",
  emailUsDirectly: "Напишите нам напрямую",
  followUsOnTwitter: "Подписывайтесь на нас в Twitter",
  twitter: "Twitter",

  // CREATE PAGE
  createPage: "Создать страницу",
  getStartedCreatingPage: "Начните с создания страницы стримера",
  home: "Главная",
  logo: "Логотип",
  logoRatio: "Соотношение 1:1",
  bannerImage: "Баннер",
  bannerImageBestRatio: "Лучшее соотношение — 3:1",
  yourId: "Ваш ID",
  pageSlug: "Slug страницы",
  moneroPrmReciveAddress: "Основной адрес для получения Monero",
  prmMoneroReciveAdressBegin:
    "Основные адреса для получения Monero начинаются с {characters}.",
  moneroSecretViewKey: "Секретный ключ просмотра Monero",
  weNeedSecretViewKey:
    "Нам нужен секретный ключ просмотра, чтобы видеть входящие транзакции от зрителей. {whereToFind}",
  whereToFindViewKey: "Где найти ключ просмотра?",
  twitchChannelName: "Имя Twitch-канала",
  nameOfYourTwitchChannel:
    "Имя вашего Twitch-канала. Используется для отображения чаевых через xmr_chat Twitch-бота.",
  optional: "Необязательно",
  minTipAmount: "Мин. сумма чаевых (XMR)",
  tipPageAmountFormat: "Формат суммы на странице чаевых",
  determinesDefaultValue:
    "Определяет значение по умолчанию для формата суммы на вашей странице чаевых.",
  messageAmountFormat: "Формат суммы сообщения",
  determinesAmountInObsAndTwitch:
    "Определяет формат суммы, отображаемой в OBS и Twitch.",
  publicPage: "Публичная страница (отображается в поиске создателей).",
  continue: "Продолжить",
  clickToUpload: "Кликните, чтобы загрузить",
  pageCreatedSuccessfully: "Страница успешно создана!",
  slugReservedUntil: "Ваш slug зарезервирован до ",
  note: "Примечание",
  pageUpdated: "Страница обновлена!",
  loading: "Загрузка",
  available: "Доступно",
  unavailable: "Недоступно",
  fiatUnit: "Валюта",
  fiatUnitHelp:
    "Валюта, используемая для отображения чаевых при установленном режиме отображения чаевых в валюте.",
  never: "Никогда",
  tipExpiration: "Срок действия чаевых",
  tipExpirationHelp:
    "Чаевые будут автоматически удалены по истечении указанного срока",
  tipExpirationWarning:
    "Изменение срока действия приведет к удалению всех сообщений xmrchat старше выбранного срока",
  xDays: "{count} День | {count} Дней",
  xMonths: "{count} Месяц | {count} Месяцев",
  paymentIsExpired:
    "Срок действия платежа истёк. Если вы уже оплатили, пожалуйста, свяжитесь со службой поддержки.",
  pageReservationExpired: "Резервация страницы истекла.",
  paymentCheckingDis: "Проверка платежа отключена.",
  ifPaymentMade: "Если платеж уже был произведён, он появится в списке чаевых.",
  bioHelp: "Будет отображаться на странице чаевых и в результатах поиска.",

  // STREAMER MENU
  menu: "Меню",
  myXmrchats: "Мои xmrchats",
  editTipPage: "Редактировать Страницу Чаевых",
  accounts: "Аккаунты",
  tipPage: "Страница Чаевых",
  contentLinks: "Ссылки на Контент",
  obs: "OBS",
  show: "Показать",
  hide: "Скрыть",
  youDontHavePage: "У вас еще нет страницы",
  getStartedByCreatingPage: "Начните с создания страницы для себя",
  createNewPage: "Создать новую страницу",

  // ACCOUNT PAGE
  changePassword: "Изменить Пароль",
  updateYourLoginPassword: "Обновить пароль для входа",
  currentPassword: "Текущий пароль",
  newPassword: "Новый пароль",
  repeatNewPassword: "Повторите новый пароль",
  contactSupportForEmailChange:
    "Свяжитесь с поддержкой для изменения вашего адреса электронной почты.",

  // EDIT PAGE
  editPage: "Редактировать Страницу",
  customizeYourTipPage: "Настройте свою страницу чаевых.",
  errorCreatingUpdatingPage: "Ошибка при создании/обновлении страницы",
  tipAmountSuggestions: "Предлагаемые Суммы Чаевых",
  pageWillBeAvailableAt: "Ваша страница будет доступна по адресу {url}",
  noSuggestedAmountsAdded:
    "Нет предложенных сумм, нажмите кнопку ниже, чтобы добавить новые уровни.",
  addTier: "Добавить Уровень",
  remove: "Удалить",
  name: "Имя",
  amountUSD: "Сумма (USD)",
  amountFiat: "Сумма ( {fiat} )",

  // CONTENT LINKS
  brandName: "Название Бренда",
  brandNameHelp: "Название бренда/контента. Может отличаться от slug.",
  searchTerms: "Поисковые Термины",
  searchTermsHelp:
    "Поиск создателей будет возвращать результаты на основе slug страницы, имени и ключевых слов в этом списке.",
  contentLinksDescription: "Имя, Поисковые Термины и Ссылки на Контент",
  contentLinksSecondDescription:
    "Ссылки на ваши страницы в соцсетях или веб-сайты. Чтобы сбросить значение, оставьте поле пустым.",
  saveChanges: "Сохранить Изменения",
  notUrlWithMessage: "Введите только название, не полную ссылку.",
  changesAreSaved: "Изменения сохранены.",
  errorSavingChanges: "Ошибка при сохранении изменений.",
  xUsername: "{platform} имя пользователя",
  websiteLink: "Ссылка на сайт",
  youtubeChannel: "Youtube канал",
  podcastRssLink: "Ссылка на RSS-канал",
  nostrPubKey: "Nostr Публичный Ключ",
  rumbleLiveStreamApi: "API прямых трансляций Rumble",
  rumbleLiveStreamApiHelp:
    "API прямых трансляций Rumble из {guide}. XMRChat использует этот URL для получения текущих прямых трансляций вашего канала.",
  thisGuide: "этого руководства",

  // OBS
  obsDescription: "Виджет и настройки OBS.",
  settingsAreUpdated: "Настройки обновлены.",
  errorUpdatingSettings: "Ошибка при обновлении настроек",
  toUseXMRchatsOnOBS:
    "Чтобы использовать XMRChat в OBS, скопируйте ссылку на страницу OBS и добавьте её в 'Браузер' Источников OBS.",
  copyOBSLink: "Копировать Ссылку на Страницу OBS",
  obsPageSettings: "Настройки Страницы OBS",
  preventMessagesFromFading: "Предотвратить исчезновение сообщений",
  preventMessagesFromFadingDescription:
    "Когда активно, последние чаевые остаются на экране, в противном случае каждое сообщение отображается в течение 60 секунд.",
  playSound: "Воспроизвести Звук",
  playSoundDescription:
    "Воспроизводит звук на странице OBS при появлении нового чаевого.",
  playSoundDescriptionLocal:
    "Если вы тестируете эту функцию локально в браузере, после открытия вкладки obs обязательно кликните где-нибудь на странице. В противном случае браузер не будет воспроизводить звук из-за отсутствия взаимодействия с открытой вкладкой.",
  autoShowTips: "Автоматически показывать чаевые",
  autoShowTipsDescription:
    "Если активно, чаевые будут автоматически отображаться на странице OBS в течение 60 секунд.",

  // INTEGRATIONS PAGE
  integrations: "Интеграции",
  integrationsTitle: "Интеграции",
  integrationsDes: "Управляйте вашими интеграциями",
  notConnected: "Не подключено.",
  waitingForVerification: "Ожидание подтверждения.",
  connected: "Подключено.",
  connect: "Подключить",
  disconnect: "Отключить",
  simplexDescription: "Первый мессенджер без идентификаторов пользователей.",
  simplexIntegration: "Интеграция SimpleX",
  enterYourSimplexLink:
    "Введите ссылку для подключения SimpleX и нажмите «Подключить». Аккаунт XMRChat отправит запрос на подключение к вашему аккаунту SimpleX. После принятия запроса вы получите код. Введите код, чтобы завершить подключение.",
  simplexIsConnectedTo: "SimpleX подключен к аккаунту «{name}».",
  acceptRequestInSimplex:
    "Примите запрос на подключение в приложении SimpleX и введите полученный код.",
  confirmCode: "Подтвердить код",
  success: "Успешно",
  openSimplexAndAccept:
    "Откройте приложение SimpleX на вашем устройстве и примите подключение от аккаунта XMRChat.",
  error: "Ошибка",
  simplexIsConnected: "SimpleX подключен.",
  simplexDisconnected: "SimpleX отключен.",
  simplexLink: "Ссылка SimpleX",
  signalDescription:
    "Поздоровайтесь с новым опытом обмена сообщениями. Неожиданный упор на конфиденциальность вместе со всеми ожидаемыми функциями.",
  signalIsConnected: "Signal подключен.",
  signalIsDisconnected: "Signal отключён.",
  signalIntegration: "Интеграция Signal",
  signalIsConnectedTo: "Signal подключён к аккаунту {number}.",
  enterCodeinSignalApp: "Введите код, отправленный в ваше приложение Signal.",
  enterSignalNumOrId:
    "Введите ваш номер телефона или ID Signal. Мы отправим код на этот номер для подтверждения.",
  signalPhoneNumOrId: "Номер телефона или ID Signal",
  sendCode: "Отправить код",
  code: "Код",

  // NOTIFICATIONS-PREFERENCES PAGE
  notifications: "Уведомления",
  manageYourNotifs: "Управляйте вашими уведомлениями",
  comingSoon: "Скоро будет",
  featureAvailableSoon: "Эта функция скоро станет доступна.",
  minNotifsThreshold: "Минимальный порог уведомлений",
  minNotifsThresholdHelp:
    "Минимальная сумма чаевых в XMR, при которой будет отправлено уведомление.",
  connectInIntegrations: "Подключитесь в {integrations}, чтобы включить.",
  dailySummaryTimeHelp: "Время отправки ежедневных уведомлений с итогами.",
  notifsPreferencesSaved: "Настройки уведомлений сохранены.",
  newTip: "Новый чаевые",
  receiveNotifsWhenTipReceived:
    "Получать уведомления при получении новых чаевых",
  dailySummary: "Ежедневная сводка",
  receiveDailySummary: "Получать ежедневную сводку ваших чаевых",
  receiveNotifsViaEmail: "Получать уведомления по электронной почте",
  receiveNotifsViaSimplex: "Получать уведомления через SimpleX",
  receiveNotifsViaSignal: "Получать уведомления через Signal",

  // HEAD
  head: {
    description:
      "Зрители, отправляйте сообщения и чаевые легко и конфиденциально. Стримеры, сохраняйте почти все свои чаевые, а не отдавайте 30–50 % крупным технокомпаниям.",
    title: "Сообщения и чаевые с Monero",
    XMRChatTip: "XMRChat — чаевые для {path} через Monero",
    tip: "Оставить чаевые {path}",
  },
  moneroSuperchats: "Monero Суперчаты : XMRChat",
  emailVerification: "Подтверждение электронной почты",
  forgotPassword: "Забыли пароль?",
  signUp: "Зарегистрироваться",

  // LIVE STREAMS
  liveNow: "Сейчас в эфире",
  noStreamersLive: "Сейчас никто из стримеров не в эфире.",
  liveOn: "В эфире на",

  // COHOSTS
  cohost: "Соведущий",
  cohostPage: "Страница соведущего",
  cohostDes: "Управление {path} xmrchats",
  inviteCohosts: "Пригласить соведущих",
  noCohosts: "У вас пока нет соведущих",
  cohostsCanHelpYou:
    "Соведущие — это пользователи, которые могут помочь вам управлять вашими xmrchats.",
  youCanInviteCohosts: "Вы можете пригласить соведущих с помощью кнопки ниже.",
  removeYourselfFromCohost:
    "Вы уверены, что хотите удалить себя из соведущих? Чтобы снова стать соведущим, потребуется новое приглашение.",
  youRemovedFromCohost: "Вы были удалены из соведущих.",
  removeFromCohost: "Удалить из соведущих",
  removeCohost: "Удалить соведущего",
  removeThisCohost: "Вы уверены, что хотите удалить этого соведущего?",
  cohostRemoved: "Соведущий удалён",
  invitationCancelled: "Приглашение отменено",
  expired: "Истекло",
  expires: "истекает",
  pending: "в ожидании",

  // TIP TIERS
  tipTiers: "Уровни чаевых",
  minAmount: "Мин. сумма:",
  close: "Закрыть",
  minXMR: "Мин. (XMR)",
  color: "Цвет",
  sound: "Звук",
  wantToDeleteTier: "Вы уверены, что хотите удалить этот уровень?",
  deleteTier: "Удалить уровень",
  tierDeleted: "Уровень удалён",
  createTier: "Создать уровень",
  createNewTier: "Создать новый уровень",
  edit: "Редактировать",
  delete: "Удалить",
  pageTierUpdated: "Уровень обновлён.",
  pageTierCreated: "Уровень создан.",
  minAmountXMR: "Мин. сумма (XMR)",
  description: "Описание",
  soundOBS: "Звук (OBS)",
  uploaded: "Загружено:",
  clear: "Очистить",
  save: "Сохранить",
  editTier: "Редактировать уровень",
  editTierDetails: "Редактировать детали уровня",
  manageYourTipTiers: "Управляйте своими уровнями чаевых",

  // TIP LIST
  tipList: {
    reply: "Ответ:",
    replyToTip: "Ответить на чаевые:",
    private: "Приватно:",
    obs: "OBS:",
    message: "Сообщение:",
  },
  reply: "Ответить",
  replyColors: "Цвета ответа",
  backgroundColor: "Цвет фона",
  textColor: "Цвет текста",
  repliedMessagePreview: "Предпросмотр ответа",
  action: "Действие",
  premium: "Премиум",

  // TIP GOAL
  tipGoalUpdated: "Цель чаевых обновлена",
  tipGoalCreated: "Цель чаевых создана",
  amountXMR: "Сумма ( XMR )",
  start: "Начало",
  end: "Конец",
  isActive: "Активна",
  isActiveHelp:
    "Деактивированная цель чаевых не будет отображаться на вашей странице чаевых.",
  timeIsEnded: "Время истекло",

  // SUPER DM
  amount: "Сумма",
  superDMAlertTitle: "Не удалось запустить SuperDM",
  startSuperDM: "Запустить SuperDM",
  openSuperDM: "Открыть SuperDM",
  endSuperDM: "Завершить SuperDM",
  endedAt: "Завершено в",
  endSuperDMText:
    "После завершения этого SuperDM отправка сообщений будет недоступна.",
  saveSuperDMIdAndKeyTitle: "Сохранить ID SuperDM и код восстановления",
  saveSuperDMIdAndKeyDes:
    "Пожалуйста, сохраните ID SuperDM и ключ восстановления. Ключи нельзя использовать повторно. Без них вы не сможете восстановить или расшифровать сообщения. XMRChat не будет хранить ваши ключи восстановления.",
  savedIdAndRecoveryCode: "Я сохранил ID и ключ восстановления",
  superDMKeysRecoveryTitle:
    "Ключи восстановления не сохранены в этом браузере. Введите мнемоническую фразу для этого SuperDM, чтобы восстановить сообщения.",
  superDMId: "ID SuperDM: ",
  mnemonicPhrase: "Мнемоническая фраза",
  enterYourMnemonicPhrase: "Введите вашу мнемоническую фразу",
  recover: "Восстановить",
  encryptionKeys: "Ключи шифрования",
  backupRecoveryCode: "Сохраните резервную копию кода восстановления",
  backupRecoveryCodeDes:
    "XMRChat хранит только ваш открытый ключ. Код восстановления остается на вашем устройстве.",
  recoveryCode: "Код восстановления",
  recoveryCodeDes:
    "Введите код восстановления или создайте новые ключи. После создания новых ключей вы не сможете расшифровать предыдущие сообщения.",
  generateNew: "Создать новые",
  pleaseSaveYourRecoveryCode:
    "Пожалуйста, сохраните код восстановления. Он понадобится для доступа к вашим зашифрованным сообщениям. Если вы очистите кеш или используете другое устройство, вам потребуется ввести код восстановления.",
  ISavedRecoveryCode: "Я сохранил код восстановления",
  generateNewKeys: "Создать новые ключи",
  generateNewKeysDes:
    "Если вы создадите новые ключи, вы не сможете расшифровать предыдущие сообщения. Новые сообщения будут зашифрованы с помощью новых ключей.",
  ifForgotRecoveryCode:
    "Если вы забыли код восстановления или используете SuperDM впервые, вы можете создать новые ключи шифрования.",
  clickGenerateKeys:
    "Нажмите «Создать ключи», чтобы настроить шифрование SuperDM.",
  beReadyToSaveRecoveryCode:
    "Пожалуйста, будьте готовы сохранить код восстановления.",
  generateKeys: "Создать ключи",
  superDMIsEnded: "SuperDM завершён.",
  superDMIsEndedAt: "SuperDM завершён в {date}.",
  sendAMessage: "Отправить сообщение...",
  superDMNotConfiguredTitle: "SuperDM не настроен.",
  superDMNotConfiguredDes:
    "Включение SuperDM позволит вашим поклонникам отправлять вам выбранную вами сумму за возможность начать приватный разговор с вами. Это чат с сквозным шифрованием между вами и поклонником; никто другой не видит эти сообщения (даже мы!). Для этой функции необходимо включить уведомления, чтобы вы получали уведомление при поступлении SuperDM. Пожалуйста, отвечайте своим поклонникам быстро.",
  configureSuperDMs: "Настроить SuperDM",
  configureNotifications: "Настроить уведомления",
  showKeys: "Показать ключи",
  continueSuperDM: "Продолжить SuperDM",
  savedKeys: "Сохранённые ключи",
  useSavedKeys:
    "Вы можете использовать сохранённые ключи, чтобы продолжить сообщения SuperDM.",
  use: "Использовать",
  enterSuperDMIdAndRecoveryCode: "Введите ID SuperDM и код восстановления.",
  minSuperDMAmount: "Минимальная сумма SuperDM ( XMR )",
  minSuperDMAmountHelp:
    "Минимальная сумма, которую поклонник должен отправить вам, чтобы начать SuperDM.",
  showRecoveryCode: "Показать код восстановления",
  superDMRecoveryCodesTitle: "Коды восстановления SuperDM",
  superDMRecoveryCodesDes:
    "Коды восстановления не сохраняются на сервере. Пожалуйста, сохраните код восстановления. Для доступа к зашифрованным сообщениям вам понадобятся код восстановления и ID SuperDM. Если вы очистите кеш или используете другое устройство, вам потребуется ввести код восстановления.",

  // GUIDES
  walletGuides: "РУКОВОДСТВА ПО КОШЕЛЬКАМ",
  howToFindPrimaryAddress:
    "Как найти основной адрес и приватный view-ключ (также известный как секретный view-ключ):",
  toGetYourPrimaryAddress: "Чтобы получить свой основной адрес:",
  toGetYourViewKey: "Чтобы получить свой view-ключ",
  cakeWallet: {
    title: "Cake Wallet:",
    primaryAddress1: '1. Нажмите "Получить"',
    primaryAddress2: "2. Скопируйте адрес, начинающийся с 4",
    viewKey1: "1. Нажмите на Настройки",
    viewKey2: '2. Скопируйте "View key (приватный)"',
    securityAndBackup: "Безопасность и резервное копирование",
    showSeed: "Показать сид-фразу/ключи",
  },
  GUIWallet: {
    title: "GUI Wallet:",
    guide1: "1. Нажмите на Настройки",
    guide2: '2. Скопируйте "Основной адрес" и "Секретный view-ключ"',
    seedsAndKeys: "Сид-фразы и ключи",
  },
  featherWallet: {
    title: "Feather Wallet:",
    guide1: "1. Нажмите на Wallet",
    guide2: '2. Скопируйте "Основной адрес" и "Секретный view-ключ"',
    keys: "Ключи",
  },
  monerujoWallet: {
    title: "Monerujo Wallet:",
    guide1: "1. Нажмите на Wallet",
    clickOnTheMenu: "Нажмите на меню",
    selectShowSecrets: 'Выберите "Show Secrets!"',
    guide2: '2. Скопируйте "Публичный адрес"',
    guide3: '3. Разверните "Подробная информация"',
    copyViewKey: 'Скопируйте "View Key"',
  },

  // PATRON
  patronLoginTitle: "Вход для патронов",
  patronLoginDes:
    "Войдите с помощью фразы восстановления, которую вы сохранили, когда стали патроном.",
  recoveryKey: "Ключ восстановления",
  savedRecoveryKey: "Сохранённый ключ восстановления",
  recoverySavedBrowser: "Ключ восстановления сохранён в этом браузере.",
  noSavedKeyBrowser: "В этом браузере нет сохранённого ключа.",
  recoveryPhrase: "Фраза восстановления",
  patronAccountTitle: "Аккаунт патрона",
  patronAccountDes:
    "Просматривайте свои членства на разных страницах и контактные данные.",
  memberships: "Членства",
  joinedPagesAsPatron: "Все страницы, к которым вы присоединились как патрон.",
  patronNameMember: "Имя патрона: {memberName}",
  renewMembership: "Продлить членство",
  contacts: "Контакты",
  receivePatronRenewalReminder:
    "Получать напоминание о продлении за 24 часа до окончания срока.",
  emailOptional: "Эл. почта (необязательно)",
  signalOptional: "Signal (необязательно)",
  updateContacts: "Обновить контакты",
  myPatronAccount: "Мой аккаунт патрона",
  extendOrUpdatePatron:
    "Спасибо, что вы патрон {pageName}! Ниже вы можете продлить членство или изменить своё имя патрона.",
  chooseMembershipLevelAndPatron:
    "Станьте патроном {pageName}! Выберите уровень членства и своё имя патрона. Как патрон, вы получите:",
  beingPatronEnjoyList: {
    item1:
      "Уникальное имя — пока ваше членство активно, только вы сможете отправлять xmrchats под выбранным именем",
    item2: "xmrchats патронов отмечены значком звезды",
    item3: "Возможность ставить лайки xmrchats",
  },
  loggedInAsPatron: "Вы вошли как патрон",
  membershipOnThisPage: "Ваше членство на этой странице",
  membershipLevels: "Уровни членства",
  patronName: "Имя патрона",
  patronNameHelp:
    "Только буквы, цифры и пробелы. Это имя остаётся зарезервированным за вами, пока ваше членство активно, и ещё 30 дней после его окончания.",
  receiveRenewalBeforeExpiration:
    "Получать напоминание о продлении за 24 часа до окончания срока.",
  failedToStartMembership: "Не удалось оформить членство",
  becomePatron: "Стать патроном",
  patronLogin: "Вход для патронов",
  failedToUpdateName: "Не удалось обновить имя",
  updateName: "Обновить имя",
  activeMembers: "Активные участники",
  showRecoveryKey: "Показать ключ восстановления",
  savePatronRecoveryKeyTitle: "Сохраните ключ восстановления патрона",
  savePatronRecoveryKeyDes:
    "Пожалуйста, сохраните этот ключ восстановления. Он понадобится вам, чтобы продлить членство или управлять аккаунтом патрона. XMRChat не хранит ваш ключ восстановления.",
  ISavedRecoveryKey: "Я сохранил(а) ключ восстановления",
  membershipPayment: "Членство:",
  namePayment: "Имя:",
  streamerPatronsTitle: "Патроны",
  streamerPatronsDes:
    "Патроны — это ваши поклонники, которые платят за членство. Вы можете поощрять фанатов становиться участниками, отмечая патронов во время шоу. Также у патронов есть такие привилегии:",
  patronPerksList: {
    item1:
      "Уникальное имя — имена, выбранные патронами, могут использовать только они, остальным запрещено использовать имена активных участников",
    item2: "xmrchats патронов отмечены значком звезды",
    item3: "Возможность ставить лайки xmrchats",
  },
  price: "Цена",
  duration: "Срок",
  deleteMembershipLevelTitle: "Удалить уровень членства",
  deleteMembershipLevelText:
    "Вы уверены, что хотите удалить этот уровень членства? Текущие патроны сохранят своё членство.",
  createMembershipLevel: "Создать уровень членства",
  createNewMembershipLevel: "Создать новый уровень членства",
  editMembershipLevelTitle: "Редактировать уровень членства",
  editMembershipLevelDes: "Редактировать данные уровня членства",
  maxLevels: "( Не более 5 уровней )",
  membershipLevel: "Уровень членства",
  activeMemberships: "Активные членства",
  expiredMemberships: "Истёкшие членства",
  durationDays: "Срок (дней)",
  deleteMessageTitle: "Удалить сообщение",
  deleteMessageDes: "Вы уверены, что хотите удалить это сообщение?",
  message: "Сообщение",
  sendAt: "Отправить в",
  status: "Статус",
  levels: "Уровни",
  messagesTitle: "Сообщения",
  messagesDes:
    "Патроны, зарегистрировавшиеся через SimpleX, Signal или электронную почту, получат ваше сообщение.",
  leaveEmptyToSendNow: "Оставьте пустым, чтобы отправить сейчас",
  previousMessages: "Предыдущие сообщения",
};
