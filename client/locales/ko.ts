export default {
  validations: {
    required: "필수 항목입니다.",
    email: "이메일 형식이 올바르지 않습니다.",
    numberic: "숫자여야 합니다.",
    minLength: "{length}자 이상이어야 합니다.",
    maxLength: "{length}자 이하여야 합니다.",
    minValue: "{value} 이상이어야 합니다.",
    sameAs: "{otherName}와(과) 같아야 합니다",
    someFieldsAreIncorrect: "일부 필드가 올바르게 작성되지 않았습니다.",
    url: "유효하지 않은 링크입니다.",
    notUrl: "링크일 수 없습니다.",
    streamerSlug: "경로는 소문자, 숫자, 밑줄 및 하이픈만 포함할 수 있습니다.",
    moneroPrimaryAddress:
      "기본 주소가 유효하지 않습니다. {characters}(으)로 시작해야 합니다.",
  },

  account: "계정",
  logout: "로그아웃",
  login: "로그인",
  send: "보내기",
  email: "이메일",
  search: "검색",
  password: "비밀번호",
  confirm: "확인",
  reconnect: "다시 연결",
  confirmPassword: "비밀번호 확인",
  signupInstead: "대신 회원가입",
  signupFailed: "회원가입 실패",
  signupSuccessfull: "회원가입 성공",
  noItems: "항목이 없습니다",
  signupSuccessfullDescription:
    "이메일로 전송된 링크를 따라가 계정을 인증해 주세요.",
  loginInstead: "대신 로그인",
  loginFailed: "로그인 실패",
  signup: "회원가입",
  forgetPassword: "비밀번호를 잊으셨나요?",
  loginDescription: "계정에 로그인하여 마이페이지에 접근하세요.",
  resetPassword: "비밀번호 재설정",
  enterYourNewPassword: "새 비밀번호를 입력하세요.",
  passwordResetFailed: "비밀번호 재설정 실패",
  passwordUpdated: "비밀번호가 성공적으로 업데이트되었습니다.",
  weSentYouAnEmail:
    "저희가 {email}으로 이메일을 발송했습니다. 이메일에 있는 링크를 따라 비밀번호를 재설정해 주세요.",
  changeEmail: "이메일 변경",
  enterEmailToResetPassword: "이메일을 입력하여 비밀번호를 재설정하세요.",
  creatorLogin: "크리에이터 로그인",
  goToHomePage: "홈페이지로 이동",
  searchCreators: {
    title: "크리에이터 검색",
    description: "xmrchat에서 공개 페이지가 있는 크리에이터를 검색하세요.",
  },
  typePageName: "페이지 이름 입력...",
  contactUs: "문의하기",
  here: "여기",
  backToHome: "홈으로 돌아가기",
  somethingWentWrong: "문제가 발생했습니다!",
  donate: "후원하기",
  copyText: "텍스트 복사",

  xmrchat: "XMRChat",
  heroDescription:
    "콘텐츠 크리에이터 여러분, 단 0.01 XMR(${xmrToFiat})로 나만의 후원 페이지를 만들고, 오늘부터 팟캐스트나 라이브 방송에서 암호화폐 슈퍼챗을 받아 보세요!",
  findCreators: "크리에이터 찾기",
  creatorsStartHere: "크리에이터는 여기서 시작하세요",
  fansTippingStats:
    "팬들이 XMRChat을 통해 {pagesCount}명의 콘텐츠 크리에이터에게 총 {totalAmount} Monero ({fiatAmount})에 해당하는 {tipsCount}개의 슈퍼챗을 보냈습니다!",

  FAQ: {
    title: "자주 묻는 질문",
    whyTipWithXMRChat: "왜 XMRChat으로 팁을 줘야 할까요?",
    howToUseXMRChat: "XMRChat을 사용하는 방법",
    whyUseMonero: "왜 XMRChat은 모네로를 사용하나요?",
    whereToGetMonero: "모네로를 어디서 구하나요?",
  },

  earnMore: {
    title: "더 많은 수익 창출",
    description:
      "YouTube는 Superchat에 30-50%를 떼어가고, Rumble은 Rants에 20%를 떼어갑니다. XMRChat을 사용하면 팬으로부터 받은 모네로 팁의 100%를 모네로 지갑으로 직접 받을 수 있습니다.",
  },
  censorshipResistant: {
    title: "검열 저항성",
    description:
      "모네로로 팁을 받으면, 빅테크 기업들의 자의적인 정책에 얽매이지 않고 수익을 창출할 수 있습니다.",
  },
  corruptionResistant: {
    title: "탄압 저항성",
    description:
      "많은 정부는 정적들의 은행 계좌를 압류하거나 동결합니다. 하지만 모네로를 사용하면 자산을 직접 관리할 수 있어 이런 위험으로부터 자유로울 수 있습니다.",
  },
  private: {
    title: "프라이버시 보호",
    description:
      "시청자는 익명으로 팁을 보낼 수 있으므로, 회사나 다른 사람들에게 팁을 보낸 사실이 알려질 걱정이 없습니다.",
  },
  quickAndEasy: {
    title: "빠르고 쉬움",
    description:
      "시청자는 계정을 만들거나 이메일을 인증하거나 신용카드 정보를 입력할 필요가 없습니다. 팬들은 팁 페이지에 접속해 이름, 메시지, 금액을 입력하고 QR 코드를 스캔해 결제한 후 XMR 팁을 보냅니다.",
  },
  openSource: {
    title: "오픈 소스",
    description:
      "XMRChat은 오픈 소스입니다. 코드는 {github}에서 확인할 수 있습니다.",
  },

  lowFees: {
    title: "저렴한 수수료",
    description:
      "모네로의 송금 수수료는 매우 저렴해서 몇십 원 정도에 불과합니다.",
  },
  privateMonero: {
    title: "프라이버시 보호",
    description:
      "대부분의 암호화폐는 공개 원장을 사용하지만, 모네로는 거래 데이터를 숨깁니다. 송금자, 수신자, 거래 금액은 블록체인에서 확인할 수 없습니다.",
  },
  accepted: {
    title: "사용 가능",
    description:
      "중앙화 거래소에서 암호화폐를 파는 번거로움을 피하세요. {xmrbazaar}, {monerica}에서, 또는 컨시어지 서비스 {shopinbit}를 통해 모네로를 받는 판매자로부터 직접 상품과 서비스를 구매하세요.",
  },
  andMore: {
    title: "그 외에도",
    description: "{getmonero}에서 모네로에 대해 더 알아보세요.",
  },
  forContentCreators: {
    title: "콘텐츠 크리에이터를 위한 안내",
    description: {
      main: `"크리에이터는 여기서 시작하세요" 버튼을 클릭하세요. XMRChat 계정을 만드세요. 팁 페이지를 만드세요. 팬들에게 팁 페이지의 URL을 알려주세요.`,
      tutorialLink:
        "Alex Anarcho가 {youtube}에서 XMRChat 사용법에 대한 훌륭한 튜토리얼을 제공합니다.",
      ifStreamyard: "Streamyard를 사용하는 경우:",
      ifOBS: "OBS를 사용하는 경우:",
      ifLiveJoiner: "LiveJoiner를 사용하는 경우:",
      streamyard: `"팁 페이지 편집" 메뉴 항목으로 이동하세요. 트위치 채널 사용자 이름을 추가했는지 확인하세요. Streamyard에서 스트림을 시작할 때 Twitch를 대상으로 추가하세요. XMRChat 봇(트위치의 xmr-chat)이 Twitch에 팁 메시지를 보내며, Streamyard를 통해 화면에 표시할 수 있습니다. 원하는 슈퍼챗이 필터링될 수 있으므로 Twitch의 Automod 설정을 확인하세요. 표시되는 xmrchat 봇 로고는 "Minimal" 설정에서 가장 잘 보입니다.`,
      obs: `"OBS" 메뉴 항목으로 이동하세요. "OBS 페이지 링크 복사"를 클릭하세요. OBS에 브라우저 소스를 추가하고 링크를 붙여넣으세요.`,
      liveJoiner:
        "지원되는 플랫폼 목록에서 XMRChat을 선택한 후 XMRChat 팁 페이지의 경로 또는 URL을 입력하세요.",
    },
  },
  forFans: {
    title: "팬을 위한 안내",
    description:
      "좋아하는 크리에이터의 팁 페이지 URL로 이동하세요. 사용자 이름과 메시지를 입력하고, 팁 금액을 선택한 후 전송하세요. 팁 세부 정보가 포함된 대화 상자가 나타납니다. 팁을 보낸 후 xmrchat이 스트리머의 페이지에 표시됩니다.",
  },
  whereToGetMonero: {
    cakeWallet:
      "{cakeWallet}에서 다른 암호화폐로 모네로를 구매하거나 교환하세요.",
    stealthex:
      "{stealthex} 및 {kycnot}에서 다른 암호화폐를 모네로로 교환하세요.",
    haveno: "{haveno}에서 KYC 없이 모네로를 구매하세요.",
    kraken: "KYC가 있는 {kraken}에서 모네로를 구매하세요.",
    xmrbazaar:
      "{xmrbazaar}에서 상품이나 서비스를 판매하여 모네로를 획득하세요.",
    gupax: "{gupax}에서 모네로를 채굴하세요.",
    kunoAnneMedia: "{kunoAnneMedia}에서 모네로 모금 캠페인을 시작하세요.",
    monerica:
      "당신의 사업에서 모네로 결제를 허용하고 {monerica}, {monerodirectory} 그리고 {xmrbazaar}, {bankexit}의 모네로 사용 가능 사업 목록에 등록되세요.",
  },
  advertise: "XMRChat에 광고하기",

  tipName: "이름",
  tipAmount: "금액",
  tipMessage: "메시지",
  tipPrivate: "비공개",
  tipDate: "날짜",
  tipUpdated: "팁이 업데이트되었습니다!",
  tipPrivateTooltip: "이름과 메시지는 스트리머에게만 표시됩니다.",
  tipCoin: "코인",
  tipCoinPlaceholder: "모네로(Monero)",
  sendTip: "팁 보내기",
  tipCreationFailed: "팁 생성 실패",
  tipNamePlaceholder: "이름 입력",
  tipAmountPlaceholder: "금액 입력",
  tipMessagePlaceholder: "메시지 입력",
  tipPrivatePlaceholder: "비공개",
  tipSwapUnavailable: "현재 스왑을 사용할 수 없습니다.",
  tipSwapMinimum: "스왑 최소 금액은 {min}입니다",
  tipMinimum: "최소 {min}",
  recentTips: "최근 팁",
  tipDisplayValueTooltip: "팁 값을 모네로(Monero) 또는 {fiat}로 표시",
  noRecentTips: "최근 팁이 없습니다!",
  pageDeactivatedAlert:
    "페이지가 비활성화되어 공개적으로 표시되지 않습니다. 자세한 내용은 지원팀에 문의하세요.",
  tipPrivateMessage: "비공개 메시지",
  tipWalletWarningTitle: "스트리머 지갑으로 팁을 보내지 마세요.",
  tipWalletWarningDescription:
    "페이지에 등록된 지갑으로 팁을 보내는 것을 피해주세요. 반환되는 잔액으로 인해 수령된 금액이 부풀려집니다.",
  tipWalletMinimum:
    "xmrchat에 표시하려면 다음 주소로 최소 {minimumAmount} 모네로(Monero)을 보내주세요.",
  partialAmountReceived:
    "지금까지 {partialAmount}이 수령되었습니다. 나머지 {remainingAmount}을 보내주세요.",
  openInMyWallet: "내 지갑에서 열기",
  cancel: "취소",
  copyAddress: "주소 복사",
  waitingForPayment: "결제 대기 중",
  tipSwapFailed:
    "스왑에 실패했습니다. 아래 Trocador 링크에서 상태를 확인하고 필요한 경우 스왑을 취소해 주세요.",
  paymentExpired:
    "결제 시간이 만료되었습니다. 이미 결제를 보냈다면 고객 지원팀에 문의해 주세요.",
  sendTestTip: "테스트 팁 보내기",
  swapStatus: "스왑 상태: ",
  swapStatusMessage: {
    waiting: "결제를 기다리는 중입니다.",
    confirming: "블록체인 확인을 기다리는 중입니다.",
    sending: "스왑을 XMRChat으로 보내는 중입니다.",
    failed: "스왑에 실패했습니다. Trocador 지원팀에 문의해 주세요.",
  },
  paymentReceived: "결제가 완료되었습니다.",
  exactly: "정확히",
  swapPaymentSend:
    "xmrchat이 표시되도록 {amount}을(를) {exactly} 이 주소로 보내주세요.",
  swapETA: "스왑 완료까지 약 {eta}분이 소요됩니다.",
  trackSwap: "{trocador}에서 스왑 상태를 직접 확인할 수 있습니다.",
  contactUsDescription: "질문이나 피드백이 있다면 문의해주세요.",
  contactUsForm: "문의 양식",
  contactUsFormDescription: "질문이나 피드백이 있다면 문의해주세요.",
  contactUsFormButton: "문의하기",
  emailUsDirectly: "직접 이메일 보내기",
  followUsOnTwitter: "트위터 팔로우",
  twitter: "트위터",

  // CREATE PAGE
  createPage: "페이지 생성",
  getStartedCreatingPage: "스트리머 페이지를 만들어 시작하세요",
  home: "홈",
  logo: "로고",
  logoRatio: "1:1 비율",
  bannerImage: "배너 이미지",
  bannerImageBestRatio: "3:1 비율이 가장 좋습니다",
  yourId: "귀하의 ID",
  pageSlug: "페이지 슬러그",
  moneroPrmReciveAddress: "모네로 기본 수신 주소",
  prmMoneroReciveAdressBegin:
    "기본 모네로 수신 주소는 {characters}로 시작합니다.",
  moneroSecretViewKey: "모네로 시크릿 뷰 키",
  weNeedSecretViewKey:
    "시청자의 입금 거래를 확인하기 위해 시크릿 뷰 키가 필요합니다. {whereToFind}",
  whereToFindViewKey: "뷰 키는 어디에서 찾을 수 있나요?",
  twitchChannelName: "트위치 채널 이름",
  nameOfYourTwitchChannel:
    "트위치 채널 이름입니다. xmr_chat 트위치 봇을 통해 스트림에 팁을 표시하는 데 사용됩니다.",
  optional: "선택 사항",
  minTipAmount: "최소 팁 금액 (XMR)",
  tipPageAmountFormat: "팁 페이지 금액 형식",
  determinesDefaultValue:
    "팁 페이지의 금액 형식에 대해 선택된 기본값을 결정합니다.",
  messageAmountFormat: "메시지 금액 형식",
  determinesAmountInObsAndTwitch:
    "OBS와 Twitch에서 표시되는 금액 형식을 결정합니다.",
  publicPage: "공개 페이지 (크리에이터 검색 페이지에 표시됨).",
  continue: "계속",
  clickToUpload: "클릭하여 업로드",
  pageCreatedSuccessfully: "페이지가 성공적으로 생성되었습니다!",
  slugReservedUntil: "슬러그는 다음 시점까지 예약됨: ",
  note: "참고",
  pageUpdated: "페이지가 업데이트 되었습니다!",
  loading: "확인중",
  available: "사용 가능",
  unavailable: "사용할 수 없음",
  fiatUnit: "법정 화폐 단위",
  fiatUnitHelp: "팁을 법정 화폐로 표시할 때 사용하는 단위.",
  never: "안 함",
  tipExpiration: "팁 만료",
  tipExpirationHelp: "팁은 지정된 기간이 지나면 자동으로 삭제됩니다.",
  tipExpirationWarning:
    "만료 기간을 변경하면 선택한 기간보다 오래된 모든 xmrchat이 삭제됩니다.",
  xDays: "{count}일 | {count}일",
  xMonths: "{count}개월 | {count}개월",
  paymentIsExpired:
    "결제 기간이 만료되었습니다. 이미 결제하셨다면 고객 지원에 문의하세요.",
  pageReservationExpired: "페이지 예약이 만료되었습니다.",
  paymentCheckingDis: "결제 확인이 끊어졌습니다.",
  ifPaymentMade: "이미 결제하셨다면 팁 목록에 표시됩니다.",
  bioHelp: "팁 페이지와 검색 결과에 표시됩니다.",

  // STREAMER MENU
  menu: "메뉴",
  myXmrchats: "내 xmrchats",
  editTipPage: "팁 페이지 편집",
  accounts: "계정",
  tipPage: "팁 페이지",
  contentLinks: "콘텐츠 링크",
  obs: "OBS",
  show: "보기",
  hide: "숨김",
  youDontHavePage: "아직 페이지가 만들어지지 않았습니다.",
  getStartedByCreatingPage: "지금 자신만의 페이지를 만들어보세요",
  createNewPage: "새 페이지 만들기",

  // ACCOUNT PAGE
  changePassword: "비밀번호 변경",
  updateYourLoginPassword: "로그인 비밀번호 업데이트",
  currentPassword: "현재 비밀번호",
  newPassword: "새 비밀번호",
  repeatNewPassword: "새 비밀번호 확인",
  contactSupportForEmailChange: "지원팀에 문의하여 이메일 주소를 변경하세요.",

  // EDIT PAGE
  editPage: "페이지 편집",
  customizeYourTipPage: "팁 페이지를 맞춤 설정하세요.",
  errorCreatingUpdatingPage: "페이지 생성/업데이트 오류",
  tipAmountSuggestions: "팁 금액 제안",
  pageWillBeAvailableAt: "페이지는 {url}에서 이용 가능합니다",
  noSuggestedAmountsAdded:
    "추가된 제안 금액이 없습니다. 아래 버튼을 클릭하여 새 단계를 추가하세요.",
  addTier: "단계 추가",
  remove: "제거",
  name: "이름",
  amountUSD: "금액 (USD)",
  amountFiat: "금액 ( {fiat} )",

  // CONTENT LINKS
  brandName: "브랜드 이름",
  brandNameHelp: "브랜드/콘텐츠 이름. 페이지 주소와 다를 수 있습니다.",
  searchTerms: "검색어",
  searchTermsHelp:
    "크리에이터를 검색하면 이 목록에 있는 페이지 주소, 이름, 키워드를 바탕으로 결과가 나옵니다.",
  contentLinksDescription: "이름, 검색어 및 콘텐츠 링크",
  contentLinksSecondDescription:
    "소셜 페이지나 웹사이트 링크. 값을 재설정하려면 필드를 비워두세요.",
  saveChanges: "변경사항 저장",
  notUrlWithMessage: "전체 링크 대신 이름만 입력하세요.",
  changesAreSaved: "변경사항이 저장되었습니다.",
  errorSavingChanges: "변경사항 저장 오류.",
  xUsername: "{platform} 사용자 이름",
  websiteLink: "웹사이트 링크",
  youtubeChannel: "유튜브 채널",
  podcastRssLink: "팟캐스트 RSS 링크",
  nostrPubKey: "Nostr 공개 키",
  rumbleLiveStreamApi: "Rumble 라이브 스트림 API",
  rumbleLiveStreamApiHelp:
    "{guide}의 Rumble 라이브 스트림 API입니다. XMRChat은 이 URL을 사용하여 채널의 현재 라이브 스트림을 가져옵니다.",
  thisGuide: "이 가이드",

  // OBS
  obsDescription: "OBS 위젯 및 설정.",
  settingsAreUpdated: "설정이 업데이트되었습니다.",
  errorUpdatingSettings: "설정 업데이트 오류",
  toUseXMRchatsOnOBS:
    "OBS에서 XMRChat을 사용하려면 OBS 페이지 링크를 복사하여 OBS 소스의 '브라우저'에 추가하세요.",
  copyOBSLink: "OBS 페이지 링크 복사",
  obsPageSettings: "OBS 페이지 설정",
  preventMessagesFromFading: "메시지 페이드 아웃 방지",
  preventMessagesFromFadingDescription:
    "활성화하면 최신 팁이 화면에 유지되고, 그렇지 않으면 각 메시지가 60초 동안 표시됩니다.",
  playSound: "소리 재생",
  playSoundDescription: "새 팁이 나타날 때 OBS 페이지에서 소리를 재생합니다.",
  playSoundDescriptionLocal:
    "브라우저에서 이 기능을 로컬로 테스트하는 경우, obs 탭을 열고 페이지 어딘가를 클릭하세요. 그렇지 않으면 열린 탭과의 상호작용이 없어 브라우저가 소리를 재생하지 않습니다.",
  autoShowTips: "자동 팁 표시",
  autoShowTipsDescription:
    "활성화하면 OBS 페이지에서 60초 동안 팁이 자동으로 표시됩니다.",

  // INTEGRATIONS PAGE
  integrations: "연동",
  integrationsTitle: "연동",
  integrationsDes: "연동 항목을 관리하세요",
  notConnected: "연결되지 않음",
  waitingForVerification: "인증 대기 중",
  connected: "연결됨",
  connect: "연결",
  disconnect: "연결 해제",
  simplexDescription: "사용자 ID가 없는 최초의 메신저입니다.",
  simplexIntegration: "SimpleX 연동",
  enterYourSimplexLink:
    "SimpleX 연결 링크를 입력한 후 '연결'을 클릭하세요. XMRChat 계정에서 SimpleX 계정으로 연결 요청이 전송됩니다. 요청을 수락한 후 코드를 받게 됩니다. 해당 코드를 입력하여 연결을 완료하세요.",
  simplexIsConnectedTo: 'SimpleX는 "{name}" 계정에 연결되어 있습니다.',
  acceptRequestInSimplex:
    "SimpleX 앱에서 연결 요청을 수락하고 받은 코드를 입력하세요.",
  confirmCode: "코드 확인",
  success: "성공",
  openSimplexAndAccept:
    "기기에서 SimpleX 앱을 열고 XMRChat 계정의 연결 요청을 수락하세요.",
  error: "오류",
  simplexIsConnected: "SimpleX에 연결됨",
  simplexDisconnected: "SimpleX 연결이 해제됨",
  simplexLink: "SimpleX 링크",
  signalDescription:
    "새로운 메시징 경험을 만나보세요. 기대 이상의 프라이버시 보호와 필수 기능을 모두 갖췄습니다.",
  signalIsConnected: "Signal에 연결됨",
  signalIsDisconnected: "Signal 연결 해제됨",
  signalIntegration: "Signal 연동",
  signalIsConnectedTo: "Signal은 {number} 계정에 연결되어 있습니다.",
  enterCodeinSignalApp: "Signal 앱에 전송된 코드를 입력하세요.",
  enterSignalNumOrId:
    "Signal 전화번호 또는 ID를 입력하세요. 인증을 위해 해당 번호로 코드를 전송합니다.",
  signalPhoneNumOrId: "Signal 전화번호 또는 ID",
  sendCode: "코드 보내기",
  code: "코드",

  // NOTIFICATIONS-PREFERENCES PAGE
  notifications: "알림",
  manageYourNotifs: "알림 설정 관리",
  comingSoon: "곧 제공 예정",
  featureAvailableSoon: "이 기능은 곧 제공될 예정입니다.",
  minNotifsThreshold: "최소 알림 기준",
  minNotifsThresholdHelp: "알림을 트리거하는 최소 XMR 팁 금액입니다.",
  connectInIntegrations: "활성화하려면 {integrations}에서 연결하세요.",
  dailySummaryTimeHelp: "일일 요약 알림이 전송되는 시간입니다.",
  notifsPreferencesSaved: "알림 설정이 저장되었습니다.",
  newTip: "새 팁",
  receiveNotifsWhenTipReceived: "새 팁을 받으면 알림을 받습니다",
  dailySummary: "일일 요약",
  receiveDailySummary: "팁의 일일 요약을 수신합니다",
  receiveNotifsViaEmail: "이메일로 알림 받기",
  receiveNotifsViaSimplex: "SimpleX로 알림 받기",
  receiveNotifsViaSignal: "Signal로 알림 받기",

  // HEAD
  head: {
    description:
      "시청자 여러분, 쉽게 그리고 프라이버시를 지키며 메시지와 팁을 보내세요. 스트리머는 빅테크에 30~50%를 넘기는 대신 거의 모든 팁을 유지할 수 있습니다.",
    title: "Monero로 메시지 및 팁 보내기",
    XMRChatTip: "XMRChat - {path}에게 Monero로 팁 주기",
    tip: "{path}에게 팁 주기",
  },
  moneroSuperchats: "Monero 슈퍼챗 : XMRChat",
  emailVerification: "이메일 인증",
  forgotPassword: "비밀번호를 잊으셨나요?",
  signUp: "회원가입",

  // LIVE STREAMS
  liveNow: "지금 생방송 중",
  noStreamersLive: "현재 생방송 중인 스트리머가 없습니다.",
  liveOn: "에서 생방송 중",

  // COHOSTS
  cohost: "공동 호스트",
  cohostPage: "공동 호스트 페이지",
  cohostDes: "{path} XMR 채팅 관리",
  inviteCohosts: "공동 호스트 초대",
  noCohosts: "아직 공동 호스트가 없습니다",
  cohostsCanHelpYou:
    "공동 호스트는 XMR 채팅을 관리하는 데 도움을 줄 수 있는 사용자입니다.",
  youCanInviteCohosts: "아래 버튼을 사용해 공동 호스트를 초대할 수 있습니다.",
  removeYourselfFromCohost:
    "정말 스스로 공동 호스트에서 제거하시겠습니까? 다시 공동 호스트가 되려면 재초대가 필요합니다.",
  youRemovedFromCohost: "공동 호스트에서 제거되었습니다.",
  removeFromCohost: "공동 호스트에서 제거",
  removeCohost: "공동 호스트 제거",
  removeThisCohost: "이 공동 호스트를 제거하시겠습니까?",
  cohostRemoved: "공동 호스트가 제거되었습니다",
  invitationCancelled: "초대가 취소되었습니다",
  expired: "만료됨",
  expires: "만료",
  pending: "대기 중",

  // TIP TIERS
  tipTiers: "팁 티어",
  minAmount: "최소 금액:",
  close: "닫기",
  minXMR: "최소 (XMR)",
  color: "색상",
  sound: "소리",
  wantToDeleteTier: "정말 이 티어를 삭제하시겠습니까?",
  deleteTier: "티어 삭제",
  tierDeleted: "티어가 삭제되었습니다",
  createTier: "티어 생성",
  createNewTier: "새 티어 만들기",
  edit: "편집",
  delete: "삭제",
  pageTierUpdated: "티어가 업데이트되었습니다.",
  pageTierCreated: "티어가 생성되었습니다.",
  minAmountXMR: "최소 금액 (XMR)",
  description: "설명",
  soundOBS: "소리 (OBS)",
  uploaded: "업로드됨:",
  clear: "지우기",
  save: "저장",
  editTier: "티어 수정",
  editTierDetails: "티어 상세 수정",
  manageYourTipTiers: "팁 등급을 관리하세요",

  // TIP LIST
  tipList: {
    reply: "답글:",
    replyToTip: "후원에 답글 달기:",
    private: "비공개:",
    obs: "OBS:",
    message: "메시지:",
  },
  reply: "답글",
  replyColors: "답글 색상",
  backgroundColor: "배경색",
  textColor: "텍스트 색상",
  repliedMessagePreview: "답글 미리보기",
  action: "작업",
  premium: "프리미엄",

  // TIP GOAL
  tipGoalUpdated: "팁 목표가 업데이트되었습니다",
  tipGoalCreated: "팁 목표가 생성되었습니다",
  amountXMR: "금액 ( XMR )",
  start: "시작",
  end: "종료",
  isActive: "활성 상태",
  isActiveHelp: "비활성화된 팁 목표는 팁 페이지에 표시되지 않습니다.",
  timeIsEnded: "시간이 종료되었습니다",

  // SUPER DM
  amount: "금액",
  superDMAlertTitle: "SuperDM을 시작할 수 없습니다",
  startSuperDM: "SuperDM 시작",
  openSuperDM: "SuperDM 열기",
  endSuperDM: "SuperDM 종료",
  endedAt: "종료 시간",
  endSuperDMText: "SuperDM이 종료된 후에는 더 이상 메시지를 보낼 수 없습니다.",
  saveSuperDMIdAndKeyTitle: "SuperDM ID 및 복구 코드 저장",
  saveSuperDMIdAndKeyDes:
    "SuperDM ID와 복구 키를 저장해 주세요. 키는 다시 사용할 수 없습니다. 키가 없으면 메시지를 복구하거나 복호화할 수 없습니다. XMRChat은 복구 키를 저장하지 않습니다.",
  savedIdAndRecoveryCode: "ID와 복구 키를 저장했습니다",
  superDMKeysRecoveryTitle:
    "이 브라우저에 복구 키가 저장되어 있지 않습니다. 메시지를 복구하려면 이 SuperDM의 니모닉 문구를 입력해 주세요.",
  superDMId: "SuperDM ID: ",
  mnemonicPhrase: "니모닉 문구",
  enterYourMnemonicPhrase: "니모닉 문구를 입력하세요",
  recover: "복구",
  encryptionKeys: "암호화 키",
  backupRecoveryCode: "복구 코드 백업",
  backupRecoveryCodeDes:
    "XMRChat은 공개 키만 저장합니다. 복구 코드는 기기에 저장됩니다.",
  recoveryCode: "복구 코드",
  recoveryCodeDes:
    "복구 코드를 입력하거나 새 키를 생성하세요. 새 키를 생성한 후에는 이전 메시지를 복호화할 수 없습니다.",
  generateNew: "새로 생성",
  pleaseSaveYourRecoveryCode:
    "복구 코드를 저장해 주세요. 암호화된 메시지에 액세스하려면 복구 코드가 필요합니다. 캐시를 삭제하거나 다른 기기를 사용하면 복구 코드를 다시 입력해야 합니다.",
  ISavedRecoveryCode: "복구 코드를 저장했습니다",
  generateNewKeys: "새 키 생성",
  generateNewKeysDes:
    "새 키를 생성하면 이전 메시지를 복호화할 수 없습니다. 새 메시지는 새 키로 암호화됩니다.",
  ifForgotRecoveryCode:
    "복구 코드를 잊어버렸거나 SuperDM을 처음 사용하는 경우 새 암호화 키를 생성할 수 있습니다.",
  clickGenerateKeys: "SuperDM 암호화를 설정하려면 ‘키 생성’을 클릭하세요.",
  beReadyToSaveRecoveryCode: "복구 코드를 저장할 준비를 해주세요.",
  generateKeys: "키 생성",
  superDMIsEnded: "SuperDM이 종료되었습니다.",
  superDMIsEndedAt: "SuperDM이 {date}에 종료되었습니다.",
  sendAMessage: "메시지 보내기...",
  superDMNotConfiguredTitle: "SuperDM이 구성되지 않았습니다.",
  superDMNotConfiguredDes:
    "SuperDM을 활성화하면 팬이 원하는 금액을 지불하고 비공개 대화를 시작할 수 있습니다. 이는 사용자와 팬 간의 종단 간 암호화 채팅이며, 다른 누구도 이 메시지를 볼 수 없습니다(저희도 볼 수 없습니다!). SuperDM이 도착했을 때 알림을 받으려면 이 기능에 대한 알림을 활성화해야 합니다. 팬에게 신속하게 답변해 주세요.",
  configureSuperDMs: "SuperDM 구성",
  configureNotifications: "알림 구성",
  showKeys: "키 표시",
  continueSuperDM: "SuperDM 계속하기",
  savedKeys: "저장된 키",
  useSavedKeys: "저장된 키를 사용하여 SuperDM 메시지를 계속할 수 있습니다.",
  use: "사용",
  enterSuperDMIdAndRecoveryCode: "SuperDM ID와 복구 코드를 입력하세요.",
  minSuperDMAmount: "최소 SuperDM 금액 ( XMR )",
  minSuperDMAmountHelp:
    "팬이 SuperDM을 시작하기 위해 보내야 하는 최소 금액입니다.",
  showRecoveryCode: "복구 코드 표시",
  superDMRecoveryCodesTitle: "SuperDM 복구 코드",
  superDMRecoveryCodesDes:
    "복구 코드는 서버에 저장되지 않습니다. 복구 코드를 저장해 주세요. 암호화된 메시지에 액세스하려면 복구 코드와 SuperDM ID가 필요합니다. 캐시를 삭제하거나 다른 기기를 사용하면 복구 코드를 다시 입력해야 합니다.",

  // GUIDES
  walletGuides: "지갑 가이드",
  howToFindPrimaryAddress:
    "기본 주소와 프라이빗 뷰 키(시크릿 뷰 키라고도 함)를 찾는 방법:",
  toGetYourPrimaryAddress: "기본 주소를 확인하려면:",
  toGetYourViewKey: "뷰 키를 확인하려면",
  cakeWallet: {
    title: "Cake Wallet:",
    primaryAddress1: '1. "받기"를 클릭하세요',
    primaryAddress2: "2. 4로 시작하는 주소를 복사하세요",
    viewKey1: "1. 설정을 클릭하세요",
    viewKey2: '2. "뷰 키(비공개)"를 복사하세요',
    securityAndBackup: "보안 및 백업",
    showSeed: "시드/키 표시",
  },
  GUIWallet: {
    title: "GUI Wallet:",
    guide1: "1. 설정을 클릭하세요",
    guide2: '2. "기본 주소"와 "시크릿 뷰 키"를 복사하세요',
    seedsAndKeys: "시드 및 키",
  },
  featherWallet: {
    title: "Feather Wallet:",
    guide1: "1. Wallet을 클릭하세요",
    guide2: '2. "기본 주소"와 "시크릿 뷰 키"를 복사하세요',
    keys: "키",
  },
  monerujoWallet: {
    title: "Monerujo Wallet:",
    guide1: "1. Wallet을 클릭하세요",
    clickOnTheMenu: "메뉴를 클릭하세요",
    selectShowSecrets: '"Show Secrets!"를 선택하세요',
    guide2: '2. "공개 주소"를 복사하세요',
    guide3: '3. "상세 정보"를 펼치세요',
    copyViewKey: '"뷰 키"를 복사하세요',
  },

  // PATRON
  patronLoginTitle: "후원자 로그인",
  patronLoginDes: "후원자가 되었을 때 저장해 둔 복구 문구로 로그인하세요.",
  recoveryKey: "복구 키",
  savedRecoveryKey: "저장된 복구 키",
  recoverySavedBrowser: "이 브라우저에 복구 키가 저장되어 있습니다.",
  noSavedKeyBrowser: "이 브라우저에 저장된 키가 없습니다.",
  recoveryPhrase: "복구 문구",
  patronAccountTitle: "후원자 계정",
  patronAccountDes: "여러 페이지의 멤버십과 연락처 정보를 확인하세요.",
  memberships: "멤버십",
  joinedPagesAsPatron: "후원자로 가입한 모든 페이지입니다.",
  patronNameMember: "후원자 이름: {memberName}",
  renewMembership: "멤버십 갱신",
  contacts: "연락처",
  receivePatronRenewalReminder: "만료 24시간 전에 갱신 알림을 받습니다.",
  emailOptional: "이메일 (선택)",
  signalOptional: "Signal (선택)",
  updateContacts: "연락처 업데이트",
  myPatronAccount: "내 후원자 계정",
  extendOrUpdatePatron:
    "{pageName}의 후원자가 되어 주셔서 감사합니다! 아래에서 멤버십을 연장하거나 후원자 이름을 변경할 수 있습니다.",
  chooseMembershipLevelAndPatron:
    "{pageName}의 후원자가 되어 보세요! 멤버십 등급과 후원자 이름을 선택하세요. 후원자는 다음 혜택을 누릴 수 있습니다:",
  beingPatronEnjoyList: {
    item1:
      "고유한 이름 - 멤버십이 활성 상태인 동안에는 선택한 이름으로 오직 나만 xmrchat을 보낼 수 있습니다",
    item2: "후원자의 xmrchat에는 별 아이콘이 표시됩니다",
    item3: "xmrchat에 좋아요를 누를 수 있습니다",
  },
  loggedInAsPatron: "후원자로 로그인됨",
  membershipOnThisPage: "이 페이지에서의 내 멤버십",
  membershipLevels: "멤버십 등급",
  patronName: "후원자 이름",
  patronNameHelp:
    "문자, 숫자, 공백만 사용할 수 있습니다. 이 이름은 멤버십이 활성 상태인 동안과 만료 후 30일 동안 나를 위해 예약됩니다.",
  receiveRenewalBeforeExpiration: "만료 24시간 전에 갱신 알림을 받습니다.",
  failedToStartMembership: "멤버십을 시작하지 못했습니다",
  becomePatron: "후원자 되기",
  patronLogin: "후원자 로그인",
  failedToUpdateName: "이름을 업데이트하지 못했습니다",
  updateName: "이름 업데이트",
  activeMembers: "활성 멤버",
  showRecoveryKey: "복구 키 보기",
  savePatronRecoveryKeyTitle: "후원자 복구 키를 저장하세요",
  savePatronRecoveryKeyDes:
    "이 복구 키를 꼭 저장해 두세요. 멤버십을 갱신하거나 후원자 계정을 관리할 때 필요합니다. XMRChat은 복구 키를 저장하지 않습니다.",
  ISavedRecoveryKey: "복구 키를 저장했습니다",
  membershipPayment: "멤버십:",
  namePayment: "이름:",
  streamerPatronsTitle: "후원자",
  streamerPatronsDes:
    "후원자는 멤버십 비용을 지불하는 여러분의 지지자입니다. 방송 중에 후원자를 언급하여 팬들이 후원 멤버가 되도록 독려할 수 있습니다. 후원자에게는 다음과 같은 혜택도 있습니다:",
  patronPerksList: {
    item1:
      "고유한 이름 - 후원자가 선택한 이름은 해당 후원자만 사용할 수 있으며, 다른 사람은 활성 멤버의 이름을 사용할 수 없습니다",
    item2: "후원자의 xmrchat에는 별 아이콘이 표시됩니다",
    item3: "xmrchat에 좋아요를 누를 수 있습니다",
  },
  price: "가격",
  duration: "기간",
  deleteMembershipLevelTitle: "멤버십 등급 삭제",
  deleteMembershipLevelText:
    "이 멤버십 등급을 삭제하시겠습니까? 기존 후원자는 멤버십을 유지합니다.",
  createMembershipLevel: "멤버십 등급 만들기",
  createNewMembershipLevel: "새 멤버십 등급 만들기",
  editMembershipLevelTitle: "멤버십 등급 수정",
  editMembershipLevelDes: "멤버십 등급 세부 정보를 수정합니다",
  maxLevels: "( 최대 5개 등급 )",
  membershipLevel: "멤버십 등급",
  activeMemberships: "활성 멤버십",
  expiredMemberships: "만료된 멤버십",
  durationDays: "기간 (일)",
  deleteMessageTitle: "메시지 삭제",
  deleteMessageDes: "이 메시지를 삭제하시겠습니까?",
  message: "메시지",
  sendAt: "발송 시각",
  status: "상태",
  levels: "등급",
  messagesTitle: "메시지",
  messagesDes:
    "SimpleX, Signal 또는 이메일로 가입한 후원자에게 메시지가 전달됩니다.",
  leaveEmptyToSendNow: "비워 두면 지금 바로 발송됩니다",
  previousMessages: "이전 메시지",
};
