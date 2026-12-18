export default {
  validations: {
    required: "Dis field na must",
    email: "Email no correct",
    numberic: "Suppose be number",
    minLength: "E suppose get {length} character at least.",
    maxLength: "E no suppose pass {length} character.",
    minValue: "E suppose be {value} at least.",
    sameAs: "E suppose be di same as {otherName}",
    someFieldsAreIncorrect: "Some field dem, no correct.",
    url: "Di link no correct.",
    notUrl: "E no suppose be link.",
    streamerSlug:
      "Na only lowercase letters, numbers, underscores and hyphens di path fi contain.",
    moneroPrimaryAddress:
      "The primary address no correct. E suppose start with {characters}.",
  },

  account: "Account",
  logout: "Log out",
  login: "Log in",
  send: "Send",
  email: "Email",
  search: "Search",
  password: "Password",
  confirm: "Confirm am",
  reconnect: "Try connect again",
  confirmPassword: "Confirm Password",
  signupInstead: "Do Signup instead",
  signupFailed: "Signup fail",
  signupSuccessfull: "Signup work",
  noItems: "No item dey",
  signupSuccessfullDescription:
    "Abeg check di link wey we send go your email to verify your account.",
  loginInstead: "Login instead",
  loginFailed: "Login no work",
  signup: "Signup",
  forgetPassword: "You forget your Password?",
  loginDescription: "Log into your account so you fi see your display page.",
  resetPassword: "Reset Password",
  enterYourNewPassword: "Enter your new password",
  passwordResetFailed: "Password Reset Fail",
  passwordUpdated: "Your password don updated successfully.",
  weSentYouAnEmail:
    "We don send you email {email}, please follow the link wey dey the email to reset your password.",
  changeEmail: "Change Email",
  enterEmailToResetPassword: "Enter your email so you fi reset your password.",
  creatorLogin: "Creator Login",
  goToHomePage: "Go To Home Page",
  searchCreators: {
    title: "Search Creators",
    description: "Find creators wey get xmrchat public page.",
  },
  typePageName: "Type page name...",
  contactUs: "Contact Us",
  here: "here",
  backToHome: "Go back to home",
  somethingWentWrong: "Wetin wey no correct happen!",
  donate: "Donate",
  copyText: "Copy Text",

  xmrchat: "XMRChat",
  heroDescription:
    "Content creators, make una own tip page for only 0.01 XMR (${xmrToFiat}), and start to dey collect crypto superchats for una podcast abi live show today!",
  findCreators: "Find Creators",
  creatorsStartHere: "Creators go start here",
  fansTippingStats:
    "Fans don send {tipsCount} superchats wey total {totalAmount} Monero ({fiatAmount}) to {pagesCount} content creators with XMRChat!",

  FAQ: {
    title: "FAQ",
    whyTipWithXMRChat: "Wetin make I use XMRChat tip?",
    howToUseXMRChat: "How to use XMRChat?",
    whyUseMonero: "Why XMRChat dey use Monero?",
    whereToGetMonero: "Where I fi get Monero?",
  },

  earnMore: {
    title: "Make More Money",
    description:
      "YouTube dey collect 30-50% for Superchats. Rumble dey take 20% for Rants. But XMRChat go give you 100% of wetin your fans tip straight for your Monero wallet.",
  },
  censorshipResistant: {
    title: "No Censorship Wahala",
    description:
      "If you dey collect Monero tip, e mean say your money no go depend on big tech policy or their wahala.",
  },
  corruptionResistant: {
    title: "No Corruption Palava",
    description:
      "Plenty government dey seize people money. With Monero, na you dey control your own money.",
  },
  private: {
    title: "Private",
    description:
      "People fi send tip and nobody go sabi. Even your work people no go know.",
  },
  quickAndEasy: {
    title: "Fast and Easy",
    description:
      "Viewers no need to create account, verify dia email, or enter credit card info. Fans go go your tip page, type dia name, message, amount, scan QR code to pay, and send dia XMR tip.",
  },
  openSource: {
    title: "Open Source",
    description:
      "XMRChat na open source. You fit check di source code for {github}.",
  },

  lowFees: {
    title: "Small Charges",
    description: "Monero transaction fee na just shikini money.",
  },
  privateMonero: {
    title: "Private",
    description:
      "Most crypto dey show everything for blockchain, but Monero dey hide everything. Nobody go sabi sender, receiver or amount.",
  },
  accepted: {
    title: "E Dey Accepted",
    description:
      "Avoid the wahala of selling your crypto for centralized exchange. Buy goods and services straight from merchants wey dey accept Monero for {xmrbazaar}, {monerica}, or through concierge service {shopinbit}.",
  },
  andMore: {
    title: "And more",
    description: "You fi learn more about Monero for {getmonero}.",
  },

  whereToGetMonero: {
    cakeWallet: "Buy or change crypto for Monero inside {cakeWallet}.",
    stealthex:
      "Change your crypto go Monero (XMR) for {stealthex} and other places like {kycnot}.",
    haveno: "Buy Monero without KYC for {haveno}.",
    kraken: "Buy Monero with KYC for {kraken}.",
    xmrbazaar: "Sell things or service collect Monero for {xmrbazaar}.",
    gupax: "Mine Monero with {gupax}.",
    kunoAnneMedia: "Create Monero fundraiser for {kunoAnneMedia}.",
    monerica:
      "Collect Monero for your business and get listed for {monerica}, {monerodirectory}, and business map for {xmrbazaar} and {bankexit}.",
  },
  forContentCreators: {
    title: "For Content Creators",
    description: {
      main: `Click di "Creators Start Here" button. Create XMRChat account. Create Tip Page. Make your audience know di URL of your tip page.`,
      tutorialLink:
        "Alex Anarcho get one great tutorial on how to use XMRChat on {youtube}.",
      ifStreamyard: "If you dey use Streamyard:",
      ifOBS: "If you dey use OBS:",
      ifLiveJoiner: "If you dey use LiveJoiner:",
      streamyard: `Go to "Edit tip page" menu item. Make sure say you don add your twitch channel username. When you dey start the stream for Streamyard, add Twitch as destination. XMRChat bot ( xmr-chat on twitch ) go send the tip message for Twitch and you fit show am for your screen from Streamyard. Check Twitch Automod settings because e fit filter out the superchats wey you want. The xmrchat bot logo wey dey show go look sharp well-well with "Minimal" setting.`,
      obs: `Go to "OBS" menu. Click on "Copy OBS Page Link". Add browser source for OBS and paste di link.`,
      liveJoiner:
        "Choose XMRChat from di list of supported platforms, den enter di path or URL for your XMRChat tip page.",
    },
  },
  forFans: {
    title: "For Fans",
    description:
      "Go to di URL of your content creator tip page. Type your name and message, choose tip amount, then send. One small box go show with di tip details. Your xmrchat go show for di streamer page after you don send di tip.",
  },
  advertise: "Advertise for XMRChat",

  // TIP PAGE
  tipName: "Name",
  tipAmount: "Amount",
  tipMessage: "Message",
  tipPrivate: "Private",
  tipDate: "Date",
  tipUpdated: "Tip don update!",
  tipPrivateTooltip: "Only the streamer go fit see your name and message.",
  tipCoin: "Coin",
  tipCoinPlaceholder: "XMR",
  sendTip: "Send Tip",
  tipCreationFailed: "Tip no work",
  tipNamePlaceholder: "Enter name",
  tipAmountPlaceholder: "Enter amount",
  tipMessagePlaceholder: "Enter message",
  tipPrivatePlaceholder: "Private",
  tipSwapUnavailable: "Swap no dey work for now.",
  tipSwapMinimum: "You must swap at least {min}",
  tipMinimum: "Minimum {min}",
  recentTips: "Recent Tips",
  tipDisplayValueTooltip: "Show tip as XMR or {fiat}",
  noRecentTips: "No recent tips!",
  pageDeactivatedAlert:
    "Your page don dey deactivated and e no dey show to di public. Abeg talk to support if you wan know more.",
  tipPrivateMessage: "Private message",
  tipWalletWarningTitle: "No use streamer wallet tip.",
  tipWalletWarningDescription:
    "No use wallet wey you register for dis page send tip. E go make the amount wey we see plenty.",
  tipWalletMinimum:
    "Send at least {minimumAmount} XMR go dis address make your xmrchat for show.",
  partialAmountReceived:
    "{partialAmount} don receive so far, abeg send di remaining {remainingAmount}.",
  openInMyWallet: "Open am for My Wallet",
  cancel: "Cancel",
  copyAddress: "Copy Address",
  waitingForPayment: "We dey wait for payment",
  tipSwapFailed:
    "The swap no work. Abeg, visit the Trocador link below to check the status and cancel the swap if e necessary.",
  paymentExpired:
    "The payment don expire. If you don already send your payment, abeg contact support.",
  sendTestTip: "Send Test Tip",
  swapStatus: "Swap Status: ",
  swapStatusMessage: {
    waiting: "We dey wait for payment.",
    confirming: "We dey wait for blockchain confirmation.",
    sending: "We dey send the swap to XMRChat.",
    failed: "The swap no work, abeg contact Trocador support.",
  },
  paymentReceived: "Payment don enter.",
  exactly: "exactly",
  swapPaymentSend:
    "Abeg send {exactly} {amount} to this address make your xmrchat show.",
  swapETA: "The swap fit take about {eta} minutes.",
  trackSwap: "You fit track your swap directly from {trocador}.",

  // CONTACT US PAGE
  contactUsDescription: "Reach us if you get question or feedback.",
  contactUsForm: "Contact Us Form",
  contactUsFormDescription: "Reach us if you get question or feedback.",
  contactUsFormButton: "Contact Us",
  emailUsDirectly: "Send email to us directly",
  followUsOnTwitter: "Follow us for Twitter",
  twitter: "Twitter",

  // CREATE PAGE
  createPage: "Create Page",
  getStartedCreatingPage: "Make you start by creating your streamer page",
  home: "Home",
  logo: "Logo",
  logoRatio: "1:1 ratio",
  bannerImage: "Banner Image",
  bannerImageBestRatio: "E better make you upload am in 3:1",
  yourId: "Your ID",
  pageSlug: "Page Slug",
  moneroPrmReciveAddress: "Monero main address wey go receive money",
  prmMoneroReciveAdressBegin:
    "Primary Monero receive addresses dey begin with {characters}.",
  moneroSecretViewKey: "Monero secret view key",
  weNeedSecretViewKey:
    "We need dis secret view key so you fi see money wey people dey send. {whereToFind}",
  whereToFindViewKey: "Where you fi find di view key?",
  twitchChannelName: "Twitch channel name",
  nameOfYourTwitchChannel:
    "Di name wey dey your Twitch channel. We go use am show tips with xmr_chat Twitch bot.",
  optional: "Optional",
  minTipAmount: "Smallest tip amount (XMR)",
  tipPageAmountFormat: "How di money go show for tip page",
  determinesDefaultValue:
    "E go choose di normal money format wey go show for your tip page.",
  messageAmountFormat: "How di money go show for message",
  determinesAmountInObsAndTwitch:
    "E go decide how di money go show for OBS and Twitch.",
  publicPage: "Public Page (e go show for creator search page).",
  continue: "Continue",
  clickToUpload: "Click make you upload",
  pageCreatedSuccessfully: "Di page don create well!",
  slugReservedUntil: "Your slug go dey reserved until ",
  note: "Note",
  streamerSlugHelp:
    "Lowercase letters, numbers, underscores and hyphens na wetin this path fi contain.",
  moneroPrimaryAddressHelp:
    "The primary address no correct. E must begin with the number 4.",
  never: "Neva",
  tipExpiration: "Tip don expire time",
  tipExpirationHelp:
    "Tip go comot by itself after di time wey you set don reach.",
  tipExpirationWarning:
    "If you change di expire time, e go delete all xmrchats wey don old pass di time wey you choose.",
  xDays: "{count} Day | {count} Days",
  xMonths: "{count} Month | {count} Months",
  paymentIsExpired:
    "Payment don expire. If you don already pay, abeg contact support.",
  pageReservationExpired: "Di page wey you hold don expire.",
  paymentCheckingDis: "Di payment checking don cut off.",
  ifPaymentMade: "If you don pay, e go show for di tip list.",
  bioHelp: "E go show for tip page and for search results.",

  // STREAMER MENU
  menu: "Menu",
  myXmrchats: "My xmrchats",
  editTipPage: "Edit Tip Page",
  accounts: "Accounts",
  tipPage: "Tip Page",
  contentLinks: "Content Links",
  obs: "OBS",
  show: "Show",
  hide: "Hide",
  youDontHavePage: "You never get page yet",
  getStartedByCreatingPage: "You fi start by creating new page yourself",
  createNewPage: "Create New Page",

  // ACCOUNT PAGE
  changePassword: "Change Password",
  updateYourLoginPassword: "Update your login password",
  currentPassword: "Current password",
  newPassword: "New password",
  repeatNewPassword: "Repeat new password",
  contactSupportForEmailChange: "Contact if you wan change email address.",

  // EDIT PAGE
  editPage: "Edit Page",
  customizeYourTipPage: "Customize your tip page.",
  errorCreatingUpdatingPage: "Error dey wen creating/updating page",
  tipAmountSuggestions: "Tip Amount Suggestions",
  pageWillBeAvailableAt: "Your page go dey available for {url}",
  noSuggestedAmountsAdded:
    "No suggested amounts don add, Click the button below make you add new tiers.",
  addTier: "Add Tier",
  remove: "Remove",
  name: "Name",
  amountUSD: "Amount (USD)",
  amountFiat: "Amount ( {fiat} )",

  // CONTENT LINKS
  brandName: "Brand Name",
  brandNameHelp: "Name of the brand/content. E fi dey different from slug.",
  searchTerms: "Search Terms",
  searchTermsHelp:
    "Creator search go return results based on page slug, name, and keywords for this list.",
  contentLinksDescription: "Name, Search Terms and Content Links",
  contentLinksSecondDescription:
    "Links to your social pages or websites. To reset value make you leave the field empty.",
  saveChanges: "Save Changes",
  notUrlWithMessage: "Only enter the name, no be full link.",
  changesAreSaved: "Changes don save.",
  errorSavingChanges: "Error when dey save changes.",
  xUsername: "{platform} username",
  websiteLink: "Website link",
  youtubeChannel: "Youtube channel",
  podcastRssLink: "Podcast RSS Link",
  nostrPubKey: "Nostr Pub Key",
  kunoFundraiser: "Kuno fundraiser",
  rumbleLiveStreamApi: "Rumble live stream API",
  rumbleLiveStreamApiHelp:
    "Rumble live stream API from {guide}. XMRChat dey use dis URL to get your channel current live streams.",
  thisGuide: "dis guide",

  // OBS
  obsDescription: "OBS widget and settings.",
  settingsAreUpdated: "Settings don update.",
  errorUpdatingSettings: "Error when dey update settings",
  toUseXMRchatsOnOBS:
    "To use XMRChat for OBS, copy the link to OBS page and add am for 'Browser' of OBS Sources.",
  copyOBSLink: "Copy OBS Page Link",
  obsPageSettings: "OBS Page Settings",
  preventMessagesFromFading: "Prevent messages from fading",
  preventMessagesFromFadingDescription:
    "When e dey active, e go keep the latest tips for screen, otherwise each message go show for 60 seconds.",
  playSound: "Play Sound",
  playSoundDescription: "Play sound for OBS page when new tip appear.",
  playSoundDescriptionLocal:
    "If you dey test this function for your browser, after you open the obs tab make sure say you click somewhere for the page. Otherwise browser no go play sound because no interaction with the open tab.",
  autoShowTips: "Auto Show Tips",
  autoShowTipsDescription:
    "If active, tips will be automatically shown on the OBS page for 60 seconds.",

  // INTEGRATIONS PAGE
  integrations: "Integrations",
  integrationsTitle: "Integrations",
  integrationsDes: "Manage your integrations",
  notConnected: "No connect.",
  waitingForVerification: "Dey wait for verification.",
  connected: "Dem don connect.",
  connect: "Connect",
  disconnect: "Disconnect",
  simplexDescription: "Na di first messenger wey no get user ID dem.",
  simplexIntegration: "Simplex Integration",
  enterYourSimplexLink:
    "Put your simplex connection link den press connect. XMRChat account go send connection request go your simplex account. After you accept di request, you go get one code. Put di code make di connection complete.",
  simplexIsConnectedTo: 'Simplex don connect to account "{name}".',
  acceptRequestInSimplex:
    "Accept di connection request for SimpleX app den put di code wey you get.",
  confirmCode: "Confirm code",
  success: "Success",
  openSimplexAndAccept:
    "Open SimpleX app for your device den accept connection from XMRChat account.",
  error: "Error",
  simplexIsConnected: "Simplex don connect.",
  simplexDisconnected: "Simplex don disconnect.",
  simplexLink: "SimpleX link",
  signalDescription:
    'Talk "hello" to beta messaging experience. Dem put plenty mind for privacy plus all di features wey you expect.',
  signalIsConnected: "Signal don connect.",
  signalIsDisconnected: "Signal don disconnect.",
  signalIntegration: "Signal Integration",
  signalIsConnectedTo: "Signal don connect to account {number}.",
  enterCodeinSignalApp: "Put di code wey dem send go your signal app.",
  enterSignalNumOrId:
    "Put your signal phone number or id. We go send code go dis number to verify.",
  signalPhoneNumOrId: "Signal phone number or id",
  sendCode: "Send code",
  code: "Code",

  // NOTIFICATIONS-PREFRENCES PAGE
  notifications: "Notifications",
  manageYourNotifs: "Manage your notifications",
  comingSoon: "E go soon come",
  featureAvailableSoon: "Dis feature go soon dey available.",
  minNotifsThreshold: "Min Notification Threshold",
  minNotifsThresholdHelp:
    "Di smallest amount of XMR tip wey go trigger notification.",
  connectInIntegrations: "Connect for {integrations} to enable am.",
  dailySummaryTimeHelp: "Time wey daily summary notification go dey send.",
  notifsPreferencesSaved: "Notification preferences don save.",
  newTip: "New Tip",
  receiveNotifsWhenTipReceived:
    "You go dey receive notification when new tip don land",
  dailySummary: "Daily Summary",
  receiveDailySummary: "Receive daily summary of your tips",
  receiveNotifsViaEmail: "Receive notifications via email",
  receiveNotifsViaSimplex: "Receive notifications via SimpleX",
  receiveNotifsViaSignal: "Receive notifications via Signal",

  // HEAD
  head: {
    description:
      "People wey dey watch, fi send message and tip easy and private. Streamers fi hold most of dia tips instead make dem give 30-50% to big tech companies.",
    title: "Send Message and Tip with Monero",
    XMRChatTip: "XMRChat - Tip {path} with Monero",
    tip: "Tip {path}",
  },
  moneroSuperchats: "Monero Superchats : XMRChat",
  emailVerification: "Email Verification",
  forgotPassword: "Forget Password",
  signUp: "Sign up",

  // LIVE STREAMS
  liveNow: "Dem dey live now",
  noStreamersLive: "No streamer dey live right now.",
  liveOn: "Live for",

  // COHOSTS
  cohost: "Cohost",
  cohostPage: "Cohost Page",
  cohostDes: "Manage {path} xmrchats",
  inviteCohosts: "Invite Cohosts",
  noCohosts: "You never get any cohost yet",
  cohostsCanHelpYou: "Cohosts na people wey fit help you manage your xmrchats.",
  youCanInviteCohosts: "You fit invite cohosts with the button wey dey below.",
  removeYourselfFromCohost:
    "You sure say you wan remove yourself as cohost? Dem go need invite you again if you wan join back.",
  youRemovedFromCohost: "Dem don remove you as cohost.",
  removeFromCohost: "Remove as cohost",
  removeCohost: "Remove cohost",
  removeThisCohost: "You sure say you wan remove this cohost?",
  cohostRemoved: "Cohost don removed",
  invitationCancelled: "Invitation cancel",
  expired: "Expire",
  expires: "go expire",
  pending: "pending",

  // TIP TIERS
  tipTiers: "Tip Levels",
  minAmount: "Minimum amount:",
  close: "Close",
  minXMR: "Min. (XMR)",
  color: "Color",
  sound: "Sound",
  wantToDeleteTier: "You sure say you wan delete this level?",
  deleteTier: "Delete level",
  tierDeleted: "Level don delete",
  createTier: "Create level",
  createNewTier: "Create new level",
  edit: "Edit",
  delete: "Delete",
  pageTierUpdated: "Page level updated.",
  pageTierCreated: "Page level created.",
  minAmountXMR: "Min. amount (XMR)",
  description: "Description",
  soundOBS: "Sound (OBS)",
  uploaded: "Upload:",
  clear: "Clear",
  save: "Save",
  editTier: "Edit level",
  editTierDetails: "Edit level details",
  manageYourTipTiers: "Manage your tip levels",

  // TIP LIST
  tipList: {
    reply: "Reply:",
    replyToTip: "Reply to tip:",
    private: "Private:",
    obs: "OBS:",
    message: "Message:",
  },
  reply: "Reply",
  replyColors: "Reply colors",
  backgroundColor: "Background color",
  textColor: "Text color",
  repliedMessagePreview: "Replied message preview",
  action: "Action",
  premium: "Premium",

  // TIP GOAL
  tipGoalUpdated: "Tip goal don update",
  tipGoalCreated: "Tip goal don create",
  amountXMR: "Amount ( XMR )",
  start: "Start",
  end: "End",
  isActive: "E dey active",
  isActiveHelp: "If you deactivate tip goal, e no go show for your tip page.",
  timeIsEnded: "Time don finish",

  // SUPER DM
  amount: "Amount",
  superDMAlertTitle: "SuperDM no fit start",
  startSuperDM: "Start SuperDM",
  openSuperDM: "Open SuperDM",
  endSuperDM: "End SuperDM",
  endedAt: "E end for",
  endSuperDMText:
    "People no fit send message for this SuperDM again after e don end.",
  saveSuperDMIdAndKeyTitle: "Save SuperDM ID and Recovery Code",
  saveSuperDMIdAndKeyDes:
    "Abeg save SuperDM ID and Recovery Key. You no fit use the keys again. You no go fit recover or decrypt the messages without them. XMRChat no go store your recovery keys.",
  savedIdAndRecoveryCode: "I don save the ID and recovery key",
  superDMKeysRecoveryTitle:
    "The recovery keys no dey saved for this browser. Abeg enter the mnemonic phrase for this SuperDM to recover the messages.",
  superDMId: "SuperDM ID: ",
  mnemonicPhrase: "Mnemonic phrase",
  enterYourMnemonicPhrase: "Enter your mnemonic phrase",
  recover: "Recover",
  encryptionKeys: "Encryption Keys",
  backupRecoveryCode: "Back up your recovery code",
  backupRecoveryCodeDes:
    "XMRChat only dey store your public key. Your recovery code dey remain for your device.",
  recoveryCode: "Recovery Code",
  recoveryCodeDes:
    "Enter your recovery code or generate new keys. You no go fit decrypt your old messages after you generate new keys.",
  generateNew: "Generate new",
  pleaseSaveYourRecoveryCode:
    "Abeg save your recovery code. You go need am to access your encrypted messages. If you clear cache or use another device, you go need enter the recovery code.",
  ISavedRecoveryCode: "I don save the recovery code",
  generateNewKeys: "Generate new keys",
  generateNewKeysDes:
    "If you generate new keys, you no go fit decrypt your old messages. New messages go dey encrypted with the new keys.",
  ifForgotRecoveryCode:
    "If you forget your recovery code or na your first time wey you dey use SuperDM, you fit generate new encryption keys.",
  clickGenerateKeys: "Click generate keys to set up SuperDM encryption.",
  beReadyToSaveRecoveryCode:
    "Abeg make sure say you ready to save your recovery code.",
  generateKeys: "Generate keys",
  superDMIsEnded: "SuperDM don end.",
  superDMIsEndedAt: "SuperDM don end for {date}.",
  sendAMessage: "Send message...",
  superDMNotConfiguredTitle: "SuperDMs never dey configured.",
  superDMNotConfiguredDes:
    "If you enable SuperDMs, your fans go fit pay you any amount wey you choose to start private conversation with you. Na end-to-end encrypted chat between you and the fan, and nobody else fit see the messages (not even us!). You need enable notifications for this feature so you go know when SuperDM enter. Abeg reply your fans quickly.",
  configureSuperDMs: "Configure SuperDMs",
  configureNotifications: "Configure Notifications",
  showKeys: "Show keys",
  continueSuperDM: "Continue SuperDM",
  savedKeys: "Saved keys",
  useSavedKeys: "You fit use the saved keys to continue the SuperDM messages.",
  use: "Use",
  enterSuperDMIdAndRecoveryCode: "Enter the SuperDM ID and recovery code.",
  minSuperDMAmount: "Min. SuperDM amount ( XMR )",
  minSuperDMAmountHelp:
    "The minimum amount wey fan need send you to start SuperDM.",
  showRecoveryCode: "Show Recovery Code",
  superDMRecoveryCodesTitle: "SuperDM recovery codes",
  superDMRecoveryCodesDes:
    "The recovery codes no dey saved for the server. Abeg save your recovery code. You go need the recovery code and SuperDM ID to access your encrypted messages. If you clear cache or use another device, you go need enter the recovery code.",

  // GUIDES
  walletGuides: "WALLET GUIDES",
  howToFindPrimaryAddress:
    "How you go find your main address and private view key (dem still dey call am secret view key):",
  toGetYourPrimaryAddress: "To get your main address:",
  toGetYourViewKey: "To get your view key",
  cakeWallet: {
    title: "Cake Wallet:",
    primaryAddress1: '1. Click on "Receive"',
    primaryAddress2: "2. Copy the address wey start with 4",
    viewKey1: "1. Click on Settings",
    viewKey2: '2. Copy "View key (private)"',
    securityAndBackup: "Security and backup",
    showSeed: "Show seed/keys",
  },
  GUIWallet: {
    title: "GUI Wallet:",
    guide1: "1. Click on Settings",
    guide2: '2. Copy "Primary address" and "Secret view key"',
    seedsAndKeys: "Seeds & Keys",
  },
  featherWallet: {
    title: "Feather Wallet:",
    guide1: "1. Click on Wallet",
    guide2: '2. Copy "Primary address" and "Secret view key"',
    keys: "Keys",
  },
  monerujoWallet: {
    title: "Monerujo Wallet:",
    guide1: "1. Click on Wallet",
    clickOnTheMenu: "Click on the menu",
    selectShowSecrets: 'Select "Show Secrets!"',
    guide2: '2. Copy "Public Address"',
    guide3: '3. Expand "Detailed information"',
    copyViewKey: 'Copy "View Key"',
  },

  // PATRON
  patronLoginTitle: "Patron login",
  patronLoginDes:
    "Log in with the recovery phrase wey you save when you become Patron.",
  recoveryKey: "Recovery key",
  savedRecoveryKey: "Recovery key wey you don save",
  recoverySavedBrowser: "Recovery key don save for this browser.",
  noSavedKeyBrowser: "No key dey saved for this browser.",
  recoveryPhrase: "Recovery phrase",
  patronAccountTitle: "Patron account",
  patronAccountDes:
    "See all your memberships for different pages and your contact information.",
  memberships: "Memberships",
  joinedPagesAsPatron: "All the pages wey you don join as Patron.",
  patronNameMember: "Patron name: {memberName}",
  renewMembership: "Renew membership",
  contacts: "Contacts",
  receivePatronRenewalReminder:
    "Get Patron renewal reminder 24 hours before e expire.",
  emailOptional: "Email (You fit skip am)",
  signalOptional: "Signal (You fit skip am)",
  updateContacts: "Update contacts",
  myPatronAccount: "My Patron Account",
  extendOrUpdatePatron:
    "Thank you say you be Patron of {pageName}! You fit extend your membership or change your Patron name below.",
  chooseMembershipLevelAndPatron:
    "Become Patron of {pageName}! Choose membership level and your Patron Name. As Patron, you go enjoy:",
  beingPatronEnjoyList: {
    item1:
      "Special name - as long as your membership still dey active, na only you fit send xmrchats with the name wey you choose",
    item2: "Dem dey put star icon for Patron xmrchats",
    item3: "You fit Like xmrchats",
  },
  loggedInAsPatron: "You don log in as Patron",
  membershipOnThisPage: "Your membership for this page",
  membershipLevels: "Membership Levels",
  patronName: "Patron name",
  patronNameHelp:
    "Na only letters, numbers and spaces. This name go dey reserved for you as long as your membership dey active and for 30 days after e don expire.",
  receiveRenewalBeforeExpiration:
    "Get renewal reminder 24 hours before e expire.",
  failedToStartMembership: "Membership no start",
  becomePatron: "Become a Patron",
  patronLogin: "Patron login",
  failedToUpdateName: "Name no update",
  updateName: "Update name",
  activeMembers: "Active Members",
  showRecoveryKey: "Show recovery key",
  savePatronRecoveryKeyTitle: "Save your Patron recovery key",
  savePatronRecoveryKeyDes:
    "Abeg save this recovery key. You go need am to renew your membership or manage your Patron account. XMRChat no dey keep your recovery key.",
  ISavedRecoveryKey: "I don save the recovery key",
  membershipPayment: "Membership:",
  namePayment: "Name:",
  streamerPatronsTitle: "Patrons",
  streamerPatronsDes:
    "Patrons na your supporters wey dey pay for membership. You fit encourage your fans to become supporting members by dey recognize Patrons for your shows. Patrons also get these perks:",
  patronPerksList: {
    item1:
      "Special name - na only Patrons fit use the names wey dem choose, other people no fit use names of active members",
    item2: "Dem dey put star icon for Patron xmrchats",
    item3: "You fit Like xmrchats",
  },
  price: "Price",
  duration: "Duration",
  deleteMembershipLevelTitle: "Delete membership level",
  deleteMembershipLevelText:
    "You sure say you wan delete this membership level? Patrons wey dey already go still keep their membership.",
  createMembershipLevel: "Create Membership Level",
  createNewMembershipLevel: "Create new membership level",
  editMembershipLevelTitle: "Edit Membership Level",
  editMembershipLevelDes: "Edit the membership level details",
  maxLevels: "( Max 5 levels )",
  membershipLevel: "Membership Level",
  activeMemberships: "Active Memberships",
  expiredMemberships: "Expired Memberships",
  durationDays: "Duration (days)",
  deleteMessageTitle: "Delete message",
  deleteMessageDes: "You sure say you wan delete this message?",
  message: "Message",
  sendAt: "Send at",
  status: "Status",
  levels: "Levels",
  messagesTitle: "Messages",
  messagesDes:
    "Patrons wey sign up with SimpleX, Signal, or email go receive your message.",
  leaveEmptyToSendNow: "Leave am empty to send now",
  previousMessages: "Previous messages",
};
