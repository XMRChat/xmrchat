export default {
  validations: {
    required: "Campo requerido",
    email: "Correo electrónico inválido",
    numberic: "Debe ser un número",
    minLength: "Debe tener al menos {length} caracteres.",
    maxLength: "No debe tener más de {length} caracteres.",
    minValue: "Debe ser al menos {value}.",
    sameAs: "Debe ser igual a {otherName}",
    someFieldsAreIncorrect: "Algunos campos no están llenados correctamente.",
    url: "El enlace es inválido.",
    notUrl: "No debe ser un enlace.",
    streamerSlug:
      "El camino puede contener solo letras minúsculas, números, guiones bajos y guiones.",
    moneroPrimaryAddress:
      "La dirección principal es inválida. Debe comenzar con {characters}.",
  },

  account: "Cuenta",
  logout: "Cerrar sesión",
  login: "Iniciar sesión",
  send: "Enviar",
  loginFailed: "Error de inicio de sesión",
  email: "Correo electrónico",
  search: "Buscar",
  password: "Contraseña",
  confirm: "Confirmar",
  reconnect: "Reconectar",
  confirmPassword: "Confirmar contraseña",
  signupInstead: "Registrarse en su lugar",
  loginInstead: "Iniciar sesión en su lugar",
  signup: "Registrarse",
  signupFailed: "Error en el registro",
  signupSuccessfull: "Registro exitoso",
  noItems: "Sin elementos",
  signupSuccessfullDescription:
    "Por favor, siga el enlace enviado a su correo electrónico para verificar su cuenta.",
  forgetPassword: "¿Olvidó su contraseña?",
  loginDescription:
    "Inicie sesión en su cuenta para acceder a su página de visualización.",
  resetPassword: "Restablecer contraseña",
  enterYourNewPassword: "Ingrese su nueva contraseña",
  passwordResetFailed: "Error al restablecer la contraseña",
  passwordUpdated: "Su contraseña se ha actualizado correctamente.",
  weSentYouAnEmail:
    "Hemos enviado un correo electrónico a {email}, por favor siga el enlace en el correo electrónico para restablecer su contraseña.",
  changeEmail: "Cambiar correo electrónico",
  enterEmailToResetPassword:
    "Ingrese su correo electrónico para restablecer su contraseña.",
  creatorLogin: "Inicio de sesión de creador",
  goToHomePage: "Ir a la página principal",
  searchCreators: {
    title: "Buscar Creadores",
    description: "Busca creadores con páginas públicas en xmrchat.",
  },
  typePageName: "Escribe el nombre de la página...",
  contactUs: "Contáctanos",
  here: "aquí",
  backToHome: "Volver al inicio",
  somethingWentWrong: "¡Algo salió mal!",
  donate: "Donar",
  copyText: "Copiar texto",

  xmrchat: "XMRChat",
  heroDescription:
    "Creadores de contenido, ¡crea tu propia página de propinas por solo 0,01 XMR (${xmrToFiat}) y empieza hoy mismo a recibir superchats en cripto en tu pódcast o programa en directo!",
  findCreators: "Encontrar creadores",
  creatorsStartHere: "Los creadores comienzan aquí",
  fansTippingStats:
    "¡Los fans han enviado {tipsCount} superchats por un total de {totalAmount} Monero ({fiatAmount}) a {pagesCount} creadores de contenido con XMRChat!",

  FAQ: {
    title: "Preguntas frecuentes",
    whyTipWithXMRChat: "¿Por qué dar propinas con XMRChat?",
    howToUseXMRChat: "¿Cómo usar XMRChat?",
    whyUseMonero: "¿Por qué XMRChat usa Monero?",
    whereToGetMonero: "¿Dónde obtener Monero?",
  },

  earnMore: {
    title: "Gane más",
    description:
      "YouTube cobra 30-50% por Superchats. Rumble 20% por Rants. Con XMRChat, recibe el 100% de sus propinas XMR de los fans, directamente a su billetera Monero.",
  },
  censorshipResistant: {
    title: "Resistente a la censura",
    description:
      "Aceptar propinas de Monero le permite tener un ingreso que no está directamente conectado a las grandes tecnológicas y las violaciones de políticas arbitrarias.",
  },
  corruptionResistant: {
    title: "Resistente a la corrupción",
    description:
      "Muchos regímenes confiscan o congelan cuentas bancarias de enemigos políticos. Monero le permite ser su propio banco con control total de sus finanzas.",
  },
  private: {
    title: "Privado",
    description:
      "Los espectadores pueden dar propinas de forma anónima, sin preocuparse de que los empleadores u otros conozcan sus donaciones.",
  },
  quickAndEasy: {
    title: "Rápido y fácil",
    description:
      "Los espectadores no necesitan crear una cuenta, verificar su correo electrónico ni introducir los datos de su tarjeta de crédito. Los fans van a tu página de propinas, escriben su nombre, mensaje, monto, escanean un código QR para pagar y envían su propina en XMR.",
  },
  openSource: {
    title: "Código abierto",
    description:
      "XMRChat es de código abierto. Puede revisar el código en {github}.",
  },

  lowFees: {
    title: "Bajas tarifas",
    description:
      "Las tarifas de transacción de Monero son de unos pocos centavos como máximo.",
  },
  privateMonero: {
    title: "Privado",
    description:
      "Si bien la mayoría de las criptomonedas usan libros de contabilidad abiertos, Monero oculta los datos de las transacciones. El remitente, el receptor y los montos de las transacciones no se revelan al observar la cadena de bloques.",
  },
  accepted: {
    title: "Aceptado",
    description:
      "Evita la molestia de vender tu criptomoneda en un exchange centralizado. Compra bienes y servicios directamente a comerciantes que aceptan Monero en {xmrbazaar}, {monerica}, o a través del servicio de conserjería {shopinbit}.",
  },
  andMore: {
    title: "Y más",
    description: "Obtenga más información sobre Monero en {getmonero}.",
  },
  forContentCreators: {
    title: "Para Creadores de Contenido",
    description: {
      main: `Haz clic en el botón "Los creadores comienzan aquí". Crea una cuenta XMRChat. Crea una Página de Propinas. Haz saber a tu audiencia la URL de tu página de propinas.`,
      tutorialLink:
        "Alex Anarcho tiene un excelente tutorial sobre cómo usar XMRChat en {youtube}.",
      ifStreamyard: "Si usas Streamyard:",
      ifOBS: "Si usas OBS:",
      ifLiveJoiner: "Si utiliza LiveJoiner:",
      streamyard: `Ve al elemento de menú "Editar página de propina". Asegúrate de haber añadido tu nombre de usuario del canal de Twitch. Al iniciar la transmisión en Streamyard, añade Twitch como destino. El bot de XMRChat (xmr-chat en Twitch) enviará el mensaje de propina en Twitch y podrás mostrarlo en tu pantalla desde Streamyard. Revisa la configuración de Automod de Twitch, ya que puede filtrar los superchats deseados. El logo del bot de xmrchat se ve mejor con la opción "Minimal".`,
      obs: `Ve al elemento del menú "OBS". Haz clic en "Copiar enlace de página OBS". Añade una fuente de navegador en OBS y pega el enlace.`,
      liveJoiner:
        "Seleccione XMRChat de la lista de plataformas compatibles e introduzca la ruta o URL de su página de propinas de XMRChat.",
    },
  },
  forFans: {
    title: "Para Fans",
    description:
      "Ve a la URL de la página de propinas de tu creador de contenido. Escribe tu nombre de usuario y mensaje, elige el monto de la propina, luego envía. Aparecerá un diálogo con los detalles de la propina. Tu xmrchat se mostrará en la página del streamer después de enviar la propina.",
  },
  whereToGetMonero: {
    cakeWallet:
      "Compre o intercambie otras criptomonedas por Monero en {cakeWallet}.",
    stealthex:
      "Intercambie otras criptomonedas por Monero (XMR) en {stealthex} y otros en {kycnot}.",
    haveno: "Compre Monero sin KYC en {haveno}.",
    kraken: "Compre Monero con KYC en {kraken}.",
    xmrbazaar: "Venda artículos o servicios por Monero en {xmrbazaar}.",
    gupax: "Mínele con {gupax}.",
    kunoAnneMedia:
      "Cree una recaudación de fondos de Monero en {kunoAnneMedia}.",
    monerica:
      "Acepte Monero en su negocio y aparezca en las páginas {monerica} y {monerodirectory} y en el mapa de listados comerciales en {xmrbazaar} y {bankexit}.",
  },
  advertise: "Anuncia en XMRChat",

  // TIP PAGE
  tipName: "Nombre",
  tipAmount: "Monto",
  tipMessage: "Mensaje",
  tipPrivate: "Privado",
  tipDate: "Fecha",
  tipUpdated: "¡Consejo actualizado!",
  tipPrivateTooltip:
    "El nombre y el mensaje solo serán visibles para el streamer.",
  tipCoin: "Moneda",
  tipCoinPlaceholder: "XMR",
  sendTip: "Enviar propina",
  tipCreationFailed: "Error al crear la propina",
  tipNamePlaceholder: "Ingrese el nombre",
  tipAmountPlaceholder: "Ingrese el monto",
  tipMessagePlaceholder: "Ingrese el mensaje",
  tipPrivatePlaceholder: "Privado",
  tipSwapUnavailable: "El intercambio no está disponible actualmente.",
  tipSwapMinimum: "Mínimo {min} para intercambiar",
  tipMinimum: "Mínimo {min}",
  recentTips: "Propinas recientes",
  tipDisplayValueTooltip: "Mostrar valores de propina en XMR o {fiat}",
  noRecentTips: "¡No hay propinas recientes!",
  pageDeactivatedAlert:
    "Tu página ha sido desactivada y no es visible al público. Por favor, contacta con el soporte para más información.",
  tipPrivateMessage: "Mensaje privado",
  tipWalletWarningTitle: "No dé propina con la billetera del streamer.",
  tipWalletWarningDescription:
    "Evite enviar propinas con la billetera registrada en la página. El cambio devuelto infla la cantidad que vemos recibida.",
  tipWalletMinimum:
    "Envíe un mínimo de {minimumAmount} XMR a la siguiente dirección para que se muestre su xmrchat.",
  partialAmountReceived:
    "{partialAmount} recibido hasta ahora, por favor envíe el resto {remainingAmount}.",
  openInMyWallet: "Abrir en mi billetera",
  cancel: "Cancelar",
  copyAddress: "Copiar dirección",
  waitingForPayment: "Esperando el pago",
  tipSwapFailed:
    "El intercambio ha fallado. Visita el enlace de Trocador a continuación para comprobar el estado y cancelar el intercambio si es necesario.",
  paymentExpired:
    "El pago ha caducado. Si ya has enviado el pago, ponte en contacto con el soporte.",
  sendTestTip: "Enviar propina de prueba",
  swapStatus: "Estado del intercambio: ",
  swapStatusMessage: {
    waiting: "Esperando el pago.",
    confirming: "Esperando la confirmación en la blockchain.",
    sending: "El intercambio se está enviando a XMRChat.",
    failed:
      "El intercambio ha fallado. Ponte en contacto con el soporte de Trocador.",
  },
  paymentReceived: "Pago recibido.",
  exactly: "exactamente",
  swapPaymentSend:
    "Envía {exactly} {amount} a esta dirección para que se muestre tu xmrchat.",
  swapETA: "El tiempo estimado del intercambio es de unos {eta} minutos.",
  trackSwap: "Puedes seguir tu intercambio directamente desde {trocador}.",

  // CONTACT US PAGE
  contactUsDescription: "Contáctanos si tienes preguntas o comentarios.",
  contactUsForm: "Formulario de Contacto",
  contactUsFormDescription: "Contáctanos si tienes preguntas o comentarios.",
  contactUsFormButton: "Contactar",
  emailUsDirectly: "Envíanos un correo directamente",
  followUsOnTwitter: "Síguenos en Twitter",
  twitter: "Twitter",

  // CREATE PAGE
  createPage: "Crear página",
  getStartedCreatingPage: "Empieza creando tu página de streamer",
  home: "Inicio",
  logo: "Logo",
  logoRatio: "Proporción 1:1",
  bannerImage: "Imagen de banner",
  bannerImageBestRatio: "Lo mejor es subirlo en proporción 3:1",
  yourId: "Tu ID",
  pageSlug: "Slug de la página",
  moneroPrmReciveAddress: "Dirección principal para recibir Monero",
  prmMoneroReciveAdressBegin:
    "Las direcciones principales de recepción de Monero comienzan con {characters}.",
  moneroSecretViewKey: "Clave de vista secreta de Monero",
  weNeedSecretViewKey:
    "Necesitamos la clave de vista secreta para ver las transacciones entrantes de los espectadores. {whereToFind}",
  whereToFindViewKey: "¿Dónde encontrar la clave de vista?",
  twitchChannelName: "Nombre del canal de Twitch",
  nameOfYourTwitchChannel:
    "Nombre de tu canal de Twitch. Se usa para mostrar propinas en Stream con el bot de Twitch xmr_chat.",
  optional: "Opcional",
  minTipAmount: "Monto mínimo de propina (XMR)",
  tipPageAmountFormat: "Formato de cantidad en la página de propinas",
  determinesDefaultValue:
    "Determina el valor predeterminado seleccionado para el formato de cantidad en tu página de propinas.",
  messageAmountFormat: "Formato de cantidad del mensaje",
  determinesAmountInObsAndTwitch:
    "Determina el formato de cantidad mostrado en OBS y Twitch.",
  publicPage: "Página pública (se muestra en la búsqueda de creadores).",
  continue: "Continuar",
  clickToUpload: "Haz clic para subir",
  pageCreatedSuccessfully: "¡Página creada con éxito!",
  slugReservedUntil: "Tu slug está reservado hasta ",
  note: "Nota",
  pageUpdated: "¡Página actualizada!",
  loading: "Cargando",
  available: "Disponible",
  unavailable: "No disponible",
  fiatUnit: "Unidad de moneda",
  tipExpiration: "Caducidad de la propina",
  tipExpirationHelp:
    "Las propinas se eliminarán automáticamente después del tiempo especificado.",
  tipExpirationWarning:
    "Al cambiar la caducidad, se eliminarán todos los xmrchats anteriores a la duración seleccionada.",
  never: "Nunca",
  xDays: "{count} Día | {count} Días",
  xMonths: "{count} Mes | {count} Meses",
  fiatUnitHelp:
    "Unidad de moneda usada para mostrar propinas cuando el modo de visualización de propinas es en moneda.",
  paymentIsExpired:
    "El pago ha expirado. Si ya realizaste el pago, por favor contacta al soporte.",
  pageReservationExpired: "La reserva de la página ha expirado.",
  paymentCheckingDis: "La verificación de pago se ha desconectado.",
  ifPaymentMade: "Si el pago ya se realizó, aparecerá en la lista de propinas.",
  bioHelp:
    "Se mostrará en la página de propinas y en los resultados de búsqueda.",

  // STREAMER MENU
  menu: "Menú",
  myXmrchats: "Mis xmrchats",
  editTipPage: "Editar Página de Propinas",
  accounts: "Cuentas",
  tipPage: "Página de Propinas",
  contentLinks: "Enlaces de Contenido",
  obs: "OBS",
  show: "Mostrar",
  hide: "Ocultar",
  youDontHavePage: "No tienes una página aún",
  getStartedByCreatingPage: "Comienza creando una página para ti mismo",
  createNewPage: "Crear Nueva Página",

  // ACCOUNT PAGE
  changePassword: "Cambiar Contraseña",
  updateYourLoginPassword: "Actualizar su contraseña de inicio de sesión",
  currentPassword: "Contraseña actual",
  newPassword: "Nueva contraseña",
  repeatNewPassword: "Repetir nueva contraseña",
  contactSupportForEmailChange:
    "Contacta al soporte para cambiar tu dirección de correo electrónico.",

  // EDIT PAGE
  editPage: "Editar Página",
  customizeYourTipPage: "Personalice su página de propinas.",
  errorCreatingUpdatingPage: "Error al crear/actualizar la página",
  tipAmountSuggestions: "Sugerencias de Monto de Propina",
  pageWillBeAvailableAt: "Su página estará disponible en {url}",
  noSuggestedAmountsAdded:
    "No hay montos sugeridos agregados, haga clic en el botón de abajo para agregar nuevos niveles.",
  addTier: "Agregar Nivel",
  remove: "Eliminar",
  name: "Nombre",
  amountUSD: "Monto (USD)",
  amountFiat: "Monto ( {fiat} )",

  // CONTENT LINKS
  brandName: "Nombre de la Marca",
  brandNameHelp: "Nombre de la marca/contenido. Puede ser diferente del slug.",
  searchTerms: "Términos de Búsqueda",
  searchTermsHelp:
    "La búsqueda de creadores devolverá resultados basados en el slug de la página, nombre y palabras clave en esta lista.",
  contentLinksDescription:
    "Nombre, Términos de Búsqueda y Enlaces de Contenido",
  contentLinksSecondDescription:
    "Enlaces a sus páginas sociales o sitios web. Para restablecer un valor, deje el campo vacío.",
  saveChanges: "Guardar Cambios",
  notUrlWithMessage: "Solo ingrese el nombre, no el enlace completo.",
  changesAreSaved: "Los cambios se guardaron.",
  errorSavingChanges: "Error al guardar los cambios.",
  xUsername: "{platform} nombre de usuario",
  websiteLink: "Enlace del sitio web",
  youtubeChannel: "Canal de Youtube",
  podcastRssLink: "Enlace RSS del Podcast",
  nostrPubKey: "Clave Pública de Nostr",
  rumbleLiveStreamApi: "API de transmisiones en vivo de Rumble",
  rumbleLiveStreamApiHelp:
    "API de transmisiones en vivo de Rumble de {guide}. XMRChat utiliza esta URL para obtener las transmisiones en vivo actuales de tu canal.",
  thisGuide: "esta guía",

  // OBS
  obsDescription: "Widget y configuración de OBS.",
  settingsAreUpdated: "La configuración se actualizó.",
  errorUpdatingSettings: "Error al actualizar la configuración",
  toUseXMRchatsOnOBS:
    "Para usar XMRChat en OBS, copie el enlace a la página de OBS y agréguelo en 'Navegador' de Fuentes de OBS.",
  copyOBSLink: "Copiar Enlace de Página OBS",
  obsPageSettings: "Configuración de Página OBS",
  preventMessagesFromFading: "Evitar que los mensajes se desvanezcan",
  preventMessagesFromFadingDescription:
    "Cuando está activo, mantiene los últimos consejos en la pantalla, de lo contrario, cada mensaje se muestra durante 60 segundos.",
  playSound: "Reproducir Sonido",
  playSoundDescription:
    "Reproduce un sonido en la página de OBS cuando aparece un nuevo consejo.",
  playSoundDescriptionLocal:
    "Si está probando esta funcionalidad localmente en su navegador, después de abrir la pestaña obs, asegúrese de hacer clic en algún lugar de la página. De lo contrario, el navegador no reproducirá el sonido debido a la falta de interacciones con la pestaña abierta.",
  autoShowTips: "Mostrar consejos automáticamente",
  autoShowTipsDescription:
    "Si está activo, los consejos se mostrarán automáticamente en la página de OBS durante 60 segundos.",

  // INTEGRATIONS PAGE
  integrations: "Integraciones",
  integrationsTitle: "Integraciones",
  integrationsDes: "Administra tus integraciones",
  notConnected: "No conectado.",
  waitingForVerification: "Esperando verificación.",
  connected: "Conectado.",
  connect: "Conectar",
  disconnect: "Desconectar",
  simplexDescription: "El primer mensajero sin ID de usuario.",
  simplexIntegration: "Integración con SimpleX",
  enterYourSimplexLink:
    "Introduce tu enlace de conexión de SimpleX y haz clic en conectar. La cuenta de XMRChat enviará una solicitud de conexión a tu cuenta de SimpleX. Después de aceptar la solicitud, recibirás un código. Introduce el código para completar la conexión.",
  simplexIsConnectedTo: 'SimpleX está conectado a la cuenta "{name}".',
  acceptRequestInSimplex:
    "Acepta la solicitud de conexión en la app de SimpleX e introduce el código que recibas.",
  confirmCode: "Confirmar código",
  success: "Éxito",
  openSimplexAndAccept:
    "Abre la app de SimpleX en tu dispositivo y acepta la conexión desde la cuenta de XMRChat.",
  error: "Error",
  simplexIsConnected: "SimpleX está conectado.",
  simplexDisconnected: "SimpleX desconectado.",
  simplexLink: "Enlace de SimpleX",
  signalDescription:
    "Di 'hola' a una experiencia de mensajería diferente. Un enfoque inesperado en la privacidad, combinado con todas las funciones que esperas.",
  signalIsConnected: "Signal está conectado.",
  signalIsDisconnected: "Signal está desconectado.",
  signalIntegration: "Integración con Signal",
  signalIsConnectedTo: "Signal está conectado a la cuenta {number}.",
  enterCodeinSignalApp: "Introduce el código enviado a tu app de Signal.",
  enterSignalNumOrId:
    "Introduce tu número de teléfono o ID de Signal. Enviaremos un código a ese número para verificarlo.",
  signalPhoneNumOrId: "Número de teléfono o ID de Signal",
  sendCode: "Enviar código",
  code: "Código",

  // NOTIFICATIONS-PREFERENCES PAGE
  notifications: "Notificaciones",
  manageYourNotifs: "Administra tus notificaciones",
  comingSoon: "Próximamente",
  featureAvailableSoon: "Esta función estará disponible pronto.",
  minNotifsThreshold: "Límite mínimo de notificación",
  minNotifsThresholdHelp:
    "La cantidad mínima de propina en XMR que activará una notificación.",
  connectInIntegrations: "Conéctate en {integrations} para activar.",
  dailySummaryTimeHelp:
    "Hora en la que se enviarán las notificaciones del resumen diario.",
  notifsPreferencesSaved: "Preferencias de notificación guardadas.",
  newTip: "Nueva propina",
  receiveNotifsWhenTipReceived:
    "Recibir notificaciones cuando se reciba una nueva propina",
  dailySummary: "Resumen diario",
  receiveDailySummary: "Recibir un resumen diario de tus propinas",
  receiveNotifsViaEmail: "Recibir notificaciones por correo electrónico",
  receiveNotifsViaSimplex: "Recibir notificaciones por SimpleX",
  receiveNotifsViaSignal: "Recibir notificaciones por Signal",

  // HEAD
  head: {
    description:
      "Espectadores, envíen mensajes y propinas con facilidad y privacidad. Streamers, conserven sus propinas en lugar de perder el 30-50% a favor de las grandes tecnológicas.",
    title: "Mensajea y da propina con Monero",
    XMRChatTip: "XMRChat - Da propina a {path} con Monero",
    tip: "Dar propina a {path}",
  },
  moneroSuperchats: "Superchats Monero : XMRChat",
  emailVerification: "Verificación de correo electrónico",
  forgotPassword: "¿Olvidaste tu contraseña?",
  signUp: "Registrarse",

  // LIVE STREAMS
  liveNow: "En directo ahora",
  noStreamersLive: "No hay streamers en directo ahora mismo.",
  liveOn: "En directo en",

  // COHOSTS
  cohost: "Cohost",
  cohostPage: "Página de cohost",
  cohostDes: "Gestionar {path} xmrchats",
  inviteCohosts: "Invitar cohosts",
  noCohosts: "Aún no tienes cohosts",
  cohostsCanHelpYou:
    "Los cohosts son usuarios que pueden ayudarte a gestionar tus xmrchats.",
  youCanInviteCohosts: "Puedes invitar cohosts usando el botón de abajo.",
  removeYourselfFromCohost:
    "¿Seguro que quieres eliminarte como cohost de la página? Necesitarás ser invitado nuevamente para ser cohost otra vez.",
  youRemovedFromCohost: "Has sido eliminado como cohost de la página.",
  removeFromCohost: "Eliminar de cohost",
  removeCohost: "Eliminar cohost",
  removeThisCohost: "¿Seguro que quieres eliminar este cohost?",
  cohostRemoved: "Cohost eliminado",
  invitationCancelled: "Invitación cancelada",
  expired: "Expirado",
  expires: "expira",
  pending: "pendiente",

  // TIP TIERS
  tipTiers: "Niveles de propina",
  minAmount: "Monto mínimo:",
  close: "Cerrar",
  minXMR: "Mín. (XMR)",
  color: "Color",
  sound: "Sonido",
  wantToDeleteTier: "¿Seguro que quieres eliminar este nivel?",
  deleteTier: "Eliminar nivel",
  tierDeleted: "Nivel eliminado",
  createTier: "Crear nivel",
  createNewTier: "Crear nuevo nivel",
  edit: "Editar",
  delete: "Eliminar",
  pageTierUpdated: "Nivel actualizado.",
  pageTierCreated: "Nivel creado.",
  minAmountXMR: "Monto mínimo (XMR)",
  description: "Descripción",
  soundOBS: "Sonido (OBS)",
  uploaded: "Subido:",
  clear: "Limpiar",
  save: "Guardar",
  editTier: "Editar nivel",
  editTierDetails: "Editar detalles del nivel",
  manageYourTipTiers: "Gestiona tus niveles de propinas",

  // TIP LIST
  tipList: {
    reply: "Respuesta:",
    replyToTip: "Responder a la propina:",
    private: "Privado:",
    obs: "OBS:",
    message: "Mensaje:",
  },
  reply: "Responder",
  replyColors: "Colores de la respuesta",
  backgroundColor: "Color de fondo",
  textColor: "Color del texto",
  repliedMessagePreview: "Vista previa del mensaje respondido",
  action: "Acción",
  premium: "Premium",

  // TIP GOAL
  tipGoalUpdated: "Objetivo de propina actualizado",
  tipGoalCreated: "Objetivo de propina creado",
  amountXMR: "Cantidad ( XMR )",
  start: "Inicio",
  end: "Fin",
  isActive: "Está activo",
  isActiveHelp:
    "Un objetivo de propina desactivado no se mostrará en tu página de propinas.",
  timeIsEnded: "El tiempo ha terminado",

  // SUPER DM
  amount: "Cantidad",
  superDMAlertTitle: "No se pudo iniciar SuperDM",
  startSuperDM: "Iniciar SuperDM",
  openSuperDM: "Abrir SuperDM",
  endSuperDM: "Finalizar SuperDM",
  endedAt: "Finalizado a las",
  endSuperDMText:
    "Ya no se pueden enviar mensajes en este SuperDM una vez finalizado.",
  saveSuperDMIdAndKeyTitle:
    "Guardar el ID y el código de recuperación de SuperDM",
  saveSuperDMIdAndKeyDes:
    "Guarda el ID de SuperDM y la clave de recuperación. Las claves no se pueden reutilizar. No podrás recuperar/descifrar los mensajes sin ellas. XMRChat no almacenará tus claves de recuperación.",
  savedIdAndRecoveryCode: "He guardado el ID y la clave de recuperación",
  superDMKeysRecoveryTitle:
    "Las claves de recuperación no están guardadas en este navegador. Introduce la frase mnemónica de este SuperDM para recuperar los mensajes.",
  superDMId: "ID de SuperDM: ",
  mnemonicPhrase: "Frase mnemónica",
  enterYourMnemonicPhrase: "Introduce tu frase mnemónica",
  recover: "Recuperar",
  encryptionKeys: "Claves de cifrado",
  backupRecoveryCode: "Haz una copia de seguridad de tu código de recuperación",
  backupRecoveryCodeDes:
    "XMRChat solo almacena tu clave pública. Tu código de recuperación permanece en tu dispositivo.",
  recoveryCode: "Código de recuperación",
  recoveryCodeDes:
    "Introduce tu código de recuperación o genera nuevas claves. No podrás descifrar tus mensajes anteriores después de generar nuevas claves.",
  generateNew: "Generar nuevas",
  pleaseSaveYourRecoveryCode:
    "Guarda tu código de recuperación. Lo necesitarás para acceder a tus mensajes cifrados. Si borras la caché o utilizas otro dispositivo, tendrás que introducir el código de recuperación.",
  ISavedRecoveryCode: "He guardado el código de recuperación",
  generateNewKeys: "Generar nuevas claves",
  generateNewKeysDes:
    "Si generas nuevas claves, no podrás descifrar tus mensajes anteriores. Los mensajes nuevos se cifrarán con las nuevas claves.",
  ifForgotRecoveryCode:
    "Si olvidaste tu código de recuperación o es la primera vez que usas SuperDM, puedes generar nuevas claves de cifrado.",
  clickGenerateKeys:
    "Haz clic en «Generar claves» para configurar el cifrado de SuperDM.",
  beReadyToSaveRecoveryCode:
    "Prepárate para guardar tu código de recuperación.",
  generateKeys: "Generar claves",
  superDMIsEnded: "SuperDM ha finalizado.",
  superDMIsEndedAt: "SuperDM finalizó a las {date}.",
  sendAMessage: "Enviar un mensaje...",
  superDMNotConfiguredTitle: "Los SuperDM no están configurados.",
  superDMNotConfiguredDes:
    "Activar los SuperDM permitirá que tus fans te paguen la cantidad que elijan para iniciar una conversación privada contigo. Es un chat cifrado de extremo a extremo entre tú y el fan; nadie más puede ver estos mensajes (¡ni siquiera nosotros!). Las notificaciones deben estar activadas para esta función para que recibas una notificación cuando llegue un SuperDM. Responde rápidamente a tus fans.",
  configureSuperDMs: "Configurar SuperDM",
  configureNotifications: "Configurar notificaciones",
  showKeys: "Mostrar claves",
  continueSuperDM: "Continuar SuperDM",
  savedKeys: "Claves guardadas",
  useSavedKeys:
    "Puedes utilizar las claves guardadas para continuar los mensajes de SuperDM.",
  use: "Usar",
  enterSuperDMIdAndRecoveryCode:
    "Introduce el ID de SuperDM y el código de recuperación.",
  minSuperDMAmount: "Cantidad mínima de SuperDM ( XMR )",
  minSuperDMAmountHelp:
    "Cantidad mínima que un fan debe enviarte para iniciar un SuperDM.",
  showRecoveryCode: "Mostrar código de recuperación",
  superDMRecoveryCodesTitle: "Códigos de recuperación de SuperDM",
  superDMRecoveryCodesDes:
    "Los códigos de recuperación no se guardan en el servidor. Guarda tu código de recuperación. Necesitarás el código de recuperación y el ID de SuperDM para acceder a tus mensajes cifrados. Si borras la caché o utilizas otro dispositivo, tendrás que introducir el código de recuperación.",

  //  GUIDES
  walletGuides: "GUÍAS DE CARTERA",
  howToFindPrimaryAddress:
    "Cómo encontrar la dirección principal y la clave de vista privada (también conocida como clave de vista secreta):",
  toGetYourPrimaryAddress: "Para obtener tu dirección principal:",
  toGetYourViewKey: "Para obtener tu clave de vista",
  cakeWallet: {
    title: "Cake Wallet:",
    primaryAddress1: '1. Haz clic en "Recibir"',
    primaryAddress2: "2. Copia la dirección que comienza con 4",
    viewKey1: "1. Haz clic en Configuración",
    viewKey2: '2. Copia la "Clave de vista (privada)"',
    securityAndBackup: "Seguridad y copia de seguridad",
    showSeed: "Mostrar semilla/claves",
  },
  GUIWallet: {
    title: "GUI Wallet:",
    guide1: "1. Haz clic en Configuración",
    guide2: '2. Copia la "Dirección principal" y la "Clave de vista secreta"',
    seedsAndKeys: "Semillas y claves",
  },
  featherWallet: {
    title: "Feather Wallet:",
    guide1: "1. Haz clic en Cartera",
    guide2: '2. Copia la "Dirección principal" y la "Clave de vista secreta"',
    keys: "Claves",
  },
  monerujoWallet: {
    title: "Monerujo Wallet:",
    guide1: "1. Haz clic en Cartera",
    clickOnTheMenu: "Haz clic en el menú",
    selectShowSecrets: 'Selecciona "¡Mostrar secretos!"',
    guide2: '2. Copia la "Dirección pública"',
    guide3: '3. Expande "Información detallada"',
    copyViewKey: 'Copia la "Clave de vista"',
  },

  // PATRON
  patronLoginTitle: "Inicio de sesión de mecenas",
  patronLoginDes:
    "Inicia sesión con la frase de recuperación que guardaste al convertirte en mecenas.",
  recoveryKey: "Clave de recuperación",
  savedRecoveryKey: "Clave de recuperación guardada",
  recoverySavedBrowser: "Clave de recuperación guardada en este navegador.",
  noSavedKeyBrowser: "No hay ninguna clave guardada en este navegador.",
  recoveryPhrase: "Frase de recuperación",
  patronAccountTitle: "Cuenta de mecenas",
  patronAccountDes:
    "Consulta tus membresías en distintas páginas y tu información de contacto.",
  memberships: "Membresías",
  joinedPagesAsPatron: "Todas las páginas a las que te has unido como mecenas.",
  patronNameMember: "Nombre de mecenas: {memberName}",
  renewMembership: "Renovar membresía",
  contacts: "Contactos",
  receivePatronRenewalReminder:
    "Recibir un recordatorio de renovación 24 horas antes del vencimiento.",
  emailOptional: "Correo electrónico (opcional)",
  signalOptional: "Signal (opcional)",
  updateContacts: "Actualizar contactos",
  myPatronAccount: "Mi cuenta de mecenas",
  extendOrUpdatePatron:
    "¡Gracias por ser mecenas de {pageName}! Puedes ampliar tu membresía o actualizar tu nombre de mecenas a continuación.",
  chooseMembershipLevelAndPatron:
    "¡Hazte mecenas de {pageName}! Elige un nivel de membresía y tu nombre de mecenas. Como mecenas disfrutarás de:",
  beingPatronEnjoyList: {
    item1:
      "Nombre único: mientras tu membresía esté activa, solo tú podrás enviar xmrchats con el nombre que elegiste",
    item2: "Los xmrchats de los mecenas se marcan con un icono de estrella",
    item3: "Posibilidad de dar Me gusta a los xmrchats",
  },
  loggedInAsPatron: "Sesión iniciada como mecenas",
  membershipOnThisPage: "Tu membresía en esta página",
  membershipLevels: "Niveles de membresía",
  patronName: "Nombre de mecenas",
  patronNameHelp:
    "Solo letras, números y espacios. Este nombre queda reservado para ti mientras tu membresía esté activa y durante 30 días después de que venza.",
  receiveRenewalBeforeExpiration:
    "Recibir un recordatorio de renovación 24 horas antes del vencimiento.",
  failedToStartMembership: "No se pudo iniciar la membresía",
  becomePatron: "Hazte mecenas",
  patronLogin: "Inicio de sesión de mecenas",
  failedToUpdateName: "No se pudo actualizar el nombre",
  updateName: "Actualizar nombre",
  activeMembers: "Miembros activos",
  showRecoveryKey: "Mostrar clave de recuperación",
  savePatronRecoveryKeyTitle: "Guarda tu clave de recuperación de mecenas",
  savePatronRecoveryKeyDes:
    "Guarda esta clave de recuperación. La necesitarás para renovar tu membresía o gestionar tu cuenta de mecenas. XMRChat no almacena tu clave de recuperación.",
  ISavedRecoveryKey: "He guardado la clave de recuperación",
  membershipPayment: "Membresía:",
  namePayment: "Nombre:",
  streamerPatronsTitle: "Mecenas",
  streamerPatronsDes:
    "Los mecenas son tus seguidores que pagan una membresía. Puedes animar a tus fans a convertirse en miembros reconociendo a los mecenas durante tus programas. Los mecenas también tienen estas ventajas:",
  patronPerksList: {
    item1:
      "Nombre único: los nombres elegidos por los mecenas solo pueden usarlos ellos; al resto se le impide usar los nombres de miembros activos",
    item2: "Los xmrchats de los mecenas se marcan con un icono de estrella",
    item3: "Posibilidad de dar Me gusta a los xmrchats",
  },
  price: "Precio",
  duration: "Duración",
  deleteMembershipLevelTitle: "Eliminar nivel de membresía",
  deleteMembershipLevelText:
    "¿Seguro que quieres eliminar este nivel de membresía? Los mecenas actuales conservarán su membresía.",
  createMembershipLevel: "Crear nivel de membresía",
  createNewMembershipLevel: "Crear un nuevo nivel de membresía",
  editMembershipLevelTitle: "Editar nivel de membresía",
  editMembershipLevelDes: "Edita los detalles del nivel de membresía",
  maxLevels: "( Máximo 5 niveles )",
  membershipLevel: "Nivel de membresía",
  activeMemberships: "Membresías activas",
  expiredMemberships: "Membresías vencidas",
  durationDays: "Duración (días)",
  deleteMessageTitle: "Eliminar mensaje",
  deleteMessageDes: "¿Seguro que quieres eliminar este mensaje?",
  message: "Mensaje",
  sendAt: "Enviar el",
  status: "Estado",
  levels: "Niveles",
  messagesTitle: "Mensajes",
  messagesDes:
    "Los mecenas que se registraron con SimpleX, Signal o correo electrónico recibirán tu mensaje.",
  leaveEmptyToSendNow: "Déjalo vacío para enviar ahora",
  previousMessages: "Mensajes anteriores",
};
