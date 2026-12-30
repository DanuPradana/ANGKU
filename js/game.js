// ANGKU (Angkutan Kuningan) — Strategy & Transit Management on Real Kabupaten Kuningan Map
(function () {
  "use strict";

  const MAP = window.KUNINGAN_MAP;
  if (!MAP) {
    console.error("KUNINGAN_MAP data not loaded.");
    return;
  }

  const sfx = new window.SoundFX();

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  // UI elements
  const hudEl = document.getElementById("hud");
  const titleOverlay = document.getElementById("title-overlay");
  const milestoneOverlay = document.getElementById("milestone-overlay");
  const gameoverOverlay = document.getElementById("gameover-overlay");
  const eventBanner = document.getElementById("event-banner");
  const eventBannerText = document.getElementById("event-banner-text");
  const eventActionBtn = document.getElementById("event-action-btn");
  const stationCard = document.getElementById("station-card");
  const routesBar = document.getElementById("routes-bar");
  const routesCountEl = document.getElementById("routes-count");
  const btnSidebarAdd = document.getElementById("btn-sidebar-add");
  const hintPill = document.getElementById("hint-pill");

  const statDayEl = document.getElementById("stat-day");
  const statClockEl = document.getElementById("stat-clock");
  const statPhaseEl = document.getElementById("stat-phase");
  const scPurposes = document.getElementById("sc-purposes");
  const dayBarEl = document.getElementById("day-bar");
  const statScoreEl = document.getElementById("stat-score");
  const statStolenEl = document.getElementById("stat-stolen");
  const statMoneyEl = document.getElementById("stat-money");
  const moneyPill = document.getElementById("money-pill");
  const statUpkeepEl = document.getElementById("stat-upkeep");
  const loanPill = document.getElementById("loan-pill");
  const loanLabelEl = document.getElementById("loan-label");
  const statLoanEl = document.getElementById("stat-loan");
  const loanBarEl = document.getElementById("loan-bar");
  const btnPayLoan = document.getElementById("btn-pay-loan");
  const statLivesEl = document.getElementById("stat-lives");
  const livesPill = document.getElementById("lives-pill");
  const statSatEl = document.getElementById("stat-sat");
  const satPill = document.getElementById("satisfaction-pill");
  const statBestEl = document.getElementById("stat-best");
  const warningsStack = document.getElementById("warnings-stack");

  const btnDishub = document.getElementById("btn-dishub");
  const dishubBadge = document.getElementById("dishub-badge");
  const dishubOverlay = document.getElementById("dishub-overlay");
  const btnCloseDishub = document.getElementById("btn-close-dishub");
  const dishubTabs = document.getElementById("dishub-tabs");
  const missionListEl = document.getElementById("mission-list");

  const btnEditLine = document.getElementById("btn-edit-line");
  const routeEditOverlay = document.getElementById("route-edit-overlay");
  const routeEditHead = document.getElementById("route-edit-head");
  const btnCloseRouteEdit = document.getElementById("btn-close-route-edit");
  const routeNameInput = document.getElementById("route-name-input");
  const routeColorSwatches = document.getElementById("route-color-swatches");
  const routeColorPicker = document.getElementById("route-color-picker");
  const routeLoopToggle = document.getElementById("route-loop-toggle");
  const routeLoopHint = document.getElementById("route-loop-hint");
  const btnSaveRouteEdit = document.getElementById("btn-save-route-edit");
  const btnDeleteLineModal = document.getElementById("btn-delete-line-modal");
  const routeEditorTabs = document.getElementById("route-editor-tabs");
  const rtabRoutePanel = document.getElementById("rtab-route-panel");
  const rtabFleetPanel = document.getElementById("rtab-fleet-panel");
  const routeStopList = document.getElementById("route-stop-list");
  const fleetAvgInfo = document.getElementById("fleet-avg-info");
  const fleetListEl = document.getElementById("fleet-list");
  const btnFleetRepairAll = document.getElementById("btn-fleet-repair-all");
  const routeMgmtBox = document.getElementById("route-mgmt-box");
  const vehicle3dCanvas = document.getElementById("vehicle-3d-canvas");
  const showroomCaption = document.getElementById("showroom-caption");
  const btnFleetAddBus = document.getElementById("btn-fleet-add-bus");

  const loanOverlay = document.getElementById("loan-overlay");
  const btnBank = document.getElementById("btn-bank");
  const btnCloseLoan = document.getElementById("btn-close-loan");
  const loanModalTitle = document.getElementById("loan-modal-title");
  const loanModalSub = document.getElementById("loan-modal-sub");
  const bankSummary = document.getElementById("bank-summary");
  const bankActiveBox = document.getElementById("bank-active-box");
  const bankOffersWrap = document.getElementById("bank-offers-wrap");
  const loanChoices = document.getElementById("loan-choices");
  const bankNote = document.getElementById("bank-note");

  const btnStart = document.getElementById("btn-start");
  const btnPlayAgain = document.getElementById("btn-play-again");
  const dbSaveStatusEl = document.getElementById("db-save-status");
  const playerNameInput = document.getElementById("player-name-input");
  const welcomeBackBox = document.getElementById("welcome-back-box");
  const wbNameEl = document.getElementById("wb-name");
  const nameEntryBox = document.getElementById("name-entry-box");
  const loginErrorEl = document.getElementById("login-error");
  const routeTypePicker = document.getElementById("route-type-picker");
  const newLineOverlay = document.getElementById("new-line-overlay");
  const btnCloseNewLine = document.getElementById("btn-close-new-line");
  const newLineChoices = document.getElementById("new-line-choices");
  const btnViewFinal = document.getElementById("btn-view-final");
  const reviewBar = document.getElementById("review-bar");
  const reviewReasonEl = document.getElementById("review-reason");
  const btnBackSummary = document.getElementById("btn-back-summary");
  const btnReviewRestart = document.getElementById("btn-review-restart");
  const btnPause = document.getElementById("btn-pause");
  const btnSpeed1 = document.getElementById("btn-speed1");
  const btnSpeed2 = document.getElementById("btn-speed2");
  const btnMapStyle = document.getElementById("btn-map-style");
  const btnRoads = document.getElementById("btn-roads");
  const btnMute = document.getElementById("btn-mute");
  const btnRestart = document.getElementById("btn-restart");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const btnZoomReset = document.getElementById("btn-zoom-reset");
  const btnBuyBus = document.getElementById("btn-buy-bus");
  const btnBuyLine = document.getElementById("btn-buy-line");
  const btnBuyUpgrade = document.getElementById("btn-buy-upgrade");
  const btnBuyRoad = document.getElementById("btn-buy-road");
  const btnPromo = document.getElementById("btn-promo");
  const btnClearLine = document.getElementById("btn-clear-line");

  const costBusEl = document.getElementById("cost-bus");
  const costLineEl = document.getElementById("cost-line");
  const costUpgradeEl = document.getElementById("cost-upgrade");
  const costRoadEl = document.getElementById("cost-road");
  const costPromoEl = document.getElementById("cost-promo");
  const legendRivalEl = document.getElementById("legend-rival");

  const scName = document.getElementById("sc-name");
  const scSub = document.getElementById("sc-sub");
  const scCoords = document.getElementById("sc-coords");
  const scStory = document.getElementById("sc-story");
  const scWait = document.getElementById("sc-wait");
  const storyIntroOverlay = document.getElementById("story-intro-overlay");
  const storyIntroGreeting = document.getElementById("story-intro-greeting");
  const btnStoryStart = document.getElementById("btn-story-start");
  const scLvl = document.getElementById("sc-lvl");
  const scUpgradeBtn = document.getElementById("sc-upgrade-btn");
  const scTerminalBtn = document.getElementById("sc-terminal-btn");
  const scClose = document.getElementById("sc-close");

  // Realistic daily passenger purposes mapped to real Kabupaten Kuningan hubs & 5 neighboring AKDP cities
  const CAT_INFO = {
    pasar: { label: "Ke Pasar", color: "#ea580c", shape: "square" },
    rs: { label: "Ke RS", color: "#dc2626", shape: "cross" },
    sekolah: { label: "Sekolah", color: "#2563eb", shape: "diamond" },
    cafe: { label: "Ke Cafe", color: "#92400e", shape: "hex" },
    wisata: { label: "Wisata", color: "#0d9488", shape: "triangle" },
    kerja: { label: "Kerja", color: "#334155", shape: "circle" },
    luarkota: { label: "Luar Kota (AKDP)", color: "#4338ca", shape: "star" },
    pulang: { label: "Pulang (Desa/Rumah)", color: "#475569", shape: "house" },
  };

  // Multi-purpose facilities around each real Kabupaten Kuningan halte/terminal!
  const NODE_PURPOSES_MAP = {
    alun: ["kerja", "rs", "sekolah", "pasar"], // Pusat kota: Pendopo/Kantor, RSUD 45, UNIKU/SMAN 1-2, Pasar Baru/Kepuh
    garawangi: ["pasar", "sekolah", "kerja"],
    kadugede: ["sekolah", "pasar", "kerja"],
    linggarjati: ["wisata", "cafe", "rs"],
    waduk: ["wisata", "cafe"],
    cibulan: ["wisata", "cafe", "sekolah"],
    sangkanhurip: ["cafe", "wisata"],
    palutungan: ["cafe", "wisata"],
    ciawigebang: ["rs", "pasar", "kerja", "sekolah"],
    mandirancan: ["kerja", "sekolah", "pasar"],
    cicerem: ["wisata", "cafe"],
    luragung: ["pasar", "sekolah", "kerja"],
    maleber: ["sekolah", "pasar"],
    ciniru: ["rs", "pasar"],
    subang: ["wisata", "pasar"],
    cidahu: ["pasar", "kerja"],
    cibingbin: ["kerja", "pasar", "rs"],
  };

  // Quiet/suburban/border areas act as residential home origins (morning outbound, afternoon/evening return!)
  const RESIDENTIAL_NODE_IDS = new Set([
    "garawangi", "kadugede", "cibulan", "palutungan", "mandirancan",
    "luragung", "maleber", "ciniru", "subang", "cidahu", "cibingbin",
  ]);

  // Authentic primary icon purpose per node id (keeps map visually clean while node accepts all NODE_PURPOSES_MAP!)
  const NODE_PURPOSE_MAP = {
    alun: "kerja",          // Kuningan Kota: Pemda & perkantoran
    garawangi: "pasar",     // Sentra Pasar Garawangi
    kadugede: "sekolah",    // Kawasan sekolah & kampus barat daya
    linggarjati: "wisata",  // Gedung Naskah Linggarjati
    waduk: "wisata",        // Waduk Darma
    cibulan: "wisata",      // Wisata Ikan Dewa Cibulan
    sangkanhurip: "cafe",   // Resto, cafe & penginapan
    palutungan: "cafe",     // Coffee shop & kuliner lereng Ciremai
    ciawigebang: "rs",      // RS KMC / layanan kesehatan & simpul timur
    mandirancan: "kerja",   // Komuter kerja utara
    cicerem: "wisata",      // Telaga Biru Cicerem
    luragung: "pasar",      // Pasar Timur Luragung
    maleber: "sekolah",     // Kawasan sekolah & ponpes
    ciniru: "rs",           // Layanan kesehatan perbukitan selatan
    subang: "wisata",       // Wisata lembah selatan
    cidahu: "pasar",        // Pasar & niaga timur laut
    cibingbin: "kerja",     // Simpul kerja perbatasan Jateng
  };

  const MOUNTAIN_NODE_IDS = new Set(["palutungan", "ciniru", "subang"]);
  const isMountainNode = (nd) => Boolean(nd && MOUNTAIN_NODE_IDS.has(nd.id));

  function typeToCat(t, id) {
    if (t === "external") return "luarkota";
    if (id && NODE_PURPOSE_MAP[id]) return NODE_PURPOSE_MAP[id];
    if (t === "heritage" || t === "water" || t === "mountain") return "wisata";
    return "kerja";
  }

  function nodeAcceptsCat(node, cat) {
    if (!node || !node.unlocked) return false;
    if (cat === "pulang") return Boolean(node.isResidential);
    return node.cat === cat || (Array.isArray(node.cats) && node.cats.includes(cat));
  }

  // 3 Distinct Route Types with DIFFERENT cost, bus price, tariff, upkeep, expansion limit & special facility!
  const ROUTE_TYPES = {
    angdes: {
      id: "angdes",
      icon: "🚐",
      label: "Angkutan Desa",
      short: "Angdes",
      openCost: 90,
      busCost: 60,
      baseFare: 8,
      lineUpkeep: 6,
      switchCost: 0,
      speedMult: 0.92,
      dash: [8, 5],
      lineWidth: 4.8,
      baseMaxStops: 4,
      expandStep: 2,
      expandCost: 35,
      expandLabel: "Izin Trayek Desa (+2 titik)",
      maxBuses: 4,
      facilityName: "Pos Pangkalan Desa",
      facilityCost: 30,
      facilityDesc: "-25% biaya harian jalur ini",
      allowedClasses: ["angkot", "elf"],
      desc: "Murah & lincah untuk desa/gunung. Maks 4 titik awal (ekspansi +2).",
    },
    umum: {
      id: "umum",
      icon: "🚌",
      label: "Angkutan Umum",
      short: "Umum",
      openCost: 140,
      busCost: 80,
      baseFare: 12,
      lineUpkeep: 10,
      switchCost: 45,
      speedMult: 1.0,
      dash: [],
      lineWidth: 6.4,
      baseMaxStops: 6,
      expandStep: 2,
      expandCost: 65,
      expandLabel: "Izin Koridor Kota (+2 titik)",
      maxBuses: 6,
      facilityName: "Halte Terpadu / Shelter",
      facilityCost: 55,
      facilityDesc: "+14% kecepatan & naik-turun cepat",
      allowedClasses: ["angkot", "elf", "medium"],
      desc: "Trayek utama antar-kecamatan. Maks 6 titik awal (ekspansi +2).",
    },
    luar_kota: {
      id: "luar_kota",
      icon: "🚍",
      label: "Jalur Luar Kota",
      short: "Luar Kota",
      openCost: 210,
      busCost: 125,
      baseFare: 24,
      lineUpkeep: 18,
      switchCost: 95,
      speedMult: 1.18,
      dash: [],
      lineWidth: 8.2,
      baseMaxStops: 3,
      expandStep: 1,
      expandCost: 110,
      expandLabel: "Izin AKDP Provinsi (+1 titik)",
      maxBuses: 8,
      facilityName: "Agen Tiket & Loket AKDP",
      facilityCost: 85,
      facilityDesc: "+Rp 6rb tarif/penumpang luar kota",
      allowedClasses: ["elf", "medium", "bigbus"],
      desc: "Akses 6 tujuan luar kota (KOTA CIREBON, KAB. CIREBON, MAJALENGKA, BREBES, CIAMIS, BANJAR)! Tarif Rp 24rb & Big Bus.",
    },
  };

  // External neighboring gateway cities connected to Kabupaten Kuningan by AKDP corridors
  const EXTERNAL_NODES = [
    {
      id: "kota_cirebon",
      name: "Kota Cirebon",
      short: "KOTA CIREBON",
      sub: "Terminal Harjamukti • Luar Kota Utara",
      type: "external",
      lat: -6.7420,
      lon: 108.5560,
      x: 518,
      y: 42,
      unlockWave: 0,
      demandBase: 1.2,
      isExternal: true,
    },
    {
      id: "kab_cirebon",
      name: "Kab. Cirebon",
      short: "KAB. CIREBON",
      sub: "Sumber / Sedong • Luar Kota Timur Laut",
      type: "external",
      lat: -6.8200,
      lon: 108.5960,
      x: 622,
      y: 168,
      unlockWave: 0,
      demandBase: 1.15,
      isExternal: true,
    },
    {
      id: "majalengka",
      name: "Kab. Majalengka",
      short: "MAJALENGKA",
      sub: "Gerbang Luar Kota Barat (AKDP)",
      type: "external",
      lat: -6.8361,
      lon: 108.2279,
      x: 68,
      y: 540,
      unlockWave: 0,
      demandBase: 1.15,
      isExternal: true,
    },
    {
      id: "brebes",
      name: "Kab. Brebes (Jateng)",
      short: "BREBES",
      sub: "Gerbang Luar Kota Timur (AKDP)",
      type: "external",
      lat: -6.8716,
      lon: 109.0372,
      x: 1125,
      y: 430,
      unlockWave: 0,
      demandBase: 1.1,
      isExternal: true,
    },
    {
      id: "ciamis",
      name: "Kab. Ciamis",
      short: "CIAMIS",
      sub: "Gerbang Luar Kota Selatan (AKDP)",
      type: "external",
      lat: -7.3266,
      lon: 108.3536,
      x: 355,
      y: 1068,
      unlockWave: 0,
      demandBase: 1.1,
      isExternal: true,
    },
    {
      id: "banjar",
      name: "Kota Banjar",
      short: "KOTA BANJAR",
      sub: "Gerbang Luar Kota Tenggara (AKDP)",
      type: "external",
      lat: -7.3728,
      lon: 108.5322,
      x: 885,
      y: 1042,
      unlockWave: 0,
      demandBase: 1.05,
      isExternal: true,
    },
  ];

  // Player & Local Excel Database session info
  // Later, to switch to Google Sheets, set GOOGLE_SHEETS_WEBHOOK_URL in server.py (or here).
  let currentPlayer = {
    name: localStorage.getItem("jalur_kuningan_player_name") || "",
    deviceId: "",
    deviceSignature: "",
    timezone: "",
    locale: "",
    location: "",
    deviceType: "Desktop",
    osBrowser: "Browser",
    screen: "",
    gpsLat: null,
    gpsLon: null,
    gpsAccuracy: null,
    gpsStatus: "Menunggu izin",
    city: "",
    district: "",
    village: "",
    address: "",
  };
  // Paste your deployed Google Apps Script Web App URL here when hosting on GitHub Pages / Netlify
  const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbw4aDpDmPFZkYumCO4LrBNh6i4HgnVrqI-3IIKnmaukyERwskjtPRkzxCA-wNPhOLfY/exec";

  let lastSavedPayload = null;
  let newLineModalActive = false;
  let gameStartRealTime = 0;

  const PRESET_COLORS = [
    "#d97706", "#15803d", "#0284c7", "#dc2626", "#7c3aed",
    "#0d9488", "#ea580c", "#db2777", "#2563eb", "#4b5563",
  ];

  const BUS_CLASSES = {
    angkot: { label: "Angkot Wisata", cap: 4, speedMult: 1.0, wearMult: 1.0, upkeep: 10, refund: 25, next: "elf", nextCost: 55 },
    elf: { label: "Elf / Minibus", cap: 7, speedMult: 1.14, wearMult: 0.86, upkeep: 15, refund: 42, next: "medium", nextCost: 95 },
    medium: { label: "Bus Medium", cap: 10, speedMult: 1.2, wearMult: 0.72, upkeep: 20, refund: 65, next: "bigbus", nextCost: 135 },
    bigbus: { label: "Big Bus Eksekutif", cap: 14, speedMult: 1.26, wearMult: 0.62, upkeep: 28, refund: 95, next: null, nextCost: 0 },
  };

  let vehicle3d = null;
  let selectedBusIdFor3D = null;
  let lineCounter = 2;

  const BUS_MODS = [
    { id: "ac", icon: "❄️", label: "AC Kabin", desc: "+Rp 4rb/penumpang", cost: 40 },
    { id: "suspensi", icon: "🛞", label: "Suspensi Gunung", desc: "-40% aus & anti-lambat bukit", cost: 45 },
    { id: "turbo", icon: "⚡", label: "Mesin Turbo", desc: "+22% kecepatan", cost: 50 },
  ];

  let busSeq = 1;
  let routeEditorTab = "route";

  // Real regional transit lines (starter: Angkutan Umum & Angkutan Desa; unlock up to 5 including Luar Kota!)
  const LINE_DEFS = [
    { id: 0, name: "Emas", full: "Jalur Emas", color: "#d97706", dark: "#92400e", routeType: "umum" },
    { id: 1, name: "Desa Ciremai", full: "Jalur Desa Ciremai", color: "#15803d", dark: "#14532d", routeType: "angdes" },
    { id: 2, name: "Lintas CRB", full: "Jalur Lintas CRB", color: "#4338ca", dark: "#312e81", routeType: "luar_kota" },
    { id: 3, name: "Timur", full: "Jalur Timur", color: "#dc2626", dark: "#991b1b", routeType: "umum" },
    { id: 4, name: "Selatan", full: "Jalur Selatan", color: "#7c3aed", dark: "#4c1d95", routeType: "angdes" },
  ];

  // Authentic local stories shown as speech bubbles when each region unlocks (& inside Station Inspector!)
  const NODE_STORIES = {
    alun: "Alun-Alun Kuningan jadi pusat gerak warga sejak ANGKU mengambil alih trayek kota.",
    linggarjati: "Pengelola Gedung Naskah: \"Wisatawan sejarah ramai datang, butuh bus yang nyaman & tepat waktu!\"",
    waduk: "Nelayan & pedagang Waduk Darma: \"Akhir pekan selalu padat, kami senang Pemda hadir kelola angkutan!\"",
    cibulan: "Warga Jalaksana: \"Pengunjung Ikan Dewa Cibulan makin banyak, jangan biarkan mereka antre lama.\"",
    palutungan: "Warga lereng Ciremai: \"Udara sejuk Palutungan jadi incaran pendaki, tolong buka jalur ke kota!\"",
    garawangi: "Pedagang Pasar Garawangi: \"Hasil kebun & sayur kami siap dikirim ke pusat kota tiap pagi!\"",
    sangkanhurip: "Pengelola Air Panas: \"Tamu penginapan berharap shuttle ANGKU lewat langsung ke Sangkanhurip.\"",
    kadugede: "Pelajar Kadugede: \"Terima kasih ANGKU! Ongkos jadi wajar untuk berangkat sekolah.\"",
    ciawigebang: "Warga Ciawigebang: \"Simpul niaga timur ini selalu sibuk, kami butuh armada rutin!\"",
    mandirancan: "Warga perbatasan utara: \"Banyak pekerja dari arah Cirebon turun di Mandirancan.\"",
    cicerem: "Pengelola Telaga Biru Cicerem: \"Wisatawan muda rela antre demi foto air biru kami!\"",
    luragung: "Warga Luragung: \"Dari timur ke pusat Kuningan terasa jauh kalau angkutannya jarang lewat.\"",
    maleber: "Petani Maleber: \"Kami butuh angkutan desa yang tahan jalan menanjak.\"",
    ciniru: "Warga perbukitan Ciniru: \"Tolong jangan lupakan desa kami di selatan!\"",
    subang: "Warga Lembah Subang: \"Jarak kami cukup jauh dari kota — ANGKU jadi harapan akses utama.\"",
    cidahu: "Warga Cidahu: \"Perlu sambungan trayek ke pasar timur agar ekonomi desa bergerak.\"",
    cibingbin: "Warga Cibingbin: \"Kami di perbatasan Jawa Tengah ingin terhubung ke ibu kota Kuningan!\"",
    kota_cirebon: "Penumpang AKDP Kota Cirebon: \"Banyak warga bekerja, belanja & kuliah di pusat Kota Cirebon!\"",
    kab_cirebon: "Penumpang AKDP Kab. Cirebon: \"Warga Beber, Sedong & Sumber terhubung harian ke Kuningan!\"",
    majalengka: "Penumpang AKDP Majalengka: \"Koneksi lintas barat ini mempermudah keluarga & dagangan.\"",
    brebes: "Penumpang AKDP Brebes: \"Akses timur Kuningan–Ciledug–Brebes ramai pedagang & pekerja lintas provinsi!\"",
    ciamis: "Penumpang AKDP Ciamis: \"Jalur selatan ini diandalkan mahasiswa, pedagang & warga Ciamis–Kuningan!\"",
    banjar: "Penumpang AKDP Banjar: \"Warga tenggara berharap ada bus rutin langsung Kuningan–Kota Banjar!\"",
  };

  // Story reactions per mission giver (happy/thankful when completed, disappointed when failed!)
  const MISSION_REACTIONS = {
    bupati: {
      narratives: [
        "Bupati Kuningan: \"Warga menunggu gebrakan nyata sejak Pemda mengambil alih angkutan dari swasta.\"",
        "Bupati Kuningan: \"Saya percaya CEO ANGKU mampu membuktikan BUMD daerah bisa lebih rapi & terpercaya.\"",
      ],
      ok: (nm) => `🏛️ Bupati Kuningan senang: "Terima kasih, ${nm}! Kinerja ANGKU luar biasa, warga sangat terbantu!"`,
      fail: (nm) => `🏛️ Bupati Kuningan kecewa: "Saya menyayangkan target ini meleset, ${nm}. Tolong evaluasi segera!"`,
    },
    inspektorat: {
      narratives: [
        "Inspektorat Daerah: \"Sesuai mandat pengelolaan dana publik, kami wajib memeriksa ketertiban operasional ANGKU.\"",
      ],
      ok: (nm) => `🔍 Inspektorat mengapresiasi: "Terima kasih, ${nm}. Tata kelola ANGKU dinyatakan tertib & layak!"`,
      fail: (nm) => `🔍 Inspektorat kecewa: "Temuan audit belum memuaskan, ${nm}. Kami terpaksa menjatuhkan sanksi."`,
    },
    aspirasi: {
      narratives: [
        "Perwakilan Warga: \"Sejak dikelola ANGKU, kami merasa suara masyarakat akhirnya didengar.\"",
      ],
      ok: (nm) => `📣 Warga berterima kasih: "Hatur nuhun, CEO ${nm}! Layanan ANGKU benar-benar memanjakan warga!"`,
      fail: (nm) => `📣 Warga kecewa: "Kami sudah berharap banyak pada ANGKU, tapi usulan ini belum terwujud."`,
    },
    keluhan: {
      narratives: [
        "Laporan Warga: \"Mohon segera ditangani sebelum masyarakat kembali beralih ke angkutan lain!\"",
      ],
      ok: (nm) => `😊 Warga lega: "Terima kasih respons cepatnya, ${nm}! Keluhan kami tertangani dengan baik."`,
      fail: (nm) => `😤 Warga kecewa berat: "Keluhan kami diabaikan! Kepercayaan pada ANGKU menurun."`,
    },
    penumpang: {
      narratives: [
        "Suara Penumpang: \"Setiap rombongan punya tujuan berbeda — semoga armada ANGKU selalu siap melayani.\"",
      ],
      ok: (nm) => `🎫 Penumpang senang: "Terima kasih, ${nm}! Perjalanan bersama ANGKU nyaman dan tepat waktu!"`,
      fail: (nm) => `🎫 Penumpang kecewa: "Sayang sekali armada belum memadai. Banyak rombongan batal berangkat."`,
    },
  };

  let speechBubbles = []; // { nodeId, text, life, maxLife }
  let storyIntroActive = false;

  const UNLOCK_SCHEDULE = [
    { day: 2, ids: ["palutungan", "sangkanhurip"], msg: "Kawasan wisata Palutungan & Sangkanhurip dibuka!" },
    { day: 3, ids: ["ciawigebang"], msg: "Simpul timur-utara Ciawigebang mulai beroperasi!" },
    { day: 4, ids: ["mandirancan", "cicerem"], msg: "Gerbang utara Mandirancan & Telaga Biru Cicerem dibuka!" },
    { day: 5, ids: ["luragung", "maleber"], msg: "Koridor timur Luragung & Maleber aktif melayani!" },
    { day: 6, ids: ["ciniru", "subang"], msg: "Jalur perbukitan selatan Ciniru & Subang dibuka!" },
    { day: 7, ids: ["cidahu"], msg: "Kecamatan Cidahu resmi bergabung ke jaringan!" },
    { day: 8, ids: ["cibingbin"], msg: "Seluruh Kuningan terhubung hingga Cibingbin (perbatasan Jateng)!" },
  ];

  const LOAN_PACKAGES = [
    {
      id: "ringan",
      icon: "💵",
      title: "Pinjaman Ringan",
      principal: 150,
      amountDue: 180,
      termDays: 3,
      interestLabel: "Bunga 20%",
    },
    {
      id: "usaha",
      icon: "💼",
      title: "Pinjaman Usaha",
      principal: 280,
      amountDue: 350,
      termDays: 4,
      interestLabel: "Bunga 25%",
    },
    {
      id: "darurat",
      icon: "🏦",
      title: "Dana Darurat Besar",
      principal: 450,
      amountDue: 600,
      termDays: 5,
      interestLabel: "Bunga 33%",
    },
  ];

  const EVENTS = [
    {
      id: "festival_darma",
      title: "🌊 Festival Waduk Darma — lonjakan wisatawan (+50% tarif wisata!)",
      duration: 24,
      targetCat: "wisata",
      fareMult: 1.5,
      demandMult: 1.45,
      speedMult: 1,
      upkeepMult: 1,
      warn: false,
    },
    {
      id: "kabut_ciremai",
      title: "🌫️ Kabut Tebal Ciremai — armada lereng melambat, tarif cafe +60%!",
      duration: 22,
      targetCat: "cafe",
      fareMult: 1.6,
      demandMult: 1.25,
      speedMult: 1,
      upkeepMult: 1,
      fog: true,
      warn: true,
    },
    {
      id: "longsor_selatan",
      title: "🌧️ Hujan Deras & Longsor — kecepatan turun 30%!",
      duration: 22,
      targetCat: null,
      fareMult: 1,
      demandMult: 1.15,
      speedMult: 0.7,
      upkeepMult: 1.15,
      rain: true,
      repairCost: 40,
      repairLabel: "Tangani -Rp 40rb",
      warn: true,
    },
    {
      id: "bbm_naik",
      title: "⛽ Kenaikan Harga BBM — biaya operasional harian naik +50%!",
      duration: 26,
      targetCat: null,
      fareMult: 1,
      demandMult: 1.1,
      speedMult: 0.95,
      upkeepMult: 1.5,
      warn: true,
    },
    {
      id: "jalan_rusak",
      title: "🛠️ Jalan Berlubang — semua armada melambat 25%!",
      duration: 24,
      targetCat: null,
      fareMult: 1,
      demandMult: 1,
      speedMult: 0.75,
      upkeepMult: 1.1,
      roadwork: true,
      repairCost: 45,
      repairLabel: "Tambal -Rp 45rb",
      warn: true,
    },
    {
      id: "macet_wisata",
      title: "🚦 Macet Pasar & Kuliner — penumpang pasar membludak, laju -18%!",
      duration: 22,
      targetCat: "pasar",
      fareMult: 1.3,
      demandMult: 1.55,
      speedMult: 0.82,
      upkeepMult: 1,
      warn: true,
    },
    {
      id: "ekonomi_lemah",
      title: "📉 Ekonomi Lemah — daya beli turun, tarif -30% & penumpang -35%!",
      duration: 28,
      targetCat: null,
      fareMult: 0.7,
      globalFareMult: 0.7,
      demandMult: 0.65,
      speedMult: 1,
      upkeepMult: 1.1,
      economyTint: true,
      repairCost: 30,
      repairLabel: "Promo -Rp 30rb",
      isPromoAction: true,
      warn: true,
    },
    {
      id: "penumpang_sepi",
      title: "🪫 Hari Sepi — penumpang kurang (-55%)! Waspadai biaya harian.",
      duration: 24,
      targetCat: null,
      fareMult: 0.85,
      globalFareMult: 0.85,
      demandMult: 0.45,
      speedMult: 1,
      upkeepMult: 1,
      repairCost: 30,
      repairLabel: "Promo -Rp 30rb",
      isPromoAction: true,
      warn: true,
    },
    {
      id: "pesaing_online",
      title: "🛵 Perang Promo Transportasi Online — ojol serobot penumpang & tarif -20%!",
      duration: 28,
      targetCat: null,
      fareMult: 0.8,
      globalFareMult: 0.8,
      demandMult: 0.9,
      speedMult: 1,
      upkeepMult: 1,
      rivalBoost: true,
      repairCost: 30,
      repairLabel: "Tanding Promo -Rp 30rb",
      isPromoAction: true,
      warn: true,
    },
    {
      id: "liburan_linggarjati",
      title: "🏛️ Pekan Sejarah Linggarjati — ramai kunjungan wisata (+50% tarif!)",
      duration: 22,
      targetCat: "wisata",
      fareMult: 1.5,
      demandMult: 1.45,
      speedMult: 1,
      upkeepMult: 1,
      warn: false,
    },
  ];

  const DAY_LENGTH_SEC = 48; // 1 full 24-hour cycle = 48s at 1x speed (1 game hour = 2s real)

  function getGameClock() {
    const frac = ((dayTimer % DAY_LENGTH_SEC) + DAY_LENGTH_SEC) % DAY_LENGTH_SEC / DAY_LENGTH_SEC;
    const totalMin = Math.floor(frac * 1440);
    const hour = Math.floor(totalMin / 60) % 24;
    const min = totalMin % 60;
    const str = `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
    let phase = "☀️ Siang";
    let hint = "Jam Wisata & Siang";
    let demandMult = 1.05;
    let tint = "rgba(255, 255, 255, 0)";
    if (hour >= 5 && hour < 8) {
      phase = "🌅 Pagi";
      hint = hour < 7 ? "Pasar & Berangkat Sekolah" : "Berangkat Sekolah & Kerja";
      demandMult = 1.32;
      tint = "rgba(251, 191, 36, 0.06)";
    } else if (hour >= 8 && hour < 12) {
      phase = "☀️ Pagi-Siang";
      hint = "RS, Kantor & Wisata";
      demandMult = 1.12;
      tint = "rgba(255, 255, 255, 0)";
    } else if (hour >= 12 && hour < 16) {
      phase = "☀️ Siang";
      hint = hour >= 13 ? "Pulang Sekolah & Wisata" : "Istirahat & Wisata";
      demandMult = 1.18;
      tint = "rgba(255, 248, 220, 0.04)";
    } else if (hour >= 16 && hour < 20) {
      phase = "🌇 Sore";
      hint = hour < 18 ? "Pulang Kerja & Cafe" : "Pulang & Nongkrong Cafe";
      demandMult = 1.34;
      tint = "rgba(234, 88, 12, 0.08)";
    } else if (hour >= 20 && hour < 24) {
      phase = "🌙 Malam";
      hint = "Cafe, Pulang & Luar Kota";
      demandMult = 0.62;
      tint = "rgba(30, 58, 138, 0.14)";
    } else {
      phase = "🌌 Dini Hari";
      hint = "Sepi • AKDP / IGD";
      demandMult = 0.28;
      tint = "rgba(15, 23, 42, 0.20)";
    }
    return { hour, min, str, phase, hint, demandMult, tint };
  }
  const WORLD_W = MAP.meta.worldW;
  const WORLD_H = MAP.meta.worldH;

  // Approximate km per world pixel using longitude span at Kuningan latitude (~-7°)
  const kmSpanLon = (MAP.meta.maxLon - MAP.meta.minLon) * 111.32 * Math.cos((-7.0 * Math.PI) / 180);
  const boundaryXs = MAP.boundary.map((p) => p[0]);
  const mapPixelSpanX = Math.max(...boundaryXs) - Math.min(...boundaryXs);
  const KM_PER_PX = kmSpanLon / Math.max(1, mapPixelSpanX);

  // Camera state
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  const cam = { x: WORLD_W / 2, y: WORLD_H / 2, zoom: 1 };

  // Pre-rendered offscreen map layers (base terrain + roads overlay)
  let baseMapCanvas = null;
  let roadsCanvas = null;
  let showRoads = true;
  let mapStyle = "gmap"; // "gmap" (crisp Google Maps vector style) | "atlas" (warm illustrated atlas)
  const ROAD_DATA = window.KUNINGAN_ROADS || { roads: [], paths: {}, labels: [], pois: [] };
  const pathMetaCache = {};

  function getRoadPath(idA, idB) {
    if (!idA || !idB || idA === idB) return null;
    const key = idA < idB ? `${idA}|${idB}` : `${idB}|${idA}`;
    const raw = ROAD_DATA.paths && ROAD_DATA.paths[key];
    if (!raw || raw.length < 2) {
      const a = nodeById[idA];
      const b = nodeById[idB];
      if (!a || !b) return null;
      return [[a.x, a.y], [b.x, b.y]];
    }
    return idA < idB ? raw : [...raw].reverse();
  }

  function getPathMeta(idA, idB) {
    const key = idA < idB ? `${idA}|${idB}` : `${idB}|${idA}`;
    if (pathMetaCache[key]) return pathMetaCache[key];
    const pts = (ROAD_DATA.paths && ROAD_DATA.paths[key]) || null;
    if (!pts || pts.length < 2) {
      const a = nodeById[idA];
      const b = nodeById[idB];
      const d = a && b ? Math.hypot(b.x - a.x, b.y - a.y) : 1;
      return { pts: a && b ? [[a.x, a.y], [b.x, b.y]] : [[0, 0], [1, 1]], cum: [0, d], total: d };
    }
    const cum = [0];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      cum.push(total);
    }
    const meta = { pts, cum, total: Math.max(1, total) };
    pathMetaCache[key] = meta;
    return meta;
  }

  function sampleRoadPosition(idA, idB, t) {
    const clampedT = Math.max(0, Math.min(1, t));
    const forward = idA < idB;
    const meta = getPathMeta(idA, idB);
    const target = (forward ? clampedT : 1 - clampedT) * meta.total;
    const pts = meta.pts;
    const cum = meta.cum;
    let idx = 0;
    while (idx < cum.length - 2 && cum[idx + 1] < target) idx++;
    const segLen = Math.max(0.0001, cum[idx + 1] - cum[idx]);
    const localT = (target - cum[idx]) / segLen;
    const p0 = pts[idx];
    const p1 = pts[idx + 1];
    const x = p0[0] + (p1[0] - p0[0]) * localT;
    const y = p0[1] + (p1[1] - p0[1]) * localT;
    const rawAng = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
    const angle = forward ? rawAng : rawAng + Math.PI;
    return { x, y, angle, total: meta.total };
  }

  function roadLengthPx(idA, idB) {
    return getPathMeta(idA, idB).total;
  }

  // Game state
  let mode = "challenge"; // "challenge" | "sandbox"
  let running = false;
  let paused = false;
  let speed = 1;
  let simTime = 0;
  let day = 1;
  let dayTimer = 0;
  let score = 0;
  let stolenByRival = 0;
  let deliveredByCat = { pasar: 0, rs: 0, sekolah: 0, cafe: 0, wisata: 0, kerja: 0, luarkota: 0 };
  let promoTimer = 0; // seconds of active passenger/anti-rival promo campaign
  let money = 120; // in "ribu rupiah" (Rp 120rb)
  let lives = 3;
  let maxLives = 3;
  let satisfaction = 85; // Indeks Kepuasan Warga (0 - 100%)
  let bestScore = parseInt(localStorage.getItem("jalur_kuningan_best") || "0", 10) || 0;
  let roadLevel = 0; // global speed upgrade
  let unlockedLines = 2;
  let selectedLineId = 0;
  let inspectedNodeId = null;
  let activeEvent = null;
  let nextEventAt = 24;
  let nextPenaltyAt = 38;
  let nextMissionAt = 18;
  let nextMilestoneDay = 3;
  let milestoneActive = false;
  let loanModalActive = false;
  let routeEditActive = false;
  let dishubModalActive = false;
  let dishubTab = "all";
  let editSelectedColor = "#d97706";
  let activeLoan = null; // { packageId, title, principal, amountDue, startDay, dueDay, termDays }
  let loanPromptedAtZero = false;
  let viewingFinalState = false;
  let lastGameOverReason = "";
  let incidentLog = []; // { day, icon, title, kind }
  let issueCounts = {}; // aggregated issue type counts for resume
  let missions = []; // ANGKU / Dishub: Request Bupati, Inspeksi Inspektorat, Aspirasi Masyarakat, Keluhan Masyarakat
  let missionSeq = 1;
  let missionsCompletedCount = 0;
  let missionsFailedCount = 0;
  let unlockedWavesSet = new Set();
  let bannerTimer = 0;
  let shakeTime = 0;
  let firstConnectHintDone = false;

  // Interactive new-player tutorial state
  let tutorialActive = false;
  let tutorialStep = 0;
  let tutorialConnectedDone = false;
  let tutorialAutoPaused = false;
  const TUTORIAL_STORAGE_KEY = "angku_tutorial_done";
  const tutorialCard = document.getElementById("tutorial-card");
  const tutStepNum = document.getElementById("tut-step-num");
  const tutIcon = document.getElementById("tut-icon");
  const tutTitle = document.getElementById("tut-title");
  const tutText = document.getElementById("tut-text");
  const tutDoneTag = document.getElementById("tut-done-tag");
  const tutDots = document.getElementById("tut-dots");
  const btnTutPrev = document.getElementById("btn-tut-prev");
  const btnTutNext = document.getElementById("btn-tut-next");
  const btnTutSkip = document.getElementById("btn-tut-skip");
  const btnTutorial = document.getElementById("btn-tutorial");

  const TUTORIAL_STEPS = [
    {
      icon: "🛣️",
      title: "1. Sambungkan Rute Pertama",
      text: "Tarik garis (drag) dari satu titik Halte ke titik lain — contohnya dari <strong>Kuningan Kota</strong> ke <strong>Garawangi</strong> (ikuti panah berkedip di peta). Jalur otomatis mengikuti jalan utama!",
      spot: [],
      showArrow: true,
    },
    {
      icon: "🎫",
      title: "2. Kenali Tujuan Penumpang",
      text: "Tiap bentuk penumpang punya <strong>tujuan nyata</strong>: <strong>■ Pasar</strong>, <strong>✚ RS</strong>, <strong>◆ Sekolah</strong>, <strong>⬡ Cafe</strong>, <strong>▲ Wisata</strong>, <strong>● Kerja</strong>, & <strong>✦ Luar Kota</strong>. Antar sesuai bentuknya untuk dapat kas!",
      spot: ["#legend-box"],
    },
    {
      icon: "➕",
      title: "3. Tambah Armada di Jalur Padat",
      text: "Bila antrean penumpang mulai menumpuk atau jalur ramai, pilih jalur di panel kiri lalu klik tombol <strong>+ Armada</strong> untuk menambah bus/angkot! Ingat, setiap unit menambah <strong>Biaya/hr</strong>.",
      spot: ["#btn-buy-bus"],
    },
    {
      icon: "🚌",
      title: "4. Atur Jalur & Armada 3D",
      text: "Di panel kiri: <strong>seret ⋮⋮</strong> untuk mengurutkan jalur, klik <strong>✏️</strong> untuk ubah nama, warna, rute berputar (<strong>Loop</strong>), atau servis & modifikasi armada 3D (AC, Turbo, Suspensi).",
      spot: ["#routes-sidebar"],
    },
    {
      icon: "🏗️",
      title: "5. Upgrade Halte → Terminal",
      text: "<strong>Klik titik Halte</strong> mana pun di peta untuk menaikkan levelnya. Untuk membuka <strong>Jalur Luar Kota</strong> (Cirebon, Majalengka, Brebes, Ciamis & Banjar), Halte wajib di-upgrade jadi <strong>Terminal</strong>!",
      spot: ["#btn-buy-line"],
    },
    {
      icon: "🏛️",
      title: "6. Jaga Kas, Misi & Reputasi",
      text: "Pantau <strong>Biaya/hr</strong> & <strong>Kepuasan</strong>. Kerjakan tombol <strong>🏛️ Misi</strong> (Request Bupati/Warga), gunakan <strong>Promo</strong> untuk lawan ojol online, dan klik <strong>🏦 Bank</strong> jika kas mencapai Rp 0!",
      spot: ["#btn-dishub", "#btn-bank"],
    },
  ];

  function clearTutorialSpotlights() {
    for (const el of document.querySelectorAll(".tut-spotlight")) {
      el.classList.remove("tut-spotlight");
    }
  }

  function renderTutorialStep() {
    if (!tutorialCard) return;
    clearTutorialSpotlights();
    const st = TUTORIAL_STEPS[tutorialStep];
    if (!st) return;
    if (tutStepNum) tutStepNum.textContent = `${tutorialStep + 1} / ${TUTORIAL_STEPS.length}`;
    if (tutIcon) tutIcon.textContent = st.icon;
    if (tutTitle) tutTitle.textContent = st.title;
    if (tutText) tutText.innerHTML = st.text;
    if (tutDoneTag) tutDoneTag.classList.toggle("hidden", !(tutorialStep === 0 && tutorialConnectedDone));
    if (tutDots) {
      tutDots.innerHTML = TUTORIAL_STEPS.map((_, idx) => `<span class="tut-dot${idx === tutorialStep ? " active" : ""}"></span>`).join("");
    }
    if (btnTutPrev) btnTutPrev.disabled = tutorialStep === 0;
    if (btnTutNext) {
      btnTutNext.textContent = tutorialStep === TUTORIAL_STEPS.length - 1 ? "Mulai Main!" : "Lanjut →";
    }
    for (const sel of st.spot || []) {
      const el = document.querySelector(sel);
      if (el) el.classList.add("tut-spotlight");
    }
  }

  function openTutorial(resetStep = true) {
    if (!tutorialCard) return;
    if (resetStep) {
      tutorialStep = 0;
      tutorialConnectedDone = false;
    }
    tutorialActive = true;
    if (!paused) {
      paused = true;
      tutorialAutoPaused = true;
      setSpeedButtons();
    }
    if (hintPill) hintPill.classList.add("hidden");
    tutorialCard.classList.remove("hidden");
    renderTutorialStep();
  }

  function closeTutorial(markDone = true) {
    if (!tutorialCard) return;
    tutorialActive = false;
    clearTutorialSpotlights();
    tutorialCard.classList.add("hidden");
    if (hintPill) hintPill.classList.remove("hidden");
    if (markDone) {
      try { localStorage.setItem(TUTORIAL_STORAGE_KEY, "1"); } catch {}
    }
    if (tutorialAutoPaused) {
      paused = false;
      tutorialAutoPaused = false;
      setSpeedButtons();
    }
  }

  function drawTutorialArrow() {
    if (!tutorialActive || tutorialStep !== 0 || tutorialConnectedDone) return;
    const from = nodeById["alun"];
    const to = nodeById["garawangi"];
    if (!from || !to || !from.unlocked || !to.unlocked) return;
    const t = Date.now() / 1000;
    const pulse = 0.5 + 0.5 * Math.sin(t * 5);
    ctx.save();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 4.5 / Math.sqrt(Math.max(0.7, cam.zoom));
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -t * 36;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Moving bright bead showing drag direction from Kuningan Kota -> Garawangi
    const frac = (t * 0.65) % 1;
    const bx = from.x + (to.x - from.x) * frac;
    const by = from.y + (to.y - from.y) * frac;
    ctx.fillStyle = "#f59e0b";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bx, by, 7 + pulse * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pulsing highlight rings on both starter target nodes
    for (const nd of [from, to]) {
      ctx.strokeStyle = `rgba(245, 158, 11, ${0.45 + pulse * 0.45})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, 21 + pulse * 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Entities
  let nodes = [];
  let nodeById = {};
  let lines = []; // { id, name, full, color, dark, stations: [id...], buses: [], capacityLevel: 0 }
  let particles = [];
  let floatTexts = [];
  let pulseRings = [];
  let rivals = []; // online ride-hailing competitors stealing waiting passengers
  let spawnAccum = 0;
  let warnTick = 0;

  // Input / interaction state
  let hoverNode = null;
  let hoverPoi = null;
  let draggingRoute = null; // { lineId, fromNodeId, pointerWorldX, pointerWorldY, startScreenX, startScreenY, moved }
  let panning = null; // { startX, startY, camStartX, camStartY, moved }
  let pointerWorld = { x: WORLD_W / 2, y: WORLD_H / 2 };

  // Deterministic PRNG for procedural trees/rice fields
  function mulberry32(a) {
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function tracePoly(targetCtx, pts) {
    if (!pts || pts.length === 0) return;
    targetCtx.beginPath();
    targetCtx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      targetCtx.lineTo(pts[i][0], pts[i][1]);
    }
    targetCtx.closePath();
  }

  function buildOffscreenMaps() {
    const scale = 2; // crisp retina pre-render
    baseMapCanvas = document.createElement("canvas");
    baseMapCanvas.width = WORLD_W * scale;
    baseMapCanvas.height = WORLD_H * scale;
    const b = baseMapCanvas.getContext("2d");
    b.scale(scale, scale);

    // 1. Warm parchment background (neighboring regions)
    const bgGrad = b.createRadialGradient(WORLD_W * 0.45, WORLD_H * 0.48, 80, WORLD_W * 0.5, WORLD_H * 0.5, WORLD_W * 0.85);
    bgGrad.addColorStop(0, "#f2ebd8");
    bgGrad.addColorStop(1, "#e2d7be");
    b.fillStyle = bgGrad;
    b.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle cartographic lat/lon grid
    b.save();
    b.strokeStyle = "rgba(84, 72, 48, 0.08)";
    b.lineWidth = 1;
    for (let gx = 100; gx < WORLD_W; gx += 120) {
      b.beginPath();
      b.moveTo(gx, 0);
      b.lineTo(gx, WORLD_H);
      b.stroke();
    }
    for (let gy = 100; gy < WORLD_H; gy += 120) {
      b.beginPath();
      b.moveTo(0, gy);
      b.lineTo(WORLD_W, gy);
      b.stroke();
    }
    b.restore();

    // 2. Context roads outside Kabupaten Kuningan (soft faded)
    b.save();
    b.lineCap = "round";
    b.lineJoin = "round";
    for (const r of MAP.roadsOut) {
      b.strokeStyle = r.h === "t" ? "rgba(150, 134, 102, 0.32)" : "rgba(150, 134, 102, 0.2)";
      b.lineWidth = r.h === "t" ? 3.2 : r.h === "p" ? 2.1 : 1.3;
      b.beginPath();
      b.moveTo(r.pts[0][0], r.pts[0][1]);
      for (let i = 1; i < r.pts.length; i++) b.lineTo(r.pts[i][0], r.pts[i][1]);
      b.stroke();
    }
    b.restore();

    // 3. Soft drop shadow beneath Kabupaten Kuningan polygon
    b.save();
    b.shadowColor = "rgba(38, 56, 40, 0.25)";
    b.shadowBlur = 28;
    b.shadowOffsetY = 8;
    tracePoly(b, MAP.boundary);
    b.fillStyle = "#cde0b7";
    b.fill();
    b.restore();

    // 4. Clipped illustrated terrain inside the real Kabupaten Kuningan border
    b.save();
    tracePoly(b, MAP.boundary);
    b.clip();

    // Base valley-to-highland painterly gradient
    const terrGrad = b.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    terrGrad.addColorStop(0, "#b8d7a1");
    terrGrad.addColorStop(0.38, "#cfe3b6");
    terrGrad.addColorStop(0.75, "#dbe6be");
    terrGrad.addColorStop(1, "#e2e2b5");
    b.fillStyle = terrGrad;
    b.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle organic agricultural tint patches across central/east fertile plains
    const rng = mulberry32(3208);
    b.save();
    for (let i = 0; i < 36; i++) {
      const px = 220 + rng() * 800;
      const py = 240 + rng() * 680;
      const prx = 28 + rng() * 52;
      const pry = 18 + rng() * 34;
      const ang = (rng() - 0.5) * 0.8;
      b.save();
      b.translate(px, py);
      b.rotate(ang);
      b.fillStyle = rng() > 0.5 ? "rgba(124, 170, 96, 0.085)" : "rgba(218, 224, 148, 0.1)";
      b.beginPath();
      b.ellipse(0, 0, prx, pry, 0, 0, Math.PI * 2);
      b.fill();
      b.restore();
    }
    b.restore();

    // Soft topographic contours for Gunung Ciremai & southern/eastern hills
    for (const c of MAP.contours) {
      const isMt = c.kind === "mountain";
      const rings = isMt ? 6 : 4;
      for (let i = 0; i < rings; i++) {
        const t = 1 - i / rings;
        b.save();
        b.translate(c.x, c.y);
        b.rotate(isMt ? -0.15 : 0.1);
        b.beginPath();
        const steps = 40;
        for (let k = 0; k <= steps; k++) {
          const a = (k / steps) * Math.PI * 2;
          const wobble = 1 + 0.045 * Math.sin(a * 5 + i * 1.1) + 0.03 * Math.cos(a * 3 - i * 0.7);
          const wx = Math.cos(a) * c.rx * t * wobble;
          const wy = Math.sin(a) * c.ry * t * wobble;
          if (k === 0) b.moveTo(wx, wy);
          else b.lineTo(wx, wy);
        }
        b.closePath();
        if (isMt) {
          b.fillStyle = `rgba(${78 - i * 5}, ${134 - i * 9}, ${86 - i * 4}, ${0.09 + i * 0.032})`;
        } else {
          b.fillStyle = `rgba(116, 158, 92, ${0.06 + i * 0.028})`;
        }
        b.fill();
        b.strokeStyle = isMt ? "rgba(44, 88, 55, 0.15)" : "rgba(74, 112, 62, 0.11)";
        b.lineWidth = 1.1;
        b.stroke();
        b.restore();
      }
    }

    // Little illustrated forest dots / trees around Ciremai & hills
    for (let i = 0; i < 230; i++) {
      const ang = rng() * Math.PI * 2;
      const dist = Math.pow(rng(), 0.72);
      const isNorthWest = i < 150;
      let tx, ty;
      if (isNorthWest) {
        tx = MAP.ciremai.x + Math.cos(ang) * dist * 215 + 30;
        ty = MAP.ciremai.y + Math.sin(ang) * dist * 210;
      } else {
        tx = 320 + rng() * 680;
        ty = 720 + rng() * 290;
      }
      const r = 3.2 + rng() * 3.8;
      b.fillStyle = rng() > 0.45 ? "rgba(56, 114, 68, 0.32)" : "rgba(82, 138, 76, 0.28)";
      b.beginPath();
      b.arc(tx, ty, r, 0, Math.PI * 2);
      b.fill();
    }

    // Subtle rivers (Sungai Cisanggarung & Ciremai stream)
    b.save();
    b.lineCap = "round";
    b.lineJoin = "round";
    for (const rv of MAP.rivers) {
      if (rv.length < 2) continue;
      // outer bank glow
      b.strokeStyle = "rgba(84, 174, 210, 0.32)";
      b.lineWidth = 7.5;
      drawSmoothCurve(b, rv);
      b.stroke();
      // water stream
      b.strokeStyle = "rgba(56, 152, 200, 0.65)";
      b.lineWidth = 3.4;
      drawSmoothCurve(b, rv);
      b.stroke();
    }
    b.restore();

    // Real Waduk Darma reservoir (851 real OSM shoreline points!)
    if (MAP.wadukDarma && MAP.wadukDarma.length > 0) {
      for (const ring of MAP.wadukDarma) {
        b.save();
        tracePoly(b, ring);
        const wGrad = b.createLinearGradient(140, 590, 210, 660);
        wGrad.addColorStop(0, "#1d8ec7");
        wGrad.addColorStop(0.55, "#32a7d8");
        wGrad.addColorStop(1, "#57c1df");
        b.fillStyle = wGrad;
        b.fill();
        b.strokeStyle = "#f2ebd8";
        b.lineWidth = 2.6;
        b.stroke();
        b.strokeStyle = "#0e6fa0";
        b.lineWidth = 1.2;
        b.stroke();
        b.restore();
      }
    }

    // Paper grain texture overlay
    for (let i = 0; i < 650; i++) {
      b.fillStyle = rng() > 0.5 ? "rgba(255,250,235,0.09)" : "rgba(40,56,42,0.04)";
      b.fillRect(rng() * WORLD_W, rng() * WORLD_H, 2.2, 2.2);
    }

    b.restore(); // end clip

    // 5. Crisp double cartographic border of Kabupaten Kuningan
    b.save();
    b.lineJoin = "round";
    tracePoly(b, MAP.boundary);
    b.strokeStyle = "rgba(255, 252, 244, 0.85)";
    b.lineWidth = 6.5;
    b.stroke();
    tracePoly(b, MAP.boundary);
    b.strokeStyle = "#2d4c3b";
    b.lineWidth = 2.4;
    b.setLineDash([9, 5]);
    b.stroke();
    b.setLineDash([]);
    b.restore();

    // 6. Illustrated Gunung Ciremai peak marker (on western border)
    const cx = Math.max(150, MAP.ciremai.x + 58);
    const cy = MAP.ciremai.y;
    b.save();
    // stylized mountain triangle
    b.fillStyle = "#2d5a43";
    b.beginPath();
    b.moveTo(cx, cy - 26);
    b.lineTo(cx + 30, cy + 16);
    b.lineTo(cx - 30, cy + 16);
    b.closePath();
    b.fill();
    // sunlit right slope
    b.fillStyle = "#487f5a";
    b.beginPath();
    b.moveTo(cx, cy - 26);
    b.lineTo(cx + 30, cy + 16);
    b.lineTo(cx + 2, cy + 16);
    b.closePath();
    b.fill();
    // summit crater highlight
    b.fillStyle = "#eef6ec";
    b.beginPath();
    b.moveTo(cx, cy - 26);
    b.lineTo(cx + 9, cy - 11);
    b.lineTo(cx + 2, cy - 14);
    b.lineTo(cx - 3, cy - 10);
    b.lineTo(cx - 9, cy - 11);
    b.closePath();
    b.fill();
    b.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
    b.textAlign = "center";
    b.lineWidth = 3.5;
    b.strokeStyle = "rgba(255, 252, 245, 0.85)";
    b.strokeText("Gunung Ciremai", cx, cy + 32);
    b.fillStyle = "#1f3d2c";
    b.fillText("Gunung Ciremai", cx, cy + 32);
    b.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
    b.strokeText("▲ 3.078 mdpl", cx, cy + 46);
    b.fillStyle = "#2d5a43";
    b.fillText("▲ 3.078 mdpl", cx, cy + 46);
    b.restore();

    // Atlas water caption tucked gently south of Waduk Darma without overlapping station pill
    b.save();
    b.font = "italic 600 9.5px 'Segoe UI', system-ui, sans-serif";
    b.textAlign = "center";
    b.fillStyle = "rgba(11, 84, 123, 0.72)";
    b.fillText("Danau / Waduk", 168, 672);
    b.restore();

    // Neighbor region labels
    b.save();
    b.font = "800 12px 'Segoe UI', system-ui, sans-serif";
    b.textAlign = "center";
    b.fillStyle = "rgba(86, 76, 56, 0.45)";
    for (const nb of MAP.neighbors) {
      b.save();
      b.translate(Math.min(WORLD_W - 70, Math.max(70, nb.xy[0])), Math.min(WORLD_H - 35, Math.max(30, nb.xy[1])));
      b.fillText(nb.label, 0, 0);
      b.restore();
    }
    b.restore();

    // Subtle title stamp & compass rose on bottom-right corner of the atlas
    drawCompassAndScale(b);

    // Build separate roads overlay canvas (toggleable!)
    roadsCanvas = document.createElement("canvas");
    roadsCanvas.width = WORLD_W * scale;
    roadsCanvas.height = WORLD_H * scale;
    const rc = roadsCanvas.getContext("2d");
    rc.scale(scale, scale);
    rc.save();
    tracePoly(rc, MAP.boundary);
    rc.clip();
    rc.lineCap = "round";
    rc.lineJoin = "round";

    // Draw casing then inner fill for realistic atlas roads
    for (const r of MAP.roadsIn) {
      if (r.h === "s") {
        rc.strokeStyle = "rgba(255, 250, 238, 0.72)";
        rc.lineWidth = 2.6;
      } else {
        rc.strokeStyle = "rgba(255, 252, 240, 0.85)";
        rc.lineWidth = 4.2;
      }
      rc.beginPath();
      rc.moveTo(r.pts[0][0], r.pts[0][1]);
      for (let i = 1; i < r.pts.length; i++) rc.lineTo(r.pts[i][0], r.pts[i][1]);
      rc.stroke();
    }
    for (const r of MAP.roadsIn) {
      if (r.h === "s") {
        rc.strokeStyle = "rgba(182, 152, 108, 0.55)";
        rc.lineWidth = 1.3;
      } else if (r.h === "p") {
        rc.strokeStyle = "rgba(202, 148, 72, 0.65)";
        rc.lineWidth = 2.2;
      } else {
        rc.strokeStyle = "rgba(196, 120, 56, 0.75)";
        rc.lineWidth = 2.6;
      }
      rc.beginPath();
      rc.moveTo(r.pts[0][0], r.pts[0][1]);
      for (let i = 1; i < r.pts.length; i++) rc.lineTo(r.pts[i][0], r.pts[i][1]);
      rc.stroke();
    }
    rc.restore();
  }

  function drawCompassAndScale(b) {
    // Compass rose in lower-left open parchment area
    const rx = 128;
    const ry = 945;
    b.save();
    b.translate(rx, ry);
    b.fillStyle = "rgba(255, 252, 245, 0.7)";
    b.strokeStyle = "rgba(45, 76, 59, 0.35)";
    b.lineWidth = 1.5;
    b.beginPath();
    b.arc(0, 0, 28, 0, Math.PI * 2);
    b.fill();
    b.stroke();

    // North arrow
    b.fillStyle = "#dc2626";
    b.beginPath();
    b.moveTo(0, -21);
    b.lineTo(6, 0);
    b.lineTo(0, -4);
    b.closePath();
    b.fill();
    b.fillStyle = "#2d4c3b";
    b.beginPath();
    b.moveTo(0, -21);
    b.lineTo(-6, 0);
    b.lineTo(0, -4);
    b.closePath();
    b.fill();
    // South arrow
    b.fillStyle = "rgba(45, 76, 59, 0.45)";
    b.beginPath();
    b.moveTo(0, 21);
    b.lineTo(5, 0);
    b.lineTo(-5, 0);
    b.closePath();
    b.fill();

    b.font = "800 10px 'Segoe UI', system-ui, sans-serif";
    b.textAlign = "center";
    b.fillStyle = "#243129";
    b.fillText("U", 0, -33);
    b.restore();

    // Accurate kilometer scale bar (0 — 10 km)
    const barPx = 10 / KM_PER_PX;
    const sx = rx - 50;
    const sy = ry + 48;
    b.save();
    b.fillStyle = "rgba(255, 252, 245, 0.75)";
    b.beginPath();
    b.roundRect(sx - 8, sy - 14, barPx + 36, 30, 7);
    b.fill();

    b.strokeStyle = "#2d4c3b";
    b.lineWidth = 2;
    b.beginPath();
    b.moveTo(sx, sy);
    b.lineTo(sx + barPx, sy);
    b.moveTo(sx, sy - 5);
    b.lineTo(sx, sy + 5);
    b.moveTo(sx + barPx / 2, sy - 3);
    b.lineTo(sx + barPx / 2, sy + 3);
    b.moveTo(sx + barPx, sy - 5);
    b.lineTo(sx + barPx, sy + 5);
    b.stroke();

    b.font = "700 9.5px 'Segoe UI', system-ui, sans-serif";
    b.fillStyle = "#243129";
    b.textAlign = "center";
    b.fillText("0", sx, sy + 13);
    b.fillText("5", sx + barPx / 2, sy + 13);
    b.fillText("10 km", sx + barPx, sy + 13);
    b.restore();

    // Atlas stamp placed cleanly in upper-right open margin (away from legend box)
    b.save();
    b.textAlign = "center";
    b.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
    b.fillStyle = "rgba(86, 76, 56, 0.5)";
    b.fillText("6°45'–7°13' LS • 108°23'–108°47' BT", WORLD_W * 0.52, 996);
    b.restore();
  }

  function drawSmoothCurve(targetCtx, pts) {
    targetCtx.beginPath();
    targetCtx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      targetCtx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const last = pts[pts.length - 1];
    targetCtx.lineTo(last[0], last[1]);
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = viewW * dpr;
    canvas.height = viewH * dpr;
    canvas.style.width = viewW + "px";
    canvas.style.height = viewH + "px";
    if (!running) fitCamera();
  }

  function fitCamera() {
    const padX = viewW > 760 ? 90 : 24;
    const padY = viewH > 640 ? 150 : 115;
    const zx = (viewW - padX) / 1060;
    const zy = (viewH - padY) / 960;
    cam.zoom = Math.max(0.52, Math.min(1.28, Math.min(zx, zy)));
    // Center visually so Kuningan + Cirebon (north) + Majalengka (west) fit cleanly!
    cam.x = 505;
    cam.y = 515;
  }

  function screenToWorld(sx, sy) {
    return {
      x: (sx - viewW / 2) / cam.zoom + cam.x,
      y: (sy - viewH / 2) / cam.zoom + cam.y,
    };
  }

  function worldToScreen(wx, wy) {
    return {
      x: (wx - cam.x) * cam.zoom + viewW / 2,
      y: (wy - cam.y) * cam.zoom + viewH / 2,
    };
  }

  function distPx(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx, dy);
  }

  function initGame() {
    simTime = 0;
    day = 1;
    dayTimer = (5.5 / 24) * DAY_LENGTH_SEC; // Start day at 05:30 morning rush!
    score = 0;
    stolenByRival = 0;
    deliveredByCat = { pasar: 0, rs: 0, sekolah: 0, cafe: 0, wisata: 0, kerja: 0, luarkota: 0 };
    promoTimer = 0;
    money = 120;
    gameStartRealTime = Date.now();
    lastSavedPayload = null;
    newLineModalActive = false;
    if (newLineOverlay) newLineOverlay.classList.add("hidden");
    lives = maxLives;
    satisfaction = 85;
    roadLevel = 0;
    unlockedLines = mode === "sandbox" ? 4 : 2;
    selectedLineId = 0;
    inspectedNodeId = null;
    activeEvent = null;
    nextEventAt = 20;
    nextPenaltyAt = 36;
    nextMissionAt = 22;
    nextMilestoneDay = 3;
    milestoneActive = false;
    loanModalActive = false;
    routeEditActive = false;
    dishubModalActive = false;
    activeLoan = null;
    loanPromptedAtZero = false;
    viewingFinalState = false;
    lastGameOverReason = "";
    incidentLog = [];
    issueCounts = {};
    if (reviewBar) reviewBar.classList.add("hidden");
    hudEl.classList.toggle("hidden", !running);
    storyIntroActive = false;
    speechBubbles = [];
    if (storyIntroOverlay) storyIntroOverlay.classList.add("hidden");
    missions = [];
    missionSeq = 1;
    missionsCompletedCount = 0;
    missionsFailedCount = 0;
    busSeq = 1;
    unlockedWavesSet = new Set();
    loanOverlay.classList.add("hidden");
    dishubOverlay.classList.add("hidden");
    routeEditOverlay.classList.add("hidden");
    eventActionBtn.classList.add("hidden");
    paused = false;
    speed = 1;
    spawnAccum = 0;
    particles = [];
    floatTexts = [];
    pulseRings = [];
    rivals = [];
    shakeTime = 0;
    firstConnectHintDone = false;
    if (typeof closeTutorial === "function" && tutorialActive) closeTutorial(false);

    nodes = MAP.nodes.concat(EXTERNAL_NODES).map((raw) => ({
      id: raw.id,
      name: raw.name,
      short: raw.short,
      sub: raw.sub,
      type: raw.type,
      cat: typeToCat(raw.type, raw.id),
      cats: raw.isExternal ? ["luarkota"] : (NODE_PURPOSES_MAP[raw.id] || [typeToCat(raw.type, raw.id)]),
      isResidential: !raw.isExternal && RESIDENTIAL_NODE_IDS.has(raw.id),
      lat: raw.lat,
      lon: raw.lon,
      x: raw.x,
      y: raw.y,
      unlockWave: raw.unlockWave,
      demandBase: raw.demandBase,
      isExternal: Boolean(raw.isExternal),
      isTerminal: Boolean(raw.isExternal), // Kuningan nodes start as Halte/Stop; Cirebon & Majalengka start as Terminal AKDP!
      unlocked: raw.unlockWave === 0,
      unlockAnim: raw.unlockWave === 0 ? 1 : 0,
      passengers: [], // { destCat, spawnedAt, visited: [] }
      capacity: raw.isExternal ? 14 : 5,
      level: raw.isExternal ? 3 : 1,
      overloadTimer: 0,
      maxOverload: 13.5,
    }));
    nodeById = {};
    for (const n of nodes) nodeById[n.id] = n;

    // Start with 2 distinct starter lines — players can add UNLIMITED lines via + Jalur Baru!
    lines = [
      {
        id: 0,
        name: "Emas",
        full: "Jalur Emas",
        color: "#d97706",
        dark: "#92400e",
        routeType: "umum",
        stations: [],
        buses: [],
        capacityLevel: 0,
        isLoop: false,
        expandLevel: 0,
        hasFacility: false,
      },
      {
        id: 1,
        name: "Desa Ciremai",
        full: "Jalur Desa Ciremai",
        color: "#15803d",
        dark: "#14532d",
        routeType: "angdes",
        stations: [],
        buses: [],
        capacityLevel: 0,
        isLoop: false,
        expandLevel: 0,
        hasFacility: false,
      },
    ];
    unlockedLines = lines.length;
    lineCounter = 2;

    // Pre-seed starter Line 0 (Jalur Emas) so the map comes alive immediately!
    lines[0].stations = ["linggarjati", "cibulan", "alun", "kadugede", "waduk"];
    spawnBusOnLine(lines[0], 0);
    spawnBusOnLine(lines[0], 2, -1);

    // Seed initial waiting passengers on starter towns (realistic purposes!)
    spawnPassenger(nodeById["alun"], "wisata");
    spawnPassenger(nodeById["alun"], "sekolah");
    spawnPassenger(nodeById["waduk"], "kerja");
    spawnPassenger(nodeById["linggarjati"], "pasar");
    spawnPassenger(nodeById["garawangi"], "kerja");
    spawnPassenger(nodeById["garawangi"], "wisata");

    if (mode === "sandbox") {
      lines[1].stations = ["cicerem", "mandirancan", "sangkanhurip", "alun", "garawangi"];
      spawnBusOnLine(lines[1], 1);
    } else {
      // Seed initial CEO ANGKU assignments immediately on Hari 1!
      addMission({
        kind: "bupati",
        title: "Request Bupati: Sambungkan Garawangi",
        desc: "Hubungkan sentra pasar Garawangi ke jaringan rute aktif dalam 75 detik.",
        duration: 75,
        rewardMoney: 95,
        rewardSat: 8,
        penaltyMoney: 25,
        penaltySat: 8,
        check: () => lines.some((l) => l.stations.includes("garawangi")),
        progress: () => (lines.some((l) => l.stations.includes("garawangi")) ? 1 : 0),
        goal: 1,
        progressLabel: () => (lines.some((l) => l.stations.includes("garawangi")) ? "Terhubung!" : "Belum terhubung"),
      });
      const startScore = score;
      addMission({
        kind: "aspirasi",
        title: "Aspirasi Warga: Layani 8 Penumpang",
        desc: "Warga berharap layanan tepat waktu untuk 8 perjalanan pertama.",
        duration: 68,
        rewardMoney: 55,
        rewardSat: 6,
        penaltySat: 5,
        check: () => score - startScore >= 8,
        progress: () => Math.min(8, score - startScore),
        goal: 8,
        progressLabel: () => `${Math.min(8, score - startScore)}/8 penumpang`,
      });
      createPassengerTypeMission("wisata");
    }

    hideStationCard();
    hintPill.innerHTML =
      "<strong>Tip Awal:</strong> Seret dari <strong>Alun-Alun</strong> ke <strong>Garawangi</strong> dengan <em>Jalur Ciremai</em> (hijau) agar penumpang pasar terlayani!";
    hintPill.style.display = viewW > 720 ? "block" : "none";

    fitCamera();
    updateUI();
    renderRoutesBar();
    setSpeedButtons();
  }

  function createNewLine(routeType = "umum", customName = null) {
    const rt = ROUTE_TYPES[routeType] || ROUTE_TYPES.umum;
    const idx = lines.length;
    lineCounter += 1;
    const color =
      routeType === "luar_kota" && !lines.some((l) => l.routeType === "luar_kota")
        ? "#4338ca"
        : PRESET_COLORS[(lineCounter - 1) % PRESET_COLORS.length];
    const name = customName || `${rt.short} ${lineCounter}`;
    const line = {
      id: idx,
      name,
      full: `Jalur ${name}`,
      color,
      dark: "#1f2937",
      routeType: rt.id,
      stations: [],
      buses: [],
      capacityLevel: 0,
      isLoop: false,
      expandLevel: 0,
      hasFacility: false,
    };
    lines.push(line);
    unlockedLines = lines.length;
    return line;
  }

  function maxStopsForLine(line) {
    const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
    return rt.baseMaxStops + (line.expandLevel || 0) * rt.expandStep;
  }

  function maxBusesForLine(line) {
    const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
    return rt.maxBuses + (line.expandLevel || 0);
  }

  function spawnBusOnLine(line, startSeg = 0, dir = 1) {
    const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
    const defaultClass = rt.id === "luar_kota" ? "elf" : "angkot";
    const classType =
      line.capacityLevel >= 2 && rt.allowedClasses.includes("medium")
        ? "medium"
        : line.capacityLevel === 1 && rt.allowedClasses.includes("elf")
        ? "elf"
        : defaultClass;
    const num = String(busSeq++).padStart(2, "0");
    const baseBus = {
      id: busSeq,
      code: `AR-${num}`,
      classType,
      mods: { ac: false, suspensi: false, turbo: false },
      condition: 100,
      breakdownTimer: 0,
      segIdx: 0,
      t: 0,
      dir: 1,
      passengers: [],
      dwell: 0,
      x: 0,
      y: 0,
      angle: 0,
    };
    if (line.stations.length < 2) {
      line.buses.push(baseBus);
      return baseBus;
    }
    const seg = Math.max(0, Math.min(line.stations.length - 2, startSeg));
    const a = nodeById[line.stations[seg]];
    baseBus.segIdx = seg;
    baseBus.t = 0.1;
    baseBus.dir = dir;
    baseBus.dwell = 0.2;
    baseBus.x = a.x;
    baseBus.y = a.y;
    line.buses.push(baseBus);
    return baseBus;
  }

  function busCapacity(line, bus = null) {
    if (bus && bus.classType && BUS_CLASSES[bus.classType]) {
      return BUS_CLASSES[bus.classType].cap;
    }
    return 4 + line.capacityLevel * 3;
  }

  function lineAvgCondition(line) {
    if (!line.buses || line.buses.length === 0) return 100;
    const sum = line.buses.reduce((a, b) => a + (typeof b.condition === "number" ? b.condition : 100), 0);
    return Math.round(sum / line.buses.length);
  }

  function busSpeedPx(line, fromNode, toNode, bus = null) {
    const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
    let base = (68 + roadLevel * 14) * rt.speedMult;
    if (line.hasFacility && rt.id === "umum") base *= 1.14;
    if (bus && bus.classType && BUS_CLASSES[bus.classType]) {
      base *= BUS_CLASSES[bus.classType].speedMult;
      if (bus.mods && bus.mods.turbo) base *= 1.22;
    } else {
      base += line.capacityLevel * 12;
    }
    // Authentic Kuningan terrain factor: mountain climb slows slightly (Suspensi Gunung counters this!)
    const isMountain = isMountainNode(fromNode) || isMountainNode(toNode);
    const hasSusp = bus && bus.mods && bus.mods.suspensi;
    if (isMountain && !hasSusp) {
      base *= activeEvent && activeEvent.fog ? 0.64 : 0.84;
    }
    if (activeEvent && activeEvent.speedMult) {
      if (hasSusp && (activeEvent.id === "jalan_rusak" || activeEvent.id === "longsor_selatan")) {
        base *= Math.max(0.92, activeEvent.speedMult);
      } else {
        base *= activeEvent.speedMult;
      }
    }
    // Condition affects bus speed realistically!
    if (bus && typeof bus.condition === "number") {
      if (bus.condition < 40) base *= 0.68;
      else if (bus.condition < 70) base *= 0.85;
    }
    return base;
  }

  function calcDailyUpkeep() {
    if (mode === "sandbox") return 0;
    let totalUpkeep = 0;
    let activeLinesCount = 0;
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (l.stations.length >= 2) {
        activeLinesCount += 1;
        const rt = ROUTE_TYPES[l.routeType] || ROUTE_TYPES.umum;
        let lineCost = rt.lineUpkeep;
        for (const b of l.buses) {
          const cls = BUS_CLASSES[b.classType] || BUS_CLASSES.angkot;
          lineCost += cls.upkeep;
          if (b.mods && b.mods.ac) lineCost += 2;
        }
        if (l.hasFacility && rt.id === "angdes") lineCost *= 0.75;
        totalUpkeep += lineCost;
      }
    }
    const raw = totalUpkeep + roadLevel * 7;
    const mult = activeEvent && activeEvent.upkeepMult ? activeEvent.upkeepMult : 1;
    return Math.round(raw * mult);
  }

  function deductCash(amount, reasonText = "", autoPromptLoan = true) {
    if (mode === "sandbox" || amount <= 0) return;
    money = Math.max(0, Math.round(money - amount));
    if (money === 0 && autoPromptLoan && !activeLoan && !loanPromptedAtZero && running && !loanModalActive && !milestoneActive) {
      loanPromptedAtZero = true;
      showBanner(
        reasonText
          ? `💸 Kas habis (${reasonText})! Buka Bank Daerah untuk pinjaman darurat.`
          : "💸 Kas Daerah Rp 0! Ambil pinjaman darurat di Bank Daerah bila perlu.",
        true,
        5.5,
        {
          label: "Buka Bank",
          onClick: () => openLoanModal(true),
        }
      );
      openLoanModal(true);
    }
  }

  function addCash(amount) {
    if (mode === "sandbox" || amount <= 0) return;
    money = Math.round(money + amount);
    if (money > 0) loanPromptedAtZero = false;
  }

  function costs() {
    const line = lines[selectedLineId];
    const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
    return {
      bus: rt.busCost + line.buses.length * 22,
      line: ROUTE_TYPES.angdes.openCost,
      upgrade: 105 + line.capacityLevel * 85,
      road: 135 + roadLevel * 90,
    };
  }

  function fmtMoney(k) {
    if (mode === "sandbox") return "∞";
    if (k >= 1000) return `Rp ${(k / 1000).toFixed(1)}jt`;
    return `Rp ${Math.floor(k)}rb`;
  }

  function showBanner(msg, warn = false, dur = 4.2, action = null) {
    eventBannerText.textContent = msg;
    eventBanner.classList.toggle("warn", warn);
    if (action && action.label && action.onClick) {
      eventActionBtn.textContent = action.label;
      eventActionBtn.onclick = action.onClick;
      eventActionBtn.classList.remove("hidden");
    } else {
      eventActionBtn.classList.add("hidden");
      eventActionBtn.onclick = null;
    }
    eventBanner.classList.add("show");
    bannerTimer = dur;
  }

  function spawnFloatText(x, y, text, color = "#0f766e") {
    floatTexts.push({ x, y, text, color, life: 1.2, maxLife: 1.2 });
  }

  function spawnBurst(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 25 + Math.random() * 48;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 2.5 + Math.random() * 2.5,
        color,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.75,
      });
    }
  }

  function spawnPulse(x, y, color) {
    pulseRings.push({ x, y, color, r: 16, maxR: 58, life: 1.1, maxLife: 1.1 });
  }

  function availableCategories() {
    const set = new Set();
    for (const n of nodes) {
      if (!n.unlocked) continue;
      if (n.isExternal) {
        set.add("luarkota");
      } else {
        set.add(n.cat);
        if (Array.isArray(n.cats)) {
          for (const c of n.cats) set.add(c);
        }
      }
    }
    return Array.from(set);
  }

  function hasUnlockedResidential() {
    return nodes.some((n) => n.unlocked && n.isResidential);
  }

  function pickScheduledPassenger(station, availCats) {
    const clk = getGameClock();
    const h = clk.hour;
    const w = {};
    const hasAkdpReady = nodes.some((n) => !n.isExternal && n.isTerminal) || lines.some((l) => l.routeType === "luar_kota");
    const addW = (cat, val) => {
      if (val <= 0) return;
      if (cat === "luarkota" && !hasAkdpReady && day < 2) return;
      if (cat === "pulang") {
        if (hasUnlockedResidential() && !station.isResidential) w.pulang = (w.pulang || 0) + val;
        return;
      }
      if (availCats.includes(cat) && !nodeAcceptsCat(station, cat)) {
        w[cat] = (w[cat] || 0) + val;
      }
    };

    if (h >= 5 && h < 8) {
      // Morning outbound rush from residential areas!
      addW("pasar", h < 7 ? 5.0 : 2.6);
      addW("sekolah", h >= 6 ? 5.2 : 2.0);
      addW("kerja", h >= 6 ? 4.4 : 1.5);
      addW("rs", 1.2);
      addW("luarkota", 1.4);
    } else if (h >= 8 && h < 12) {
      // Clinic hours, office & daytime market/tourism
      addW("rs", 3.6);
      addW("kerja", 2.4);
      addW("pasar", 2.2);
      addW("wisata", 2.8);
      addW("cafe", 1.0);
      addW("luarkota", 1.6);
      addW("pulang", 0.9);
    } else if (h >= 12 && h < 16) {
      // School dismissal (13:00-15:30) + tourism peak
      addW("wisata", 3.4);
      addW("cafe", 2.0);
      addW("pulang", h >= 13 ? 4.8 : 1.6);
      addW("rs", 1.4);
      addW("luarkota", 1.6);
      addW("kerja", 1.2);
    } else if (h >= 16 && h < 20) {
      // Office dismissal + evening cafe hangout!
      addW("pulang", h < 19 ? 5.2 : 3.2);
      addW("cafe", 4.4);
      addW("wisata", 1.2);
      addW("luarkota", 1.8);
      addW("rs", 0.8);
    } else if (h >= 20 && h < 24) {
      // Nightlife cafe, late return home, night buses
      addW("cafe", 3.4);
      addW("pulang", 4.2);
      addW("luarkota", 2.4);
      addW("rs", 0.9);
    } else {
      // Quiet early morning (00:00 - 04:59)
      addW("luarkota", 2.5);
      addW("rs", 1.6);
      addW("kerja", 1.0);
      addW("pasar", h >= 4 ? 2.5 : 0.4);
      addW("pulang", 1.2);
    }

    const keys = Object.keys(w);
    if (keys.length === 0) {
      const fallback = availCats.filter((c) => !nodeAcceptsCat(station, c));
      if (fallback.length === 0) return { destCat: "pulang", purposeCat: "kerja" };
      const c = fallback[Math.floor(Math.random() * fallback.length)];
      return { destCat: c, purposeCat: c };
    }
    let sum = 0;
    for (const k of keys) sum += w[k];
    let r = Math.random() * sum;
    let picked = keys[0];
    for (const k of keys) {
      r -= w[k];
      if (r <= 0) {
        picked = k;
        break;
      }
    }
    // Returning riders keep a meaningful purposeCat for mission progress!
    let purposeCat = picked;
    if (picked === "pulang") {
      if (h >= 12 && h < 16) purposeCat = "sekolah";
      else if (h >= 16 && h < 20) purposeCat = Math.random() < 0.7 ? "kerja" : "rs";
      else purposeCat = Math.random() < 0.6 ? "cafe" : "kerja";
    }
    return { destCat: picked, purposeCat };
  }

  function spawnPassenger(station, forcedCat = null) {
    if (!station || !station.unlocked) return;
    if (station.passengers.length >= station.capacity + 4) return;
    const availCats = availableCategories();
    const cats = availCats.filter((c) => !nodeAcceptsCat(station, c));
    if (cats.length === 0 && !hasUnlockedResidential()) return;

    let destCat = forcedCat;
    let purposeCat = forcedCat;
    if (!destCat) {
      // Event skews demand slightly toward target category
      if (activeEvent && activeEvent.targetCat && cats.includes(activeEvent.targetCat) && Math.random() < 0.42) {
        destCat = activeEvent.targetCat;
        purposeCat = destCat;
      } else {
        const picked = pickScheduledPassenger(station, availCats);
        destCat = picked.destCat;
        purposeCat = picked.purposeCat;
      }
    }

    station.passengers.push({
      destCat,
      purposeCat: purposeCat || destCat,
      isReturn: destCat === "pulang",
      spawnedAt: simTime,
      visited: [station.id],
    });
  }

  // BFS graph shortest hop count from startNodeId to any unlocked station accepting destCat
  function shortestHopsToCat(startNodeId, destCat, onlyLines = null) {
    const start = nodeById[startNodeId];
    if (!start) return Infinity;
    if (nodeAcceptsCat(start, destCat)) return 0;

    const q = [{ id: startNodeId, dist: 0 }];
    const seen = new Set([startNodeId]);
    while (q.length > 0) {
      const cur = q.shift();
      for (const line of lines) {
        if (onlyLines && !onlyLines.has(line.id)) continue;
        const sts = line.stations;
        if (sts.length < 2) continue;
        for (let i = 0; i < sts.length; i++) {
          if (sts[i] !== cur.id) continue;
          const neighbors = [];
          if (i > 0) neighbors.push(sts[i - 1]);
          if (i < sts.length - 1) neighbors.push(sts[i + 1]);
          if (line.isLoop && sts.length >= 3) {
            if (i === 0) neighbors.push(sts[sts.length - 1]);
            if (i === sts.length - 1) neighbors.push(sts[0]);
          }
          for (const nb of neighbors) {
            if (seen.has(nb)) continue;
            const nbn = nodeById[nb];
            if (!nbn || !nbn.unlocked) continue;
            if (nodeAcceptsCat(nbn, destCat)) return cur.dist + 1;
            seen.add(nb);
            q.push({ id: nb, dist: cur.dist + 1 });
          }
        }
      }
    }
    return Infinity;
  }

  function lineHasCat(line, cat) {
    return line.stations.some((id) => nodeAcceptsCat(nodeById[id], cat));
  }

  function canLineReachCat(line, startId, destCat) {
    if (lineHasCat(line, destCat)) return true;
    // Check transfer reachability through any other station on this line
    for (const sid of line.stations) {
      if (sid === startId) continue;
      if (shortestHopsToCat(sid, destCat) < Infinity) return true;
    }
    return false;
  }

  function updateSimulation(dt) {
    if (paused || milestoneActive || loanModalActive || routeEditActive || dishubModalActive || newLineModalActive || storyIntroActive) return;
    const step = dt * speed;
    simTime += step;

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (bannerTimer > 0) {
      bannerTimer -= dt;
      if (bannerTimer <= 0) {
        eventBanner.classList.remove("show");
        eventActionBtn.classList.add("hidden");
      }
    }

    // Day progression
    dayTimer += step;
    if (dayTimer >= DAY_LENGTH_SEC) {
      dayTimer -= DAY_LENGTH_SEC;
      day += 1;
      onNewDay(day);
      if (!running) return;
    }

    // Regional events (including adverse conditions that can hurt revenue or speed!)
    if (activeEvent) {
      activeEvent.remaining -= step;
      if (activeEvent.remaining <= 0) {
        activeEvent = null;
        showBanner("Kondisi wilayah kembali normal.", false, 2.5);
      }
    } else if (simTime >= nextEventAt && day >= 1) {
      const avail = availableCategories();
      const eligible = EVENTS.filter((e) => !e.targetCat || avail.includes(e.targetCat));
      if (eligible.length > 0) {
        const ev = eligible[Math.floor(Math.random() * eligible.length)];
        activeEvent = { ...ev, remaining: ev.duration };
        let action = null;
        if (ev.repairCost && mode === "challenge") {
          action = {
            label: ev.repairLabel,
            onClick: () => {
              if (!activeEvent || !activeEvent.repairCost) return;
              if (ev.isPromoAction) {
                activatePromo();
                return;
              }
              if (money < activeEvent.repairCost) {
                showBanner("Kas tidak cukup untuk perbaikan darurat!", true, 2.5);
                sfx.warn();
                return;
              }
              deductCash(activeEvent.repairCost, "Perbaikan Darurat", true);
              activeEvent = null;
              sfx.upgrade();
              showBanner("✅ Jalur selesai diperbaiki! Kecepatan kembali normal.", false, 3.0);
              updateUI();
            },
          };
        }
        showBanner(ev.title, ev.warn, ev.repairCost ? 12 : 5.4, action);
        sfx.eventBell();
        if (ev.warn && mode === "challenge") {
          logIncident(ev.id, "⚠️", ev.title);
        }
        // Auto-file a reactive Keluhan Masyarakat ticket for harmful events!
        if (mode === "challenge" && ev.warn) {
          spawnEventComplaint(ev);
        }
      }
      nextEventAt = simTime + 28 + Math.random() * 14;
    }

    if (promoTimer > 0) {
      promoTimer = Math.max(0, promoTimer - step);
    }

    // Random unexpected operational penalties (Challenge mode only)
    if (mode === "challenge" && day >= 2 && simTime >= nextPenaltyAt) {
      nextPenaltyAt = simTime + 32 + Math.random() * 18;
      const activeLinesCount = lines.filter((l) => l.stations.length >= 2).length;
      const activeBuses = lines.reduce((acc, l) => acc + (l.stations.length >= 2 ? l.buses.length : 0), 0);
      const roll = Math.random();
      let cost = 0;
      let msg = "";
      if (roll < 0.45) {
        cost = 18 + activeBuses * 9;
        msg = `🔧 Servis Darurat & Ban Bocor (-${fmtMoney(cost)})`;
      } else if (roll < 0.78) {
        cost = 20 + activeLinesCount * 12;
        msg = `📋 Biaya Uji Kir & Retribusi Trayek (-${fmtMoney(cost)})`;
      } else {
        cost = 25 + Math.floor(Math.random() * 20);
        msg = `⚡ Pemeliharaan Pos & Lampu Terminal (-${fmtMoney(cost)})`;
      }
      const hub = nodeById["alun"];
      spawnFloatText(hub.x, hub.y - 34, `-${fmtMoney(cost)}`, "#dc2626");
      shakeTime = 0.25;
      sfx.warn();
      showBanner(msg, true, 4.2);
      logIncident("biaya_tak_terduga", "💸", msg);
      deductCash(cost, msg, true);
    }

    // Passenger spawning scales smoothly with 24h commuter schedule, day, economy & promo campaign
    const unlockedCount = nodes.filter((n) => n.unlocked).length;
    const clkNow = getGameClock();
    const evDemand = activeEvent ? activeEvent.demandMult : 1;
    const promoDemand = promoTimer > 0 ? 1.65 : 1;
    const baseRate = (0.34 + day * 0.055) * (0.85 + unlockedCount * 0.07) * clkNow.demandMult * evDemand * promoDemand;
    spawnAccum += step * baseRate;
    while (spawnAccum >= 1) {
      spawnAccum -= 1;
      // Morning/early hours skew origins to residential suburban villages; afternoon/evening skew to downtown/facilities!
      const isMorningOut = clkNow.hour >= 5 && clkNow.hour < 10;
      const isReturnRush = clkNow.hour >= 13 && clkNow.hour < 21;
      const pool = nodes.filter((n) => n.unlocked);
      let total = 0;
      const weights = pool.map((n) => {
        let w = n.demandBase;
        if (isMorningOut && n.isResidential) w *= 1.9;
        if (isReturnRush && !n.isResidential) w *= 1.75;
        total += w;
        return w;
      });
      let r = Math.random() * total;
      let picked = pool[0];
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) {
          picked = pool[i];
          break;
        }
      }
      spawnPassenger(picked);
    }

    // Update buses on each line (supports linear AND looping closed routes!)
    for (const line of lines) {
      const sts = line.stations;
      if (sts.length < 2) {
        line.buses.forEach((b) => {
          b.t = 0;
          if (sts.length === 1) {
            b.x = nodeById[sts[0]].x;
            b.y = nodeById[sts[0]].y;
          }
        });
        continue;
      }

      const loopMode = Boolean(line.isLoop && sts.length >= 3);
      const segCount = loopMode ? sts.length : sts.length - 1;

      for (const bus of line.buses) {
        // Clamp segIdx after edits
        if (bus.segIdx >= segCount) {
          bus.segIdx = segCount - 1;
          bus.dir = loopMode ? 1 : -1;
          bus.t = loopMode ? 0 : 1;
        }
        if (bus.segIdx < 0) {
          bus.segIdx = 0;
          bus.dir = 1;
          bus.t = 0;
        }

        const fromNode = nodeById[sts[bus.segIdx]];
        const toNode = nodeById[sts[(bus.segIdx + 1) % sts.length]];

        // Handle temporary breakdown when condition is critically low!
        if (bus.breakdownTimer > 0) {
          bus.breakdownTimer = Math.max(0, bus.breakdownTimer - step);
          continue;
        }

        if (bus.dwell > 0) {
          bus.dwell -= step;
          const posNode = bus.dir > 0 ? fromNode : toNode;
          bus.x = posNode.x;
          bus.y = posNode.y;
          continue;
        }

        // Gradual fleet condition wear while operating (faster on mountain / bad roads)
        if (mode === "challenge") {
          const cls = BUS_CLASSES[bus.classType] || BUS_CLASSES.angkot;
          const isMountain = isMountainNode(fromNode) || isMountainNode(toNode);
          let wear = 0.55 * cls.wearMult;
          if (isMountain) wear *= 1.35;
          if (activeEvent && (activeEvent.id === "jalan_rusak" || activeEvent.id === "longsor_selatan")) wear *= 1.45;
          if (bus.mods && bus.mods.suspensi) wear *= 0.6;
          bus.condition = Math.max(0, bus.condition - wear * step);

          // Small chance of temporary breakdown when condition < 32%
          if (bus.condition < 32 && Math.random() < 0.045 * step) {
            bus.breakdownTimer = 4.8;
            spawnFloatText(bus.x, bus.y - 18, `⚠ ${bus.code} Mogok!`, "#dc2626");
            logIncident("armada_mogok", "🔧", `Armada ${bus.code} (${line.full}) mogok karena kondisi ${Math.round(bus.condition)}%`);
            sfx.warn();
            showBanner(`⚠️ Armada ${bus.code} (${line.full}) mogok! Servis di menu Atur Jalur & Armada.`, true, 4.2, {
              label: "Servis",
              onClick: () => {
                selectedLineId = line.id;
                openRouteEditor("fleet");
              },
            });
            continue;
          }
        }

        const segLen = Math.max(18, roadLengthPx(fromNode.id, toNode.id));
        const spd = busSpeedPx(line, fromNode, toNode, bus);
        bus.t += (bus.dir * spd * step) / segLen;

        if (bus.t >= 1) {
          bus.t = 1;
          const nextIdx = (bus.segIdx + 1) % sts.length;
          handleBusArrival(line, bus, toNode, nextIdx);
          if (loopMode) {
            bus.segIdx = nextIdx;
            bus.t = 0;
            bus.dir = 1;
          } else if (bus.segIdx >= sts.length - 2) {
            bus.dir = -1;
          } else {
            bus.segIdx += 1;
            bus.t = 0;
          }
        } else if (bus.t <= 0) {
          bus.t = 0;
          handleBusArrival(line, bus, fromNode, bus.segIdx);
          if (loopMode) {
            bus.segIdx = (bus.segIdx - 1 + sts.length) % sts.length;
            bus.t = 1;
            bus.dir = -1;
          } else if (bus.segIdx <= 0) {
            bus.dir = 1;
          } else {
            bus.segIdx -= 1;
            bus.t = 1;
          }
        }

        const fn = nodeById[sts[bus.segIdx]];
        const tn = nodeById[sts[(bus.segIdx + 1) % sts.length]];
        const sampled = sampleRoadPosition(fn.id, tn.id, bus.t);
        bus.x = sampled.x;
        bus.y = sampled.y;
        bus.angle = bus.dir > 0 ? sampled.angle : sampled.angle + Math.PI;
      }
    }

    // Station animations & overload check
    let anyWarn = false;
    for (const n of nodes) {
      if (n.unlocked && n.unlockAnim < 1) {
        n.unlockAnim = Math.min(1, n.unlockAnim + dt * 2.5);
      }
      if (!n.unlocked) continue;
      if (n.passengers.length > n.capacity) {
        anyWarn = true;
        if (mode === "challenge") {
          spawnCrowdComplaint(n);
          n.overloadTimer += step;
          if (n.overloadTimer >= n.maxOverload) {
            n.overloadTimer = 0;
            // Clear half the crowd and deduct 1 reputation heart
            n.passengers.splice(0, Math.min(3, n.passengers.length));
            lives -= 1;
            const fine = 35;
            shakeTime = 0.45;
            spawnPulse(n.x, n.y, "#dc2626");
            spawnFloatText(n.x, n.y - 28, `Penuh! -1♥  -${fmtMoney(fine)}`, "#dc2626");
            sfx.loseLife();
            logIncident("antrean_penuh", "🚨", `Antrean penuh di ${n.name} (-1♥ & denda -${fmtMoney(fine)})`);
            deductCash(fine, `Denda antrean ${n.short}`, true);
            if (lives <= 0) {
              triggerGameOver(`Terminal ${n.name} mengalami antrean penumpang terlalu lama.`);
              return;
            }
          }
        }
      } else {
        n.overloadTimer = Math.max(0, n.overloadTimer - step * 1.4);
      }
    }

    if (anyWarn && mode === "challenge") {
      warnTick -= dt;
      if (warnTick <= 0) {
        warnTick = 2.4;
        sfx.warn();
      }
    }

    // Update online ride-hailing competitors (Challenge mode, Day 2+)
    updateRivals(step);

    // Also refresh fleet editor & route condition badges gently
    if (Math.floor(simTime * 2) !== Math.floor((simTime - step) * 2)) {
      renderRoutesBar();
    }
    // Update Dishub missions, Bupati requests, Inspektorat audits & complaints
    updateMissions(step);

    // Update FX
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      if (p.life <= 0) particles.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const f = floatTexts[i];
      f.life -= dt;
      f.y -= 26 * dt;
      if (f.life <= 0) floatTexts.splice(i, 1);
    }
    for (let i = pulseRings.length - 1; i >= 0; i--) {
      const r = pulseRings[i];
      r.life -= dt;
      r.r = 16 + (r.maxR - 16) * (1 - r.life / r.maxLife);
      if (r.life <= 0) pulseRings.splice(i, 1);
    }
    for (let i = speechBubbles.length - 1; i >= 0; i--) {
      speechBubbles[i].life -= step;
      if (speechBubbles[i].life <= 0) speechBubbles.splice(i, 1);
    }

    updateUI();
  }

  function handleBusArrival(line, bus, station, stIndex) {
    let actions = 0;
    const stay = [];
    let deliveredHere = 0;
    let earnedHere = 0;
    let bonusHere = false;

    // 1. Disembark arriving or smart-transfer passengers (supports multi-purpose nodes & return-home trips!)
    for (const p of bus.passengers) {
      if (nodeAcceptsCat(station, p.destCat)) {
        score += 1;
        deliveredHere += 1;
        const creditCat = p.destCat === "pulang" ? (p.purposeCat || "kerja") : p.destCat;
        deliveredByCat[creditCat] = (deliveredByCat[creditCat] || 0) + 1;
        const catMult = activeEvent && activeEvent.targetCat === creditCat ? activeEvent.fareMult : 1;
        let globalMult = activeEvent && activeEvent.globalFareMult ? activeEvent.globalFareMult : 1;
        // Promo softens fare undercutting from online rivals!
        if (promoTimer > 0 && activeEvent && activeEvent.rivalBoost) globalMult = 1;
        const transferBonus = p.visited.length > 2 ? 4 : 0;
        const acBonus = bus.mods && bus.mods.ac ? 4 : 0;
        if (transferBonus > 0 || acBonus > 0) bonusHere = true;
        const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
        const facilityFareBonus = line.hasFacility && rt.id === "luar_kota" ? 6 : 0;
        const baseFare = station.isExternal ? Math.max(rt.baseFare, 22) : rt.baseFare;
        const fare = Math.max(4, Math.round((baseFare + transferBonus + acBonus + facilityFareBonus) * catMult * globalMult));
        earnedHere += fare;
        actions += 1;
      } else {
        // Check if this station is a transfer point leading to a strictly shorter path on another line
        const onThisLine = lineHasCat(line, p.destCat);
        if (!onThisLine) {
          const allHops = shortestHopsToCat(station.id, p.destCat);
          // Count if another station on this line has direct access to destCat
          let otherStopHasDirect = false;
          for (const sid of line.stations) {
            if (sid === station.id) continue;
            if (shortestHopsToCat(sid, p.destCat) < allHops) {
              otherStopHasDirect = true;
              break;
            }
          }
          if (allHops < Infinity && !otherStopHasDirect && station.passengers.length < station.capacity + 4) {
            p.visited.push(station.id);
            station.passengers.push(p);
            actions += 1;
            continue;
          }
        }
        stay.push(p);
      }
    }
    bus.passengers = stay;

    if (deliveredHere > 0) {
      if (mode === "challenge") addCash(earnedHere);
      const lbl = mode === "sandbox" ? `+${deliveredHere}` : `+${fmtMoney(earnedHere)}`;
      spawnFloatText(station.x, station.y - 24, lbl, bonusHere ? "#d97706" : "#0f766e");
      spawnBurst(station.x, station.y, CAT_INFO[station.cat].color, Math.min(14, 5 + deliveredHere * 2));
      sfx.deliver(bonusHere || deliveredHere >= 2);
      if (score > bestScore && mode === "challenge") {
        bestScore = score;
        localStorage.setItem("jalur_kuningan_best", String(bestScore));
      }
    }

    // 2. Board waiting passengers whose destination is reachable via this line
    const cap = busCapacity(line, bus);
    const remain = [];
    let boarded = 0;
    // Prioritize direct matches first
    const directCandidates = [];
    const transferCandidates = [];
    for (const p of station.passengers) {
      if (lineHasCat(line, p.destCat)) directCandidates.push(p);
      else transferCandidates.push(p);
    }

    const ordered = directCandidates.concat(transferCandidates);
    for (const p of ordered) {
      if (bus.passengers.length < cap && canLineReachCat(line, station.id, p.destCat)) {
        // Avoid boarding back immediately if just transferred here from same line
        bus.passengers.push(p);
        boarded += 1;
        actions += 1;
      } else {
        remain.push(p);
      }
    }
    station.passengers = remain;
    if (boarded > 0) sfx.pickup();

    bus.dwell = actions > 0 ? 0.42 + Math.min(0.6, actions * 0.12) : 0.2;
    bus.x = station.x;
    bus.y = station.y;
  }

  function addSpeechBubble(nodeId, text, dur = 8.5) {
    // Replace existing bubble on the same node
    speechBubbles = speechBubbles.filter((b) => b.nodeId !== nodeId);
    speechBubbles.push({ nodeId, text, life: dur, maxLife: dur });
    if (speechBubbles.length > 3) speechBubbles.shift();
  }

  function unlockNextNearbyNode() {
    const locked = nodes.filter((n) => !n.unlocked && !n.isExternal);
    if (locked.length === 0) return null;
    const unlocked = nodes.filter((n) => n.unlocked && !n.isExternal);
    if (unlocked.length === 0) return null;

    // Score every locked node by shortest distance to any currently unlocked Kuningan node
    const scored = locked
      .map((cand) => {
        let minD = Infinity;
        for (const u of unlocked) {
          const d = distPx(cand, u);
          if (d < minD) minD = d;
        }
        return { node: cand, dist: minD };
      })
      .sort((a, b) => a.dist - b.dist);

    // Pick RANDOMLY among the 4 nearest neighbors, weighted closer = more likely!
    const pool = scored.slice(0, Math.min(4, scored.length));
    const weights = pool.map((p) => 1 / Math.max(40, p.dist * p.dist));
    const sumW = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sumW;
    let picked = pool[0].node;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        picked = pool[i].node;
        break;
      }
    }

    picked.unlocked = true;
    picked.unlockAnim = 0.05;
    spawnPulse(picked.x, picked.y, CAT_INFO[picked.cat].color);
    spawnPassenger(picked);
    const quote = NODE_STORIES[picked.id] || `Warga ${picked.short} menyambut kehadiran armada ANGKU!`;
    addSpeechBubble(picked.id, quote, 9.5);
    showBanner(`📍 Wilayah baru dibuka: ${picked.name}!`, false, 5.2);
    sfx.unlockStation();
    return picked;
  }

  function onNewDay(d) {
    // Organic RANDOM unlock guided by closest active node (no fixed rigid schedule!)
    if (mode === "challenge" && d >= 2) {
      unlockNextNearbyNode();
      // From Day 4+ occasionally open a second nearby region to keep expansion lively
      if (d >= 4 && Math.random() < 0.35) {
        unlockNextNearbyNode();
      }
    }

    // Daily operating upkeep (Challenge mode) — can drain cash to Rp 0!
    if (mode === "challenge") {
      const upkeep = calcDailyUpkeep();
      if (upkeep > 0) {
        const hub = nodeById["alun"];
        spawnFloatText(hub.x, hub.y - 34, `Operasional -${fmtMoney(upkeep)}`, "#dc2626");
        // Don't pop modal before loan due check
        deductCash(upkeep, `Biaya Operasional Hari ${d}`, !activeLoan || d < activeLoan.dueDay);
      }

      // LOAN BILLING CHECK — if due date arrives and cash < amountDue => GAME OVER!
      if (activeLoan) {
        const daysLeft = activeLoan.dueDay - d;
        if (daysLeft <= 0) {
          if (money >= activeLoan.amountDue) {
            const paid = activeLoan.amountDue;
            const lTitle = activeLoan.title;
            activeLoan = null;
            deductCash(paid, `Pelunasan ${lTitle}`, false);
            sfx.upgrade();
            showBanner(`✅ Penagihan ${lTitle} lunas otomatis (-${fmtMoney(paid)})!`, false, 5.0);
          } else {
            const short = activeLoan.amountDue - money;
            triggerGameOver(
              `Gagal bayar penagihan ${activeLoan.title}! Tagihan ${fmtMoney(activeLoan.amountDue)}, kas hanya ${fmtMoney(money)} (kurang ${fmtMoney(short)}).`
            );
            return;
          }
        } else if (daysLeft === 1) {
          sfx.warn();
          showBanner(
            `⚠️ BESOK JATUH TEMPO: Siapkan ${fmtMoney(activeLoan.amountDue)} untuk melunasi ${activeLoan.title}!`,
            true,
            5.8,
            {
              label: "Lihat Bank",
              onClick: () => openLoanModal(false),
            }
          );
        }
      }
    }

    // Milestone choice every 3 days (challenge mode, only if bank modal isn't open)
    if (mode === "challenge" && d >= nextMilestoneDay && !loanModalActive) {
      nextMilestoneDay += 3;
      openMilestoneModal(d);
    }
  }

  function openLoanModal(forcedByZero = false) {
    if (mode === "sandbox") return;
    loanModalActive = true;
    const upkeep = calcDailyUpkeep();
    loanModalTitle.textContent = forcedByZero ? "⚠️ Kas Kosong — Bank Daerah Kuningan" : "Bank Daerah Kuningan";
    loanModalSub.textContent = forcedByZero
      ? "Kas daerah mencapai Rp 0! Ambil pinjaman darurat untuk menjaga operasional, atau tutup jika yakin armada bisa mengejar."
      : "Pantau biaya operasional harian, status penagihan, atau ambil pinjaman saat kas Rp 0.";

    bankSummary.innerHTML = `
      <div class="bank-stat ${money === 0 ? "neg" : ""}">
        <div class="lbl">Kas Saat Ini</div>
        <div class="val">${fmtMoney(money)}</div>
      </div>
      <div class="bank-stat neg">
        <div class="lbl">Biaya / Hari</div>
        <div class="val">-${fmtMoney(upkeep)}</div>
      </div>
      <div class="bank-stat ${activeLoan ? "neg" : ""}">
        <div class="lbl">Tagihan Aktif</div>
        <div class="val">${activeLoan ? fmtMoney(activeLoan.amountDue) : "Rp 0"}</div>
      </div>
    `;

    if (activeLoan) {
      const left = Math.max(0, activeLoan.dueDay - day);
      const canPay = money >= activeLoan.amountDue;
      bankActiveBox.classList.remove("hidden");
      bankActiveBox.innerHTML = `
        <div>
          <strong>${activeLoan.title} — ${fmtMoney(activeLoan.amountDue)}</strong>
          <div>Jatuh tempo: <b>Hari ${activeLoan.dueDay}</b> (sisa ${left} hari). Jika kas kurang saat penagihan, game berakhir kalah!</div>
        </div>
        <button class="loan-pay-btn" id="modal-pay-loan" ${canPay ? "" : "disabled"} style="padding:7px 12px;font-size:11.5px;">
          ${canPay ? "Bayar Lunas" : "Kas Kurang"}
        </button>
      `;
      const payBtn = document.getElementById("modal-pay-loan");
      if (payBtn) {
        payBtn.addEventListener("click", () => repayActiveLoan());
      }
    } else {
      bankActiveBox.classList.add("hidden");
    }

    const canBorrow = !activeLoan && money <= 0;
    loanChoices.innerHTML = "";
    for (const pkg of LOAN_PACKAGES) {
      const card = document.createElement("button");
      card.className = "choice-card" + (canBorrow ? "" : " disabled");
      card.disabled = !canBorrow;
      card.innerHTML = `
        <div class="choice-icon">${pkg.icon}</div>
        <strong>${pkg.title}</strong>
        <span>Terima <b>+${fmtMoney(pkg.principal)}</b><br/>Tagihan <b>${fmtMoney(pkg.amountDue)}</b> (${pkg.interestLabel})</span>
        <div class="loan-badge-due">Jatuh tempo: +${pkg.termDays} Hari (Hari ${day + pkg.termDays})</div>
      `;
      if (canBorrow) {
        card.addEventListener("click", () => takeLoan(pkg));
      }
      loanChoices.appendChild(card);
    }

    if (activeLoan) {
      bankNote.textContent = "Maksimal 1 pinjaman aktif dalam satu waktu. Lunasi dulu tagihan sebelum mengambil pinjaman baru.";
    } else if (money > 0) {
      bankNote.textContent = "Fasilitas pinjaman darurat hanya terbuka ketika Kas Daerah mencapai Rp 0.";
    } else {
      bankNote.textContent = "Perhatian: saat hari jatuh tempo tiba, tagihan ditarik otomatis. Jika kas kurang dari jumlah tagihan, kamu kalah!";
    }

    loanOverlay.classList.remove("hidden");
    sfx.click();
  }

  function closeLoanModal() {
    loanModalActive = false;
    loanOverlay.classList.add("hidden");
  }

  function takeLoan(pkg) {
    if (activeLoan || money > 0) return;
    activeLoan = {
      packageId: pkg.id,
      title: pkg.title,
      principal: pkg.principal,
      amountDue: pkg.amountDue,
      startDay: day,
      dueDay: day + pkg.termDays,
      termDays: pkg.termDays,
    };
    addCash(pkg.principal);
    sfx.upgrade();
    closeLoanModal();
    showBanner(`🏦 ${pkg.title} cair +${fmtMoney(pkg.principal)}! Jatuh tempo Hari ${activeLoan.dueDay} (${fmtMoney(pkg.amountDue)}).`, true, 5.4);
    updateUI();
  }

  function repayActiveLoan() {
    if (!activeLoan || money < activeLoan.amountDue) return;
    const paid = activeLoan.amountDue;
    const lTitle = activeLoan.title;
    activeLoan = null;
    deductCash(paid, `Pelunasan ${lTitle}`, false);
    sfx.upgrade();
    if (loanModalActive) closeLoanModal();
    showBanner(`✅ ${lTitle} lunas (-${fmtMoney(paid)})!`, false, 3.8);
    updateUI();
  }

  function openMilestoneModal(d) {
    milestoneActive = true;
    document.getElementById("milestone-title").textContent = `Capaian Hari ${d}!`;
    const grid = document.getElementById("milestone-choices");
    grid.innerHTML = "";

    const options = [];
    options.push({
      icon: "🛣️",
      title: "Buka Jalur Baru Gratis",
      desc: "Tambah 1 Jalur Angkutan Umum baru tanpa biaya pembukaan.",
      apply: () => {
        const nl = createNewLine("umum");
        selectedLineId = nl.id;
        showBanner(`${nl.full} dibuka gratis!`, false, 3.8);
      },
    });
    options.push({
      icon: "🚌",
      title: "+1 Armada Gratis",
      desc: `Tambah 1 shuttle baru di ${lines[selectedLineId].full}.`,
      apply: () => {
        spawnBusOnLine(lines[selectedLineId], 0);
        showBanner(`+1 Armada ditambahkan ke ${lines[selectedLineId].full}!`, false, 3.5);
      },
    });
    options.push({
      icon: "💰",
      title: "Hibah Kas Daerah",
      desc: "Terima tambahan modal Rp 160rb untuk bebas upgrade.",
      apply: () => {
        money += 160;
        showBanner("Kas Daerah +Rp 160rb!", false, 3.2);
      },
    });
    if (options.length < 3) {
      options.push({
        icon: "⚡",
        title: "Aspal Hotmix",
        desc: "Semua armada di seluruh Kuningan melaju +18% lebih cepat.",
        apply: () => {
          roadLevel += 1;
          showBanner("Jalan mulus! Kecepatan armada meningkat!", false, 3.5);
        },
      });
    }

    for (const opt of options.slice(0, 3)) {
      const card = document.createElement("button");
      card.className = "choice-card";
      card.innerHTML = `<div class="choice-icon">${opt.icon}</div><strong>${opt.title}</strong><span>${opt.desc}</span>`;
      card.addEventListener("click", () => {
        opt.apply();
        sfx.upgrade();
        milestoneActive = false;
        milestoneOverlay.classList.add("hidden");
        renderRoutesBar();
        updateUI();
      });
      grid.appendChild(card);
    }

    milestoneOverlay.classList.remove("hidden");
    sfx.upgrade();
  }

  function activatePromo() {
    const cost = 30;
    if (mode === "challenge" && money < cost) {
      showBanner("Kas tidak cukup untuk meluncurkan Promo Warga (Rp 30rb)!", true, 2.5);
      sfx.warn();
      return;
    }
    if (mode === "challenge") deductCash(cost, "Promo Warga", true);
    promoTimer = 18;
    // Clear rival boost event early if active!
    if (activeEvent && activeEvent.isPromoAction) {
      activeEvent = null;
    }
    sfx.upgrade();
    showBanner("📣 Promo Warga aktif 18 dtk! Penumpang +65% & pesaing online diperlambat.", false, 3.8);
    updateUI();
  }

  function updateRivals(step) {
    if (mode !== "challenge" || day < 2) {
      rivals = [];
      return;
    }
    const desiredCount = (day >= 4 ? 2 : 1) + (activeEvent && activeEvent.rivalBoost ? 1 : 0);
    while (rivals.length < desiredCount) {
      const alun = nodeById["alun"];
      const ang = Math.random() * Math.PI * 2;
      rivals.push({
        x: alun.x + Math.cos(ang) * 90,
        y: alun.y + Math.sin(ang) * 90,
        angle: 0,
        targetId: null,
        cooldown: 1.5 + Math.random() * 2,
      });
    }
    if (rivals.length > desiredCount) {
      rivals.length = desiredCount;
    }

    const waitThreshold = activeEvent && activeEvent.rivalBoost ? 6.0 : day >= 4 ? 8.5 : 10.5;
    const baseSpeed = (activeEvent && activeEvent.rivalBoost ? 105 : 78) * (promoTimer > 0 ? 0.55 : 1);

    for (const rv of rivals) {
      if (rv.cooldown > 0) {
        rv.cooldown -= step;
        // Drift gently near center while waiting for impatient passengers
        rv.x += Math.cos(simTime * 0.9 + rv.angle) * 14 * step;
        rv.y += Math.sin(simTime * 0.9 + rv.angle) * 14 * step;
        continue;
      }

      // Find best unlocked station with impatient passengers (waiting > threshold)
      let best = null;
      let bestWait = waitThreshold;
      for (const n of nodes) {
        if (!n.unlocked || n.passengers.length === 0) continue;
        let maxW = 0;
        for (const p of n.passengers) {
          const w = simTime - p.spawnedAt;
          if (w > maxW) maxW = w;
        }
        if (maxW > bestWait) {
          bestWait = maxW;
          best = n;
        }
      }

      if (!best) {
        rv.targetId = null;
        // Patrol around Kuningan Kota
        const hub = nodeById["alun"];
        const dx = hub.x - rv.x;
        const dy = hub.y - rv.y;
        const d = Math.hypot(dx, dy);
        if (d > 110) {
          rv.angle = Math.atan2(dy, dx);
          rv.x += (dx / d) * 42 * step;
          rv.y += (dy / d) * 42 * step;
        }
        continue;
      }

      rv.targetId = best.id;
      const dx = best.x - rv.x;
      const dy = best.y - rv.y;
      const d = Math.hypot(dx, dy);
      if (d <= 12) {
        // Steal the oldest waiting passenger!
        let oldestIdx = 0;
        let oldestAge = -1;
        for (let i = 0; i < best.passengers.length; i++) {
          const age = simTime - best.passengers[i].spawnedAt;
          if (age > oldestAge) {
            oldestAge = age;
            oldestIdx = i;
          }
        }
        if (best.passengers.length > 0 && oldestAge >= waitThreshold) {
          best.passengers.splice(oldestIdx, 1);
          stolenByRival += 1;
          spawnFloatText(best.x, best.y - 26, "-1 diambil Ojol!", "#7e22ce");
          spawnBurst(best.x, best.y, "#9333ea", 6);
          sfx.disconnect();
        }
        rv.cooldown = activeEvent && activeEvent.rivalBoost ? 2.4 : promoTimer > 0 ? 6.5 : 4.2;
        rv.targetId = null;
      } else {
        rv.angle = Math.atan2(dy, dx);
        rv.x += (dx / d) * baseSpeed * step;
        rv.y += (dy / d) * baseSpeed * step;
      }
    }
  }

  // ---------- DISHUB MISSIONS, ASPIRASI, KELUHAN, INSPEKTORAT & BUPATI ----------
  const MISSION_KIND_META = {
    penumpang: { label: "Kebutuhan Penumpang", icon: "🎫" },
    bupati: { label: "Request Bupati", icon: "🏛️" },
    inspektorat: { label: "Inspektorat", icon: "🔍" },
    aspirasi: { label: "Aspirasi Warga", icon: "📣" },
    keluhan: { label: "Keluhan Warga", icon: "😤" },
  };

  const PASSENGER_MISSION_TEMPLATES = {
    pasar: {
      icon: "🛒",
      title: "Penumpang Ke Pasar",
      desc: "Layani {G} warga yang berangkat belanja & berdagang ke pasar (Garawangi / Luragung / Cidahu).",
      goalBase: 5,
      rewardMoney: 65,
      rewardSat: 6,
      penaltySat: 5,
    },
    rs: {
      icon: "🏥",
      title: "Penumpang Ke Rumah Sakit",
      desc: "Antarkan {G} warga menuju layanan kesehatan & RS (Ciawigebang / Ciniru).",
      goalBase: 4,
      rewardMoney: 85,
      rewardSat: 8,
      penaltySat: 6,
    },
    sekolah: {
      icon: "🎓",
      title: "Pelajar & Mahasiswa",
      desc: "Pastikan {G} pelajar tiba tepat waktu di kawasan sekolah & kampus (Kadugede / Maleber).",
      goalBase: 4,
      rewardMoney: 70,
      rewardSat: 7,
      penaltySat: 5,
    },
    cafe: {
      icon: "☕",
      title: "Pengunjung Cafe & Kuliner",
      desc: "Layani {G} penumpang menuju kawasan cafe & nongkrong (Sangkanhurip / Palutungan).",
      goalBase: 4,
      rewardMoney: 80,
      rewardSat: 7,
      penaltySat: 5,
    },
    wisata: {
      icon: "🏞️",
      title: "Wisatawan Kuningan",
      desc: "Angkut {G} wisatawan ke destinasi unggulan (Linggarjati, Waduk Darma, Cibulan, Telaga Biru, Subang).",
      goalBase: 5,
      rewardMoney: 85,
      rewardSat: 8,
      penaltySat: 5,
    },
    kerja: {
      icon: "💼",
      title: "Komuter & Pekerja",
      desc: "Antarkan {G} pekerja ke pusat pemerintahan & perkantoran (Kuningan Kota, Mandirancan, Cibingbin).",
      goalBase: 5,
      rewardMoney: 75,
      rewardSat: 6,
      penaltySat: 5,
    },
    luarkota: {
      icon: "⭐",
      title: "Penumpang Luar Kota (AKDP)",
      desc: "Gunakan 🚍 Jalur Luar Kota & antarkan {G} penumpang menuju Cirebon, Majalengka, Brebes, Ciamis, atau Kota Banjar!",
      goalBase: 3,
      rewardMoney: 160,
      rewardSat: 10,
      penaltySat: 7,
      penaltyMoney: 20,
    },
  };

  function createPassengerTypeMission(cat) {
    const tpl = PASSENGER_MISSION_TEMPLATES[cat];
    if (!tpl) return null;
    const goal = tpl.goalBase + Math.min(5, Math.floor((day - 1) / 2));
    const startCount = deliveredByCat[cat] || 0;
    return addMission({
      key: `pax_${cat}`,
      kind: "penumpang",
      cat,
      title: `${tpl.icon} Misi ${tpl.title}`,
      desc: tpl.desc.replace("{G}", String(goal)),
      duration: cat === "luarkota" ? 115 : 85,
      rewardMoney: tpl.rewardMoney,
      rewardSat: tpl.rewardSat,
      penaltySat: tpl.penaltySat,
      penaltyMoney: tpl.penaltyMoney || 0,
      check: () => (deliveredByCat[cat] || 0) - startCount >= goal,
      progress: () => Math.min(goal, (deliveredByCat[cat] || 0) - startCount),
      goal,
      progressLabel: () => `${Math.min(goal, (deliveredByCat[cat] || 0) - startCount)}/${goal} penumpang ${CAT_INFO[cat].label}`,
    });
  }

  function adjustSatisfaction(delta) {
    satisfaction = Math.max(0, Math.min(100, Math.round(satisfaction + delta)));
    if (mode === "challenge" && satisfaction <= 0) {
      triggerGameOver("Indeks kepuasan masyarakat anjlok hingga 0% — CEO ANGKU diberhentikan!");
    }
  }

  function addMission(m) {
    const react = MISSION_REACTIONS[m.kind] || MISSION_REACTIONS.aspirasi;
    const defaultNarr = react.narratives[Math.floor(Math.random() * react.narratives.length)];
    const entry = {
      id: missionSeq++,
      remaining: m.duration || 65,
      duration: m.duration || 65,
      narrative: m.narrative || defaultNarr,
      ...m,
    };
    missions.push(entry);
    renderWarningsStack();
    return entry;
  }

  function spawnCrowdComplaint(station) {
    const key = `crowd_${station.id}`;
    if (missions.some((m) => m.key === key)) return;
    addMission({
      key,
      kind: "keluhan",
      title: `Keluhan Warga: Antrean di ${station.short}`,
      desc: `Penumpang menumpuk (${station.passengers.length}/${station.capacity}). Jemput hingga ≤ 4 atau beri penanganan darurat.`,
      duration: 38,
      rewardMoney: 20,
      rewardSat: 4,
      penaltyMoney: 25,
      penaltySat: 8,
      actionLabel: "Beri Shuttle Darurat (-Rp 25rb)",
      action: () => {
        if (money < 25) {
          showBanner("Kas kurang untuk shuttle darurat!", true, 2.4);
          sfx.warn();
          return;
        }
        deductCash(25, `Shuttle darurat ${station.short}`, true);
        station.passengers.splice(0, Math.min(4, station.passengers.length));
        station.overloadTimer = 0;
        resolveMission(key, true, true);
      },
      check: () => station.passengers.length <= 4,
      progress: () => Math.max(0, 6 - station.passengers.length),
      goal: 6,
      progressLabel: () => `Menunggu: ${station.passengers.length} orang`,
    });
    sfx.warn();
  }

  function spawnEventComplaint(ev) {
    const key = `ev_${ev.id}`;
    if (missions.some((m) => m.key === key)) return;
    const isRoad = ev.id === "jalan_rusak" || ev.id === "longsor_selatan";
    const isPromo = Boolean(ev.isPromoAction);
    addMission({
      key,
      kind: "keluhan",
      title: isRoad ? `Kendala Jalan: ${ev.id === "longsor_selatan" ? "Longsor Selatan" : "Jalan Berlubang"}` : `Keluhan: ${ev.id === "pesaing_online" ? "Tarif Kalah dari Ojol" : ev.id === "bbm_naik" ? "Kenaikan BBM" : "Ekonomi / Sepi"}`,
      desc: ev.title,
      duration: Math.max(20, Math.round(ev.duration)),
      rewardSat: 5,
      penaltySat: 7,
      penaltyMoney: ev.id === "bbm_naik" ? 0 : 18,
      actionLabel: isRoad ? ev.repairLabel : isPromo ? "Luncurkan Promo (-Rp 30rb)" : null,
      action: isRoad
        ? () => {
            if (money < ev.repairCost) {
              showBanner("Kas tidak cukup!", true, 2.2);
              sfx.warn();
              return;
            }
            deductCash(ev.repairCost, "Perbaikan Darurat", true);
            activeEvent = null;
            resolveMission(key, true);
            showBanner("✅ Kendala jalan ditanggulangi!", false, 3.0);
          }
        : isPromo
        ? () => {
            activatePromo();
            resolveMission(key, true);
          }
        : null,
      check: () => !activeEvent || activeEvent.id !== ev.id,
      progress: () => (!activeEvent || activeEvent.id !== ev.id ? 1 : 0),
      goal: 1,
      progressLabel: () => (activeEvent && activeEvent.id === ev.id ? "Perlu ditanggulangi" : "Selesai!"),
    });
  }

  function resolveMission(idOrKey, success, byKey = false) {
    const idx = missions.findIndex((m) => (byKey ? m.key === idOrKey : m.id === idOrKey || m.key === idOrKey));
    if (idx === -1) return;
    const m = missions[idx];
    missions.splice(idx, 1);
    const pName = currentPlayer.name || "CEO";
    const react = MISSION_REACTIONS[m.kind] || MISSION_REACTIONS.aspirasi;
    if (success) {
      missionsCompletedCount += 1;
      if (m.rewardMoney) addCash(m.rewardMoney);
      if (m.rewardSat) adjustSatisfaction(m.rewardSat);
      if (m.rewardLife && lives < maxLives) lives += 1;
      sfx.upgrade();
      const rewardStr = `${m.rewardMoney ? `+${fmtMoney(m.rewardMoney)}` : ""} ${m.rewardSat ? `+${m.rewardSat}% Kepuasan` : ""}`.trim();
      showBanner(`${react.ok(pName)}${rewardStr ? ` (${rewardStr})` : ""}`, false, 5.6);
    } else {
      missionsFailedCount += 1;
      if (m.penaltyMoney) deductCash(m.penaltyMoney, `Sanksi ${m.title}`, true);
      if (m.penaltySat) adjustSatisfaction(-m.penaltySat);
      if (m.penaltyLife && mode === "challenge") {
        lives -= 1;
        shakeTime = 0.4;
        if (lives <= 0) {
          triggerGameOver(`Gagal memenuhi ${m.title}.`);
          return;
        }
      }
      sfx.loseLife();
      logIncident(`gagal_${m.kind}`, "❌", `${MISSION_KIND_META[m.kind].label} gagal: ${m.title}`);
      showBanner(react.fail(pName), true, 5.6);
    }
    if (dishubModalActive) renderDishubModal();
    renderWarningsStack();
    updateUI();
  }

  function spawnRandomDishubMission() {
    const activeByKind = (k) => missions.filter((m) => m.kind === k).length;
    const unlockedIds = nodes.filter((n) => n.unlocked).map((n) => n.id);
    const unconnected = nodes.filter((n) => n.unlocked && !lines.some((l) => l.stations.includes(n.id)));
    const hasLoop = lines.some((l) => l.isLoop && l.stations.length >= 3);

    const pool = [];

    // 0. Kebutuhan Tiap Tipe Penumpang (Pasar, RS, Sekolah, Cafe, Wisata, Kerja, Luar Kota)
    if (activeByKind("penumpang") < 2) {
      const availCats = availableCategories().filter(
        (c) => PASSENGER_MISSION_TEMPLATES[c] && !missions.some((m) => m.key === `pax_${c}`)
      );
      for (const cat of availCats) {
        pool.push(() => createPassengerTypeMission(cat));
      }
    }

    // 1. Request Bupati
    if (activeByKind("bupati") < 1) {
      if (!hasLoop && unlockedIds.length >= 4) {
        pool.push(() =>
          addMission({
            kind: "bupati",
            title: "Request Bupati: Buat Jalur Berputar (Loop)",
            desc: "Rancang 1 jalur wisata/lingkar kota dengan awal & akhir di titik yang sama (min. 3 titik).",
            duration: 90,
            rewardMoney: 135,
            rewardSat: 10,
            rewardLife: true,
            penaltyMoney: 30,
            penaltySat: 8,
            check: () => lines.some((l) => l.isLoop && l.stations.length >= 3),
            progress: () => (lines.some((l) => l.isLoop && l.stations.length >= 3) ? 1 : 0),
            goal: 1,
            progressLabel: () => (lines.some((l) => l.isLoop && l.stations.length >= 3) ? "Selesai!" : "Belum ada jalur loop"),
          })
        );
      }
      if (unconnected.length > 0) {
        const target = unconnected[Math.floor(Math.random() * unconnected.length)];
        pool.push(() =>
          addMission({
            kind: "bupati",
            title: `Request Bupati: Layani ${target.short}`,
            desc: `Bupati meminta Dishub segera membuka akses transportasi ke ${target.name}.`,
            duration: 85,
            rewardMoney: 115,
            rewardSat: 9,
            penaltyMoney: 25,
            penaltySat: 7,
            check: () => lines.some((l) => l.stations.includes(target.id)),
            progress: () => (lines.some((l) => l.stations.includes(target.id)) ? 1 : 0),
            goal: 1,
            progressLabel: () => (lines.some((l) => l.stations.includes(target.id)) ? "Terhubung!" : `Belum terhubung ke ${target.short}`),
          })
        );
      }
      const targetScore = 12 + Math.min(10, day * 2);
      const baseScore = score;
      pool.push(() =>
        addMission({
          kind: "bupati",
          title: `Request Bupati: Target ${targetScore} Penumpang`,
          desc: "Tingkatkan produktivitas angkutan daerah sesuai target kerja triwulan.",
          duration: 75,
          rewardMoney: 105,
          rewardSat: 8,
          penaltySat: 8,
          check: () => score - baseScore >= targetScore,
          progress: () => Math.min(targetScore, score - baseScore),
          goal: targetScore,
          progressLabel: () => `${Math.min(targetScore, score - baseScore)}/${targetScore} penumpang`,
        })
      );
    }

    // 2. Inspeksi Inspektorat
    if (activeByKind("inspektorat") < 1 && day >= 2) {
      pool.push(() =>
        addMission({
          kind: "inspektorat",
          title: "Inspeksi Inspektorat: Audit Kas Cadangan",
          desc: "Pastikan Kas Daerah minimal Rp 75rb agar dinyatakan sehat saat audit berakhir.",
          duration: 50,
          mustHoldUntilEnd: true,
          rewardMoney: 80,
          rewardSat: 7,
          penaltyMoney: 30,
          penaltySat: 10,
          check: () => money >= 75,
          progress: () => Math.min(75, money),
          goal: 75,
          progressLabel: () => `Kas: ${fmtMoney(money)} / Rp 75rb`,
        })
      );
      pool.push(() =>
        addMission({
          kind: "inspektorat",
          title: "Inspeksi Inspektorat: Kelaikan Armada",
          desc: "Miliki minimal 1 jalur Bus Besar atau Jalan Mulus Lv.1+ sebelum inspeksi selesai.",
          duration: 60,
          rewardMoney: 90,
          rewardSat: 8,
          penaltyMoney: 35,
          penaltySat: 9,
          actionLabel: "Bayar Uji Kelaikan (-Rp 35rb)",
          action: () => {
            if (money < 35) {
              showBanner("Kas tidak cukup!", true, 2.2);
              sfx.warn();
              return;
            }
            deductCash(35, "Uji Kelaikan Armada", true);
            resolveMission(mId, true);
          },
          check: () => roadLevel >= 1 || lines.some((l) => l.capacityLevel >= 1),
          progress: () => (roadLevel >= 1 || lines.some((l) => l.capacityLevel >= 1) ? 1 : 0),
          goal: 1,
          progressLabel: () => (roadLevel >= 1 || lines.some((l) => l.capacityLevel >= 1) ? "Layak Operasi!" : "Perlu upgrade / uji"),
        })
      );
    }

    // 3. Aspirasi Masyarakat
    if (activeByKind("aspirasi") < 2) {
      const startBusCount = lines.reduce((a, l) => a + l.buses.length, 0);
      pool.push(() =>
        addMission({
          kind: "aspirasi",
          title: "Aspirasi Warga: Tambah 1 Armada Shuttle",
          desc: "Masyarakat meminta tambahan armada agar waktu tunggu antar bus makin cepat.",
          duration: 75,
          rewardMoney: 70,
          rewardSat: 7,
          penaltySat: 5,
          check: () => lines.reduce((a, l) => a + l.buses.length, 0) > startBusCount,
          progress: () => Math.max(0, lines.reduce((a, l) => a + l.buses.length, 0) - startBusCount),
          goal: 1,
          progressLabel: () => `Tambah armada: ${lines.reduce((a, l) => a + l.buses.length, 0) - startBusCount}/1`,
        })
      );
      if (nodes.some((n) => n.unlocked && n.level < 3)) {
        const startLvl = nodes.reduce((a, n) => a + n.level, 0);
        pool.push(() =>
          addMission({
            kind: "aspirasi",
            title: "Aspirasi Warga: Perluas 1 Terminal",
            desc: "Klik salah satu kecamatan lalu tekan Perluas Terminal agar lebih nyaman.",
            duration: 75,
            rewardMoney: 65,
            rewardSat: 6,
            penaltySat: 5,
            check: () => nodes.reduce((a, n) => a + n.level, 0) > startLvl,
            progress: () => Math.max(0, nodes.reduce((a, n) => a + n.level, 0) - startLvl),
            goal: 1,
            progressLabel: () => `Upgrade terminal: ${nodes.reduce((a, n) => a + n.level, 0) - startLvl}/1`,
          })
        );
      }
    }

    if (pool.length === 0) return;
    const pickedFn = pool[Math.floor(Math.random() * pool.length)];
    let mId = -1;
    const created = pickedFn();
    if (created) {
      mId = created.id;
      showBanner(`${MISSION_KIND_META[created.kind].icon} ${created.title}`, created.kind === "inspektorat", 4.6, {
        label: "Lihat Misi",
        onClick: () => openDishubModal(created.kind),
      });
      sfx.eventBell();
    }
  }

  function updateMissions(step) {
    if (mode !== "challenge") return;

    if (simTime >= nextMissionAt && missions.length < 5) {
      spawnRandomDishubMission();
      nextMissionAt = simTime + 30 + Math.random() * 14;
    }

    for (let i = missions.length - 1; i >= 0; i--) {
      const m = missions[i];
      m.remaining -= step;
      if (!m.mustHoldUntilEnd && m.check()) {
        resolveMission(m.id, true);
        continue;
      }
      if (m.remaining <= 0) {
        const ok = m.check();
        resolveMission(m.id, ok);
      }
    }
    renderWarningsStack();
    if (dishubModalActive) renderDishubModal();
  }

  function renderWarningsStack() {
    if (!warningsStack) return;
    if (mode === "sandbox") {
      warningsStack.innerHTML = "";
      if (dishubBadge) dishubBadge.classList.add("hidden");
      return;
    }

    const total = missions.length;
    if (dishubBadge) {
      dishubBadge.textContent = String(total);
      dishubBadge.classList.toggle("hidden", total === 0);
    }

    // Show up to 3 most urgent chips on the left side of the map
    const sorted = [...missions].sort((a, b) => {
      const p = (k) => (k === "keluhan" ? 0 : k === "inspektorat" ? 1 : k === "bupati" ? 2 : k === "penumpang" ? 3 : 4);
      return p(a.kind) - p(b.kind) || a.remaining - b.remaining;
    });

    warningsStack.innerHTML = "";
    for (const m of sorted.slice(0, 3)) {
      const meta = MISSION_KIND_META[m.kind];
      const chip = document.createElement("div");
      chip.className = `warn-chip ${m.kind}`;
      const sec = Math.max(0, Math.ceil(m.remaining));
      chip.innerHTML = `
        <div class="wc-meta">
          <span>${meta.icon} ${m.title.replace(/^[^:]+:\s*/, "")}</span>
          <small>${meta.label} • ${sec} dtk</small>
        </div>
        <button class="wc-act">${m.actionLabel ? "Tangani" : "Detail"}</button>
      `;
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        if (m.action && e.target.classList.contains("wc-act")) {
          m.action();
        } else {
          openDishubModal(m.kind);
        }
      });
      warningsStack.appendChild(chip);
    }
  }

  function openDishubModal(tab = "all") {
    dishubTab = tab;
    dishubModalActive = true;
    for (const b of dishubTabs.querySelectorAll(".tab-pill")) {
      b.classList.toggle("active", b.dataset.tab === dishubTab);
    }
    renderDishubModal();
    dishubOverlay.classList.remove("hidden");
    sfx.click();
  }

  function closeDishubModal() {
    dishubModalActive = false;
    dishubOverlay.classList.add("hidden");
  }

  function renderDishubModal() {
    const filtered = dishubTab === "all" ? missions : missions.filter((m) => m.kind === dishubTab);
    missionListEl.innerHTML = "";
    if (filtered.length === 0) {
      missionListEl.innerHTML = `<div class="empty-missions">Tidak ada tugas/keluhan aktif pada kategori ini. Terus jaga pelayanan Kabupaten Kuningan!</div>`;
      return;
    }

    for (const m of filtered) {
      const meta = MISSION_KIND_META[m.kind];
      const pct = Math.min(100, Math.round((m.progress() / Math.max(1, m.goal)) * 100));
      const sec = Math.max(0, Math.ceil(m.remaining));
      const card = document.createElement("div");
      card.className = `mission-card ${m.kind}`;
      card.innerHTML = `
        <div class="mc-top">
          <span class="mc-badge">${meta.icon} ${meta.label}</span>
          <span class="mc-timer">⏱️ Sisa ${sec} dtk</span>
        </div>
        <div class="mc-title">${m.title}</div>
        <div class="mc-desc">${m.desc}</div>
        ${m.narrative ? `<div class="mc-story">${m.narrative}</div>` : ""}
        <div class="mc-bar"><div style="width:${pct}%"></div></div>
        <div class="mc-foot">
          <div>
            <span class="mc-reward">${m.rewardMoney ? `+${fmtMoney(m.rewardMoney)} ` : ""}${m.rewardSat ? `+${m.rewardSat}% Kepuasan` : ""}${m.rewardLife ? " +1♥" : ""}</span>
            ${m.penaltyMoney || m.penaltySat ? `<span class="mc-penalty">Risiko: ${m.penaltyMoney ? `-${fmtMoney(m.penaltyMoney)} ` : ""}${m.penaltySat ? `-${m.penaltySat}% Kepuasan` : ""}</span>` : ""}
          </div>
          <span style="font-size:11px;font-weight:700;color:var(--ink-soft);">${m.progressLabel ? m.progressLabel() : `${pct}%`}</span>
        </div>
      `;
      if (m.actionLabel && m.action) {
        const foot = card.querySelector(".mc-foot");
        const actBtn = document.createElement("button");
        actBtn.className = "mc-action-btn";
        actBtn.textContent = m.actionLabel;
        actBtn.addEventListener("click", () => m.action());
        foot.appendChild(actBtn);
      }
      missionListEl.appendChild(card);
    }
  }

  // ---------- ROUTE & FLEET EDITOR (NAME, COLOR, LOOP, DELETE, CONDITION & MODS) ----------
  function deleteLine(lineId) {
    const line = lines[lineId];
    if (!line) return;
    // Safely return any riding passengers back to closest station
    if (line.stations.length > 0) {
      for (const b of line.buses) {
        if (b.passengers.length > 0) {
          const drop = nodeById[line.stations[Math.min(b.segIdx, line.stations.length - 1)]];
          if (drop) drop.passengers.push(...b.passengers);
        }
        b.passengers = [];
      }
    }
    const oldName = line.full;
    const removedBuses = line.buses.length;
    if (lines.length > 1) {
      lines.splice(lineId, 1);
      lines.forEach((l, idx) => (l.id = idx));
      unlockedLines = lines.length;
      selectedLineId = Math.max(0, Math.min(lines.length - 1, selectedLineId));
    } else {
      line.stations = [];
      line.buses = [];
      line.isLoop = false;
      line.capacityLevel = 0;
    }
    sfx.disconnect();
    showBanner(`🗑️ ${oldName} dihapus (${removedBuses} armada dilepas, biaya harian turun!).`, false, 3.6);
    if (routeEditActive) closeRouteEditor();
    renderRoutesBar();
    updateUI();
  }

  function openRouteEditor(initialTab = "route") {
    const line = lines[selectedLineId];
    if (!line) return;
    routeEditActive = true;
    routeEditorTab = initialTab;
    routeNameInput.value = line.name;
    editSelectedColor = line.color;
    routeColorPicker.value = line.color;
    routeEditHead.style.background = `linear-gradient(135deg, ${line.color}, #1e3a2f)`;
    refreshRouteEditorPanels();
    routeEditOverlay.classList.remove("hidden");
    sfx.click();
  }

  function refreshRouteEditorPanels() {
    const line = lines[selectedLineId];
    if (!line) return;

    for (const tb of routeEditorTabs.querySelectorAll(".tab-pill")) {
      tb.classList.toggle("active", tb.dataset.rtab === routeEditorTab);
    }
    rtabRoutePanel.classList.toggle("hidden", routeEditorTab !== "route");
    rtabFleetPanel.classList.toggle("hidden", routeEditorTab !== "fleet");

    routeLoopToggle.checked = Boolean(line.isLoop && line.stations.length >= 3);
    routeLoopToggle.disabled = line.stations.length < 3;
    routeLoopHint.textContent =
      line.stations.length < 3
        ? `Minimal 3 titik untuk membuat jalur berputar (saat ini ${line.stations.length} titik).`
        : "Titik akhir otomatis tersambung kembali ke titik awal (armada melaju memutar!).";

    // Distinct Route Type Management & Expansion box
    const curRt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
    const maxS = maxStopsForLine(line);
    const maxB = maxBusesForLine(line);
    routeMgmtBox.innerHTML = `
      <div class="mgmt-head">
        <span>${curRt.icon} Manajemen ${curRt.label}</span>
        <span>${line.stations.length}/${maxS} titik • ${line.buses.length}/${maxB} armada</span>
      </div>
      <div style="font-size:11px;color:var(--ink-soft);">Kelas armada yang diizinkan: <b>${curRt.allowedClasses.map((k) => BUS_CLASSES[k].label).join(" → ")}</b></div>
      <div class="mgmt-actions">
        <button type="button" class="mc-action-btn" id="btn-expand-route" ${money < curRt.expandCost ? "disabled" : ""}>📈 ${curRt.expandLabel} (${fmtMoney(curRt.expandCost)})</button>
        <button type="button" class="mc-action-btn" id="btn-buy-facility" style="background:${line.hasFacility ? "#15803d" : "#d97706"};" ${line.hasFacility || money < curRt.facilityCost ? "disabled" : ""}>${line.hasFacility ? `✅ ${curRt.facilityName}` : `🏗️ ${curRt.facilityName} (${fmtMoney(curRt.facilityCost)})`}</button>
      </div>
      <div style="font-size:10.5px;color:var(--ink-soft);margin-top:5px;">Efek fasilitas: ${curRt.facilityDesc}</div>
    `;
    const expBtn = document.getElementById("btn-expand-route");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        if (money < curRt.expandCost) return;
        deductCash(curRt.expandCost, curRt.expandLabel, true);
        line.expandLevel = (line.expandLevel || 0) + 1;
        sfx.upgrade();
        showBanner(`📈 ${line.full} diperluas! Kuota kini ${maxStopsForLine(line)} titik & ${maxBusesForLine(line)} armada.`, false, 3.6);
        refreshRouteEditorPanels();
        updateUI();
      });
    }
    const facBtn = document.getElementById("btn-buy-facility");
    if (facBtn && !line.hasFacility) {
      facBtn.addEventListener("click", () => {
        if (money < curRt.facilityCost) return;
        deductCash(curRt.facilityCost, curRt.facilityName, true);
        line.hasFacility = true;
        sfx.upgrade();
        showBanner(`🏗️ ${curRt.facilityName} aktif di ${line.full}! (${curRt.facilityDesc})`, false, 3.6);
        refreshRouteEditorPanels();
        updateUI();
      });
    }

    // Render 3 route types picker (Angkutan Desa, Angkutan Umum, Jalur Luar Kota)
    routeTypePicker.innerHTML = "";
    Object.values(ROUTE_TYPES).forEach((rt) => {
      const isCur = line.routeType === rt.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "rtype-card" + (isCur ? " selected" : "");
      card.disabled = !isCur && money < rt.switchCost;
      card.innerHTML = `
        <strong>${rt.icon} ${rt.short}</strong>
        <small>Tarif: <b>${fmtMoney(rt.baseFare)}</b></small>
        <small>Biaya/hr: -${fmtMoney(rt.lineUpkeep)}</small>
        <small>${isCur ? "Aktif" : rt.switchCost === 0 ? "Gratis ubah" : `Ubah: ${fmtMoney(rt.switchCost)}`}</small>
      `;
      if (!isCur) {
        card.addEventListener("click", () => {
          if (money < rt.switchCost) return;
          if (rt.switchCost > 0) deductCash(rt.switchCost, `Ubah ke ${rt.label}`, true);
          line.routeType = rt.id;
          // If downgrading away from luar_kota, strip external nodes safely
          if (rt.id !== "luar_kota") {
            const hadExt = line.stations.some((id) => nodeById[id] && nodeById[id].isExternal);
            if (hadExt) {
              line.stations = line.stations.filter((id) => !(nodeById[id] && nodeById[id].isExternal));
              if (line.stations.length < 3) line.isLoop = false;
              showBanner(`Titik Cirebon/Majalengka dilepas karena tipe diubah ke ${rt.label}.`, true, 3.2);
            }
          }
          sfx.upgrade();
          refreshRouteEditorPanels();
          renderRoutesBar();
          updateUI();
        });
      }
      routeTypePicker.appendChild(card);
    });

    routeColorSwatches.innerHTML = "";
    for (const c of PRESET_COLORS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn" + (c.toLowerCase() === editSelectedColor.toLowerCase() ? " selected" : "");
      btn.style.background = c;
      btn.addEventListener("click", () => {
        editSelectedColor = c;
        routeColorPicker.value = c;
        routeEditHead.style.background = `linear-gradient(135deg, ${c}, #1e3a2f)`;
        for (const s of routeColorSwatches.querySelectorAll(".swatch-btn")) {
          s.classList.toggle("selected", s === btn);
        }
      });
      routeColorSwatches.appendChild(btn);
    }

    // Stop list with single-stop deletion
    routeStopList.innerHTML = "";
    if (line.stations.length === 0) {
      routeStopList.innerHTML = `<span style="font-size:11.5px;color:var(--ink-soft);">Belum ada titik pada jalur ini. Seret di peta untuk menambahkan.</span>`;
    } else {
      line.stations.forEach((sid, idx) => {
        const st = nodeById[sid];
        const chip = document.createElement("span");
        chip.className = "stop-chip";
        chip.innerHTML = `<span>${idx + 1}. ${st ? st.short : sid}</span>`;
        const rm = document.createElement("button");
        rm.type = "button";
        rm.title = `Hapus ${st ? st.short : sid} dari jalur`;
        rm.textContent = "×";
        rm.addEventListener("click", () => {
          line.stations.splice(idx, 1);
          if (line.stations.length < 3) line.isLoop = false;
          if (line.stations.length < 2) {
            for (const b of line.buses) b.passengers = [];
          }
          sfx.disconnect();
          refreshRouteEditorPanels();
          renderRoutesBar();
          updateUI();
        });
        chip.appendChild(rm);
        routeStopList.appendChild(chip);
      });
    }

    // Fleet list: condition + class upgrades + AC/Suspensi/Turbo + repair + sell
    const avg = lineAvgCondition(line);
    const avgCls = avg >= 70 ? "cond-ok" : avg >= 40 ? "cond-warn" : "cond-crit";
    const needCount = line.buses.filter((b) => b.condition < 99).length;
    const repairAllCost = needCount * 18;
    fleetAvgInfo.innerHTML = `${line.buses.length} armada • Kondisi rata-rata: <span class="${avgCls}">${avg}%</span>`;
    btnFleetRepairAll.textContent = mode === "sandbox" ? "🔧 Servis Semua (Gratis)" : `🔧 Servis Semua (${fmtMoney(repairAllCost)})`;
    btnFleetRepairAll.disabled = needCount === 0 || (mode === "challenge" && money < repairAllCost);
    btnFleetAddBus.disabled = line.buses.length >= maxBusesForLine(line) || money < costs().bus;
    btnFleetAddBus.textContent = `+ Armada (${fmtMoney(costs().bus)})`;

    // Initialize & sync interactive 3D miniature showroom!
    if (window.Vehicle3DViewer && vehicle3dCanvas) {
      if (!vehicle3d) vehicle3d = new window.Vehicle3DViewer(vehicle3dCanvas);
      if (routeEditorTab === "fleet") vehicle3d.start();
      else vehicle3d.stop();
      const previewBus =
        line.buses.find((b) => b.id === selectedBusIdFor3D) ||
        line.buses[0] || {
          classType: curRt.id === "luar_kota" ? "elf" : "angkot",
          mods: { ac: false, suspensi: false, turbo: false },
          condition: 100,
          code: "PREVIEW",
        };
      selectedBusIdFor3D = previewBus.id || null;
      vehicle3d.setVehicle({
        classType: previewBus.classType,
        color: line.color,
        mods: previewBus.mods,
        condition: previewBus.condition,
        code: previewBus.code,
      });
      if (showroomCaption) {
        const pCls = BUS_CLASSES[previewBus.classType] || BUS_CLASSES.angkot;
        const modTags = Object.keys(previewBus.mods || {})
          .filter((k) => previewBus.mods[k])
          .map((k) => (k === "ac" ? "AC" : k === "suspensi" ? "Suspensi" : "Turbo"));
        showroomCaption.textContent = `${previewBus.code} • ${pCls.label} • Kondisi ${Math.round(previewBus.condition)}%${modTags.length ? ` • ${modTags.join(", ")}` : ""}`;
      }
    }

    fleetListEl.innerHTML = "";
    if (line.buses.length === 0) {
      fleetListEl.innerHTML = `<div class="empty-missions">Belum ada armada di jalur ini. Klik <b>+ Armada</b> untuk membeli unit baru!</div>`;
      return;
    }

    line.buses.forEach((bus, idx) => {
      const cls = BUS_CLASSES[bus.classType] || BUS_CLASSES.angkot;
      const cond = Math.round(typeof bus.condition === "number" ? bus.condition : 100);
      const condClass = cond >= 70 ? "cond-ok" : cond >= 40 ? "cond-warn" : "cond-crit";
      const barColor = cond >= 70 ? "#16a34a" : cond >= 40 ? "#d97706" : "#dc2626";
      const cardClass = cond >= 70 ? "" : cond >= 40 ? " warn" : " crit";
      const repairCost = cond >= 99 ? 0 : Math.max(10, Math.round((100 - cond) * 0.28 + 6));
      const statusText = bus.breakdownTimer > 0 ? "⚠ MOGOK" : cond >= 70 ? "Prima" : cond >= 40 ? "Perlu Servis" : "Kritis";

      const card = document.createElement("div");
      card.className = `bus-card${cardClass}${bus.id === selectedBusIdFor3D ? " selected-3d" : ""}`;
      card.style.cursor = "pointer";
      card.addEventListener("click", (ev) => {
        if (ev.target.tagName === "BUTTON") return;
        selectedBusIdFor3D = bus.id;
        refreshRouteEditorPanels();
      });
      card.innerHTML = `
        <div class="bc-head">
          <div class="bc-name">
            <span>🚌 ${bus.code}</span>
            <span class="bc-class-badge">${cls.label}</span>
          </div>
          <span class="bc-cond-text ${condClass}">${statusText} • ${cond}%</span>
        </div>
        <div class="bc-bar"><div style="width:${cond}%;background:${barColor};"></div></div>
        <div class="bc-meta">
          <span>👥 Kapasitas: <b>${cls.cap}</b></span>
          <span>⚡ Laju: <b>${Math.round(cls.speedMult * (bus.mods.turbo ? 1.22 : 1) * 100)}%</b></span>
          <span>💸 Biaya/hr: <b>-${fmtMoney(cls.upkeep + (bus.mods.ac ? 2 : 0))}</b></span>
        </div>
        <div class="bc-mods"></div>
        <div class="bc-actions">
          <div style="display:flex;gap:6px;flex-wrap:wrap;"></div>
          <button class="danger-cta" style="padding:4px 9px;font-size:10.5px;border-radius:8px;">Jual (+${fmtMoney(cls.refund)})</button>
        </div>
      `;

      // Mods row
      const modsWrap = card.querySelector(".bc-mods");
      for (const m of BUS_MODS) {
        const owned = Boolean(bus.mods && bus.mods[m.id]);
        const mb = document.createElement("button");
        mb.type = "button";
        mb.className = "mod-btn" + (owned ? " owned" : "");
        mb.disabled = owned || (mode === "challenge" && money < m.cost);
        mb.title = m.desc;
        mb.textContent = owned ? `${m.icon} ${m.label} ✓` : `${m.icon} ${m.label} (${mode === "sandbox" ? "Gratis" : fmtMoney(m.cost)})`;
        if (!owned) {
          mb.addEventListener("click", () => {
            if (mode === "challenge" && money < m.cost) return;
            if (mode === "challenge") deductCash(m.cost, `Modifikasi ${m.label}`, true);
            bus.mods[m.id] = true;
            sfx.upgrade();
            showBanner(`${m.icon} ${bus.code} dipasang ${m.label}! (${m.desc})`, false, 3.0);
            refreshRouteEditorPanels();
            updateUI();
          });
        }
        modsWrap.appendChild(mb);
      }

      // Action row: repair + upgrade class + sell
      const actLeft = card.querySelector(".bc-actions > div");
      const repBtn = document.createElement("button");
      repBtn.type = "button";
      repBtn.className = "mc-action-btn";
      repBtn.disabled = cond >= 99 || (mode === "challenge" && money < repairCost);
      repBtn.textContent = cond >= 99 ? "Kondisi Prima" : mode === "sandbox" ? "🔧 Servis (Gratis)" : `🔧 Servis (${fmtMoney(repairCost)})`;
      repBtn.addEventListener("click", () => {
        if (cond >= 99) return;
        if (mode === "challenge" && money < repairCost) return;
        if (mode === "challenge") deductCash(repairCost, `Servis ${bus.code}`, true);
        bus.condition = 100;
        bus.breakdownTimer = 0;
        sfx.upgrade();
        refreshRouteEditorPanels();
        renderRoutesBar();
        updateUI();
      });
      actLeft.appendChild(repBtn);

      if (cls.next && curRt.allowedClasses.includes(cls.next)) {
        const nxt = BUS_CLASSES[cls.next];
        const upBtn = document.createElement("button");
        upBtn.type = "button";
        upBtn.className = "mc-action-btn";
        upBtn.style.background = "#2563eb";
        upBtn.disabled = mode === "challenge" && money < cls.nextCost;
        upBtn.textContent = mode === "sandbox" ? `⬆ ${nxt.label}` : `⬆ ${nxt.label} (${fmtMoney(cls.nextCost)})`;
        upBtn.addEventListener("click", () => {
          if (mode === "challenge" && money < cls.nextCost) return;
          if (mode === "challenge") deductCash(cls.nextCost, `Upgrade ${bus.code}`, true);
          bus.classType = cls.next;
          bus.condition = 100;
          bus.breakdownTimer = 0;
          sfx.upgrade();
          showBanner(`⬆️ ${bus.code} di-upgrade jadi ${nxt.label} (kapasitas ${nxt.cap})!`, false, 3.2);
          refreshRouteEditorPanels();
          renderRoutesBar();
          updateUI();
        });
        actLeft.appendChild(upBtn);
      }

      // Sell / remove individual bus
      const sellBtn = card.querySelector(".bc-actions > button");
      sellBtn.addEventListener("click", () => {
        if (bus.passengers.length > 0 && line.stations.length > 0) {
          const drop = nodeById[line.stations[Math.min(bus.segIdx, line.stations.length - 1)]];
          if (drop) drop.passengers.push(...bus.passengers);
        }
        line.buses.splice(idx, 1);
        if (mode === "challenge") addCash(cls.refund);
        sfx.disconnect();
        showBanner(`Armada ${bus.code} dijual (+${fmtMoney(cls.refund)}).`, false, 2.6);
        refreshRouteEditorPanels();
        renderRoutesBar();
        updateUI();
      });

      fleetListEl.appendChild(card);
    });
  }

  function closeRouteEditor() {
    routeEditActive = false;
    if (vehicle3d) vehicle3d.stop();
    routeEditOverlay.classList.add("hidden");
  }

  function saveRouteEditor() {
    const line = lines[selectedLineId];
    const clean = routeNameInput.value.trim();
    if (clean) {
      line.name = clean;
      line.full = `Jalur ${clean}`;
    }
    line.color = routeColorPicker.value || editSelectedColor;
    if (line.stations.length >= 3) {
      line.isLoop = routeLoopToggle.checked;
      if (line.isLoop) {
        sfx.upgrade();
        showBanner(`🔄 ${line.full} diatur sebagai jalur berputar (loop)!`, false, 3.4);
      }
    } else {
      line.isLoop = false;
    }
    closeRouteEditor();
    renderRoutesBar();
    updateUI();
  }

  // ---------- INCIDENT LOG & FINAL EVALUATION RESUME ----------
  const ISSUE_SOLUTIONS = {
    antrean_penuh: {
      title: "Antrean Penumpang Membludak",
      severity: "crit",
      sol: "Perluas kapasitas terminal (klik titik → Perluas Terminal), tambah armada di jalur padat, atau upgrade ke Elf / Bus Medium.",
    },
    armada_mogok: {
      title: "Armada Mogok di Jalan",
      severity: "crit",
      sol: "Pantau bar kondisi armada di tombol ✏️ Atur → tab Armada & Modifikasi. Servis sebelum kondisi < 40% atau pasang 🛞 Suspensi Gunung.",
    },
    ekonomi_lemah: {
      title: "Ekonomi Lemah (Tarif & Daya Beli Turun)",
      severity: "warn",
      sol: "Luncurkan 📣 Promo Warga (Rp 30rb) untuk menarik penumpang, atau pangkas jalur/armada sepi agar Biaya/hr tidak menguras kas.",
    },
    penumpang_sepi: {
      title: "Hari Sepi Penumpang",
      severity: "warn",
      sol: "Gunakan tombol Promo untuk mendongkrak minat +65%, dan pastikan rute menghubungkan beragam tujuan warga (Pasar, RS, Sekolah, Cafe, Wisata, Kerja).",
    },
    pesaing_online: {
      title: "Persaingan Transportasi Online (Ojol)",
      severity: "warn",
      sol: "Aktifkan Promo untuk memperlambat ojol 45% dan memulihkan tarif. Tambah kecepatan armada dengan Mesin Turbo / Jalan Mulus agar penumpang tidak menunggu lama.",
    },
    jalan_rusak: {
      title: "Jalan Berlubang",
      severity: "warn",
      sol: "Segera tekan tombol Tambal di banner warning atau kartu Keluhan, atau pasang Suspensi Gunung agar armada tetap kebal perlambatan & aus.",
    },
    longsor_selatan: {
      title: "Hujan Deras & Longsor Selatan",
      severity: "warn",
      sol: "Gunakan aksi cepat Tangani (-Rp 40rb) agar jalur segera pulih, atau bangun jalur memutar (Loop) agar penumpang tidak menumpuk di lereng selatan.",
    },
    bbm_naik: {
      title: "Kenaikan Harga BBM",
      severity: "warn",
      sol: "Jaga cadangan kas minimal 2× Biaya/hr. Jual armada yang sepi atau pasang AC Kabin (+Rp 4rb/penumpang) untuk menjaga margin keuntungan.",
    },
    macet_wisata: {
      title: "Macet Pasar & Wisata",
      severity: "warn",
      sol: "Upgrade armada di hub ramai (Kuningan Kota/Ciawigebang) ke kapasitas lebih besar agar penumpang cepat terangkut meski laju melambat.",
    },
    kabut_ciremai: {
      title: "Kabut Tebal Lereng Ciremai",
      severity: "info",
      sol: "Pasang Suspensi Gunung untuk tetap stabil di rute alam (Palutungan/Ciniru/Subang) sekaligus memanfaatkan bonus tarif alam +60%.",
    },
    biaya_tak_terduga: {
      title: "Biaya Tak Terduga (Servis / Uji Kir)",
      severity: "warn",
      sol: "Hindari menghabiskan seluruh kas hingga Rp 0 untuk ekspansi sekaligus; sisakan kas cadangan agar tidak terpaksa berutang di Bank Daerah.",
    },
    gagal_bupati: {
      title: "Request Bupati Tidak Tercapai",
      severity: "warn",
      sol: "Buka panel 🏛️ Misi lebih rutin dan prioritaskan target Bupati lebih awal karena hadiahnya besar (kas, kepuasan, hingga +1 Reputasi).",
    },
    gagal_inspektorat: {
      title: "Tidak Lolos Inspeksi Inspektorat",
      severity: "crit",
      sol: "Pastikan cadangan kas ≥ Rp 75rb dan kelaikan armada/jalan terpenuhi sebelum batas waktu audit berakhir.",
    },
    gagal_aspirasi: {
      title: "Aspirasi Masyarakat Belum Terpenuhi",
      severity: "info",
      sol: "Penuhi usulan warga (tambah armada / perluas terminal / layani target) untuk mendongkrak Indeks Kepuasan.",
    },
    gagal_keluhan: {
      title: "Keluhan Masyarakat Terlambat Ditangani",
      severity: "crit",
      sol: "Pantau chip warning merah di sisi kiri atas peta — klik langsung tombol Tangani sebelum hitung mundur habis.",
    },
    gagal_penumpang: {
      title: "Misi Kebutuhan Tipe Penumpang Tidak Tercapai",
      severity: "warn",
      sol: "Pastikan rute melayani seluruh tujuan nyata warga (Pasar, RS, Sekolah, Cafe, Wisata, Kerja, dan Jalur Luar Kota ke Cirebon/Majalengka/Brebes/Ciamis/Banjar).",
    },
    pinjaman_gagal: {
      title: "Gagal Bayar Pinjaman Bank Daerah",
      severity: "crit",
      sol: "Ambil paket pinjaman sesuai kemampuan arus kas, segera kurangi Biaya/hr (jual unit berlebih / hapus jalur rugi), dan tekan Bayar lebih awal begitu kas cukup.",
    },
    kepuasan_habis: {
      title: "Indeks Kepuasan Masyarakat Jatuh ke 0%",
      severity: "crit",
      sol: "Tanggulangi keluhan warga, jaga antrean tetap pendek, dan aktifkan Promo agar warga tetap puas menggunakan transportasi daerah.",
    },
  };

  function logIncident(code, icon, title) {
    issueCounts[code] = (issueCounts[code] || 0) + 1;
    incidentLog.push({ day, icon, title, code });
    if (incidentLog.length > 60) incidentLog.shift();
  }

  function computeBupatiReview(reason) {
    const nm = currentPlayer.name || "CEO ANGKU";
    const rLow = (reason || "").toLowerCase();
    const loanFailed = rLow.includes("pinjaman") || rLow.includes("penagihan");
    const satZero = rLow.includes("kepuasan");
    const akdpLinesCount = lines.filter((l) => l.routeType === "luar_kota").length;
    const termCount = nodes.filter((n) => n.unlocked && !n.isExternal && n.isTerminal).length;

    // Objective evaluation score for Grade E -> S
    let pts = Math.round(
      score * 0.9 +
      day * 10 +
      satisfaction * 0.35 +
      missionsCompletedCount * 12 +
      Math.min(25, akdpLinesCount * 15) +
      Math.min(20, termCount * 10) -
      missionsFailedCount * 6 -
      (loanFailed ? 45 : 0) -
      (satZero ? 45 : 0)
    );
    pts = Math.max(0, pts);

    let grade = "E";
    let passed = false;
    let gradeDesc = "Mandat operasional belum tercapai — evaluasi menyeluruh diperlukan.";
    let stars = 1;
    let stamp = "PERLU EVALUASI";
    let stampCls = "warn";
    let title = "Evaluasi Berat — Perlu Pembenahan";
    let comment = "";

    if (loanFailed) {
      grade = day >= 4 && pts >= 35 ? "D" : "E";
      passed = false;
      stars = Math.max(1, day >= 5 ? 2 : 1);
      stamp = "GAGAL BAYAR";
      stampCls = "crit";
      gradeDesc = "Dinyatakan belum berhasil karena mengalami gagal bayar pinjaman Bank Daerah.";
      title = "Evaluasi Keuangan Daerah — Gagal Bayar";
      comment = `"Saya kecewa, ${nm}. Pengelolaan kas ANGKU mengalami gagal bayar saat jatuh tempo. Pemerintah Daerah harus mengambil alih sementara untuk menyelamatkan anggaran. Pelajari kembali manajemen armada & pinjaman!"`;
    } else if (satZero) {
      grade = "E";
      passed = false;
      stars = 1;
      stamp = "DIBERHENTIKAN";
      stampCls = "crit";
      gradeDesc = "Dinyatakan gagal karena indeks kepuasan masyarakat jatuh ke titik 0%.";
      title = "Krisis Kepercayaan Publik";
      comment = `"${nm}, indeks kepuasan masyarakat jatuh ke titik terendah. Warga kembali meragukan layanan ANGKU. Dengarkan aspirasi & keluhan warga lebih cepat pada kesempatan berikutnya."`;
    } else if (pts >= 180 && satisfaction >= 70) {
      grade = "S";
      passed = true;
      stars = 5;
      stamp = "ISTIMEWA";
      stampCls = "great";
      gradeDesc = "Predikat tertinggi! Transformasi angkutan umum Kabupaten Kuningan dinilai sukses luar biasa.";
      title = "CEO Legendaris Kabupaten Kuningan!";
      comment = `"Luar biasa, ${nm}! Di bawah kepemimpinanmu, ANGKU meraih peringkat S dengan ${score} perjalanan selama ${day} hari dan kepuasan ${satisfaction}%. Transisi dari swasta ke Pemda terbukti sukses besar!"`;
    } else if (pts >= 125) {
      grade = "A";
      passed = true;
      stars = 5;
      stamp = "SANGAT BAIK";
      stampCls = "great";
      gradeDesc = "Berhasil melampaui target Pemda! Jaringan rapi, warga puas, dan keuangan sehat.";
      title = "CEO Teladan Kabupaten Kuningan!";
      comment = `"Kerja sangat membanggakan, ${nm}! Warga Kuningan bangga naik ANGKU. Dengan ${score} penumpang terlayani hingga Hari ${day}, Anda dinyatakan berhasil memimpin BUMD dengan sangat baik!"`;
    } else if (pts >= 85) {
      grade = "B";
      passed = true;
      stars = 4;
      stamp = "BAIK";
      stampCls = "good";
      gradeDesc = "Berhasil memenuhi target layanan utama Kabupaten Kuningan dengan cukup stabil.";
      title = "Kinerja Baik — Target Tercapai";
      comment = `"Kerja bagus, ${nm}! Layanan ANGKU berjalan baik hingga Hari ${day} (${score} penumpang). Sedikit pembenahan pada efisiensi armada & pesaing online akan membawamu ke peringkat A atau S."`;
    } else if (pts >= 55) {
      grade = "C";
      passed = true;
      stars = 3;
      stamp = "CUKUP";
      stampCls = "ok";
      gradeDesc = "Lulus evaluasi dasar! Operasional berjalan, namun masih perlu peningkatan kapasitas & rute.";
      title = "Cukup Baik — Lulus Evaluasi Dasar";
      comment = `"Terima kasih atas usaha pertamamu, ${nm}. Kamu berhasil mencapai target dasar hingga Hari ${day}. Tingkatkan jangkauan rute ke pasar, RS, sekolah & luar kota untuk hasil lebih tinggi."`;
    } else if (pts >= 30) {
      grade = "D";
      passed = false;
      stars = 2;
      stamp = "KURANG";
      stampCls = "warn";
      gradeDesc = "Belum berhasil mencapai standar minimal Pemda Kuningan — silakan coba strategi baru.";
      title = "Masa Percobaan Belum Optimal";
      comment = `"Awal yang cukup menantang, ${nm}. Mengambil alih angkutan dari swasta memang tidak mudah — tambah armada di jalur ramai, buat rute Loop, dan kendalikan biaya harian agar berhasil!"`;
    } else {
      grade = "E";
      passed = false;
      stars = 1;
      stamp = "GAGAL";
      stampCls = "crit";
      gradeDesc = "Layanan berhenti terlalu dini — perlu penataan rute dan penambahan armada lebih cepat.";
      title = "Operasional Belum Berhasil";
      comment = `"Sayang sekali, ${nm}, ANGKU berhenti terlalu cepat di Hari ${day}. Ikuti Panduan Singkat untuk menyambung rute dan menambah armada sejak awal permainan!"`;
    }

    return {
      grade,
      passed,
      pts,
      gradeDesc,
      stars: "⭐".repeat(stars) + "☆".repeat(5 - stars),
      stamp,
      stampCls,
      title,
      comment,
    };
  }

  function renderGameOverResume(reason) {
    const rev = computeBupatiReview(reason);
    const nm = currentPlayer.name || "CEO ANGKU";
    const gradeLetterEl = document.getElementById("go-grade-letter");
    const gradePtsEl = document.getElementById("go-grade-pts");
    const gradeVerdictEl = document.getElementById("go-grade-verdict");
    const gradeDescEl = document.getElementById("go-grade-desc");
    if (gradeLetterEl) {
      gradeLetterEl.textContent = rev.grade;
      gradeLetterEl.className = `grade-emblem grade-${rev.grade.toLowerCase()}`;
    }
    if (gradePtsEl) gradePtsEl.textContent = `${rev.pts} poin`;
    if (gradeVerdictEl) {
      gradeVerdictEl.textContent = rev.passed ? "✅ DINYATAKAN BERHASIL" : "❌ TIDAK BERHASIL";
      gradeVerdictEl.className = `grade-verdict ${rev.passed ? "pass" : "fail"}`;
    }
    if (gradeDescEl) gradeDescEl.textContent = rev.gradeDesc;
    const docNo = document.getElementById("go-doc-no");
    if (docNo) {
      const code = String(100 + ((score * 7 + day * 13) % 899));
      docNo.textContent = `No. 551/${code}/EVAL-ANGKU/H${day} • Laporan Akhir Masa Tugas`;
    }
    const revStars = document.getElementById("go-bupati-stars");
    const revTitle = document.getElementById("go-bupati-title");
    const revComment = document.getElementById("go-bupati-comment");
    const revStamp = document.getElementById("go-bupati-stamp");
    const revMeta = document.getElementById("go-bupati-meta");
    const signDay = document.getElementById("go-sign-day");
    if (revStars) revStars.textContent = rev.stars;
    if (revTitle) revTitle.textContent = rev.title;
    if (revComment) revComment.textContent = rev.comment;
    if (revStamp) {
      revStamp.textContent = rev.stamp;
      revStamp.className = `br-stamp ${rev.stampCls}`;
    }
    if (revMeta) revMeta.textContent = `Kepada Yth. ${nm} (CEO ANGKU) • Masa Tugas: Hari 1 s.d. Hari ${day}`;
    if (signDay) signDay.textContent = String(day);

    document.getElementById("gameover-reason").textContent = reason;
    document.getElementById("go-score").textContent = score;
    document.getElementById("go-day").textContent = day;
    const goSat = document.getElementById("go-sat");
    if (goSat) goSat.textContent = `${satisfaction}%`;
    const goStolen = document.getElementById("go-stolen");
    if (goStolen) goStolen.textContent = stolenByRival;
    document.getElementById("go-best").textContent = bestScore;

    // Aggregate operational & financial details for official report
    const activeLines = lines.length;
    const cAngdes = lines.filter((l) => l.routeType === "angdes").length;
    const cUmum = lines.filter((l) => !l.routeType || l.routeType === "umum").length;
    const cAkdp = lines.filter((l) => l.routeType === "luar_kota").length;
    const loopCount = lines.filter((l) => l.isLoop && l.stations.length >= 3).length;
    let totalBuses = 0;
    let condSum = 0;
    const connectedSet = new Set();
    for (const l of lines) {
      for (const sid of l.stations) connectedSet.add(sid);
      for (const b of l.buses) {
        totalBuses += 1;
        condSum += typeof b.condition === "number" ? b.condition : 100;
      }
    }
    const avgCond = totalBuses > 0 ? Math.round(condSum / totalBuses) : 0;
    const unlockedCount = nodes.filter((n) => n.unlocked).length;
    const terminalCount = nodes.filter((n) => n.unlocked && !n.isExternal && n.isTerminal).length;
    const upgradedHalteCount = nodes.filter((n) => n.unlocked && !n.isExternal && !n.isTerminal && n.level >= 2).length;
    const upkeepNow = calcDailyUpkeep();
    const loanTxt = activeLoan
      ? `${fmtMoney(activeLoan.amountDue)} (JT H${activeLoan.dueDay})`
      : "Nihil / Lunas";

    const detailGrid = document.getElementById("go-detail-grid");
    if (detailGrid) {
      detailGrid.innerHTML = `
        <div class="rd-card">
          <span class="rd-lbl">Jalur Aktif</span>
          <strong>${activeLines} Jalur</strong>
          <small>Desa: ${cAngdes} • Umum: ${cUmum} • Luar Kota: ${cAkdp}${loopCount ? ` • ${loopCount} Loop` : ""}</small>
        </div>
        <div class="rd-card">
          <span class="rd-lbl">Armada & Kondisi</span>
          <strong>${totalBuses} Unit • ${avgCond}%</strong>
          <small>${avgCond >= 75 ? "Prima & terawat" : avgCond >= 50 ? "Perlu servis berkala" : "Banyak armada rawan mogok"}</small>
        </div>
        <div class="rd-card">
          <span class="rd-lbl">Cakupan Wilayah</span>
          <strong>${connectedSet.size}/${unlockedCount} Titik</strong>
          <small>${terminalCount} Terminal • ${upgradedHalteCount} Halte Lv.2+ • Aspal Lv.${roadLevel}</small>
        </div>
        <div class="rd-card">
          <span class="rd-lbl">Kas & Biaya Harian</span>
          <strong>${fmtMoney(money)}</strong>
          <small>Beban operasional: -${fmtMoney(upkeepNow)}/hari</small>
        </div>
        <div class="rd-card">
          <span class="rd-lbl">Pinjaman Bank Daerah</span>
          <strong style="color:${activeLoan ? "#b91c1c" : "#0f766e"};">${loanTxt}</strong>
          <small>${activeLoan ? "Kewajiban belum terselesaikan" : "Tidak ada tunggakan aktif"}</small>
        </div>
        <div class="rd-card">
          <span class="rd-lbl">Misi & Penugasan</span>
          <strong>${missionsCompletedCount} Selesai • ${missionsFailedCount} Gagal</strong>
          <small>${missions.length} tugas masih berjalan</small>
        </div>
      `;
    }

    // Auto-generated strengths & areas of concern notes
    const notesEl = document.getElementById("go-notes-list");
    if (notesEl) {
      const notes = [];
      if (score >= 40) notes.push({ t: "pos", txt: `Jaringan berhasil melayani ${score} perjalanan warga Kabupaten Kuningan.` });
      if (cAkdp > 0) notes.push({ t: "pos", txt: `Berhasil membuka ${cAkdp} jalur Luar Kota (AKDP) ke Cirebon / Majalengka.` });
      if (terminalCount > 0) notes.push({ t: "pos", txt: `${terminalCount} halte berhasil dinaikkan statusnya menjadi Terminal.` });
      if (missionsCompletedCount > 0) notes.push({ t: "pos", txt: `Menyelesaikan ${missionsCompletedCount} penugasan (Bupati/Inspektorat/Warga).` });
      if (!activeLoan && money > 0) notes.push({ t: "pos", txt: `Tidak meninggalkan tunggakan pinjaman di Bank Daerah (sisa kas ${fmtMoney(money)}).` });

      if (stolenByRival >= 5) notes.push({ t: "neg", txt: `${stolenByRival} penumpang beralih ke pesaing transportasi online — perlu tambah armada atau aktifkan Promo.` });
      if (missionsFailedCount > 0) notes.push({ t: "neg", txt: `${missionsFailedCount} misi/keluhan tidak tertangani tepat waktu dan menurunkan reputasi.` });
      if (totalBuses > 0 && avgCond < 65) notes.push({ t: "neg", txt: `Rata-rata kondisi armada (${avgCond}%) rendah; lakukan servis berkala di menu Armada 3D.` });
      if (connectedSet.size < unlockedCount) notes.push({ t: "neg", txt: `${unlockedCount - connectedSet.size} titik wilayah yang sudah terbuka belum terhubung trayek ANGKU.` });
      if (notes.length === 0) notes.push({ t: "pos", txt: `Berhasil mengoperasikan jaringan awal ANGKU hingga Hari ${day}.` });

      notesEl.innerHTML = notes
        .slice(0, 6)
        .map((n) => `<div class="rn-item ${n.t}">${n.t === "pos" ? "✅" : "⚠️"} ${n.txt}</div>`)
        .join("");
    }

    // Ensure fatal reason is tagged in issueCounts
    const rLow = reason.toLowerCase();
    if (rLow.includes("pinjaman") || rLow.includes("penagihan")) {
      logIncident("pinjaman_gagal", "🏦", reason);
    } else if (rLow.includes("kepuasan")) {
      logIncident("kepuasan_habis", "📉", reason);
    }

    const resumeEl = document.getElementById("go-resume-list");
    resumeEl.innerHTML = "";

    const entries = Object.keys(issueCounts)
      .map((code) => ({ code, count: issueCounts[code], meta: ISSUE_SOLUTIONS[code] }))
      .filter((x) => Boolean(x.meta))
      .sort((a, b) => {
        const w = (s) => (s === "crit" ? 0 : s === "warn" ? 1 : 2);
        return w(a.meta.severity) - w(b.meta.severity) || b.count - a.count;
      });

    // Include stolen passengers summary if significant
    if (stolenByRival >= 3 && !issueCounts["pesaing_online"]) {
      entries.push({
        code: "pesaing_online",
        count: stolenByRival,
        meta: ISSUE_SOLUTIONS.pesaing_online,
        countLabel: `${stolenByRival} penumpang direbut`,
      });
    }

    if (entries.length === 0) {
      resumeEl.innerHTML = `
        <div class="resume-item info">
          <div class="ri-head"><strong>Operasional berakhir dini</strong><span class="ri-count">Ringkasan</span></div>
          <div>${reason}</div>
          <div class="ri-sol">💡 Saran: Bangun rute berputar (Loop) di sekitar pusat kota, jaga kondisi armada ≥ 70%, dan sisakan kas cadangan sebelum ekspansi.</div>
        </div>
      `;
    } else {
      for (const item of entries.slice(0, 6)) {
        const div = document.createElement("div");
        div.className = `resume-item ${item.meta.severity}`;
        const label = item.countLabel || `${item.count}× terjadi`;
        div.innerHTML = `
          <div class="ri-head">
            <strong>${item.meta.title}</strong>
            <span class="ri-count">${label}</span>
          </div>
          <div class="ri-sol">💡 Penyelesaian: ${item.meta.sol}</div>
        `;
        resumeEl.appendChild(div);
      }
    }

    // Chronological incident log
    const logUl = document.getElementById("go-incident-log");
    const countSpan = document.getElementById("go-incident-count");
    countSpan.textContent = String(incidentLog.length);
    logUl.innerHTML = "";
    const recent = [...incidentLog].reverse().slice(0, 25);
    if (recent.length === 0) {
      logUl.innerHTML = `<li>Belum ada catatan kendala khusus.</li>`;
    } else {
      for (const it of recent) {
        const li = document.createElement("li");
        li.innerHTML = `<strong>Hari ${it.day}:</strong> ${it.icon} ${it.title}`;
        logUl.appendChild(li);
      }
    }
  }

  function enterFinalStateReview() {
    viewingFinalState = true;
    gameoverOverlay.classList.add("hidden");
    hudEl.classList.add("hidden");
    reviewReasonEl.textContent = `${lastGameOverReason} — Geser, zoom, atau klik titik untuk inspeksi kondisi terakhir.`;
    reviewBar.classList.remove("hidden");
    sfx.click();
  }

  function exitFinalStateReview() {
    viewingFinalState = false;
    reviewBar.classList.add("hidden");
    hudEl.classList.remove("hidden");
    hideStationCard();
    gameoverOverlay.classList.remove("hidden");
    sfx.click();
  }

  // ---------- DEVICE DETECTION & EXCEL / CSV DATABASE ----------
  function getOrCreateDeviceId() {
    let id = localStorage.getItem("jalur_kuningan_device_id");
    if (!id) {
      const rand = Math.random().toString(16).slice(2, 10).toUpperCase();
      id = `DEV-${rand}`;
      localStorage.setItem("jalur_kuningan_device_id", id);
    }
    return id;
  }

  function computeDeviceSignature() {
    // Lightweight cross-browser device signature (best-effort; browsers strictly block hardware MAC address)
    const parts = [
      /Windows/i.test(navigator.userAgent) ? "Win" : /Android/i.test(navigator.userAgent) ? "And" : /iPhone|iPad|iPod/i.test(navigator.userAgent) ? "iOS" : /Mac OS X/i.test(navigator.userAgent) ? "Mac" : "Oth",
      window.screen.width,
      window.screen.height,
      window.screen.colorDepth || 24,
      navigator.hardwareConcurrency || 0,
      navigator.deviceMemory || 0,
      Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta",
      navigator.language || "id-ID",
    ].join("|");
    // Simple deterministic FNV-1a 32-bit hash
    let h = 0x811c9dc5;
    for (let i = 0; i < parts.length; i++) {
      h ^= parts.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return "SIG-" + (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
  }

  function detectDeviceInfo() {
    const ua = navigator.userAgent || "";
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
    const deviceType = /iPad|Tablet/i.test(ua) ? "Tablet" : isMobile ? "HP / Mobile" : "Desktop";
    let os = "Lainnya";
    if (/Windows/i.test(ua)) os = "Windows";
    else if (/Android/i.test(ua)) os = "Android";
    else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
    else if (/Mac OS X/i.test(ua)) os = "macOS";
    else if (/Linux/i.test(ua)) os = "Linux";
    let browser = "Browser";
    if (/Edg\//i.test(ua)) browser = "Edge";
    else if (/Chrome\//i.test(ua)) browser = "Chrome";
    else if (/Firefox\//i.test(ua)) browser = "Firefox";
    else if (/Safari\//i.test(ua)) browser = "Safari";
    let timezone = "Asia/Jakarta";
    try {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta";
    } catch (_) {}
    const locale = navigator.language || "id-ID";
    return {
      deviceId: getOrCreateDeviceId(),
      deviceSignature: computeDeviceSignature(),
      deviceType,
      osBrowser: `${os} / ${browser}`,
      screen: `${window.screen.width}x${window.screen.height}`,
      timezone,
      locale,
      location: `${timezone} (${locale})`,
    };
  }

  async function reverseGeocodeClient(lat, lon) {
    // 1. BigDataCloud free client-side reverse geocode (CORS-enabled, reliable in Indonesia)
    try {
      const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=id`;
      const resp = await fetch(url);
      if (resp.ok) {
        const j = await resp.json();
        const admin = (j.localityInfo && Array.isArray(j.localityInfo.administrative)) ? j.localityInfo.administrative : [];
        const findLvl = (lvl) => {
          const hit = admin.find((x) => x.adminLevel === lvl);
          return hit ? hit.name : "";
        };
        const city = j.city || findLvl(5) || findLvl(4) || "";
        const district = findLvl(6) || findLvl(7) || j.locality || "";
        const village = findLvl(8) || findLvl(7) || j.locality || "";
        const parts = [village, district, city, j.principalSubdivision || ""].filter(Boolean);
        if (city || district) {
          currentPlayer.city = city || "-";
          currentPlayer.district = district || "-";
          currentPlayer.village = village || "-";
          currentPlayer.address = parts.join(", ") || "-";
          return;
        }
      }
    } catch (_) {}

    // 2. Fallback: OpenStreetMap Nominatim
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&accept-language=id&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
      const resp = await fetch(url);
      if (resp.ok) {
        const j = await resp.json();
        const a = j.address || {};
        currentPlayer.city = a.city || a.county || a.regency || a.state_district || a.town || "-";
        currentPlayer.district = a.city_district || a.district || a.suburb || a.municipality || "-";
        currentPlayer.village = a.village || a.neighbourhood || a.hamlet || a.quarter || "-";
        currentPlayer.address = j.display_name || "-";
      }
    } catch (_) {}
  }

  function requestPlayerGPS() {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        currentPlayer.gpsStatus = "GPS tidak didukung";
        resolve();
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          currentPlayer.gpsLat = pos.coords.latitude;
          currentPlayer.gpsLon = pos.coords.longitude;
          currentPlayer.gpsAccuracy = pos.coords.accuracy;
          currentPlayer.gpsStatus = "OK";
          await reverseGeocodeClient(pos.coords.latitude, pos.coords.longitude);
          resolve();
        },
        (err) => {
          currentPlayer.gpsStatus = err && err.code === 1 ? "Izin lokasi ditolak" : "Lokasi gagal didapat";
          resolve();
        },
        { enableHighAccuracy: true, timeout: 7000, maximumAge: 60000 }
      );
    });
  }

  async function checkPlayerNameAvailability(name) {
    if (!GOOGLE_SHEETS_WEBHOOK_URL) return { ok: true, available: true };
    try {
      const url =
        `${GOOGLE_SHEETS_WEBHOOK_URL}?checkName=${encodeURIComponent(name)}` +
        `&dev=${encodeURIComponent(currentPlayer.deviceId)}` +
        `&sig=${encodeURIComponent(currentPlayer.deviceSignature)}`;
      const resp = await fetch(url);
      if (!resp.ok) return { ok: true, available: true };
      const data = await resp.json();
      if (data && data.ok && data.available === false) {
        return { ok: true, available: false };
      }
      return { ok: true, available: true };
    } catch (_) {
      // Fail-open if offline so local play still works
      return { ok: true, available: true };
    }
  }

  async function lookupReturningPlayerBySignature() {
    if (!GOOGLE_SHEETS_WEBHOOK_URL || !currentPlayer.deviceSignature) return;
    try {
      const url = `${GOOGLE_SHEETS_WEBHOOK_URL}?lookup=${encodeURIComponent(currentPlayer.deviceSignature)}`;
      const resp = await fetch(url);
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.ok && data.found && data.name && !currentPlayer.name) {
        currentPlayer.name = String(data.name).trim();
        localStorage.setItem("jalur_kuningan_player_name", currentPlayer.name);
        applyReturningPlayerUI();
      }
    } catch (_) {}
  }

  function applyReturningPlayerUI() {
    const hasName = Boolean(currentPlayer.name && currentPlayer.name.trim());
    if (welcomeBackBox && nameEntryBox && wbNameEl) {
      if (hasName) {
        wbNameEl.textContent = currentPlayer.name;
        welcomeBackBox.classList.remove("hidden");
        nameEntryBox.classList.add("hidden");
        if (btnStart) btnStart.textContent = `Lanjut Main sebagai ${currentPlayer.name}`;
      } else {
        welcomeBackBox.classList.add("hidden");
        nameEntryBox.classList.remove("hidden");
        if (btnStart) btnStart.textContent = "Masuk & Mulai Main";
      }
    }
  }

  function buildResultPayload(reason, statusLabel = "Selesai") {
    const topIssueEntry = Object.keys(issueCounts)
      .map((code) => ({ code, count: issueCounts[code], title: ISSUE_SOLUTIONS[code] ? ISSUE_SOLUTIONS[code].title : code }))
      .sort((a, b) => b.count - a.count)[0];
    const activeLinesCount = lines.filter((l) => l.stations.length >= 2).length;
    const activeBusesCount = lines.reduce((a, l) => a + (l.stations.length >= 2 ? l.buses.length : 0), 0);
    const durationSec = statusLabel === "Mulai Main" ? 0 : gameStartRealTime > 0 ? Math.max(1, Math.round((Date.now() - gameStartRealTime) / 1000)) : Math.round(simTime);
    return {
      name: currentPlayer.name || "Anonim",
      deviceId: currentPlayer.deviceId,
      deviceSignature: currentPlayer.deviceSignature,
      timezone: currentPlayer.timezone,
      locale: currentPlayer.locale,
      location: currentPlayer.location,
      deviceType: currentPlayer.deviceType,
      osBrowser: currentPlayer.osBrowser,
      screen: currentPlayer.screen,
      gpsLat: currentPlayer.gpsLat,
      gpsLon: currentPlayer.gpsLon,
      gpsAccuracy: currentPlayer.gpsAccuracy,
      gpsStatus: currentPlayer.gpsStatus,
      city: currentPlayer.city,
      district: currentPlayer.district,
      village: currentPlayer.village,
      address: currentPlayer.address,
      score: statusLabel === "Mulai Main" ? 0 : score,
      day: statusLabel === "Mulai Main" ? 1 : day,
      money: statusLabel === "Mulai Main" ? 120 : Math.round(money),
      satisfaction: statusLabel === "Mulai Main" ? 85 : satisfaction,
      stolenByRival: statusLabel === "Mulai Main" ? 0 : stolenByRival,
      activeLines: statusLabel === "Mulai Main" ? 1 : activeLinesCount,
      activeBuses: statusLabel === "Mulai Main" ? 2 : activeBusesCount,
      durationSec,
      topIssue: statusLabel === "Mulai Main" ? "-" : topIssueEntry ? `${topIssueEntry.title} (${topIssueEntry.count}x)` : "Tidak ada",
      reason: statusLabel === "Mulai Main" ? "Memulai permainan" : reason,
      status: statusLabel,
    };
  }

  async function saveResultToExcelDB(payload, silent = false) {
    if (!silent) lastSavedPayload = payload;
    // Also keep backup in localStorage
    if (!silent) {
      try {
        const hist = JSON.parse(localStorage.getItem("jalur_kuningan_history") || "[]");
        hist.push({ timestamp: new Date().toISOString(), ...payload });
        localStorage.setItem("jalur_kuningan_history", JSON.stringify(hist.slice(-100)));
      } catch (_) {}
    }

    if (!silent && dbSaveStatusEl) {
      dbSaveStatusEl.classList.remove("warn");
      dbSaveStatusEl.textContent = "Menyimpan hasil permainan...";
    }

    // 1. Online hosting mode: send directly to Google Sheets Web App (free, no CORS preflight issues)
    if (GOOGLE_SHEETS_WEBHOOK_URL) {
      try {
        await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
        if (!silent && dbSaveStatusEl) {
          dbSaveStatusEl.textContent = "✅ Skor & hasil permainan berhasil disimpan.";
        }
        return;
      } catch (_) {
        // fall through to local backend or device backup
      }
    }

    // 2. Local server mode: save to server.py (data_pemain.xlsx + data_pemain.csv)
    try {
      const resp = await fetch("/api/save-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      await resp.json();
      if (!silent && dbSaveStatusEl) {
        dbSaveStatusEl.textContent = "✅ Skor & hasil permainan berhasil disimpan.";
      }
    } catch (_) {
      if (!silent && dbSaveStatusEl) {
        dbSaveStatusEl.classList.add("warn");
        dbSaveStatusEl.textContent = "Skor tersimpan di perangkat ini.";
      }
    }
  }

  function openNewLineModal() {
    newLineModalActive = true;
    newLineChoices.innerHTML = "";
    Object.values(ROUTE_TYPES).forEach((rt) => {
      const canBuy = money >= rt.openCost;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "choice-card" + (canBuy ? "" : " disabled");
      card.disabled = !canBuy;
      card.innerHTML = `
        <div class="choice-icon">${rt.icon}</div>
        <strong>${rt.label}</strong>
        <span>${rt.desc}<br/>Biaya/hr: <b>-${fmtMoney(rt.lineUpkeep)}</b> • Maks ${rt.maxBuses} armada • ${fmtMoney(rt.busCost)}/unit</span>
        <div class="loan-badge-due" style="background:rgba(15,118,110,0.12);color:#0f766e;">Buka: ${fmtMoney(rt.openCost)}</div>
      `;
      if (canBuy) {
        card.addEventListener("click", () => {
          deductCash(rt.openCost, `Buka ${rt.label}`, true);
          const nl = createNewLine(rt.id);
          selectedLineId = nl.id;
          newLineModalActive = false;
          newLineOverlay.classList.add("hidden");
          sfx.upgrade();
          showBanner(`${rt.icon} ${nl.full} dibuka! ${rt.id === "luar_kota" ? "Seret ke CIREBON atau MAJALENGKA!" : "Seret titik untuk merangkai rute."}`, false, 4.0);
          renderRoutesBar();
          updateUI();
        });
      }
      newLineChoices.appendChild(card);
    });
    newLineOverlay.classList.remove("hidden");
    sfx.click();
  }

  function closeNewLineModal() {
    newLineModalActive = false;
    newLineOverlay.classList.add("hidden");
  }

  function triggerGameOver(reason) {
    running = false;
    viewingFinalState = false;
    lastGameOverReason = reason;
    sfx.gameOver();
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem("jalur_kuningan_best", String(bestScore));
    }
    renderGameOverResume(reason);
    const rev = computeBupatiReview(reason);
    const taggedReason = `${reason} [Rank ${rev.grade} • ${rev.passed ? "BERHASIL" : "TIDAK BERHASIL"}]`;
    const payload = buildResultPayload(taggedReason);
    saveResultToExcelDB(payload);
    gameoverOverlay.classList.remove("hidden");
  }

  // ---------- ROUTE EDITING ----------
  function addOrToggleConnection(line, fromId, toId) {
    if (fromId === toId) return;
    const fn = nodeById[fromId];
    const tn = nodeById[toId];
    if (((fn && fn.isExternal) || (tn && tn.isExternal)) && line.routeType !== "luar_kota") {
      sfx.warn();
      showBanner("🚍 Gunakan tipe Jalur Luar Kota (buka lewat + Jalur Baru atau ✏️ Atur) untuk menghubungkan Cirebon, Majalengka, Brebes, Ciamis & Banjar!", true, 4.2);
      return;
    }
    // Luar Kota routes strictly require Terminal status on BOTH endpoints!
    if (line.routeType === "luar_kota") {
      if ((fn && !fn.isTerminal) || (tn && !tn.isTerminal)) {
        const need = fn && !fn.isTerminal ? fn : tn;
        sfx.warn();
        showBanner(`🏗️ Jalur Luar Kota wajib lewat TERMINAL! Klik ${need.short} → Upgrade jadi Terminal (Rp 110rb).`, true, 4.8);
        return;
      }
    }
    const sts = line.stations;
    const isAddingNew = !sts.includes(fromId) || !sts.includes(toId);
    if (isAddingNew && sts.length >= maxStopsForLine(line) && sts.length >= 2) {
      const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
      sfx.warn();
      showBanner(`📈 ${line.full} mencapai batas ${maxStopsForLine(line)} titik! Perluas lewat ✏️ Atur (${rt.expandLabel}).`, true, 4.2);
      return;
    }
    if (sts.length === 0) {
      sts.push(fromId, toId);
      if (line.buses.length === 0) spawnBusOnLine(line, 0);
      sfx.connect(sts.length);
      onFirstConnect();
      return;
    }

    const fromIdx = sts.indexOf(fromId);
    const toIdx = sts.indexOf(toId);

    // If dragging back from endpoint to its immediate neighbor => trim endpoint
    if (fromIdx === sts.length - 1 && toIdx === sts.length - 2) {
      sts.pop();
      if (sts.length < 3) line.isLoop = false;
      sfx.disconnect();
      return;
    }
    if (fromIdx === 0 && toIdx === 1) {
      sts.shift();
      if (sts.length < 3) line.isLoop = false;
      sfx.disconnect();
      return;
    }

    // Allow closing the loop by dragging from last endpoint back to first (or vice versa)!
    if (sts.length >= 3 && ((fromIdx === sts.length - 1 && toIdx === 0) || (fromIdx === 0 && toIdx === sts.length - 1))) {
      line.isLoop = !line.isLoop;
      sfx.upgrade();
      showBanner(
        line.isLoop
          ? `🔄 ${line.full} tersambung menjadi jalur berputar (Loop)!`
          : `${line.full} dikembalikan menjadi jalur dua arah.`,
        false,
        3.2
      );
      renderRoutesBar();
      return;
    }

    // Prevent duplicate non-adjacent self-loop unless connecting two ends
    if (toIdx !== -1 && fromIdx !== -1) {
      return;
    }

    if (fromIdx === sts.length - 1 && toIdx === -1) {
      sts.push(toId);
      if (line.buses.length === 0) spawnBusOnLine(line, 0);
      sfx.connect(sts.length);
      onFirstConnect();
      return;
    }
    if (fromIdx === 0 && toIdx === -1) {
      sts.unshift(toId);
      // Shift bus segments by +1 so they stay anchored on the map!
      for (const b of line.buses) b.segIdx += 1;
      if (line.buses.length === 0) spawnBusOnLine(line, 0);
      sfx.connect(sts.length);
      onFirstConnect();
      return;
    }
    if (toIdx === sts.length - 1 && fromIdx === -1) {
      sts.push(fromId);
      sfx.connect(sts.length);
      onFirstConnect();
      return;
    }
    if (toIdx === 0 && fromIdx === -1) {
      sts.unshift(fromId);
      for (const b of line.buses) b.segIdx += 1;
      sfx.connect(sts.length);
      onFirstConnect();
      return;
    }
    if (fromIdx !== -1 && toIdx === -1) {
      // Insert right after fromIdx
      sts.splice(fromIdx + 1, 0, toId);
      sfx.connect(sts.length);
      onFirstConnect();
      return;
    }
    // Otherwise attach from nearest endpoint
    const dFirst = distPx(nodeById[sts[0]], nodeById[toId]);
    const dLast = distPx(nodeById[sts[sts.length - 1]], nodeById[toId]);
    if (dFirst < dLast) {
      sts.unshift(toId);
      for (const b of line.buses) b.segIdx += 1;
    } else {
      sts.push(toId);
    }
    if (line.buses.length === 0) spawnBusOnLine(line, 0);
    sfx.connect(sts.length);
    onFirstConnect();
  }

  function onFirstConnect() {
    if (!firstConnectHintDone) {
      firstConnectHintDone = true;
      hintPill.innerHTML =
        "<strong>Mantap!</strong> Tip: Seret balik ke titik sebelumnya untuk memendekkan rute, atau klik titik untuk <em>upgrade</em> kapasitas terminal.";
    }
    if (tutorialActive && tutorialStep === 0 && !tutorialConnectedDone) {
      tutorialConnectedDone = true;
      renderTutorialStep();
      setTimeout(() => {
        if (tutorialActive && tutorialStep === 0) {
          tutorialStep = 1;
          renderTutorialStep();
        }
      }, 1150);
    }
    renderRoutesBar();
  }

  // ---------- RENDERING ----------
  function render() {
    ctx.save();
    ctx.scale(dpr, dpr);

    // Background fill matching parchment edges
    ctx.fillStyle = "#e2d7be";
    ctx.fillRect(0, 0, viewW, viewH);

    // Subtle camera shake on overload loss
    let sx = 0;
    let sy = 0;
    if (shakeTime > 0) {
      sx = (Math.random() - 0.5) * 9 * shakeTime;
      sy = (Math.random() - 0.5) * 9 * shakeTime;
    }

    ctx.translate(viewW / 2 + sx, viewH / 2 + sy);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    // 1. Map Base Layer: Crisp Google-Maps-Style Vector Map OR Warm Illustrated Atlas!
    if (mapStyle === "gmap") {
      drawGoogleMapBase();
    } else {
      if (baseMapCanvas) {
        ctx.drawImage(baseMapCanvas, 0, 0, WORLD_W, WORLD_H);
      }
      drawWadukShimmer();
      if (showRoads && roadsCanvas) {
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.drawImage(roadsCanvas, 0, 0, WORLD_W, WORLD_H);
        ctx.restore();
      }
      if (cam.zoom >= 1.45) {
        drawMapPOIs(true);
      }
    }

    // 4. Regional event visual effects (Ciremai fog / Southern heavy rain / Roadwork warning)
    if (activeEvent && activeEvent.fog) {
      const fGrad = ctx.createRadialGradient(
        MAP.ciremai.x + 70,
        MAP.ciremai.y + 70,
        20,
        MAP.ciremai.x + 80,
        MAP.ciremai.y + 90,
        250
      );
      const pulse = 0.28 + 0.08 * Math.sin(simTime * 1.4);
      fGrad.addColorStop(0, `rgba(240, 248, 250, ${pulse + 0.12})`);
      fGrad.addColorStop(1, "rgba(240, 248, 250, 0)");
      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.arc(MAP.ciremai.x + 80, MAP.ciremai.y + 90, 250, 0, Math.PI * 2);
      ctx.fill();
    }
    if (activeEvent && activeEvent.rain) {
      ctx.save();
      ctx.fillStyle = "rgba(42, 72, 92, 0.12)";
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.strokeStyle = "rgba(186, 224, 245, 0.55)";
      ctx.lineWidth = 1.6;
      const offset = (simTime * 280) % 120;
      for (let rx = -100; rx < WORLD_W + 120; rx += 56) {
        for (let ry = -120; ry < WORLD_H + 120; ry += 72) {
          const x = rx + ((ry * 0.37) % 35);
          const y = ry + offset;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - 10, y + 22);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    if (activeEvent && activeEvent.roadwork) {
      ctx.save();
      ctx.fillStyle = "rgba(180, 83, 9, 0.06)";
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.restore();
    }
    if (activeEvent && activeEvent.economyTint) {
      ctx.save();
      ctx.fillStyle = "rgba(100, 116, 139, 0.09)";
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.restore();
    }

    // Subtle 24-hour sky/atmosphere tint (dawn, midday, golden dusk, cool night)
    const clkTint = getGameClock().tint;
    if (clkTint && !clkTint.endsWith(", 0)")) {
      ctx.save();
      ctx.fillStyle = clkTint;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.restore();
    }

    // 5. Player transit route lines (with subtle parallel offset for readability!)
    drawRouteLines();

    // 6. Drag preview spline while building a route
    drawDragPreview();

    // 6b. Animated guide arrow for Step 1 of New Player Tutorial
    drawTutorialArrow();

    // 7. Pulse rings
    for (const r of pulseRings) {
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = Math.max(0, r.life / r.maxLife) * 0.7;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 8. Animated shuttle/bus vehicles & online ride-hailing competitors
    drawBuses();
    drawRivals();

    // 9. Real Kuningan station nodes & waiting passengers
    drawStations();

    // 10. Particles & floating fare numbers
    drawFX();

    ctx.restore();

    // 11. Screen-space POI hover tooltip (stays crisp at any zoom)
    if (hoverPoi && !hoverNode && !draggingRoute && !panning) {
      drawPoiTooltip(hoverPoi);
    }
  }

  function drawRivals() {
    for (const rv of rivals) {
      ctx.save();
      // Dashed chase line when heading to steal a passenger
      if (rv.targetId && nodeById[rv.targetId]) {
        const tn = nodeById[rv.targetId];
        ctx.strokeStyle = "rgba(147, 51, 234, 0.35)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(rv.x, rv.y);
        ctx.lineTo(tn.x, tn.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.translate(rv.x, rv.y);
      ctx.rotate(rv.angle);
      // Shadow
      ctx.fillStyle = "rgba(38, 16, 62, 0.28)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 11, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      // Sleek purple online scooter/car badge
      ctx.fillStyle = "#9333ea";
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-10, -6.5, 20, 13, 6.5);
      ctx.fill();
      ctx.stroke();
      // Tiny white lightning dot inside
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(2.5, 0, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawWadukShimmer() {
    ctx.save();
    const s = 0.5 + 0.5 * Math.sin(simTime * 1.8);
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 + s * 0.22})`;
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const rx = 152 + i * 16 + Math.sin(simTime * 0.8 + i) * 4;
      const ry = 612 + i * 12;
      ctx.beginPath();
      ctx.moveTo(rx - 8, ry);
      ctx.lineTo(rx + 8, ry);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGoogleMapBase() {
    // Crisp Google-Maps-inspired vector rendering (stays razor-sharp at up to 4.5x zoom!)
    ctx.fillStyle = "#f1efe8";
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // Subtle Kabupaten Kuningan admin area fill
    ctx.save();
    tracePoly(ctx, MAP.boundary);
    ctx.fillStyle = "#f7f6f1";
    ctx.fill();
    ctx.clip();

    // National Park / Forest zone around Gunung Ciremai (soft Google Maps park green)
    const cg = ctx.createRadialGradient(MAP.ciremai.x + 25, MAP.ciremai.y + 10, 20, MAP.ciremai.x + 25, MAP.ciremai.y + 10, 220);
    cg.addColorStop(0, "#b8e0b2");
    cg.addColorStop(0.6, "#d2eccd");
    cg.addColorStop(1, "rgba(210,236,205,0)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(MAP.ciremai.x + 25, MAP.ciremai.y + 10, 220, 0, Math.PI * 2);
    ctx.fill();

    // Southern hills soft park tint
    for (const c of MAP.contours) {
      if (c.kind === "hill") {
        ctx.fillStyle = "rgba(196, 229, 189, 0.42)";
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.rx, c.ry, 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Rivers (Sungai Cisanggarung & stream) in Google Maps water blue
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const rv of MAP.rivers) {
      if (rv.length < 2) continue;
      ctx.strokeStyle = "#8bc8f0";
      ctx.lineWidth = 5.5;
      drawSmoothCurve(ctx, rv);
      ctx.stroke();
      ctx.strokeStyle = "#a3d6f7";
      ctx.lineWidth = 3.2;
      drawSmoothCurve(ctx, rv);
      ctx.stroke();
    }

    // Real Waduk Darma reservoir (851 real OSM points!)
    if (MAP.wadukDarma && MAP.wadukDarma.length > 0) {
      for (const ring of MAP.wadukDarma) {
        tracePoly(ctx, ring);
        ctx.fillStyle = "#9ad0f5";
        ctx.fill();
        ctx.strokeStyle = "#70b3e2";
        ctx.lineWidth = 1.4 / Math.sqrt(Math.max(0.6, cam.zoom));
        ctx.stroke();
      }
    }
    ctx.restore();

    // Multi-tier crisp OSM vector roads (Google Maps hierarchy colors!)
    if (showRoads && ROAD_DATA.roads && ROAD_DATA.roads.length > 0) {
      const zScale = 1 / Math.pow(Math.max(0.7, cam.zoom), 0.48);
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Pass 1: Tertiary roads (extra visible when zooming in, like Google Maps!)
      const showTert = cam.zoom >= 0.72;
      const tiers = [
        { code: "r", show: showTert, casing: "#d7dce2", fill: "#ffffff", cw: 2.8, fw: 1.5 },
        { code: "s", show: true, casing: "#cbd5e1", fill: "#ffffff", cw: 4.1, fw: 2.4 },
        { code: "p", show: true, casing: "#e0bd5a", fill: "#fde699", cw: 5.4, fw: 3.3 },
        { code: "t", show: true, casing: "#d19338", fill: "#f7c96a", cw: 6.8, fw: 4.3 },
      ];

      for (const tr of tiers) {
        if (!tr.show) continue;
        // Casing pass
        ctx.strokeStyle = tr.casing;
        ctx.lineWidth = tr.cw * zScale;
        ctx.beginPath();
        for (const r of ROAD_DATA.roads) {
          if (r.h !== tr.code || r.pts.length < 2) continue;
          ctx.moveTo(r.pts[0][0], r.pts[0][1]);
          for (let i = 1; i < r.pts.length; i++) ctx.lineTo(r.pts[i][0], r.pts[i][1]);
        }
        ctx.stroke();
        // Fill pass
        ctx.strokeStyle = tr.fill;
        ctx.lineWidth = tr.fw * zScale;
        ctx.beginPath();
        for (const r of ROAD_DATA.roads) {
          if (r.h !== tr.code || r.pts.length < 2) continue;
          ctx.moveTo(r.pts[0][0], r.pts[0][1]);
          for (let i = 1; i < r.pts.length; i++) ctx.lineTo(r.pts[i][0], r.pts[i][1]);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Crisp Kabupaten Kuningan admin border
    ctx.save();
    tracePoly(ctx, MAP.boundary);
    ctx.strokeStyle = "rgba(71, 85, 105, 0.72)";
    ctx.lineWidth = 2.0 / Math.sqrt(Math.max(0.7, cam.zoom));
    ctx.setLineDash([7, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Subtle Google-Maps-style geographic labels
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillStyle = "rgba(100, 116, 139, 0.72)";
    for (const nb of MAP.neighbors) {
      ctx.fillText(nb.label, Math.min(WORLD_W - 60, Math.max(60, nb.xy[0])), Math.min(WORLD_H - 25, Math.max(25, nb.xy[1])));
    }
    ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillStyle = "#166534";
    ctx.fillText("▲ Gn. Ciremai (3.078 m)", Math.max(150, MAP.ciremai.x + 56), MAP.ciremai.y + 4);
    ctx.font = "italic 600 9.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillStyle = "#0369a1";
    ctx.fillText("Waduk Darma", 168, 668);
    ctx.restore();

    // Real street name labels & iconic Kabupaten Kuningan POIs (semantic zoom)
    drawStreetLabels();
    drawMapPOIs(false);
  }

  const POI_STYLE = {
    tl: { bg: "#1f2937", fg: "#f8fafc", label: "Lampu Merah", lblZ: 2.35 },
    gov: { bg: "#334155", fg: "#ffffff", label: "Perkantoran / Pemda", lblZ: 1.75 },
    edu: { bg: "#2563eb", fg: "#ffffff", label: "Sekolah / Kampus", lblZ: 2.0 },
    tour: { bg: "#0d9488", fg: "#ffffff", label: "Wisata & Ikonik", lblZ: 1.38 },
    cafe: { bg: "#b45309", fg: "#ffffff", label: "Cafe & Kuliner", lblZ: 2.05 },
    mkt: { bg: "#ea580c", fg: "#ffffff", label: "Pasar / Market", lblZ: 1.85 },
    hosp: { bg: "#dc2626", fg: "#ffffff", label: "Rumah Sakit", lblZ: 1.75 },
  };

  function getPoiGlyph(c) {
    if (c === "gov") return "🏛";
    if (c === "edu") return "🎓";
    if (c === "tour") return "★";
    if (c === "cafe") return "☕";
    if (c === "mkt") return "🛒";
    return "";
  }

  function isNearActiveNode(x, y, padWorld) {
    for (const n of nodes) {
      if (!n.unlocked) continue;
      if (Math.hypot(n.x - x, n.y - y) < padWorld) return true;
    }
    return false;
  }

  function drawStreetLabels() {
    const labels = ROAD_DATA.labels;
    if (!labels || labels.length === 0 || !showRoads || cam.zoom < 0.85) return;
    const zScale = 1 / Math.pow(Math.max(0.85, cam.zoom), 0.58);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    for (const s of labels) {
      if (s.r >= 2 && cam.zoom < 1.35) continue;
      const fs = (s.r === 0 ? 9.5 : s.r === 1 ? 8.5 : 7.5) * zScale;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.a);
      ctx.font = `${s.r <= 1 ? "700" : "600"} ${fs.toFixed(2)}px 'Segoe UI', system-ui, sans-serif`;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
      ctx.lineWidth = 3.2 * zScale;
      ctx.strokeText(s.n, 0, 0);
      ctx.fillStyle = s.r === 0 ? "#475569" : "#64748b";
      ctx.fillText(s.n, 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMapPOIs(subtle) {
    const pois = ROAD_DATA.pois;
    if (!pois || pois.length === 0 || cam.zoom < 1.05) return;

    const zScale = 1 / Math.pow(Math.max(0.95, cam.zoom), 0.56);
    const rIcon = (subtle ? 5.2 : 6.4) * zScale;
    const padNode = 19 * Math.max(0.55, zScale);
    const placedIcons = [];
    const placedLabels = [];
    const minIconSep = 11.5 * zScale;

    ctx.save();
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.lineJoin = "round";

    for (const p of pois) {
      if (cam.zoom < p.z) continue;
      if (subtle && p.c !== "tour" && p.c !== "gov" && p.c !== "hosp") continue;
      if (isNearActiveNode(p.x, p.y, padNode)) continue;

      // Skip icons that pile tightly on top of each other at current zoom
      let crowded = false;
      for (let i = 0; i < placedIcons.length; i++) {
        const q = placedIcons[i];
        if (Math.abs(q[0] - p.x) < minIconSep && Math.abs(q[1] - p.y) < minIconSep) {
          crowded = true;
          break;
        }
      }
      if (crowded && p.c !== "tour" && p.c !== "tl") continue;
      placedIcons.push([p.x, p.y]);

      const st = POI_STYLE[p.c] || POI_STYLE.gov;
      const isHovered = hoverPoi === p;
      const r = isHovered ? rIcon * 1.25 : rIcon;

      if (p.c === "tl") {
        // Miniature traffic light housing (crisp red/yellow/green dots)
        const tw = r * 1.1;
        const th = r * 2.15;
        ctx.fillStyle = "#1f2937";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.1 * zScale;
        ctx.beginPath();
        ctx.roundRect(p.x - tw / 2, p.y - th / 2, tw, th, tw * 0.45);
        ctx.fill();
        ctx.stroke();
        const dr = r * 0.24;
        const colors = ["#ef4444", "#facc15", "#22c55e"];
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = colors[k];
          ctx.beginPath();
          ctx.arc(p.x, p.y + (k - 1) * th * 0.28, dr, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Soft drop shadow + crisp circular pin
        ctx.globalAlpha = subtle ? 0.78 : 0.96;
        ctx.fillStyle = "rgba(15, 23, 42, 0.16)";
        ctx.beginPath();
        ctx.arc(p.x, p.y + 1.0 * zScale, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = st.bg;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = (isHovered ? 2.0 : 1.35) * zScale;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (p.c === "hosp") {
          // Razor-sharp geometric hospital cross
          const arm = r * 0.56;
          const thick = r * 0.26;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(p.x - thick / 2, p.y - arm, thick, arm * 2);
          ctx.fillRect(p.x - arm, p.y - thick / 2, arm * 2, thick);
        } else {
          ctx.font = `${Math.max(4.2, r * 1.15).toFixed(2)}px 'Segoe UI Emoji', 'Segoe UI', sans-serif`;
          ctx.textAlign = "center";
          ctx.fillStyle = "#ffffff";
          ctx.fillText(getPoiGlyph(p.c), p.x, p.y + 0.4 * zScale);
          ctx.textAlign = "left";
        }
      }

      // Draw semantic-zoom text labels beside POIs (with collision skip!)
      const showLbl = !subtle && p.c !== "tl" && (isHovered || cam.zoom >= st.lblZ);
      if (showLbl && !isHovered) {
        const fs = (p.c === "tour" ? 8.2 : 7.3) * zScale;
        ctx.font = `${p.c === "tour" ? "700" : "600"} ${fs.toFixed(2)}px 'Segoe UI', system-ui, sans-serif`;
        const lx = p.x + r + 3.2 * zScale;
        const ly = p.y;
        const lw = Math.min(ctx.measureText(p.n).width, 130 * zScale);
        const lh = fs * 1.35;
        let overlaps = false;
        for (let i = 0; i < placedLabels.length; i++) {
          const b = placedLabels[i];
          if (lx < b[2] && lx + lw > b[0] && ly - lh / 2 < b[3] && ly + lh / 2 > b[1]) {
            overlaps = true;
            break;
          }
        }
        if (!overlaps) {
          placedLabels.push([lx, ly - lh / 2, lx + lw, ly + lh / 2]);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.94)";
          ctx.lineWidth = 2.8 * zScale;
          ctx.strokeText(p.n, lx, ly);
          ctx.fillStyle = p.c === "tour" ? "#0f766e" : p.c === "hosp" ? "#b91c1c" : p.c === "edu" ? "#1d4ed8" : p.c === "cafe" ? "#92400e" : p.c === "mkt" ? "#c2410c" : "#334155";
          ctx.fillText(p.n, lx, ly);
        }
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function findPoiAtWorld(wx, wy) {
    const pois = ROAD_DATA.pois;
    if (!pois || pois.length === 0 || cam.zoom < 1.05) return null;
    if (mapStyle === "atlas" && cam.zoom < 1.45) return null;
    const hitR = 11 / Math.pow(Math.max(0.95, cam.zoom), 0.56);
    const padNode = 19 * Math.max(0.55, 1 / Math.pow(Math.max(0.95, cam.zoom), 0.56));
    let best = null;
    let bestD = hitR;
    for (const p of pois) {
      if (cam.zoom < p.z) continue;
      if (mapStyle === "atlas" && p.c !== "tour" && p.c !== "gov" && p.c !== "hosp") continue;
      if (isNearActiveNode(p.x, p.y, padNode)) continue;
      const d = Math.hypot(p.x - wx, p.y - wy);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  }

  function drawPoiTooltip(p) {
    const sx = (p.x - cam.x) * cam.zoom + viewW / 2;
    const sy = (p.y - cam.y) * cam.zoom + viewH / 2;
    const st = POI_STYLE[p.c] || POI_STYLE.gov;
    const title = p.n;
    const sub = st.label;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.font = "700 12px 'Segoe UI', system-ui, sans-serif";
    const w1 = ctx.measureText(title).width;
    ctx.font = "600 10px 'Segoe UI', system-ui, sans-serif";
    const w2 = ctx.measureText(sub).width;
    const bw = Math.max(w1, w2) + 22;
    const bh = 38;
    const bx = Math.max(10, Math.min(viewW - bw - 10, sx - bw / 2));
    const by = sy - bh - 16 < 10 ? sy + 18 : sy - bh - 14;

    ctx.fillStyle = "rgba(255, 252, 245, 0.97)";
    ctx.strokeStyle = st.bg;
    ctx.lineWidth = 1.6;
    ctx.shadowColor = "rgba(15, 23, 42, 0.18)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 9);
    ctx.fill();
    ctx.stroke();

    ctx.shadowColor = "transparent";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = "700 12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillStyle = "#1e293b";
    ctx.fillText(title, bx + 11, by + 6);
    ctx.font = "600 10px 'Segoe UI', system-ui, sans-serif";
    ctx.fillStyle = st.bg;
    ctx.fillText(sub, bx + 11, by + 22);
    ctx.restore();
  }

  function drawRouteLines() {
    // Track shared segments to gently offset parallel overlapping lines
    const segCounts = {};
    for (const line of lines) {
      const sts = line.stations;
      if (sts.length < 2) continue;
      const segs = line.isLoop && sts.length >= 3 ? sts.length : sts.length - 1;
      for (let i = 0; i < segs; i++) {
        const a = sts[i];
        const b = sts[(i + 1) % sts.length];
        const key = a < b ? `${a}|${b}` : `${b}|${a}`;
        segCounts[key] = segCounts[key] || [];
        segCounts[key].push(line.id);
      }
    }

    const zoomInv = 1 / Math.pow(Math.max(0.75, cam.zoom), 0.35);

    for (const line of lines) {
      const sts = line.stations;
      if (sts.length < 2) continue;
      const isActive = line.id === selectedLineId;
      const loopMode = Boolean(line.isLoop && sts.length >= 3);
      const segs = loopMode ? sts.length : sts.length - 1;
      const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Draw each segment hugging the REAL Google-Maps-style curving OSM road polyline!
      for (let i = 0; i < segs; i++) {
        const aId = sts[i];
        const bId = sts[(i + 1) % sts.length];
        const key = aId < bId ? `${aId}|${bId}` : `${bId}|${aId}`;
        const list = segCounts[key];
        const rank = list.indexOf(line.id);
        const offset = (rank - (list.length - 1) / 2) * 5.2 * zoomInv;
        const pts = getRoadPath(aId, bId);
        if (!pts || pts.length < 2) continue;

        const traceOffsetPath = () => {
          ctx.beginPath();
          for (let p = 0; p < pts.length; p++) {
            let nx = 0, ny = 0;
            if (offset !== 0) {
              const pPrev = pts[Math.max(0, p - 1)];
              const pNext = pts[Math.min(pts.length - 1, p + 1)];
              const dx = pNext[0] - pPrev[0];
              const dy = pNext[1] - pPrev[1];
              const len = Math.max(0.001, Math.hypot(dx, dy));
              nx = -dy / len;
              ny = dx / len;
            }
            const x = pts[p][0] + nx * offset;
            const y = pts[p][1] + ny * offset;
            if (p === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        };

        // Outer casing (gold-cream highlight for Luar Kota AKDP!)
        ctx.strokeStyle =
          line.routeType === "luar_kota"
            ? "rgba(253, 224, 71, 0.95)"
            : isActive
            ? "rgba(255, 255, 255, 0.96)"
            : "rgba(255, 255, 255, 0.82)";
        ctx.lineWidth = (rt.lineWidth + (isActive ? 4.4 : 3.2)) * zoomInv;
        ctx.setLineDash([]);
        traceOffsetPath();
        ctx.stroke();

        // Main route color
        ctx.strokeStyle = line.color;
        ctx.globalAlpha = isActive ? 1 : 0.86;
        ctx.lineWidth = (isActive ? rt.lineWidth + 0.5 : rt.lineWidth - 0.5) * zoomInv;
        ctx.setLineDash(rt.dash || []);
        traceOffsetPath();
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      }

      // Draw endpoint stub caps (skip for closed loop routes!)
      if (!loopMode) {
        for (const endId of [sts[0], sts[sts.length - 1]]) {
          const en = nodeById[endId];
          ctx.fillStyle = line.color;
          ctx.beginPath();
          ctx.arc(en.x, en.y, (isActive ? 18 : 15) * zoomInv, 0, Math.PI * 2);
          ctx.globalAlpha = isActive ? 0.22 : 0.14;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      ctx.restore();
    }
  }

  function drawDragPreview() {
    if (!draggingRoute || !draggingRoute.moved) return;
    const line = lines[draggingRoute.lineId];
    const fromN = nodeById[draggingRoute.fromNodeId];
    const target = hoverNode && hoverNode.unlocked && hoverNode.id !== fromN.id ? hoverNode : null;
    const tx = target ? target.x : pointerWorld.x;
    const ty = target ? target.y : pointerWorld.y;

    ctx.save();
    ctx.strokeStyle = line.color;
    ctx.lineWidth = 5.5 / Math.pow(Math.max(0.75, cam.zoom), 0.35);
    ctx.setLineDash([10, 7]);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let km = "0.0";
    let mx = (fromN.x + tx) / 2;
    let my = (fromN.y + ty) / 2 - 14;
    if (target) {
      // Live snap preview to exact REAL shortest main-road path (just like Google Maps!)
      const pts = getRoadPath(fromN.id, target.id);
      if (pts && pts.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.stroke();
        const mid = pts[Math.floor(pts.length / 2)];
        mx = mid[0];
        my = mid[1] - 14;
        km = (roadLengthPx(fromN.id, target.id) * KM_PER_PX).toFixed(1);
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(fromN.x, fromN.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      km = (Math.hypot(tx - fromN.x, ty - fromN.y) * KM_PER_PX).toFixed(1);
    }
    ctx.setLineDash([]);

    // Distance pill (real road km!)
    ctx.fillStyle = "rgba(36, 49, 41, 0.92)";
    ctx.beginPath();
    ctx.roundRect(mx - 34, my - 11, 68, 20, 6);
    ctx.fill();
    ctx.fillStyle = "#fffcf5";
    ctx.font = "700 10.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(target ? `🛣 ${km} km` : `${km} km`, mx, my + 3);
    ctx.restore();
  }

  function drawBuses() {
    for (const line of lines) {
      if (line.stations.length < 2) continue;
      for (const bus of line.buses) {
        const cls = bus.classType || (line.capacityLevel > 0 ? "elf" : "angkot");
        const bw = cls === "medium" ? 32 : cls === "elf" ? 27 : 22;
        const bh = cls === "medium" ? 16 : cls === "elf" ? 14.5 : 13;

        ctx.save();
        ctx.translate(bus.x, bus.y);

        // Mini health bar above/below bus when condition < 85%
        const cond = typeof bus.condition === "number" ? bus.condition : 100;
        if (cond < 85) {
          ctx.fillStyle = "rgba(0,0,0,0.45)";
          ctx.fillRect(-11, -18, 22, 4);
          ctx.fillStyle = cond >= 70 ? "#16a34a" : cond >= 40 ? "#f59e0b" : "#dc2626";
          ctx.fillRect(-11, -18, (22 * Math.max(0, cond)) / 100, 4);
        }
        if (bus.breakdownTimer > 0) {
          ctx.fillStyle = "#dc2626";
          ctx.font = "900 12px 'Segoe UI', system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("⚠", 0, -21);
        }

        ctx.rotate(bus.angle);

        // soft shadow
        ctx.fillStyle = "rgba(20, 30, 24, 0.25)";
        ctx.beginPath();
        ctx.roundRect(-bw / 2 + 1, -bh / 2 + 2.5, bw, bh, 5);
        ctx.fill();

        // shuttle body
        ctx.fillStyle = line.color;
        ctx.strokeStyle = bus.mods && bus.mods.turbo ? "#fde047" : "#fffcf5";
        ctx.lineWidth = bus.mods && bus.mods.turbo ? 2.4 : 2;
        ctx.beginPath();
        ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 4.5);
        ctx.fill();
        ctx.stroke();

        // AC roof stripe indicator
        if (bus.mods && bus.mods.ac) {
          ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
          ctx.fillRect(-bw / 2 + 3, -bh / 2 - 1.5, bw - 10, 2.5);
        }

        // front windshield highlight
        ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
        ctx.beginPath();
        ctx.roundRect(bw / 2 - 6, -bh / 2 + 2.5, 3.6, bh - 5, 1.5);
        ctx.fill();

        // tiny passenger pips inside bus
        const count = bus.passengers.length;
        for (let i = 0; i < count; i++) {
          const p = bus.passengers[i];
          const col = i % 3;
          const row = Math.floor(i / 3);
          const px = -bw / 2 + 4.5 + col * 4.5;
          const py = count <= 3 ? 0 : -2.6 + row * 4.8;
          ctx.fillStyle = "#fffcf5";
          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = CAT_INFO[p.destCat].color;
          ctx.beginPath();
          ctx.arc(px, py, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }
  }

  function drawStations() {
    for (const n of nodes) {
      if (!n.unlocked) {
        // Subtle ghost pin showing future real kecamatan locations!
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = "#5b695f";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = "600 9.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#3c4b41";
        ctx.fillText(n.short, n.x, n.y + 15);
        ctx.restore();
        continue;
      }

      const info = CAT_INFO[n.cat];
      const isHover = hoverNode && hoverNode.id === n.id;
      const isInspected = inspectedNodeId === n.id;
      const isEventTarget = activeEvent && activeEvent.targetCat === n.cat;
      const pop = 0.5 + 0.5 * Math.sin(Math.min(1, n.unlockAnim) * Math.PI - Math.PI / 2);
      const baseR = (n.id === "alun" ? 15.5 : 13) * (0.4 + 0.6 * pop) + (isHover ? 2.5 : 0);

      ctx.save();
      ctx.translate(n.x, n.y);

      // Event highlight glow
      if (isEventTarget) {
        ctx.save();
        const ep = 0.5 + 0.5 * Math.sin(simTime * 5);
        ctx.strokeStyle = info.color;
        ctx.globalAlpha = 0.3 + ep * 0.35;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, baseR + 8 + ep * 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Overload warning radial ring
      if (n.passengers.length > n.capacity) {
        const ratio = Math.min(1, n.overloadTimer / n.maxOverload);
        const pulse = 0.5 + 0.5 * Math.sin(simTime * 8);
        ctx.fillStyle = `rgba(220, 38, 38, ${0.14 + pulse * 0.16})`;
        ctx.beginPath();
        ctx.arc(0, 0, baseR + 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(0, 0, baseR + 9, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        ctx.stroke();
      }

      // Drop shadow
      ctx.fillStyle = "rgba(22, 34, 26, 0.25)";
      ctx.beginPath();
      if (n.isTerminal) {
        ctx.roundRect(-baseR - 3, -baseR - 0.5, (baseR + 3) * 2, (baseR + 3) * 2, 7);
      } else {
        ctx.arc(0, 2.5, baseR + 1.5, 0, Math.PI * 2);
      }
      ctx.fill();

      // Base shape: Rounded square for TERMINAL, compact circle for HALTE/STOP!
      ctx.fillStyle = n.isTerminal ? "#fffdf6" : "#fffcf5";
      ctx.strokeStyle = isInspected ? "#0f766e" : n.isTerminal ? "#312e81" : "#243129";
      ctx.lineWidth = isInspected || isHover ? 3.5 : n.isTerminal ? 3.0 : 2.3;
      ctx.beginPath();
      if (n.isTerminal) {
        ctx.roundRect(-baseR - 2.5, -baseR - 2.5, (baseR + 2.5) * 2, (baseR + 2.5) * 2, 7);
      } else {
        ctx.arc(0, 0, baseR + 0.5, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();

      // Category shape glyph inside node
      drawCategoryShape(ctx, 0, 0, baseR * 0.54, info.shape, info.color);

      // Badge distinguishing TERMINAL ("T") vs HALTE ("H") & level!
      if (n.isTerminal) {
        ctx.fillStyle = "#4338ca";
        ctx.beginPath();
        ctx.roundRect(-baseR - 4, -baseR - 8, 16, 12, 4);
        ctx.fill();
        ctx.fillStyle = "#fde047";
        ctx.font = "900 8px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("T" + n.level, -baseR + 4, -baseR + 1);
      } else if (n.level > 1) {
        ctx.fillStyle = "#0f766e";
        ctx.beginPath();
        ctx.arc(baseR - 1, -baseR + 1, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = "800 8.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("H" + n.level, baseR - 1, -baseR + 4);
      }

      // Waiting passenger tokens neatly arranged above-right of station
      const maxDraw = Math.min(10, n.passengers.length);
      for (let i = 0; i < maxDraw; i++) {
        const p = n.passengers[i];
        const col = i % 5;
        const row = Math.floor(i / 5);
        const px = baseR + 10 + col * 10.5;
        const py = -8 - row * 10.5;
        const pi = CAT_INFO[p.destCat];
        ctx.fillStyle = "#fffcf5";
        ctx.beginPath();
        ctx.arc(px, py, 5.2, 0, Math.PI * 2);
        ctx.fill();
        drawCategoryShape(ctx, px, py, 3.6, pi.shape, pi.color);
      }
      if (n.passengers.length > 10) {
        ctx.fillStyle = "#dc2626";
        ctx.font = "800 9px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`+${n.passengers.length - 10}`, baseR + 10, -29);
      }

      // Crisp station name pill
      ctx.font = n.id === "alun" ? "800 12px 'Segoe UI', system-ui, sans-serif" : "700 11px 'Segoe UI', system-ui, sans-serif";
      const tw = ctx.measureText(n.short).width;
      const ly = baseR + 15;
      ctx.fillStyle = isHover || isInspected ? "rgba(36, 49, 41, 0.92)" : "rgba(255, 252, 245, 0.9)";
      ctx.beginPath();
      ctx.roundRect(-tw / 2 - 5, ly - 9, tw + 10, 16, 5);
      ctx.fill();
      ctx.textAlign = "center";
      ctx.fillStyle = isHover || isInspected ? "#fffcf5" : "#243129";
      ctx.fillText(n.short, 0, ly + 2.8);

      ctx.restore();
    }

    // Draw comic speech bubbles above newly unlocked regions!
    drawSpeechBubbles();
  }

  function drawSpeechBubbles() {
    for (const b of speechBubbles) {
      const n = nodeById[b.nodeId];
      if (!n) continue;
      const alpha = Math.min(1, b.life / 1.2);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = "600 10.5px 'Segoe UI', system-ui, sans-serif";
      const maxW = 195;
      const words = b.text.split(" ");
      const linesTxt = [];
      let cur = "";
      for (const w of words) {
        const test = cur ? `${cur} ${w}` : w;
        if (ctx.measureText(test).width > maxW && cur) {
          linesTxt.push(cur);
          cur = w;
        } else {
          cur = test;
        }
      }
      if (cur) linesTxt.push(cur);

      const lineH = 13;
      const padX = 10;
      const padY = 7;
      const bw = Math.min(maxW + padX * 2, Math.max(...linesTxt.map((l) => ctx.measureText(l).width)) + padX * 2);
      const bh = linesTxt.length * lineH + padY * 2;
      const bx = n.x - bw / 2;
      const by = n.y - 34 - bh;

      // Soft shadow & cream speech bubble box
      ctx.fillStyle = "rgba(20, 32, 25, 0.16)";
      ctx.beginPath();
      ctx.roundRect(bx + 2, by + 3, bw, bh, 10);
      ctx.fill();

      ctx.fillStyle = "#fffcf5";
      ctx.strokeStyle = "#0f766e";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 10);
      ctx.fill();
      ctx.stroke();

      // Pointer triangle
      ctx.fillStyle = "#fffcf5";
      ctx.beginPath();
      ctx.moveTo(n.x - 6, by + bh - 1);
      ctx.lineTo(n.x + 6, by + bh - 1);
      ctx.lineTo(n.x, by + bh + 8);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#0f766e";
      ctx.beginPath();
      ctx.moveTo(n.x - 6, by + bh);
      ctx.lineTo(n.x, by + bh + 8);
      ctx.lineTo(n.x + 6, by + bh);
      ctx.stroke();

      ctx.fillStyle = "#243129";
      ctx.textAlign = "center";
      linesTxt.forEach((ln, idx) => {
        ctx.fillText(ln, n.x, by + padY + 9.5 + idx * lineH);
      });
      ctx.restore();
    }
  }

  function drawCategoryShape(targetCtx, x, y, r, shape, color) {
    targetCtx.save();
    targetCtx.fillStyle = color;
    targetCtx.beginPath();
    if (shape === "circle") {
      targetCtx.arc(x, y, r, 0, Math.PI * 2);
    } else if (shape === "square") {
      targetCtx.roundRect(x - r * 0.88, y - r * 0.88, r * 1.76, r * 1.76, Math.max(1.5, r * 0.25));
    } else if (shape === "diamond") {
      targetCtx.moveTo(x, y - r * 1.08);
      targetCtx.lineTo(x + r * 1.02, y);
      targetCtx.lineTo(x, y + r * 1.08);
      targetCtx.lineTo(x - r * 1.02, y);
      targetCtx.closePath();
    } else if (shape === "triangle") {
      targetCtx.moveTo(x, y - r * 1.08);
      targetCtx.lineTo(x + r * 1.08, y + r * 0.82);
      targetCtx.lineTo(x - r * 1.08, y + r * 0.82);
      targetCtx.closePath();
    } else if (shape === "cross") {
      const arm = r * 1.05;
      const thick = r * 0.48;
      targetCtx.roundRect(x - thick / 2, y - arm, thick, arm * 2, 1.2);
      targetCtx.roundRect(x - arm, y - thick / 2, arm * 2, thick, 1.2);
    } else if (shape === "hex") {
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI / 3) * i - Math.PI / 6;
        const hx = x + Math.cos(ang) * r * 1.06;
        const hy = y + Math.sin(ang) * r * 1.06;
        if (i === 0) targetCtx.moveTo(hx, hy);
        else targetCtx.lineTo(hx, hy);
      }
      targetCtx.closePath();
    } else if (shape === "house") {
      targetCtx.moveTo(x, y - r * 1.08);
      targetCtx.lineTo(x + r * 1.05, y - r * 0.08);
      targetCtx.lineTo(x + r * 0.75, y - r * 0.08);
      targetCtx.lineTo(x + r * 0.75, y + r * 0.92);
      targetCtx.lineTo(x - r * 0.75, y + r * 0.92);
      targetCtx.lineTo(x - r * 0.75, y - r * 0.08);
      targetCtx.lineTo(x - r * 1.05, y - r * 0.08);
      targetCtx.closePath();
    } else if (shape === "star") {
      const spikes = 5;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? r * 1.15 : r * 0.52;
        const ang = (Math.PI / spikes) * i - Math.PI / 2;
        const sx = x + Math.cos(ang) * rad;
        const sy = y + Math.sin(ang) * rad;
        if (i === 0) targetCtx.moveTo(sx, sy);
        else targetCtx.lineTo(sx, sy);
      }
      targetCtx.closePath();
    }
    targetCtx.fill();
    targetCtx.restore();
  }

  function drawFX() {
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    for (const f of floatTexts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, (f.life / f.maxLife) * 1.4);
      ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = "rgba(255, 252, 245, 0.92)";
      ctx.lineWidth = 3.5;
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  // ---------- UI UPDATES ----------
  let dragRouteFromIdx = null;

  function renderRoutesBar() {
    if (routesCountEl) routesCountEl.textContent = `(${lines.length})`;
    routesBar.innerHTML = "";
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const btn = document.createElement("div");
      btn.className = "route-chip" + (i === selectedLineId ? " active" : "");
      btn.draggable = true;
      btn.dataset.idx = String(i);
      if (i === selectedLineId) {
        btn.style.borderColor = line.color;
      }
      const stops = line.stations.length;
      const buses = line.buses.length;
      const avg = lineAvgCondition(line);
      const avgCls = avg >= 70 ? "cond-ok" : avg >= 40 ? "cond-warn" : "cond-crit";
      const rt = ROUTE_TYPES[line.routeType] || ROUTE_TYPES.umum;
      btn.innerHTML = `
        <span class="drag-handle" title="Seret untuk ubah urutan">⋮⋮</span>
        <span class="route-dot" style="background:${line.color}"></span>
        <span class="route-meta">
          <span>${line.isLoop && stops >= 3 ? "🔄 " : ""}${rt.icon} ${line.name}</span>
          <small>${stops}/${maxStopsForLine(line)}t • ${buses}b${buses > 0 ? ` • <b class="${avgCls}">${avg}%</b>` : ""}</small>
        </span>
        <button type="button" class="route-edit-inline" title="Atur jalur & armada 3D ${line.name}">✏️</button>
      `;
      const editBtn = btn.querySelector(".route-edit-inline");
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        selectedLineId = i;
        renderRoutesBar();
        updateUI();
        openRouteEditor("route");
      });
      btn.addEventListener("click", () => {
        selectedLineId = i;
        sfx.click();
        renderRoutesBar();
        updateUI();
      });

      // Drag & Drop route reordering in sidebar!
      btn.addEventListener("dragstart", (e) => {
        dragRouteFromIdx = i;
        btn.classList.add("dragging");
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", String(i));
        }
      });
      btn.addEventListener("dragend", () => {
        dragRouteFromIdx = null;
        btn.classList.remove("dragging");
        for (const el of routesBar.querySelectorAll(".drag-over")) el.classList.remove("drag-over");
      });
      btn.addEventListener("dragover", (e) => {
        if (dragRouteFromIdx === null || dragRouteFromIdx === i) return;
        e.preventDefault();
        btn.classList.add("drag-over");
      });
      btn.addEventListener("dragleave", () => {
        btn.classList.remove("drag-over");
      });
      btn.addEventListener("drop", (e) => {
        e.preventDefault();
        btn.classList.remove("drag-over");
        if (dragRouteFromIdx === null || dragRouteFromIdx === i) return;
        const selectedLineObj = lines[selectedLineId];
        const [moved] = lines.splice(dragRouteFromIdx, 1);
        lines.splice(i, 0, moved);
        lines.forEach((l, idx) => (l.id = idx));
        selectedLineId = selectedLineObj ? lines.indexOf(selectedLineObj) : i;
        if (selectedLineId < 0) selectedLineId = 0;
        dragRouteFromIdx = null;
        sfx.click();
        renderRoutesBar();
        updateUI();
      });

      routesBar.appendChild(btn);
    }
  }

  function updateUI() {
    const clkUI = getGameClock();
    statDayEl.textContent = `Hari ${day}`;
    if (statClockEl) {
      statClockEl.textContent = clkUI.str;
      statClockEl.title = `${clkUI.phase} • ${clkUI.hint}`;
    }
    if (statPhaseEl) statPhaseEl.textContent = clkUI.phase;
    dayBarEl.style.width = `${Math.min(100, (dayTimer / DAY_LENGTH_SEC) * 100)}%`;
    statScoreEl.textContent = score;
    statMoneyEl.textContent = fmtMoney(money);
    statBestEl.textContent = bestScore;

    // Live per-category passenger delivery counts inside Legend
    for (const cat of ["pasar", "rs", "sekolah", "cafe", "wisata", "kerja", "luarkota"]) {
      const el = document.getElementById(`cnt-${cat}`);
      if (el) el.textContent = String(deliveredByCat[cat] || 0);
    }

    const upkeep = calcDailyUpkeep();
    if (mode === "sandbox") {
      livesPill.style.display = "none";
      loanPill.classList.add("hidden");
      statUpkeepEl.style.display = "none";
      statStolenEl.style.display = "none";
      if (legendRivalEl) legendRivalEl.style.display = "none";
      if (satPill) satPill.style.display = "none";
      if (btnDishub) btnDishub.style.display = "none";
      btnBank.style.display = "none";
      btnPromo.style.display = "none";
      moneyPill.classList.remove("broke");
    } else {
      livesPill.style.display = "flex";
      statLivesEl.textContent = "♥".repeat(Math.max(0, lives)) + "♡".repeat(Math.max(0, maxLives - lives));
      statUpkeepEl.style.display = "block";
      statUpkeepEl.textContent = `Biaya/hr: -${fmtMoney(upkeep)}`;
      statStolenEl.style.display = "block";
      statStolenEl.textContent = `Ojol: ${stolenByRival}`;
      if (legendRivalEl) legendRivalEl.style.display = "flex";
      if (satPill) satPill.style.display = "flex";
      if (statSatEl) {
        statSatEl.textContent = `${satisfaction}%`;
        statSatEl.style.color = satisfaction >= 70 ? "#0f766e" : satisfaction >= 40 ? "#b45309" : "#dc2626";
      }
      if (btnDishub) btnDishub.style.display = "inline-flex";
      btnBank.style.display = "inline-flex";
      btnPromo.style.display = "inline-flex";
      btnPromo.classList.toggle("promo-active", promoTimer > 0);
      costPromoEl.textContent = promoTimer > 0 ? `${Math.ceil(promoTimer)} dtk` : "Rp 30rb";
      btnPromo.disabled = promoTimer > 0 || money < 30;
      moneyPill.classList.toggle("broke", money === 0);
      btnBank.classList.toggle("bank-alert", (money === 0 && !activeLoan) || (activeLoan && activeLoan.dueDay - day <= 1));

      if (activeLoan) {
        const left = Math.max(0, activeLoan.dueDay - day);
        const progress = Math.min(100, ((day - activeLoan.startDay + dayTimer / DAY_LENGTH_SEC) / activeLoan.termDays) * 100);
        loanPill.classList.remove("hidden");
        loanPill.classList.toggle("urgent", left <= 1);
        loanLabelEl.textContent = `Tagihan • Hari ${activeLoan.dueDay} (${left}hr)`;
        statLoanEl.textContent = fmtMoney(activeLoan.amountDue);
        loanBarEl.style.width = `${progress}%`;
        btnPayLoan.disabled = money < activeLoan.amountDue;
      } else {
        loanPill.classList.add("hidden");
      }
    }

    const c = costs();
    costBusEl.textContent = mode === "sandbox" ? "Gratis" : fmtMoney(c.bus);
    costLineEl.textContent = `Rp ${ROUTE_TYPES.angdes.openCost}rb+`;
    costUpgradeEl.textContent = lines[selectedLineId].capacityLevel >= 2 ? "Maks" : fmtMoney(c.upgrade);
    costRoadEl.textContent = roadLevel >= 3 ? "Maks" : fmtMoney(c.road);

    btnBuyBus.disabled = money < c.bus || lines[selectedLineId].buses.length >= maxBusesForLine(lines[selectedLineId]);
    btnBuyLine.disabled = money < ROUTE_TYPES.angdes.openCost;
    btnBuyUpgrade.disabled = lines[selectedLineId].capacityLevel >= 2 || (mode === "challenge" && money < c.upgrade);
    btnBuyRoad.disabled = roadLevel >= 3 || (mode === "challenge" && money < c.road);
    btnClearLine.disabled = lines[selectedLineId].stations.length === 0 && lines[selectedLineId].buses.length === 0;

    if (inspectedNodeId && nodeById[inspectedNodeId]) {
      refreshStationCard(nodeById[inspectedNodeId]);
    }
  }

  function refreshStationCard(n) {
    const sc = worldToScreen(n.x, n.y);
    const left = Math.min(viewW - 260, Math.max(12, sc.x + 22));
    const top = Math.min(viewH - 220, Math.max(76, sc.y - 40));
    stationCard.style.left = `${left}px`;
    stationCard.style.top = `${top}px`;

    scName.textContent = n.name;
    scSub.textContent = `${CAT_INFO[n.cat].label} • ${n.sub}`;
    scCoords.textContent = `${n.lat.toFixed(4)}° S, ${n.lon.toFixed(4)}° E`;
    if (scPurposes) {
      const chips = (n.cats || [n.cat]).map((c) => {
        const lbl = CAT_INFO[c] ? CAT_INFO[c].label : c;
        return `<span class="sc-pchip">${lbl}</span>`;
      });
      if (n.isResidential) chips.push(`<span class="sc-pchip home">🏠 Asal & Pulang</span>`);
      scPurposes.innerHTML = chips.join("");
    }
    if (scStory) {
      scStory.textContent = NODE_STORIES[n.id] || `Warga ${n.short} menantikan pelayanan ANGKU.`;
    }
    scWait.textContent = `Menunggu: ${n.passengers.length}/${n.capacity}`;
    scLvl.textContent = n.isTerminal ? `Terminal Lv.${n.level}` : `Halte Lv.${n.level}`;

    if (n.isExternal) {
      scUpgradeBtn.textContent = "Terminal AKDP Pusat";
      scUpgradeBtn.disabled = true;
      if (scTerminalBtn) scTerminalBtn.classList.add("hidden");
      return;
    }

    if (!n.isTerminal) {
      const hCost = n.level === 1 ? 45 : 75;
      if (n.level >= 3) {
        scUpgradeBtn.textContent = "Halte Maksimal (Lv.3)";
        scUpgradeBtn.disabled = true;
      } else {
        scUpgradeBtn.textContent = `Upgrade Halte Lv.${n.level + 1} (+2 cap • ${fmtMoney(hCost)})`;
        scUpgradeBtn.disabled = viewingFinalState || !running || money < hCost;
      }
      if (scTerminalBtn) {
        scTerminalBtn.classList.remove("hidden");
        scTerminalBtn.textContent = `🏗️ Upgrade jadi Terminal (Rp 110rb)`;
        scTerminalBtn.disabled = viewingFinalState || !running || money < 110;
      }
    } else {
      const tCost = n.level === 1 ? 120 : 175;
      if (n.level >= 3) {
        scUpgradeBtn.textContent = "Terminal Tipe A (Maks)";
        scUpgradeBtn.disabled = true;
      } else {
        scUpgradeBtn.textContent = `Upgrade Terminal Lv.${n.level + 1} (+3 cap • ${fmtMoney(tCost)})`;
        scUpgradeBtn.disabled = viewingFinalState || !running || money < tCost;
      }
      if (scTerminalBtn) scTerminalBtn.classList.add("hidden");
    }
  }

  function showStationCard(n) {
    inspectedNodeId = n.id;
    refreshStationCard(n);
    stationCard.classList.remove("hidden");
  }

  function hideStationCard() {
    inspectedNodeId = null;
    stationCard.classList.add("hidden");
  }

  function setSpeedButtons() {
    btnPause.classList.toggle("active", paused);
    btnSpeed1.classList.toggle("active", !paused && speed === 1);
    btnSpeed2.classList.toggle("active", !paused && speed === 2);
  }

  // ---------- INPUT HANDLING ----------
  function findNodeAtWorld(wx, wy, extraPad = 14) {
    let best = null;
    let bestD = Infinity;
    const hitR = (22 + extraPad) / Math.max(0.7, Math.min(1.4, cam.zoom));
    for (const n of nodes) {
      if (!n.unlocked) continue;
      const d = Math.hypot(wx - n.x, wy - n.y);
      if (d < hitR && d < bestD) {
        bestD = d;
        best = n;
      }
    }
    return best;
  }

  canvas.addEventListener("pointerdown", (e) => {
    if ((!running && !viewingFinalState) || milestoneActive || loanModalActive || routeEditActive || dishubModalActive || newLineModalActive) return;
    sfx.unlock();
    const w = screenToWorld(e.clientX, e.clientY);
    pointerWorld = w;
    const hit = findNodeAtWorld(w.x, w.y, 10);
    canvas.setPointerCapture(e.pointerId);

    if (hit && !viewingFinalState) {
      draggingRoute = {
        lineId: selectedLineId,
        fromNodeId: hit.id,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      canvas.classList.add("dragging-route");
    } else if (hit && viewingFinalState) {
      sfx.click();
      showStationCard(hit);
    } else {
      hideStationCard();
      panning = {
        startX: e.clientX,
        startY: e.clientY,
        camStartX: cam.x,
        camStartY: cam.y,
        moved: false,
      };
      canvas.classList.add("panning");
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    const w = screenToWorld(e.clientX, e.clientY);
    pointerWorld = w;
    hoverNode = findNodeAtWorld(w.x, w.y, 8);
    hoverPoi = hoverNode ? null : findPoiAtWorld(w.x, w.y);

    if (draggingRoute) {
      const dist = Math.hypot(e.clientX - draggingRoute.startX, e.clientY - draggingRoute.startY);
      if (dist > 10) {
        draggingRoute.moved = true;
        hideStationCard();
      }
      return;
    }

    if (panning) {
      const dx = e.clientX - panning.startX;
      const dy = e.clientY - panning.startY;
      if (Math.hypot(dx, dy) > 4) panning.moved = true;
      cam.x = Math.max(80, Math.min(WORLD_W - 80, panning.camStartX - dx / cam.zoom));
      cam.y = Math.max(80, Math.min(WORLD_H - 80, panning.camStartY - dy / cam.zoom));
      if (inspectedNodeId) refreshStationCard(nodeById[inspectedNodeId]);
      return;
    }

    canvas.classList.toggle("hover-node", !!hoverNode || !!hoverPoi);
  });

  canvas.addEventListener("pointerup", (e) => {
    if (draggingRoute) {
      const w = screenToWorld(e.clientX, e.clientY);
      const target = findNodeAtWorld(w.x, w.y, 14);
      if (draggingRoute.moved && target && target.id !== draggingRoute.fromNodeId) {
        addOrToggleConnection(lines[draggingRoute.lineId], draggingRoute.fromNodeId, target.id);
        updateUI();
      } else if (!draggingRoute.moved) {
        const clicked = nodeById[draggingRoute.fromNodeId];
        sfx.click();
        showStationCard(clicked);
      }
      draggingRoute = null;
      canvas.classList.remove("dragging-route");
    }

    if (panning) {
      panning = null;
      canvas.classList.remove("panning");
    }
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const before = screenToWorld(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      cam.zoom = Math.max(0.45, Math.min(4.5, cam.zoom * factor));
      const after = screenToWorld(e.clientX, e.clientY);
      cam.x += before.x - after.x;
      cam.y += before.y - after.y;
      if (inspectedNodeId) refreshStationCard(nodeById[inspectedNodeId]);
    },
    { passive: false }
  );

  canvas.addEventListener("dblclick", () => {
    fitCamera();
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (newLineModalActive) closeNewLineModal();
      else if (routeEditActive) closeRouteEditor();
      else if (dishubModalActive) closeDishubModal();
      else if (loanModalActive) closeLoanModal();
      else hideStationCard();
      return;
    }
    if (!running || milestoneActive || loanModalActive || routeEditActive || dishubModalActive || newLineModalActive) return;
    if (e.code === "Space") {
      e.preventDefault();
      paused = !paused;
      setSpeedButtons();
    } else if (e.key >= "1" && e.key <= "5") {
      const idx = parseInt(e.key, 10) - 1;
      if (idx < unlockedLines) {
        selectedLineId = idx;
        sfx.click();
        renderRoutesBar();
        updateUI();
      }
    }
  });

  // Recognize returning player (localStorage first, then cross-browser Device Signature lookup!)
  const detectedDev = detectDeviceInfo();
  currentPlayer.deviceId = detectedDev.deviceId;
  currentPlayer.deviceSignature = detectedDev.deviceSignature;
  currentPlayer.deviceType = detectedDev.deviceType;
  currentPlayer.osBrowser = detectedDev.osBrowser;
  currentPlayer.screen = detectedDev.screen;
  currentPlayer.timezone = detectedDev.timezone;
  currentPlayer.locale = detectedDev.locale;
  currentPlayer.location = detectedDev.location;

  applyReturningPlayerUI();
  if (!currentPlayer.name) {
    lookupReturningPlayerBySignature();
  }

  if (playerNameInput) {
    playerNameInput.value = currentPlayer.name;
    playerNameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") btnStart.click();
    });
  }

  if (btnSidebarAdd) {
    btnSidebarAdd.addEventListener("click", () => {
      if (!running) return;
      openNewLineModal();
    });
  }

  btnStart.addEventListener("click", async () => {
    const isReturningVisible = welcomeBackBox && !welcomeBackBox.classList.contains("hidden");
    const nm = isReturningVisible ? currentPlayer.name.trim() : (playerNameInput ? playerNameInput.value : "").trim();
    if (!nm) {
      if (loginErrorEl) {
        loginErrorEl.textContent = "Silakan masukkan nama pemain terlebih dahulu.";
        loginErrorEl.classList.remove("hidden");
      }
      if (playerNameInput) playerNameInput.focus();
      sfx.warn();
      return;
    }

    // Verify name is NOT already used on a DIFFERENT device!
    btnStart.disabled = true;
    const oldBtnText = btnStart.textContent;
    btnStart.textContent = "Memeriksa nama...";
    const check = await checkPlayerNameAvailability(nm);
    btnStart.disabled = false;
    btnStart.textContent = oldBtnText;
    if (!check.available) {
      if (loginErrorEl) {
        loginErrorEl.textContent = "Nama ini sudah dipakai di perangkat lain. Silakan pilih nama baru.";
        loginErrorEl.classList.remove("hidden");
      }
      if (isReturningVisible) {
        currentPlayer.name = "";
        localStorage.removeItem("jalur_kuningan_player_name");
        applyReturningPlayerUI();
      }
      if (playerNameInput) playerNameInput.focus();
      sfx.warn();
      return;
    }

    if (loginErrorEl) loginErrorEl.classList.add("hidden");
    currentPlayer.name = nm;
    localStorage.setItem("jalur_kuningan_player_name", currentPlayer.name);

    mode = "challenge";
    sfx.unlock();
    sfx.unlockStation();
    titleOverlay.classList.add("hidden");
    hudEl.classList.remove("hidden");
    running = true;
    initGame();

    // Show Bupati Kuningan intro briefing (appointing player as CEO ANGKU)!
    if (storyIntroOverlay && storyIntroGreeting) {
      storyIntroActive = true;
      storyIntroGreeting.innerHTML = `Kepada Yth. <strong>${currentPlayer.name}</strong> (CEO ANGKU),`;
      storyIntroOverlay.classList.remove("hidden");
    } else {
      showBanner(`Selamat bertugas, CEO ANGKU ${currentPlayer.name}!`, false, 4.2);
    }

    // Pinpoint GPS + resolve Kota/Kecamatan/Kelurahan, then upsert row in Google Sheets!
    requestPlayerGPS().then(() => {
      const startPayload = buildResultPayload("Memulai permainan", "Mulai Main");
      saveResultToExcelDB(startPayload, true);
    });
  });

  if (btnStoryStart) {
    btnStoryStart.addEventListener("click", () => {
      storyIntroActive = false;
      if (storyIntroOverlay) storyIntroOverlay.classList.add("hidden");
      sfx.unlockStation();
      // Show initial speech bubbles on starter towns so the story feels alive right away!
      addSpeechBubble("alun", NODE_STORIES.alun, 7.5);
      addSpeechBubble("waduk", NODE_STORIES.waduk, 9.0);
      showBanner(`Selamat bertugas, CEO ANGKU ${currentPlayer.name}!`, false, 4.2);
      // Automatically open short interactive tutorial for first-time players
      let tutDone = false;
      try { tutDone = localStorage.getItem(TUTORIAL_STORAGE_KEY) === "1"; } catch {}
      if (!tutDone) {
        openTutorial(true);
      }
    });
  }

  if (btnTutorial) {
    btnTutorial.addEventListener("click", () => {
      sfx.click();
      if (tutorialActive) closeTutorial(false);
      else openTutorial(true);
    });
  }
  if (btnTutSkip) {
    btnTutSkip.addEventListener("click", () => {
      sfx.click();
      closeTutorial(true);
    });
  }
  if (btnTutPrev) {
    btnTutPrev.addEventListener("click", () => {
      if (tutorialStep > 0) {
        sfx.click();
        tutorialStep -= 1;
        renderTutorialStep();
      }
    });
  }
  if (btnTutNext) {
    btnTutNext.addEventListener("click", () => {
      sfx.click();
      if (tutorialStep < TUTORIAL_STEPS.length - 1) {
        tutorialStep += 1;
        renderTutorialStep();
      } else {
        closeTutorial(true);
      }
    });
  }

  if (btnCloseNewLine) {
    btnCloseNewLine.addEventListener("click", closeNewLineModal);
  }

  btnPlayAgain.addEventListener("click", () => {
    sfx.unlockStation();
    gameoverOverlay.classList.add("hidden");
    reviewBar.classList.add("hidden");
    hudEl.classList.remove("hidden");
    running = true;
    initGame();
  });

  btnViewFinal.addEventListener("click", enterFinalStateReview);
  const btnPrintReport = document.getElementById("btn-print-report");
  if (btnPrintReport) {
    btnPrintReport.addEventListener("click", () => {
      sfx.click();
      window.print();
    });
  }
  btnBackSummary.addEventListener("click", exitFinalStateReview);
  btnReviewRestart.addEventListener("click", () => {
    sfx.unlockStation();
    reviewBar.classList.add("hidden");
    gameoverOverlay.classList.add("hidden");
    hudEl.classList.remove("hidden");
    running = true;
    initGame();
  });

  btnPause.addEventListener("click", () => {
    paused = !paused;
    sfx.click();
    setSpeedButtons();
  });

  btnSpeed1.addEventListener("click", () => {
    paused = false;
    speed = 1;
    sfx.click();
    setSpeedButtons();
  });

  btnSpeed2.addEventListener("click", () => {
    paused = false;
    speed = 2;
    sfx.click();
    setSpeedButtons();
  });

  if (btnMapStyle) {
    btnMapStyle.addEventListener("click", () => {
      mapStyle = mapStyle === "gmap" ? "atlas" : "gmap";
      btnMapStyle.textContent = mapStyle === "gmap" ? "🗺️ GMap" : "📜 Atlas";
      btnMapStyle.classList.toggle("active", mapStyle === "gmap");
      sfx.click();
    });
  }

  btnRoads.classList.add("active");
  btnRoads.addEventListener("click", () => {
    showRoads = !showRoads;
    btnRoads.classList.toggle("active", showRoads);
    sfx.click();
  });

  btnMute.addEventListener("click", () => {
    const m = sfx.toggleMute();
    btnMute.textContent = m ? "🔇" : "🔊";
  });

  btnRestart.addEventListener("click", () => {
    sfx.click();
    running = true;
    gameoverOverlay.classList.add("hidden");
    milestoneOverlay.classList.add("hidden");
    initGame();
  });

  btnZoomIn.addEventListener("click", () => {
    cam.zoom = Math.min(4.5, cam.zoom * 1.25);
    if (inspectedNodeId) refreshStationCard(nodeById[inspectedNodeId]);
  });

  btnZoomOut.addEventListener("click", () => {
    cam.zoom = Math.max(0.45, cam.zoom / 1.25);
    if (inspectedNodeId) refreshStationCard(nodeById[inspectedNodeId]);
  });

  btnZoomReset.addEventListener("click", () => {
    fitCamera();
    if (inspectedNodeId) refreshStationCard(nodeById[inspectedNodeId]);
  });

  btnBank.addEventListener("click", () => {
    if (!running) return;
    openLoanModal(false);
  });

  btnCloseLoan.addEventListener("click", closeLoanModal);

  btnPayLoan.addEventListener("click", () => {
    repayActiveLoan();
  });

  btnPromo.addEventListener("click", () => {
    activatePromo();
  });

  if (btnEditLine) {
    btnEditLine.addEventListener("click", () => openRouteEditor("route"));
  }
  btnCloseRouteEdit.addEventListener("click", closeRouteEditor);
  btnSaveRouteEdit.addEventListener("click", saveRouteEditor);
  btnDeleteLineModal.addEventListener("click", () => deleteLine(selectedLineId));
  routeColorPicker.addEventListener("input", () => {
    editSelectedColor = routeColorPicker.value;
    routeEditHead.style.background = `linear-gradient(135deg, ${editSelectedColor}, #1e3a2f)`;
  });
  for (const tb of routeEditorTabs.querySelectorAll(".tab-pill")) {
    tb.addEventListener("click", () => {
      routeEditorTab = tb.dataset.rtab;
      refreshRouteEditorPanels();
    });
  }
  btnFleetRepairAll.addEventListener("click", () => {
    const line = lines[selectedLineId];
    const needy = line.buses.filter((b) => b.condition < 99);
    const totalCost = needy.length * 18;
    if (needy.length === 0) return;
    if (mode === "challenge" && money < totalCost) return;
    if (mode === "challenge") deductCash(totalCost, `Servis semua armada ${line.full}`, true);
    for (const b of needy) {
      b.condition = 100;
      b.breakdownTimer = 0;
    }
    sfx.upgrade();
    showBanner(`🔧 Semua armada ${line.full} diservis prima (100%)!`, false, 2.8);
    refreshRouteEditorPanels();
    renderRoutesBar();
    updateUI();
  });
  btnFleetAddBus.addEventListener("click", () => {
    const line = lines[selectedLineId];
    const c = costs().bus;
    if (line.buses.length >= maxBusesForLine(line)) return;
    if (money < c) return;
    deductCash(c, "Beli Armada", true);
    const nb = spawnBusOnLine(line, line.buses.length % Math.max(1, line.stations.length - 1), line.buses.length % 2 === 0 ? 1 : -1);
    selectedBusIdFor3D = nb.id;
    sfx.upgrade();
    refreshRouteEditorPanels();
    renderRoutesBar();
    updateUI();
  });

  btnDishub.addEventListener("click", () => openDishubModal("all"));
  btnCloseDishub.addEventListener("click", closeDishubModal);
  for (const tb of dishubTabs.querySelectorAll(".tab-pill")) {
    tb.addEventListener("click", () => {
      dishubTab = tb.dataset.tab;
      for (const x of dishubTabs.querySelectorAll(".tab-pill")) x.classList.toggle("active", x === tb);
      renderDishubModal();
    });
  }

  btnBuyBus.addEventListener("click", () => {
    const line = lines[selectedLineId];
    const c = costs().bus;
    if (line.buses.length >= maxBusesForLine(line)) return;
    if (money < c) return;
    deductCash(c, "Beli Armada", true);
    spawnBusOnLine(line, line.buses.length % Math.max(1, line.stations.length - 1), line.buses.length % 2 === 0 ? 1 : -1);
    sfx.upgrade();
    showBanner(`+1 Armada ditambahkan ke ${line.full}!`, false, 2.5);
    renderRoutesBar();
    updateUI();
  });

  btnBuyLine.addEventListener("click", () => {
    openNewLineModal();
  });

  btnBuyUpgrade.addEventListener("click", () => {
    const line = lines[selectedLineId];
    const c = costs().upgrade;
    if (line.capacityLevel >= 2) return;
    if (mode === "challenge" && money < c) return;
    if (mode === "challenge") deductCash(c, "Upgrade Bus Besar", true);
    line.capacityLevel += 1;
    const newCls = line.capacityLevel >= 2 ? "medium" : "elf";
    for (const b of line.buses) {
      b.classType = newCls;
      b.condition = 100;
      b.breakdownTimer = 0;
    }
    sfx.upgrade();
    showBanner(`${line.full} di-upgrade jadi Bus Besar (kapasitas ${busCapacity(line)} penumpang)!`, false, 3.2);
    renderRoutesBar();
    updateUI();
  });

  btnBuyRoad.addEventListener("click", () => {
    const c = costs().road;
    if (roadLevel >= 3) return;
    if (mode === "challenge" && money < c) return;
    if (mode === "challenge") deductCash(c, "Upgrade Jalan Mulus", true);
    roadLevel += 1;
    sfx.upgrade();
    showBanner(`Jalan Mulus Lv.${roadLevel}! Semua armada melaju lebih cepat.`, false, 3.0);
    updateUI();
  });

  btnClearLine.addEventListener("click", () => {
    deleteLine(selectedLineId);
  });

  scClose.addEventListener("click", hideStationCard);
  scUpgradeBtn.addEventListener("click", () => {
    if (!inspectedNodeId || !running || viewingFinalState) return;
    const n = nodeById[inspectedNodeId];
    if (!n || n.isExternal || n.level >= 3) return;
    if (!n.isTerminal) {
      const hCost = n.level === 1 ? 45 : 75;
      if (money < hCost) return;
      deductCash(hCost, `Upgrade Halte ${n.short}`, true);
      n.level += 1;
      n.capacity += 2;
      n.overloadTimer = 0;
      spawnPulse(n.x, n.y, "#0f766e");
      spawnFloatText(n.x, n.y - 26, `Halte Lv.${n.level}!`, "#0f766e");
      sfx.upgrade();
      updateUI();
    } else {
      const tCost = n.level === 1 ? 120 : 175;
      if (money < tCost) return;
      deductCash(tCost, `Upgrade Terminal ${n.short}`, true);
      n.level += 1;
      n.capacity += 3;
      n.overloadTimer = 0;
      spawnPulse(n.x, n.y, "#4338ca");
      spawnFloatText(n.x, n.y - 26, `Terminal Lv.${n.level}!`, "#4338ca");
      sfx.upgrade();
      updateUI();
    }
  });

  if (scTerminalBtn) {
    scTerminalBtn.addEventListener("click", () => {
      if (!inspectedNodeId || !running || viewingFinalState) return;
      const n = nodeById[inspectedNodeId];
      if (!n || n.isExternal || n.isTerminal) return;
      const termCost = 110;
      if (money < termCost) return;
      deductCash(termCost, `Pembangunan Terminal ${n.short}`, true);
      n.isTerminal = true;
      n.level = 1;
      n.capacity = Math.max(12, n.capacity + 5);
      n.overloadTimer = 0;
      spawnPulse(n.x, n.y, "#4338ca");
      spawnFloatText(n.x, n.y - 28, `🏗️ Terminal ${n.short}!`, "#4338ca");
      showBanner(`🏗️ ${n.name} resmi naik kelas menjadi TERMINAL! Kini bisa terhubung ke Jalur Luar Kota (Cirebon & Majalengka)!`, false, 4.8);
      sfx.unlockStation();
      updateUI();
    });
  }

  // Main animation loop
  let lastFrame = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (running) {
      updateSimulation(dt);
    } else {
      // Gentle living shimmer even behind title overlay
      simTime += dt;
    }
    render();
    requestAnimationFrame(loop);
  }

  // Boot
  buildOffscreenMaps();
  initGame();
  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(loop);
})();
