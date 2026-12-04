window.AnkurApp = window.AnkurApp || {};

window.AnkurApp.STATE = {
  currentPage: "home",
  sidebarCollapsed: false,
  walletBalance: 145,
  cart: {},
  redeemCredits: false,
  payMethod: "bKash",

  // Gallery & Photo State (Hubs 1-6 + Hardware Components 1-7)
  galleryTab: "hubs",
  localPhotoMap: {},
  resolvedPhotoSrc: {},
  localComponentPhotoMap: {},
  resolvedComponentSrc: {},

  trackings: JSON.parse(JSON.stringify(window.AnkurApp.DATA.initialTrackings)),
  activeTrackingId: "AB-104829",

  // Interactive page states
  wasteSlice: "wet",
  bostaLayer: 1,
  enzymeCitrusKg: 3,
  compostWetKg: 6,
  compostBrownKg: 2.5,

  // Data, Tech Stack & Smart City page states
  activeComponentId: 1,
  anonymizeExport: true,

  intake: {
    text: "Malibagh e 3 kg shobji khosha ar 1 kg taja komolar khosha ache, kalke sokale niben?",
    zone: "Malibagh",
    slot: "Tomorrow 8:00 AM",
    kitchen: 3,
    citrus: 1,
    browns: 0,
    conf: 0.94,
    pinX: 155,
    pinY: 158
  },

  activeScan: "raw_wood",
  customScanImg: "",
  thinWrapperApiDeleted: false,

  shopCategory: "all",
  shopQuery: "",
  shopAptSafeOnly: false,

  rooftopLayer: 1,
  rooftopSqft: 120,
  rooftopFlats: 40,
  rooftopBenefit: "rent",

  economicsHubs: 1,
  pitchChapter: 0
};

window.AnkurApp.resolveClusterImage = function (id, onSuccess, onFallback) {
  const S = window.AnkurApp.STATE;
  const folder = window.AnkurApp.DATA.imageFolder;
  if (S.localPhotoMap[id]) {
    S.resolvedPhotoSrc[id] = S.localPhotoMap[id];
    onSuccess(S.localPhotoMap[id]);
    return;
  }
  const exts = ["jpg", "png", "webp", "jpeg", "svg"];
  let idx = 0;
  function tryNext() {
    if (idx >= exts.length) {
      S.resolvedPhotoSrc[id] = null;
      onFallback();
      return;
    }
    const url = `./${folder}/${id}.${exts[idx++]}`;
    const img = new Image();
    img.onload = () => {
      S.resolvedPhotoSrc[id] = url;
      onSuccess(url);
    };
    img.onerror = tryNext;
    img.src = url;
  }
  tryNext();
};

window.AnkurApp.resolveComponentImage = function (id, onSuccess, onFallback) {
  const S = window.AnkurApp.STATE;
  const folder = window.AnkurApp.DATA.componentFolder;
  if (S.localComponentPhotoMap[id]) {
    S.resolvedComponentSrc[id] = S.localComponentPhotoMap[id];
    onSuccess(S.localComponentPhotoMap[id]);
    return;
  }
  const exts = ["jpg", "png", "webp", "jpeg", "svg"];
  let idx = 0;
  function tryNext() {
    if (idx >= exts.length) {
      S.resolvedComponentSrc[id] = null;
      onFallback();
      return;
    }
    const url = `./${folder}/${id}.${exts[idx++]}`;
    const img = new Image();
    img.onload = () => {
      S.resolvedComponentSrc[id] = url;
      onSuccess(url);
    };
    img.onerror = tryNext;
    img.src = url;
  }
  tryNext();
};
