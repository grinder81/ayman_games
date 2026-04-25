const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const scoreText = document.querySelector("#score");
const gemsText = document.querySelector("#gems");
const billsText = document.querySelector("#bills");
const livesText = document.querySelector("#lives");
const levelText = document.querySelector("#level");
const restartButton = document.querySelector("#restart");
const shopButton = document.querySelector("#shop");
const vipButton = document.querySelector("#vip");
const createPlayerButton = document.querySelector("#create-player");
const soundButton = document.querySelector("#sound");
const fullscreenButton = document.querySelector("#fullscreen");
const shell = document.querySelector(".shell");

ctx.imageSmoothingEnabled = false;

const W = canvas.width;
const H = canvas.height;
const TILE = 36;
const GRAVITY = 0.9;
const FRICTION = 0.82;
const GEM_COUNT = 12;
const CUTSCENE_LENGTH = 10 * 60 * 1000;
const CHUNK_WIDTH = 650;
const KEEP_BEHIND = 900;
const KEEP_AHEAD = 1800;
const AREA_LENGTH = 2200;
const AYMAN_CLIP_LENGTH = 30 * 60 * 1000;
const GEM_BANK_KEY = "pixelDashTotalGems";
const BILL_BANK_KEY = "pixelDashTotalBills";
const SHOP_OWNED_KEY = "pixelDashOwnedSpecials";
const VIP_OWNED_KEY = "pixelDashOwnedVips";
const CUSTOM_PLAYERS_KEY = "pixelDashCreatedPlayers";
const MAX_CREATED_PLAYERS = 4;

const keys = {
  left: false,
  right: false,
  jump: false,
};

const playerStart = { x: 180, y: 360 };
const creatorPalettes = [
  { label: "Sky", shirt: "#3ba7ff", hat: "#ffd45a", eyes: "#07111f" },
  { label: "Lava", shirt: "#ff4c2e", hat: "#ffd45a", eyes: "#07111f" },
  { label: "Leaf", shirt: "#48c96f", hat: "#9af08d", eyes: "#07111f" },
  { label: "Galaxy", shirt: "#9b52d9", hat: "#7efcff", eyes: "#f8f5e8" },
  { label: "Shadow", shirt: "#101821", hat: "#3a4655", eyes: "#ffd45a" },
  { label: "Candy", shirt: "#ff7ac8", hat: "#ffd1ec", eyes: "#07111f" },
  { label: "Aqua", shirt: "#51d4c5", hat: "#dffeff", eyes: "#07111f" },
  { label: "Gold", shirt: "#ffe066", hat: "#fff1a8", eyes: "#07111f" },
  { label: "Indigo", shirt: "#4b55d9", hat: "#8f98ff", eyes: "#f8f5e8" },
  { label: "Moon", shirt: "#dbe7ec", hat: "#f8f5e8", eyes: "#162946" },
  { label: "Glitch", shirt: "#ff4fd8", hat: "#78e7ff", eyes: "#07111f" },
  { label: "Neon", shirt: "#7efcff", hat: "#ff4fd8", eyes: "#07111f" },
];
const creatorHatStyles = [
  { label: "Cap", style: "cap" },
  { label: "Crown", style: "crown" },
  { label: "Wizard", style: "wizard" },
  { label: "Helmet", style: "helmet" },
  { label: "Top Hat", style: "topHat" },
  { label: "Horns", style: "horns" },
];
const teamColors = [
  { name: "Blue", shirt: "#3ba7ff", hat: "#ffd45a", eyes: "#0b1420", type: "hero" },
  { name: "Red", shirt: "#d93a4a", hat: "#ff7a86", eyes: "#ffe6ec", type: "hero" },
  { name: "Robot", shirt: "#78e7ff", hat: "#c7f8ff", eyes: "#123a4a", type: "robot" },
  { name: "RFileK2", shirt: "#f6f0d8", hat: "#ff4fd8", eyes: "#0b1420", type: "joke" },
  { name: "Gold", shirt: "#ffd45a", hat: "#fff1a8", eyes: "#0b1420", type: "hero", bonus: true },
  { name: "Ninja", shirt: "#151923", hat: "#3a4655", eyes: "#7efcff", type: "ninja", bonus: true },
  { name: "Crystal", shirt: "#9b52d9", hat: "#7efcff", eyes: "#f8f5e8", type: "crystal", bonus: true },
  { name: "Glitch", shirt: "#ff4fd8", hat: "#78e7ff", eyes: "#07111f", type: "glitch", bonus: true },
  { name: "Fire", shirt: "#ff4c2e", hat: "#ffd45a", eyes: "#07111f", type: "fire", bonus: true },
  { name: "Alien", shirt: "#7df08a", hat: "#baffc8", eyes: "#07111f", type: "alien", bonus: true },
  { name: "Moon", shirt: "#dbe7ec", hat: "#f8f5e8", eyes: "#162946", type: "moon", bonus: true },
  { name: "Pixel", shirt: "#78e7ff", hat: "#ff4fd8", eyes: "#07111f", type: "pixel", bonus: true },
  { name: "Shadow", shirt: "#101821", hat: "#2c3944", eyes: "#ffd45a", type: "ninja", bonus: true },
  { name: "Leaf", shirt: "#2e9b58", hat: "#7df08a", eyes: "#07111f", type: "hero", bonus: true },
  { name: "Neon", shirt: "#7efcff", hat: "#ff4fd8", eyes: "#07111f", type: "hero", bonus: true },
  { name: "Knight", shirt: "#9fb0bd", hat: "#dbe7ec", eyes: "#07111f", type: "knight", bonus: true },
  { name: "Yellow", shirt: "#ffe066", hat: "#fff1a8", eyes: "#07111f", type: "hero" },
  { name: "Orange", shirt: "#ff8c32", hat: "#ffd45a", eyes: "#07111f", type: "hero" },
  { name: "Green", shirt: "#48c96f", hat: "#9af08d", eyes: "#07111f", type: "hero" },
  { name: "Purple", shirt: "#9b52d9", hat: "#d39cff", eyes: "#f8f5e8", type: "hero" },
  { name: "Pink", shirt: "#ff7ac8", hat: "#ffd1ec", eyes: "#07111f", type: "hero" },
  { name: "Cyan", shirt: "#51d4c5", hat: "#dffeff", eyes: "#07111f", type: "hero" },
  { name: "White", shirt: "#f8f5e8", hat: "#dbe7ec", eyes: "#07111f", type: "hero" },
  { name: "Brown", shirt: "#8a5a32", hat: "#c28b52", eyes: "#f8f5e8", type: "hero" },
  { name: "Black", shirt: "#07111f", hat: "#3a4655", eyes: "#ffd45a", type: "hero" },
  { name: "Indigo", shirt: "#4b55d9", hat: "#8f98ff", eyes: "#f8f5e8", type: "hero" },
  { name: "Lavender", shirt: "#c79cff", hat: "#f1d8ff", eyes: "#07111f", type: "hero" },
  { name: "Teal", shirt: "#168f8f", hat: "#51d4c5", eyes: "#f8f5e8", type: "hero" },
  { name: "Lime", shirt: "#b7ff4a", hat: "#e6ff9a", eyes: "#07111f", type: "hero" },
  { name: "Silver", shirt: "#c7d6df", hat: "#f8f5e8", eyes: "#07111f", type: "hero" },
  { name: "Maroon", shirt: "#7f1d32", hat: "#d93a4a", eyes: "#f8f5e8", type: "hero" },
  { name: "Aqua", shirt: "#6fffe9", hat: "#dffeff", eyes: "#07111f", type: "hero" },
  { name: "VlogRed", shirt: "#f85f73", hat: "#ffd45a", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "ClipCam", shirt: "#51d4c5", hat: "#f8f5e8", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "GameMax", shirt: "#4b55d9", hat: "#7efcff", eyes: "#f8f5e8", type: "youtuber", youtuber: true },
  { name: "Streamy", shirt: "#ff7ac8", hat: "#d39cff", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "PixelYT", shirt: "#ffe066", hat: "#ff8c32", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "NeonVid", shirt: "#7efcff", hat: "#ff4fd8", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "MintMic", shirt: "#9af08d", hat: "#dffeff", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "DarkSub", shirt: "#101821", hat: "#f85f73", eyes: "#ffd45a", type: "youtuber", youtuber: true },
  { name: "PGHLFilms", shirt: "#d93a4a", hat: "#101821", eyes: "#f8f5e8", type: "youtuber", youtuber: true },
  { name: "TFG", shirt: "#48c96f", hat: "#ffd45a", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "KindlyKeyin", shirt: "#ff8c32", hat: "#3ba7ff", eyes: "#07111f", type: "youtuber", youtuber: true },
  { name: "YouTube", shirt: "#ff0033", hat: "#ffffff", eyes: "#07111f", type: "youtube", youtuber: true, specialLine: true },
  { name: "ChatGPT", shirt: "#10a37f", hat: "#dffeff", eyes: "#07111f", type: "chatgpt", specialLine: true },
  { name: "Game Character", shirt: "#ffd45a", hat: "#7efcff", eyes: "#07111f", type: "gamecharacter" },
  { name: "Noob", shirt: "#3ba7ff", hat: "#ffd45a", eyes: "#07111f", type: "noob", specialLine: true },
  { name: "Bacon", shirt: "#2e9b58", hat: "#8a5a32", eyes: "#07111f", type: "bacon", specialLine: true },
  { name: "Cascadeur", shirt: "#7efcff", hat: "#ff4fd8", eyes: "#07111f", type: "cascadeur", specialLine: true },
  { name: "VIP Star", shirt: "#ffd45a", hat: "#f8f5e8", eyes: "#07111f", type: "vip", vipPrice: "3 BILLS" },
  { name: "VIP Teal", shirt: "#51d4c5", hat: "#ffd45a", eyes: "#07111f", type: "vip", vipPrice: "5 BILLS" },
  { name: "VIP Ruby", shirt: "#f85f73", hat: "#f8f5e8", eyes: "#07111f", type: "vip", vipPrice: "10 BILLS" },
  { name: "VIP Galaxy", shirt: "#9b52d9", hat: "#7efcff", eyes: "#f8f5e8", type: "vip", vipPrice: "15 BILLS" },
  { name: "VIP Frost", shirt: "#dffeff", hat: "#51d4c5", eyes: "#162946", type: "vip", vipPrice: "25 BILLS" },
  { name: "VIP Neon", shirt: "#ff4fd8", hat: "#7efcff", eyes: "#07111f", type: "vip", vipPrice: "40 BILLS" },
  { name: "VIP Crown", shirt: "#f8f5e8", hat: "#ffd45a", eyes: "#07111f", type: "vip", vipPrice: "65 BILLS" },
  { name: "VIP Ultra", shirt: "#101821", hat: "#ffd45a", eyes: "#7efcff", type: "vip", vipPrice: "127 BILLS" },
  { name: "Bear", shirt: "#8a5a32", hat: "#c28b52", eyes: "#07111f", type: "bear" },
  { name: "???", shirt: "#101821", hat: "#f8f5e8", eyes: "#f85f73", type: "mystery", mystery: true },
];
const specialNameParts = ["Nova", "Astra", "Quantum", "Hyper", "Prism", "Vector", "Echo", "Cosmo", "Flux", "Orbit", "Vortex", "Galaxy"];
const specialTitles = ["Knight", "Runner", "Guardian", "Mage", "Pilot", "Ninja", "Ranger", "Hero", "Phantom", "Spark"];
const specialForms = ["Pulse", "Comet", "Glint", "Circuit", "Solar", "Frost", "Candy", "Plasma", "Jade", "Crown"];
const vipNameParts = [
  "Aurora",
  "Blaze",
  "Bubble",
  "Circuit",
  "Dream",
  "Echo",
  "Flash",
  "Galaxy",
  "Hyper",
  "Ice",
  "Jelly",
  "Laser",
  "Meteor",
  "Nebula",
  "Orbit",
  "Prism",
  "Quartz",
  "Rocket",
  "Spark",
  "Turbo",
  "Ultra",
  "Vector",
  "Wave",
  "Xeno",
  "Yonder",
  "Zenith",
];

function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(1, s / 100));
  const light = Math.max(0, Math.min(1, l / 100));
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  const [r, g, b] =
    hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  return `#${[r, g, b]
    .map((channel) => Math.round((channel + m) * 255).toString(16).padStart(2, "0"))
    .join("")}`;
}

function specialPaletteFor(index) {
  const hue = (index * 47 + Math.floor(index / 12) * 23) % 360;
  const accentHue = (hue + 104 + (index % 5) * 19) % 360;
  const eyeHue = (hue + 210) % 360;
  return [
    hslToHex(hue, 82, 58 + (index % 4) * 5),
    hslToHex(accentHue, 88, 66 - (index % 3) * 8),
    hslToHex(eyeHue, 70, index % 2 ? 12 : 88),
  ];
}

const generatedVipCharacters = Array.from({ length: 350 }, (_, index) => {
  const hue = (index * 31 + 17) % 360;
  const price = [3, 5, 10, 15, 25, 40, 65, 127][index % 8];
  return {
    name: `VIP ${vipNameParts[index % vipNameParts.length]} ${String(index + 1).padStart(3, "0")}`,
    shirt: hslToHex(hue, 86, 58),
    hat: hslToHex(hue + 82, 88, 70),
    eyes: index % 2 ? "#07111f" : "#f8f5e8",
    type: "vip",
    vipPrice: `${price} BILLS`,
    generatedVip: true,
  };
});
teamColors.push(...generatedVipCharacters);

const specialCharacters = Array.from({ length: 120 }, (_, index) => {
  const palette = specialPaletteFor(index);
  const name = `${specialNameParts[index % specialNameParts.length]} ${specialTitles[Math.floor(index / specialNameParts.length) % specialTitles.length]} ${specialForms[index % specialForms.length]} ${String(index + 1).padStart(3, "0")}`;
  return {
    name,
    shirt: palette[0],
    hat: palette[1],
    eyes: palette[2],
    type: "special4d",
    special: true,
    shield: true,
    modelColor: palette[0],
    modelAccent: palette[1],
    shopNumber: index + 1,
    price: 5 + Math.floor(index / 12) * 6 + (index % 12) * 2,
  };
});
let customPlayers = loadCustomPlayers();
teamColors.push(...customPlayers);
const SELECT_COLUMNS = 12;
const SELECT_PER_PAGE = 36;
const SELECT_CARD_W = 70;
const SELECT_CARD_H = 56;
const SELECT_CARD_TOP = 22;
const SHOP_COLUMNS = 6;
const SHOP_PER_PAGE = 24;
const SHOP_CARD_W = 132;
const SHOP_CARD_H = 70;
const SHOP_CARD_TOP = 34;
const teamFormation = [
  { x: -48, y: 0 },
  { x: 48, y: 0 },
  { x: 0, y: -42 },
  { x: -96, y: -4 },
  { x: 96, y: -4 },
  { x: -144, y: 2 },
  { x: 144, y: 2 },
];

let player;
let team;
let selectedPlayerIndex = 0;
let selectedSpecialIndex = null;
let selectPage = 0;
let selectVipOnly = false;
let shopPage = 0;
let totalGems = loadTotalGems();
let totalBills = loadTotalBills();
let ownedSpecials = loadOwnedSpecials();
let ownedVips = loadOwnedVips();
let shopNotice = "";
let shopNoticeUntil = 0;
let selectNotice = "";
let selectNoticeUntil = 0;
let creatorPaletteIndex = 0;
let creatorHatIndex = 0;
let creatorName = "My Player";
let creatorNotice = "";
let creatorNoticeUntil = 0;
let audioCtx;
let soundEnabled = false;
let musicStep = 0;
let nextMusicAt = 0;
let lastVoiceAt = 0;
let camera;
let gems;
let enemies;
let hazards;
let fourDModels;
let fiveDModels;
let sixDModels;
let particles;
let deathCopies;
let score;
let bonusScore;
let bestDistance;
let nextBillDistance;
let currentLevel;
let displayedLevel;
let levelPopup;
let lives;
let totalTime;
let state;
let invincibleUntil;
let cutsceneStart;
let codeBuffer;
let glitchCodeBuffer;
let pianoCodeBuffer;
let aymanCodeBuffer;
let bearCodeBuffer;
let deviceUntil;
let glitchUntil;
let secretGame;
let fileLaunchAt;
let aymanClip;
let beginningUntil;
let firstVersionGame;
let nextChunkX;
let mysteryCrashStart;
let mysteryCrashRestartAt;

const platforms = [
  { x: 0, y: 504, w: 360, h: 36 },
  { x: 430, y: 504, w: 460, h: 36 },
  { x: 960, y: 504, w: 430, h: 36 },
  { x: 1480, y: 504, w: 620, h: 36 },
  { x: 210, y: 410, w: 190, h: 28 },
  { x: 520, y: 340, w: 170, h: 28 },
  { x: 780, y: 430, w: 210, h: 28 },
  { x: 1110, y: 370, w: 190, h: 28 },
  { x: 1390, y: 300, w: 170, h: 28 },
  { x: 1650, y: 410, w: 230, h: 28 },
  { x: 2010, y: 504, w: 620, h: 36 },
  { x: 2190, y: 390, w: 190, h: 28 },
  { x: 2490, y: 314, w: 180, h: 28 },
];

const lavaPools = [
  { x: 368, y: 516, w: 54, h: 24 },
  { x: 890, y: 516, w: 64, h: 24 },
  { x: 1392, y: 516, w: 82, h: 24 },
  { x: 402, y: 414, w: 42, h: 18 },
  { x: 1306, y: 374, w: 54, h: 18 },
];

function loadTotalGems() {
  try {
    const saved = Number(localStorage.getItem(GEM_BANK_KEY));
    return Number.isFinite(saved) && saved > 0 ? Math.floor(saved) : 0;
  } catch {
    return 0;
  }
}

function saveTotalGems() {
  try {
    localStorage.setItem(GEM_BANK_KEY, String(totalGems));
  } catch {
    // The game still works if saving is blocked.
  }
}

function loadTotalBills() {
  try {
    const saved = Number(localStorage.getItem(BILL_BANK_KEY));
    return Number.isFinite(saved) && saved > 0 ? Math.floor(saved) : 0;
  } catch {
    return 0;
  }
}

function saveTotalBills() {
  try {
    localStorage.setItem(BILL_BANK_KEY, String(totalBills));
  } catch {
    // Bills still work for this session if saving is blocked.
  }
}

function loadOwnedSpecials() {
  try {
    const saved = JSON.parse(localStorage.getItem(SHOP_OWNED_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((index) => Number.isInteger(index)) : []);
  } catch {
    return new Set();
  }
}

function saveOwnedSpecials() {
  try {
    localStorage.setItem(SHOP_OWNED_KEY, JSON.stringify([...ownedSpecials]));
  } catch {
    // The shop still works for this session if saving is blocked.
  }
}

function loadOwnedVips() {
  try {
    const saved = JSON.parse(localStorage.getItem(VIP_OWNED_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((key) => typeof key === "string") : []);
  } catch {
    return new Set();
  }
}

function saveOwnedVips() {
  try {
    localStorage.setItem(VIP_OWNED_KEY, JSON.stringify([...ownedVips]));
  } catch {
    // VIP ownership still works for this session if saving is blocked.
  }
}

function isHexColor(value) {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

function normalizeCreatedPlayer(saved, index) {
  const palette = creatorPalettes[index % creatorPalettes.length];
  return {
    name: typeof saved.name === "string" && saved.name.trim() ? saved.name.slice(0, 16) : `Created ${index + 1}`,
    shirt: isHexColor(saved.shirt) ? saved.shirt : palette.shirt,
    hat: isHexColor(saved.hat) ? saved.hat : palette.hat,
    eyes: isHexColor(saved.eyes) ? saved.eyes : palette.eyes,
    hatStyle: creatorHatStyles.some((hat) => hat.style === saved.hatStyle) ? saved.hatStyle : "cap",
    type: "created",
    created: true,
  };
}

function loadCustomPlayers() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_PLAYERS_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.slice(0, MAX_CREATED_PLAYERS).map(normalizeCreatedPlayer);
  } catch {
    return [];
  }
}

function saveCustomPlayers() {
  try {
    localStorage.setItem(
      CUSTOM_PLAYERS_KEY,
      JSON.stringify(customPlayers.map(({ name, shirt, hat, eyes, hatStyle }) => ({ name, shirt, hat, eyes, hatStyle }))),
    );
  } catch {
    // Created players still work for this session if saving is blocked.
  }
}

function refreshCreatedPlayers() {
  for (let i = teamColors.length - 1; i >= 0; i -= 1) {
    if (teamColors[i].created) teamColors.splice(i, 1);
  }
  teamColors.push(...customPlayers);
}

function ownsSpecial(index) {
  return ownedSpecials.has(index);
}

function ensureAudio() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return true;
}

function updateSoundButton() {
  if (!soundButton) return;
  soundButton.textContent = soundEnabled ? "Sound On" : "Sound Off";
  soundButton.classList.toggle("is-on", soundEnabled);
}

function playTone(frequency, start, duration, type = "square", volume = 0.04) {
  if (!soundEnabled || !audioCtx || !frequency) return;
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audioCtx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function playSfx(name) {
  if (!soundEnabled || !ensureAudio()) return;
  const now = audioCtx.currentTime;
  if (name === "gem") {
    playTone(784, now, 0.08, "square", 0.045);
    playTone(1175, now + 0.07, 0.12, "square", 0.035);
  } else if (name === "jump") {
    playTone(330, now, 0.07, "triangle", 0.035);
    playTone(494, now + 0.04, 0.1, "triangle", 0.03);
  } else if (name === "hurt") {
    playTone(180, now, 0.16, "sawtooth", 0.05);
    playTone(95, now + 0.08, 0.2, "square", 0.04);
  } else if (name === "shield") {
    playTone(523, now, 0.1, "triangle", 0.05);
    playTone(1047, now + 0.06, 0.18, "sine", 0.04);
  } else if (name === "buy") {
    playTone(523, now, 0.08, "square", 0.04);
    playTone(659, now + 0.08, 0.08, "square", 0.04);
    playTone(1047, now + 0.16, 0.16, "square", 0.04);
  } else if (name === "no") {
    playTone(196, now, 0.12, "square", 0.04);
    playTone(155, now + 0.12, 0.16, "square", 0.035);
  } else if (name === "select") {
    playTone(440, now, 0.08, "square", 0.035);
    playTone(660, now + 0.07, 0.12, "square", 0.035);
  } else if (name === "crash") {
    playTone(90, now, 0.32, "sawtooth", 0.055);
    playTone(53, now + 0.1, 0.42, "square", 0.035);
  }
}

function speakLine(text, force = false, voice = {}) {
  if (!soundEnabled || !("speechSynthesis" in window)) return;
  const now = performance.now();
  if (!force && now - lastVoiceAt < 1400) return;
  if (force) window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = voice.rate || 1.05;
  utterance.pitch = voice.pitch || 1.15;
  utterance.volume = voice.volume || 0.72;
  window.speechSynthesis.speak(utterance);
  lastVoiceAt = now;
}

function voiceStyleForPlayer(color) {
  if (!color) return {};
  if (color.type === "robot" || color.type === "chatgpt") return { rate: 1.0, pitch: 1.35, volume: 0.78 };
  if (color.type === "bear") return { rate: 0.88, pitch: 0.72, volume: 0.82 };
  if (color.type === "noob") return { rate: 1.14, pitch: 1.28, volume: 0.74 };
  if (color.type === "bacon") return { rate: 1.02, pitch: 0.95, volume: 0.76 };
  if (color.type === "youtube" || color.type === "youtuber") return { rate: 1.12, pitch: 1.2, volume: 0.75 };
  if (color.type === "vip") return { rate: 0.98, pitch: 1.05, volume: 0.8 };
  if (color.type === "cascadeur") return { rate: 1.18, pitch: 1.08, volume: 0.76 };
  return { rate: 1.05, pitch: 1.12, volume: 0.72 };
}

function playerVoiceLine(color, moment) {
  const name = color?.name || "Player";
  const lines = {
    select: {
      robot: "Robot online. Ice systems ready.",
      chatgpt: "ChatGPT player ready to help.",
      youtube: "YouTube player recording the run.",
      gamecharacter: "Game Character has entered the level.",
      noob: "Noob is ready. Let's go!",
      bacon: "Bacon is here. Time to run.",
      cascadeur: "Cascadeur ready for action.",
      bear: "Bearmania begins.",
      vip: `${name} VIP ready.`,
      special4d: `${name} shield online.`,
    },
    jump: {
      robot: "Boost jump.",
      chatgpt: "Jump calculated.",
      youtube: "Big jump for the video.",
      gamecharacter: "Arcade jump!",
      noob: "Noob jump!",
      bacon: "Bacon hop!",
      cascadeur: "Flip move!",
      bear: "Bear bounce!",
      vip: "VIP jump!",
      special4d: "Shield jump!",
    },
    gem: {
      robot: "Gem scanned.",
      chatgpt: "Gem collected.",
      youtube: "Gem clip saved.",
      gamecharacter: "Bonus pickup!",
      noob: "Ooh, shiny!",
      bacon: "Got a gem!",
      cascadeur: "Clean pickup.",
      bear: "Bear found treasure.",
      vip: "VIP bill bonus.",
      special4d: "Shield gem acquired.",
    },
    hurt: {
      robot: "Damage detected.",
      chatgpt: "Careful. Try again.",
      youtube: "That was a close one.",
      gamecharacter: "Hit taken.",
      noob: "Oof!",
      bacon: "Ow, my bacon hair!",
      cascadeur: "Stunt failed!",
      bear: "Bear got bumped.",
      vip: "VIP shield needed.",
      special4d: "Shield low.",
    },
    fall: {
      robot: "Falling error.",
      chatgpt: "Platform missed.",
      youtube: "Falling blooper.",
      gamecharacter: "Respawn time.",
      noob: "Noob fell!",
      bacon: "Bacon down!",
      cascadeur: "Wrong landing.",
      bear: "Bear tumble.",
      vip: "VIP fell.",
      special4d: "Dimension drop.",
    },
  };
  return lines[moment]?.[color?.type] || `${name} says ${moment === "select" ? "ready" : moment}!`;
}

function speakPlayerLine(color, moment, force = false) {
  speakLine(playerVoiceLine(color, moment), force, voiceStyleForPlayer(color));
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    if (!ensureAudio()) {
      soundEnabled = false;
      return;
    }
    nextMusicAt = 0;
    playSfx("buy");
    speakLine("Sound on. Music and voices ready.", true);
  } else if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  updateSoundButton();
}

function updateMusic() {
  if (!soundEnabled || !ensureAudio()) return;
  const now = audioCtx.currentTime;
  if (now < nextMusicAt) return;
  const selectMelody = [392, 494, 523, 659, 0, 523, 494, 440];
  const playMelody = [523, 587, 659, 784, 659, 587, 494, 392];
  const shopMelody = [330, 392, 494, 659, 587, 494, 392, 330];
  const crashMelody = [98, 0, 131, 0, 87, 0, 65, 0];
  const melody = state === "shop" ? shopMelody : state === "fakeCrash" ? crashMelody : state === "playing" ? playMelody : selectMelody;
  const note = melody[musicStep % melody.length];
  const beat = state === "playing" ? 0.17 : state === "fakeCrash" ? 0.22 : 0.24;
  if (note) {
    playTone(note, now, beat * 0.72, state === "fakeCrash" ? "sawtooth" : "square", state === "playing" ? 0.025 : 0.02);
    if (musicStep % 4 === 0) playTone(note / 2, now, beat * 1.2, "triangle", 0.018);
  }
  musicStep += 1;
  nextMusicAt = now + beat;
}

function selectedPlayerColor() {
  return selectedSpecialIndex === null ? teamColors[selectedPlayerIndex] : specialCharacters[selectedSpecialIndex];
}

function reset() {
  const selectedColor = selectedPlayerColor();
  player = {
    x: playerStart.x,
    y: playerStart.y,
    w: 28,
    h: 34,
    vx: 0,
    vy: 0,
    grounded: false,
    facing: 1,
    frame: 0,
    ...selectedColor,
    shieldCharges: selectedColor.shield ? 1 : 0,
  };
  team = [];
  camera = { x: 0 };
  nextChunkX = 2630;
  gems = [
    { x: 260, y: 360 },
    { x: 350, y: 360 },
    { x: 570, y: 292 },
    { x: 640, y: 292 },
    { x: 835, y: 382 },
    { x: 945, y: 382 },
    { x: 1170, y: 322 },
    { x: 1260, y: 322 },
    { x: 1440, y: 252 },
    { x: 1715, y: 362 },
    { x: 1810, y: 362 },
    { x: 1900, y: 452 },
  ].map((gem) => ({ ...gem, taken: false, bob: Math.random() * 9 }));
  enemies = [
    { x: 465, y: 474, w: 30, h: 30, vx: 1.35, min: 440, max: 820 },
    { x: 1000, y: 474, w: 30, h: 30, vx: -1.55, min: 970, max: 1320 },
    { x: 1530, y: 474, w: 30, h: 30, vx: 1.7, min: 1490, max: 1880 },
  ];
  hazards = [
    { type: "spikes", x: 700, y: 482, w: 72, h: 22 },
    { type: "spikes", x: 1162, y: 350, w: 66, h: 20 },
    { type: "spikes", x: 1668, y: 482, w: 92, h: 22 },
    { type: "saw", x: 620, y: 310, r: 16, swing: 30, speed: 2.4, phase: 0.8 },
    { type: "saw", x: 1518, y: 454, r: 17, swing: 22, speed: 2.9, phase: 2.1 },
    { type: "laser", x: 920, y: 410, w: 14, h: 94, phase: 0.2 },
  ];
  fourDModels = [
    { x: 315, y: 224, size: 36, color: "#7efcff", accent: "#ff4fd8", phase: 0.2 },
    { x: 875, y: 190, size: 30, color: "#ffd45a", accent: "#51d4c5", phase: 1.4 },
    { x: 1420, y: 232, size: 42, color: "#9b52d9", accent: "#f8f5e8", phase: 2.2 },
    { x: 2110, y: 176, size: 34, color: "#51d4c5", accent: "#ffd45a", phase: 3.1 },
  ];
  fiveDModels = [
    { x: 520, y: 154, size: 26, color: "#f8f5e8", accent: "#ff4fd8", core: "#7efcff", phase: 0.6 },
    { x: 1265, y: 180, size: 30, color: "#ffd45a", accent: "#7efcff", core: "#9b52d9", phase: 1.8 },
    { x: 1985, y: 148, size: 28, color: "#51d4c5", accent: "#f85f73", core: "#f8f5e8", phase: 2.9 },
  ];
  sixDModels = [
    { x: 700, y: 218, size: 22, color: "#7efcff", accent: "#ffd45a", core: "#ff4fd8", spark: "#f8f5e8", phase: 0.4 },
    { x: 1735, y: 132, size: 24, color: "#ff4fd8", accent: "#51d4c5", core: "#ffd45a", spark: "#dffeff", phase: 1.9 },
  ];
  particles = [];
  deathCopies = [];
  score = 0;
  bonusScore = 0;
  bestDistance = 0;
  nextBillDistance = 1200;
  currentLevel = 1;
  displayedLevel = 1;
  levelPopup = { level: 1, until: 0 };
  lives = 5;
  totalTime = 0;
  state = "select";
  cutsceneStart = 0;
  invincibleUntil = 0;
  codeBuffer = "";
  glitchCodeBuffer = "";
  pianoCodeBuffer = "";
  aymanCodeBuffer = "";
  bearCodeBuffer = "";
  deviceUntil = 0;
  glitchUntil = 0;
  secretGame = null;
  fileLaunchAt = 0;
  aymanClip = null;
  beginningUntil = 0;
  firstVersionGame = null;
  mysteryCrashStart = 0;
  mysteryCrashRestartAt = 0;
  updateHud();
}

function startCutscene() {
  state = "cutscene";
  cutsceneStart = performance.now();
}

function choosePlayer(index) {
  const chosen = teamColors[index];
  if (!chosen) return;
  if (chosen.type === "vip" && !ownsVip(index)) {
    const price = vipBillPrice(chosen);
    if (totalBills < price) {
      playSfx("no");
      showSelectNotice(`Need ${price - totalBills} more bills for ${chosen.name}`);
      return;
    }
    totalBills -= price;
    ownedVips.add(vipKey(index));
    saveTotalBills();
    saveOwnedVips();
    if (billsText) billsText.textContent = totalBills;
    playSfx("buy");
    showSelectNotice(`${chosen.name} bought for ${price} bills`);
  }
  const preservedCodeBuffer = codeBuffer;
  selectedSpecialIndex = null;
  selectedPlayerIndex = index;
  reset();
  codeBuffer = preservedCodeBuffer;
  playSfx("select");
  if (chosen.type === "mystery") {
    speakLine("Question mark selected. Fake crash incoming.", true);
    startMysteryCrash();
    return;
  }
  speakPlayerLine(chosen, "select", true);
  startCutscene();
}

function chooseSpecialPlayer(index) {
  const preservedCodeBuffer = codeBuffer;
  selectedSpecialIndex = index;
  selectedPlayerIndex = 0;
  reset();
  codeBuffer = preservedCodeBuffer;
  playSfx("select");
  speakPlayerLine(specialCharacters[index], "select", true);
  startCutscene();
}

function showShopNotice(message) {
  shopNotice = message;
  shopNoticeUntil = performance.now() + 1800;
  speakLine(message, true);
}

function showSelectNotice(message) {
  selectNotice = message;
  selectNoticeUntil = performance.now() + 2000;
  speakLine(message, true);
}

function vipKey(index) {
  const vip = teamColors[index];
  return `${index}:${vip?.name || "VIP"}`;
}

function ownsVip(index) {
  const vip = teamColors[index];
  return vip?.type === "vip" && ownedVips.has(vipKey(index));
}

function vipBillPrice(vip) {
  const match = String(vip?.vipPrice || "0").match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function buyOrEquipSpecial(index) {
  const special = specialCharacters[index];
  if (ownsSpecial(index)) {
    chooseSpecialPlayer(index);
    return;
  }
  if (totalGems < special.price) {
    playSfx("no");
    showShopNotice(`Need ${special.price - totalGems} more gems for ${special.name}`);
    return;
  }
  totalGems -= special.price;
  ownedSpecials.add(index);
  saveTotalGems();
  saveOwnedSpecials();
  updateHud();
  playSfx("buy");
  speakLine(`${special.name} bought.`, true);
  chooseSpecialPlayer(index);
}

function openShop() {
  shopPage = Math.max(0, Math.min(shopPage, Math.ceil(specialCharacters.length / SHOP_PER_PAGE) - 1));
  state = "shop";
  playSfx("select");
  speakLine("Shop opened. Use gems to buy special characters.", true);
}

function closeShop() {
  state = "select";
  playSfx("select");
}

function openCreator() {
  state = "creator";
  creatorName = "";
  creatorNotice = "";
  playSfx("select");
  speakLine("Create a player opened.", true);
}

function closeCreator() {
  state = "select";
  playSfx("select");
}

function cycleCreatorPalette(direction) {
  creatorPaletteIndex = (creatorPaletteIndex + direction + creatorPalettes.length) % creatorPalettes.length;
  playSfx("select");
}

function cycleCreatorHat(direction) {
  creatorHatIndex = (creatorHatIndex + direction + creatorHatStyles.length) % creatorHatStyles.length;
  playSfx("select");
}

function cleanCreatorName() {
  const cleaned = creatorName.trim().replace(/\s+/g, " ");
  return cleaned || "My Player";
}

function typeCreatorName(key) {
  if (key === "Backspace") {
    creatorName = creatorName.slice(0, -1);
    if (!creatorName) creatorName = "";
    return true;
  }
  if (key === " ") {
    if (creatorName.length < 16 && creatorName.trim()) creatorName += " ";
    return true;
  }
  if (/^[a-z0-9?!.]$/i.test(key) && creatorName.length < 16) {
    creatorName += key;
    return true;
  }
  return false;
}

function saveCreatedPlayer() {
  const palette = creatorPalettes[creatorPaletteIndex];
  const hatStyle = creatorHatStyles[creatorHatIndex].style;
  const slot = customPlayers.length < MAX_CREATED_PLAYERS ? customPlayers.length : 0;
  const created = {
    name: cleanCreatorName().slice(0, 16) || `Created ${slot + 1}`,
    shirt: palette.shirt,
    hat: palette.hat,
    eyes: palette.eyes,
    hatStyle,
    type: "created",
    created: true,
  };
  if (customPlayers.length >= MAX_CREATED_PLAYERS) customPlayers.shift();
  customPlayers.push(created);
  refreshCreatedPlayers();
  saveCustomPlayers();
  selectedSpecialIndex = null;
  selectedPlayerIndex = teamColors.length - 1;
  creatorNotice = `${created.name} saved! Back to select.`;
  creatorNoticeUntil = performance.now() + 2200;
  playSfx("buy");
  speakLine(`${created.name} saved.`, true);
}

function startMysteryCrash() {
  state = "fakeCrash";
  mysteryCrashStart = performance.now();
  mysteryCrashRestartAt = mysteryCrashStart + 5600;
  keys.left = false;
  keys.right = false;
  keys.jump = false;
  playSfx("crash");
}

function updateHud() {
  if (!secretGame && bestDistance >= nextBillDistance) {
    while (bestDistance >= nextBillDistance) {
      totalBills += 1;
      nextBillDistance += 1200;
    }
    saveTotalBills();
    playSfx("buy");
    speakLine(`${totalBills} bills.`, false);
  }
  if (!secretGame) currentLevel = Math.max(1, Math.floor(bestDistance / AREA_LENGTH) + 1);
  if (currentLevel !== displayedLevel) {
    levelPopup = { level: currentLevel, until: performance.now() + (currentLevel === 31718 ? 3400 : currentLevel === 51 ? 4200 : 1900) };
    if (currentLevel > 1) speakLine(currentLevel === 31718 ? "Level thirty one seven eighteen." : currentLevel === 51 ? "Area fifty one. Alien picture found." : `Area ${currentLevel}.`);
    displayedLevel = currentLevel;
  }
  score = bonusScore + Math.floor(bestDistance / 5);
  scoreText.textContent = score;
  gemsText.textContent = totalGems;
  if (billsText) billsText.textContent = totalBills;
  livesText.textContent = lives;
  levelText.textContent = currentLevel;
}

function rectsHit(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function makeChunk(startX) {
  const wave = Math.floor(startX / CHUNK_WIDTH);
  const difficulty = Math.min(8, Math.floor(wave / 3));
  const groundY = 504;
  const platformShift = difficulty * 8;
  const enemySpeed = 1.55 + difficulty * 0.22;
  const lavaBonus = difficulty >= 3 ? 36 : 0;

  platforms.push({ x: startX, y: groundY, w: CHUNK_WIDTH + 70, h: 36, generated: true });
  platforms.push({ x: startX + 120, y: 410 - (wave % 3) * 22 - platformShift, w: Math.max(126, 180 - difficulty * 6), h: 28, generated: true });
  platforms.push({ x: startX + 380, y: 336 + (wave % 2) * 38 - platformShift, w: Math.max(128, 190 - difficulty * 7), h: 28, generated: true });
  if (difficulty >= 2) {
    platforms.push({ x: startX + 530, y: 285 - (wave % 2) * 24, w: 118, h: 28, generated: true });
  }

  gems.push(
    { x: startX + 162, y: 360 - (wave % 3) * 22, taken: false, bob: Math.random() * 9, generated: true },
    { x: startX + 235, y: 360 - (wave % 3) * 22, taken: false, bob: Math.random() * 9, generated: true },
    { x: startX + 440, y: 288 + (wave % 2) * 38, taken: false, bob: Math.random() * 9, generated: true },
  );

  lavaPools.push({ x: startX + 500 - difficulty * 8, y: 516, w: 74 + (wave % 3) * 18 + lavaBonus, h: 24, generated: true });
  if (difficulty >= 4) {
    lavaPools.push({ x: startX + 250, y: 516, w: 46 + difficulty * 5, h: 24, generated: true });
  }
  hazards.push(
    { type: "spikes", x: startX + 198, y: 482, w: 54 + difficulty * 4, h: 22, generated: true },
    { type: "saw", x: startX + 356, y: 372 - platformShift * 0.4, r: 15 + Math.min(4, Math.floor(difficulty / 2)), swing: 24 + difficulty * 3, speed: 2.2 + difficulty * 0.14, phase: wave * 0.7, generated: true },
  );
  if (difficulty >= 1) {
    hazards.push({ type: "laser", x: startX + 590, y: 392 - platformShift * 0.35, w: 14, h: 112 + difficulty * 3, phase: wave * 0.8, generated: true });
  }
  if (difficulty >= 3) {
    hazards.push({ type: "spikes", x: startX + 425, y: 318 + (wave % 2) * 38 - platformShift, w: 64, h: 18, generated: true });
  }
  fourDModels.push({
    x: startX + 72 + (wave % 3) * 132,
    y: 168 + (wave % 4) * 28,
    size: 28 + Math.min(14, difficulty * 2),
    color: wave % 2 ? "#7efcff" : "#ffd45a",
    accent: wave % 3 ? "#ff4fd8" : "#51d4c5",
    phase: wave * 0.9,
    generated: true,
  });
  if (difficulty >= 2) {
    fourDModels.push({
      x: startX + 520,
      y: 238 - platformShift * 0.4,
      size: 26 + difficulty,
      color: "#9b52d9",
      accent: "#f8f5e8",
      phase: wave * 1.2,
      generated: true,
    });
  }
  fiveDModels.push({
    x: startX + 298 + (wave % 2) * 150,
    y: 138 + (wave % 5) * 18,
    size: 23 + Math.min(10, difficulty),
    color: wave % 2 ? "#f8f5e8" : "#ffd45a",
    accent: wave % 3 ? "#ff4fd8" : "#7efcff",
    core: wave % 4 ? "#51d4c5" : "#9b52d9",
    phase: wave * 1.35,
    generated: true,
  });
  if (difficulty >= 4) {
    fiveDModels.push({
      x: startX + 610,
      y: 206 - platformShift * 0.35,
      size: 22 + difficulty,
      color: "#7efcff",
      accent: "#f85f73",
      core: "#f8f5e8",
      phase: wave * 1.7,
      generated: true,
    });
  }
  sixDModels.push({
    x: startX + 172 + (wave % 3) * 146,
    y: 102 + (wave % 4) * 32,
    size: 18 + Math.min(9, difficulty),
    color: wave % 2 ? "#7efcff" : "#ff4fd8",
    accent: wave % 3 ? "#ffd45a" : "#51d4c5",
    core: wave % 4 ? "#f8f5e8" : "#9b52d9",
    spark: wave % 5 ? "#dffeff" : "#ff8c32",
    phase: wave * 1.9,
    generated: true,
  });
  if (difficulty >= 5) {
    sixDModels.push({
      x: startX + 566,
      y: 248 - platformShift * 0.25,
      size: 17 + difficulty,
      color: "#ffd45a",
      accent: "#7efcff",
      core: "#ff4fd8",
      spark: "#f8f5e8",
      phase: wave * 2.2,
      generated: true,
    });
  }
  enemies.push({
    x: startX + 85,
    y: 474,
    w: 30,
    h: 30,
    vx: wave % 2 ? -enemySpeed : enemySpeed,
    min: startX + 60,
    max: startX + 500,
    generated: true,
  });
  if (difficulty >= 3) {
    enemies.push({
      x: startX + 410,
      y: 474,
      w: 30,
      h: 30,
      vx: wave % 2 ? enemySpeed + 0.4 : -enemySpeed - 0.4,
      min: startX + 240,
      max: startX + 620,
      generated: true,
    });
  }
}

function updateInfiniteMap() {
  while (nextChunkX < player.x + KEEP_AHEAD) {
    makeChunk(nextChunkX);
    nextChunkX += CHUNK_WIDTH;
  }

  const keepAfter = camera.x - KEEP_BEHIND;
  for (let i = platforms.length - 1; i >= 0; i -= 1) {
    if (platforms[i].generated && platforms[i].x + platforms[i].w < keepAfter) platforms.splice(i, 1);
  }
  for (let i = lavaPools.length - 1; i >= 0; i -= 1) {
    if (lavaPools[i].generated && lavaPools[i].x + lavaPools[i].w < keepAfter) lavaPools.splice(i, 1);
  }
  for (let i = gems.length - 1; i >= 0; i -= 1) {
    if (gems[i].generated && (gems[i].taken || gems[i].x < keepAfter)) gems.splice(i, 1);
  }
  for (let i = enemies.length - 1; i >= 0; i -= 1) {
    if (enemies[i].generated && enemies[i].x + enemies[i].w < keepAfter) enemies.splice(i, 1);
  }
  for (let i = hazards.length - 1; i >= 0; i -= 1) {
    const hazardWidth = hazards[i].w || hazards[i].r * 2 || 40;
    if (hazards[i].generated && hazards[i].x + hazardWidth < keepAfter) hazards.splice(i, 1);
  }
  for (let i = fourDModels.length - 1; i >= 0; i -= 1) {
    if (fourDModels[i].generated && fourDModels[i].x + fourDModels[i].size < keepAfter) fourDModels.splice(i, 1);
  }
  for (let i = fiveDModels.length - 1; i >= 0; i -= 1) {
    if (fiveDModels[i].generated && fiveDModels[i].x + fiveDModels[i].size < keepAfter) fiveDModels.splice(i, 1);
  }
  for (let i = sixDModels.length - 1; i >= 0; i -= 1) {
    if (sixDModels[i].generated && sixDModels[i].x + sixDModels[i].size < keepAfter) sixDModels.splice(i, 1);
  }
}

function movePlayer() {
  if (keys.left) {
    player.vx -= 0.85;
    player.facing = -1;
  }
  if (keys.right) {
    player.vx += 0.85;
    player.facing = 1;
  }
  if (keys.jump && player.grounded) {
    player.vy = -17.4;
    player.grounded = false;
    pop(player.x + player.w / 2, player.y + player.h, "#d7fbff", 8);
    playSfx("jump");
    speakPlayerLine(player, "jump");
  }

  player.vx *= FRICTION;
  player.vx = Math.max(-7.5, Math.min(7.5, player.vx));
  player.vy += GRAVITY;

  player.x += player.vx;
  for (const p of platforms) {
    if (rectsHit(player, p)) {
      if (player.vx > 0) player.x = p.x - player.w;
      if (player.vx < 0) player.x = p.x + p.w;
      player.vx = 0;
    }
  }

  player.y += player.vy;
  player.grounded = false;
  for (const p of platforms) {
    if (!rectsHit(player, p)) continue;
    if (player.vy > 0) {
      player.y = p.y - player.h;
      player.grounded = true;
    } else if (player.vy < 0) {
      player.y = p.y + p.h;
    }
    player.vy = 0;
  }

  if (player.y > H + 80) hurtPlayer(true);
  player.x = Math.max(0, player.x);
  if (player.x > bestDistance) {
    bestDistance = player.x;
    updateHud();
  }
  player.frame += Math.abs(player.vx) * 0.12 + (player.grounded ? 0.06 : 0.14);
}

function moveTeam() {
  for (const mate of team) {
    const side = player.facing >= 0 ? 1 : -1;
    const targetX = player.x + mate.slot.x * side;
    const targetY = player.y + mate.slot.y + Math.sin(totalTime * 4 + mate.slot.x) * 4;
    mate.vx += (targetX - mate.x) * 0.035;
    mate.vy += (targetY - mate.y) * 0.045;
    mate.vx *= 0.76;
    mate.vy *= 0.72;
    mate.x += mate.vx;
    mate.y += mate.vy;
    mate.facing = targetX > mate.x ? 1 : -1;
    mate.frame += Math.abs(mate.vx) * 0.16 + 0.08;
  }
}

function moveEnemies() {
  for (const enemy of enemies) {
    const boost = Math.min(1.9, Math.max(0, currentLevel - 1) * 0.015);
    const direction = Math.sign(enemy.vx) || 1;
    enemy.vx = direction * Math.min(4.2, Math.max(Math.abs(enemy.vx), 1.25 + boost));
    enemy.x += enemy.vx;
    if (enemy.x < enemy.min || enemy.x + enemy.w > enemy.max) enemy.vx *= -1;
    if (state === "playing" && rectsHit(player, enemy)) {
      if (player.vy > 5 && player.y + player.h - enemy.y < 18) {
        enemy.x = -9999;
        player.vy = -12;
        bonusScore += 250;
        pop(player.x + player.w / 2, player.y + player.h, "#ffdf67", 12);
        updateHud();
      } else if (performance.now() > invincibleUntil) {
        hurtPlayer(false);
      }
    }
  }
}

function collectGems() {
  for (const gem of gems) {
    if (gem.taken) continue;
    const hitbox = { x: gem.x - 12, y: gem.y - 12, w: 24, h: 24 };
    if (rectsHit(player, hitbox)) {
      gem.taken = true;
      bonusScore += 100;
      totalGems += 1;
      saveTotalGems();
      playSfx("gem");
      if (totalGems % 10 === 0) speakLine(`${totalGems} total gems.`);
      else speakPlayerLine(player, "gem");
      pop(gem.x, gem.y, "#7efcff", 14);
      updateHud();
    }
  }
}

function checkLava() {
  if (performance.now() < invincibleUntil) return;
  for (const lava of lavaPools) {
    const hotZone = { x: lava.x + 4, y: lava.y + 4, w: lava.w - 8, h: lava.h - 4 };
    if (rectsHit(player, hotZone)) {
      hurtPlayer(false);
      return;
    }
  }
}

function laserIsActive(hazard) {
  return Math.sin(totalTime * 3.4 + hazard.phase) > -0.32;
}

function hazardHitbox(hazard) {
  if (hazard.type === "spikes") {
    return { x: hazard.x + 5, y: hazard.y + 7, w: hazard.w - 10, h: hazard.h - 7 };
  }
  if (hazard.type === "saw") {
    const cy = hazard.y + Math.sin(totalTime * hazard.speed + hazard.phase) * hazard.swing;
    return { x: hazard.x - hazard.r + 4, y: cy - hazard.r + 4, w: hazard.r * 2 - 8, h: hazard.r * 2 - 8 };
  }
  if (hazard.type === "laser" && laserIsActive(hazard)) {
    return { x: hazard.x + 2, y: hazard.y, w: hazard.w - 4, h: hazard.h };
  }
  return null;
}

function checkHazards() {
  if (performance.now() < invincibleUntil) return;
  for (const hazard of hazards) {
    const hitbox = hazardHitbox(hazard);
    if (hitbox && rectsHit(player, hitbox)) {
      hurtPlayer(false);
      return;
    }
  }
}

function hurtPlayer(fell) {
  if (!fell && player.shieldCharges > 0) {
    player.shieldCharges -= 1;
    invincibleUntil = performance.now() + 1000;
    playSfx("shield");
    speakLine("Shield blocked it.", true);
    pop(player.x + player.w / 2, player.y + player.h / 2, player.modelAccent || "#7efcff", 24);
    updateHud();
    return;
  }
  if (fell) {
    deathCopies.push({
      x: player.x,
      y: Math.min(player.y, H - 34),
      vx: player.vx * 0.25,
      vy: -7,
      facing: player.facing,
      frame: player.frame,
      color: { ...player },
      life: 82,
    });
  }
  lives -= 1;
  updateHud();
  playSfx("hurt");
  pop(player.x + player.w / 2, player.y + player.h / 2, "#ff6a83", 18);
  if (lives <= 0) {
    state = "lost";
    speakLine("Game over.", true);
    return;
  }
  speakPlayerLine(player, fell ? "fall" : "hurt");
  player.x = fell ? Math.max(playerStart.x, bestDistance - 220) : Math.max(0, player.x - 70 * player.facing);
  player.y = playerStart.y;
  player.vx = -5 * player.facing;
  player.vy = -9;
  for (const mate of team) {
    const side = player.facing >= 0 ? 1 : -1;
    mate.x = player.x + mate.slot.x * side;
    mate.y = player.y + mate.slot.y;
    mate.vx = 0;
    mate.vy = 0;
  }
  invincibleUntil = performance.now() + 1300;
}

function pop(x, y, color, amount) {
  for (let i = 0; i < amount; i += 1) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.9) * 8,
      life: 28 + Math.random() * 20,
      color,
    });
  }
}

function updateParticles() {
  particles = particles.filter((particle) => particle.life > 0);
  for (const particle of particles) {
    particle.life -= 1;
    particle.vy += 0.28;
    particle.x += particle.vx;
    particle.y += particle.vy;
  }
}

function updateDeathCopies() {
  deathCopies = deathCopies.filter((copy) => copy.life > 0);
  for (const copy of deathCopies) {
    copy.life -= 1;
    copy.vy += 0.55;
    copy.x += copy.vx;
    copy.y += copy.vy;
    copy.frame += 0.18;
  }
}

function startSecretGame() {
  const now = performance.now();
  secretGame = {
    kind: "zombie",
    active: true,
    phase: "videoClip",
    startedAt: now,
    phaseStartedAt: now,
    runStartedAt: 0,
    playerX: 220,
    playerY: 390,
    playerVY: 0,
    grounded: true,
    zombieGap: 150,
    distance: 0,
    score: 0,
    spawnTimer: 0,
    obstacles: [],
    endedAt: 0,
    result: "",
  };
  currentLevel = 31718;
  updateHud();
  deviceUntil = 0;
}

function startBearGame() {
  const now = performance.now();
  const bearIndex = teamColors.findIndex((color) => color.type === "bear");
  if (bearIndex !== -1) {
    selectedSpecialIndex = null;
    selectedPlayerIndex = bearIndex;
    player = { ...player, color: teamColors[bearIndex] };
  }
  secretGame = {
    kind: "bear",
    active: true,
    phase: "bearRun",
    startedAt: now,
    phaseStartedAt: now,
    runStartedAt: now,
    playerX: 190,
    playerY: 386,
    playerVY: 0,
    grounded: true,
    distance: 0,
    score: 0,
    spawnTimer: 30,
    honeyTimer: 70,
    obstacles: [],
    honey: [],
    endedAt: 0,
    result: "",
  };
  state = "playing";
  currentLevel = 777;
  levelPopup = { level: "WTH", until: now + 2400 };
  speakLine("W T H unlocked. Bear game begins.", true);
  updateHud();
}

function showDexKeyboard() {
  secretGame = null;
  deviceUntil = performance.now() + 30000;
}

function updateSecretGame() {
  if (!secretGame?.active) return;

  const now = performance.now();
  if (secretGame.kind === "bear") {
    updateBearGame(now);
    return;
  }
  if (secretGame.phase === "videoClip" && now - secretGame.phaseStartedAt > 7600) {
    secretGame.phase = "zombieRun";
    secretGame.phaseStartedAt = now;
    secretGame.runStartedAt = now;
  }
  if (secretGame.phase !== "zombieRun") return;

  secretGame.spawnTimer -= 1;
  secretGame.distance += 1.25 + Math.min(2.6, secretGame.score / 900);
  secretGame.score = Math.floor(secretGame.distance / 8);
  if (keys.left) secretGame.playerX -= 4.5;
  if (keys.right) {
    secretGame.playerX += 4.5;
    secretGame.zombieGap += 0.22;
  }
  if (keys.jump && secretGame.grounded) {
    secretGame.playerVY = -15;
    secretGame.grounded = false;
  }
  secretGame.playerVY += 0.8;
  secretGame.playerY += secretGame.playerVY;
  if (secretGame.playerY >= 390) {
    secretGame.playerY = 390;
    secretGame.playerVY = 0;
    secretGame.grounded = true;
  }
  secretGame.playerX = Math.max(110, Math.min(430, secretGame.playerX));
  secretGame.zombieGap = Math.max(18, secretGame.zombieGap - 0.07);

  if (secretGame.spawnTimer <= 0) {
    secretGame.obstacles.push({
      x: W + 30,
      y: 424,
      w: 30 + Math.random() * 22,
      h: 28 + Math.random() * 24,
      hit: false,
    });
    secretGame.spawnTimer = 58 + Math.random() * 34;
  }

  const playerBox = { x: secretGame.playerX + 5, y: secretGame.playerY + 3, w: 22, h: 34 };
  for (const obstacle of secretGame.obstacles) {
    obstacle.x -= 6.2;
    if (!obstacle.hit && rectsHit(playerBox, obstacle)) {
      obstacle.hit = true;
      secretGame.zombieGap -= 34;
      pop(player.x + player.w / 2, player.y, "#ff4c2e", 7);
    }
  }
  secretGame.obstacles = secretGame.obstacles.filter((obstacle) => obstacle.x + obstacle.w > -40);

  if (secretGame.zombieGap <= 32) {
    secretGame.active = false;
    secretGame.result = "ZOMBIES GOT YOU";
    secretGame.endedAt = now;
    bonusScore += secretGame.score * 10;
    updateHud();
  }
}

function updateBearGame(now) {
  secretGame.spawnTimer -= 1;
  secretGame.honeyTimer -= 1;
  secretGame.distance += 1.45 + Math.min(2.2, secretGame.score / 650);
  secretGame.score = Math.max(secretGame.score, Math.floor(secretGame.distance / 7));

  if (keys.left) secretGame.playerX -= 4.7;
  if (keys.right) secretGame.playerX += 4.7;
  if (keys.jump && secretGame.grounded) {
    secretGame.playerVY = -15.5;
    secretGame.grounded = false;
    playSfx("jump");
  }
  secretGame.playerVY += 0.82;
  secretGame.playerY += secretGame.playerVY;
  if (secretGame.playerY >= 386) {
    secretGame.playerY = 386;
    secretGame.playerVY = 0;
    secretGame.grounded = true;
  }
  secretGame.playerX = Math.max(80, Math.min(460, secretGame.playerX));

  if (secretGame.spawnTimer <= 0) {
    secretGame.obstacles.push({
      x: W + 40,
      y: 430,
      w: 36 + Math.random() * 26,
      h: 24 + Math.random() * 26,
      hit: false,
    });
    secretGame.spawnTimer = 54 + Math.random() * 34;
  }
  if (secretGame.honeyTimer <= 0) {
    secretGame.honey.push({
      x: W + 60,
      y: 310 + Math.random() * 90,
      got: false,
    });
    secretGame.honeyTimer = 62 + Math.random() * 44;
  }

  const bearBox = { x: secretGame.playerX + 4, y: secretGame.playerY + 2, w: 34, h: 44 };
  for (const obstacle of secretGame.obstacles) {
    obstacle.x -= 6.6;
    if (!obstacle.hit && rectsHit(bearBox, { x: obstacle.x, y: obstacle.y - obstacle.h, w: obstacle.w, h: obstacle.h })) {
      obstacle.hit = true;
      secretGame.active = false;
      secretGame.result = "BEAR TRIPPED";
      secretGame.endedAt = now;
      bonusScore += secretGame.score * 8;
      updateHud();
      return;
    }
  }
  for (const honey of secretGame.honey) {
    honey.x -= 6.6;
    if (!honey.got && rectsHit(bearBox, { x: honey.x - 10, y: honey.y - 10, w: 20, h: 20 })) {
      honey.got = true;
      secretGame.score += 18;
      bonusScore += 5;
      playSfx("gem");
    }
  }
  secretGame.obstacles = secretGame.obstacles.filter((obstacle) => obstacle.x + obstacle.w > -50);
  secretGame.honey = secretGame.honey.filter((honey) => honey.x > -40 && !honey.got);
  updateHud();
}

function updateCamera() {
  camera.x += (player.x - camera.x - W * 0.38) * 0.08;
  camera.x = Math.max(0, camera.x);
}

function startFirstVersionGame() {
  firstVersionGame = {
    active: true,
    x: 196,
    y: 300,
    vx: 0,
    vy: 0,
    grounded: false,
    startedAt: performance.now(),
    message: "FIRST VERSION",
  };
  beginningUntil = 0;
  speakLine("First version playable.", true);
}

function updateFirstVersionGame() {
  if (!firstVersionGame?.active) return;
  const game = firstVersionGame;
  if (keys.left) game.vx -= 0.7;
  if (keys.right) game.vx += 0.7;
  if (keys.jump && game.grounded) {
    game.vy = -14;
    game.grounded = false;
    playSfx("jump");
  }
  game.vx *= 0.82;
  game.vx = Math.max(-5.8, Math.min(5.8, game.vx));
  game.vy += 0.76;
  game.x += game.vx;
  game.y += game.vy;

  const platformsFirst = [
    { x: 120, y: 360, w: 180, h: 24 },
    { x: 388, y: 360, w: 160, h: 24 },
    { x: 642, y: 360, w: 190, h: 24 },
  ];
  game.grounded = false;
  for (const platform of platformsFirst) {
    const box = { x: game.x, y: game.y, w: 28, h: 34 };
    if (rectsHit(box, platform) && game.vy >= 0 && game.y + 34 - platform.y < 22) {
      game.y = platform.y - 34;
      game.vy = 0;
      game.grounded = true;
    }
  }

  if (game.x > 460 && game.x < 500 && game.y + 34 > 304) {
    game.x = game.vx > 0 ? 432 : 506;
    game.vx = 0;
    game.message = "BARRIER";
  }
  if (game.y > 450) {
    game.x = 196;
    game.y = 300;
    game.vx = 0;
    game.vy = 0;
    game.message = "PIT RESET";
    playSfx("hurt");
  }
  if (game.x > 650) game.message = "BLUE TURNED RED";
  else if (game.x > 430) game.message = "BLUE MEETS BARRIER";
  else game.message = "FIRST VERSION";
  game.x = Math.max(90, Math.min(820, game.x));
}

function update() {
  totalTime += 1 / 60;
  updateMusic();
  updateFirstVersionGame();
  if (fileLaunchAt && performance.now() - fileLaunchAt > 1400) {
    fileLaunchAt = 0;
    window.location.href = new URL("file-game.html", window.location.href).href;
  }
  if (state === "cutscene" && performance.now() - cutsceneStart > CUTSCENE_LENGTH) {
    state = "playing";
  }
  if (state === "fakeCrash" && performance.now() > mysteryCrashRestartAt) {
    reset();
    return;
  }
  if (state === "playing") {
    movePlayer();
    moveTeam();
    moveEnemies();
    collectGems();
    checkLava();
    checkHazards();
    updateCamera();
    updateInfiniteMap();
  }
  updateParticles();
  updateDeathCopies();
  updateSecretGame();
}

function px(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function poly(points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(Math.round(points[0][0]), Math.round(points[0][1]));
  for (let i = 1; i < points.length; i += 1) {
    ctx.lineTo(Math.round(points[i][0]), Math.round(points[i][1]));
  }
  ctx.closePath();
  ctx.fill();
}

function drawCenteredFitText(text, x, y, maxWidth, size, color, minSize = 8) {
  let fontSize = size;
  ctx.textAlign = "center";
  ctx.font = `${fontSize}px Courier New`;
  while (fontSize > minSize && ctx.measureText(text).width > maxWidth) {
    fontSize -= 1;
    ctx.font = `${fontSize}px Courier New`;
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function shade(color, amount) {
  if (!color.startsWith("#") || color.length !== 7) return color;
  const channels = [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));
  return `rgb(${channels.map((value) => Math.max(0, Math.min(255, value + amount))).join(",")})`;
}

function hashTexture(a, b, seed = 0) {
  const value = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

function drawPixelSpeckles(x, y, w, h, colors, seed, step = 18, chance = 0.45) {
  const cols = Math.min(34, Math.ceil(w / step));
  const rows = Math.min(12, Math.ceil(h / step));
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const roll = hashTexture(col, row, seed);
      if (roll > chance) continue;
      const pxSize = 3 + Math.floor(hashTexture(row, col, seed + 3) * 5);
      const dotX = x + col * step + Math.floor(hashTexture(col, row, seed + 9) * Math.max(4, step - pxSize));
      const dotY = y + row * step + Math.floor(hashTexture(row, col, seed + 13) * Math.max(4, step - pxSize));
      const dotW = Math.min(pxSize, x + w - dotX);
      const dotH = Math.min(pxSize, y + h - dotY);
      if (dotW > 0 && dotH > 0) px(dotX, dotY, dotW, dotH, colors[(col + row) % colors.length]);
    }
  }
}

function drawPixelCracks(x, y, w, h, seed, color = "rgba(7, 17, 31, 0.32)") {
  const cracks = Math.min(12, Math.max(3, Math.floor(w / 90)));
  for (let i = 0; i < cracks; i += 1) {
    const startX = x + 14 + hashTexture(i, 2, seed) * Math.max(1, w - 32);
    const startY = y + 12 + hashTexture(2, i, seed) * Math.max(1, h - 18);
    const len = 14 + hashTexture(i, 5, seed) * 24;
    px(startX, startY, len, 3, color);
    px(startX + len - 3, startY + 3, 3, 8, color);
    if (hashTexture(i, 8, seed) > 0.52) px(startX - 5, startY + 5, 10, 3, color);
  }
}

function grassPaletteForWorldX(worldX) {
  const area = Math.max(1, Math.floor(worldX / AREA_LENGTH) + 1);
  const bluePatch = area % 4 === 2 || Math.floor(worldX / CHUNK_WIDTH) % 7 === 4;
  if (bluePatch) {
    return {
      dirt: "#225d7e",
      top: ["#dffeff", "#51d4c5", "#1978ad"],
      blades: ["#7efcff", "#3ba7ff", "#dffeff"],
      speckles: ["#164968", "#123a4a", "#236b95", "#51d4c5"],
      blocks: ["#164968", "#123a4a", "#7efcff"],
    };
  }
  return {
    dirt: "#2e6f53",
    top: ["#9cff7d", "#56c76c", "#2e6f53"],
    blades: ["#b7ff4a", "#7df08a", "#2e9b58"],
    speckles: ["#214534", "#1b382d", "#3a7a55", "#6bc76f"],
    blocks: ["#214534", "#1b382d", "#81dd75"],
  };
}

function drawGrassTexture(x, y, w, h, seed, palette = grassPaletteForWorldX(x + camera.x)) {
  const top = ctx.createLinearGradient(0, y - 8, 0, y + 12);
  top.addColorStop(0, palette.top[0]);
  top.addColorStop(0.45, palette.top[1]);
  top.addColorStop(1, palette.top[2]);
  ctx.fillStyle = top;
  ctx.fillRect(Math.round(x + 3), Math.round(y - 7), Math.round(w - 4), 11);

  for (let i = 0; i < w; i += 12) {
    const blade = hashTexture(i, y, seed);
    const bladeH = 5 + Math.floor(blade * 8);
    px(x + i + 3, y - bladeH, 4, bladeH, blade > 0.5 ? palette.blades[0] : palette.blades[1]);
    if (blade > 0.68) px(x + i + 7, y - bladeH + 4, 3, 6, palette.blades[2]);
  }

  drawPixelSpeckles(x + 5, y + 9, w - 10, h - 10, palette.speckles, seed + 12, 22, 0.78);
  drawPixelCracks(x + 8, y + 13, w - 18, h - 16, seed + 20, "rgba(7, 17, 31, 0.26)");
  for (let i = 0; i < w; i += TILE) {
    px(x + i + 4, y + 16, 18, 6, palette.blocks[0]);
    px(x + i + 22, y + 26, 10, 5, palette.blocks[1]);
    px(x + i + 10, y + 8, 8, 5, palette.blocks[2]);
  }
}

function drawLavaTexture(x, y, w, h, seed) {
  ctx.save();
  ctx.globalAlpha = 0.34;
  px(x - 10, y - 12, w + 20, h + 24, "#ff4c2e");
  ctx.globalAlpha = 0.18;
  px(x - 18, y - 22, w + 36, h + 40, "#ffd45a");
  ctx.restore();

  const lavaGradient = ctx.createLinearGradient(0, y, 0, y + h);
  lavaGradient.addColorStop(0, "#ffe066");
  lavaGradient.addColorStop(0.3, "#ff8c32");
  lavaGradient.addColorStop(0.72, "#d93a4a");
  lavaGradient.addColorStop(1, "#671421");
  ctx.fillStyle = lavaGradient;
  ctx.fillRect(Math.round(x + 2), Math.round(y + 2), Math.round(w - 4), Math.round(h - 4));

  for (let i = -8; i < w; i += 16) {
    const bob = Math.sin(totalTime * 6 + i * 0.2 + seed) * 4;
    px(x + i, y + 5 + bob, 16, 4, "#fff1a8");
    px(x + i + 5, y + 12 - bob, 13, 5, "#ff4c2e");
  }
  drawPixelSpeckles(x + 4, y + 5, w - 8, h - 8, ["#ffe066", "#ffb347", "#ff4c2e"], seed + totalTime * 2, 15, 0.7);
}

function draw3DShadow(x, y, w, h, alpha = 0.34) {
  ctx.save();
  ctx.globalAlpha = alpha;
  poly(
    [
      [x - w / 2, y],
      [x - w / 3, y - h],
      [x + w / 2, y - h],
      [x + w / 3, y],
    ],
    "#020407",
  );
  ctx.restore();
}

function draw4DTexture(x, y, w, h, color, seed = 0) {
  if (w < 18 || h < 10) return;
  const phase = totalTime * 28 + seed;
  const lineColor = color === "#07111f" || color === "#101821" ? "rgba(126, 252, 255, 0.24)" : "rgba(248, 245, 232, 0.18)";
  const glowColor = color === "#07111f" || color === "#101821" ? "rgba(255, 212, 90, 0.2)" : "rgba(126, 252, 255, 0.18)";

  ctx.save();
  ctx.beginPath();
  ctx.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  ctx.clip();

  for (let i = -h; i < w + h; i += 28) {
    const offset = (phase + i * 0.31) % 28;
    poly(
      [
        [x + i + offset, y],
        [x + i + offset + 5, y],
        [x + i + offset + h + 5, y + h],
        [x + i + offset + h, y + h],
      ],
      lineColor,
    );
  }

  for (let i = 0; i < Math.min(10, Math.floor(w / 42) + 2); i += 1) {
    const dotX = x + ((phase * (0.6 + i * 0.08) + i * 37 + seed) % Math.max(24, w));
    const dotY = y + ((phase * (0.35 + i * 0.04) + i * 19 + seed) % Math.max(16, h));
    px(dotX, dotY, 5 + (i % 2) * 4, 5 + (i % 3), glowColor);
  }

  ctx.restore();
}

function draw6DTexture(x, y, w, h, color, seed = 0) {
  if (w < 24 || h < 12) return;
  const phase = totalTime * 36 + seed;
  const bright = color === "#07111f" || color === "#101821";
  const bands = bright ? ["rgba(126, 252, 255, 0.2)", "rgba(255, 212, 90, 0.16)"] : ["rgba(255, 79, 216, 0.14)", "rgba(126, 252, 255, 0.14)"];

  ctx.save();
  ctx.beginPath();
  ctx.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  ctx.clip();

  for (let i = -w; i < w + h; i += 34) {
    const shift = (phase + i * 0.43) % 34;
    poly(
      [
        [x + i + shift, y + h],
        [x + i + shift + 7, y + h],
        [x + i + shift + h * 0.72 + 7, y],
        [x + i + shift + h * 0.72, y],
      ],
      bands[i % 68 === 0 ? 0 : 1],
    );
  }

  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < Math.min(8, Math.floor(w / 44) + 1); col += 1) {
      const pulse = hashTexture(col, row, seed + Math.floor(totalTime * 5));
      if (pulse < 0.34) continue;
      const dotX = x + ((col * 47 + phase * (0.23 + row * 0.05) + seed) % Math.max(32, w));
      const dotY = y + 7 + row * Math.max(7, h / 4) + Math.sin(totalTime * 5 + col + seed) * 3;
      px(dotX, dotY, 7, 3 + row, pulse > 0.68 ? "rgba(248, 245, 232, 0.28)" : bands[row % 2]);
      px(dotX + 3, dotY - 4, 3, 11, "rgba(126, 252, 255, 0.1)");
    }
  }

  ctx.restore();
}

function rotatePlane(vertex, a, b, angle) {
  const ca = Math.cos(angle);
  const sa = Math.sin(angle);
  const av = vertex[a];
  const bv = vertex[b];
  vertex[a] = av * ca - bv * sa;
  vertex[b] = av * sa + bv * ca;
}

function project4DVertex(vertex, size) {
  const wPerspective = 2.9 / (3.8 - vertex[3]);
  const zPerspective = 2.6 / (3.5 - vertex[2] * wPerspective);
  return {
    x: vertex[0] * size * wPerspective * zPerspective,
    y: vertex[1] * size * wPerspective * zPerspective,
    depth: zPerspective,
  };
}

function draw4DModel(model, parallax = 1) {
  const x = model.x - camera.x * parallax;
  if (x < -140 || x > W + 140) return;

  const y = model.y + Math.sin(totalTime * 1.5 + model.phase) * 9;
  const spin = totalTime * 0.9 + model.phase;
  const vertices = [];
  for (let xi = -1; xi <= 1; xi += 2) {
    for (let yi = -1; yi <= 1; yi += 2) {
      for (let zi = -1; zi <= 1; zi += 2) {
        for (let wi = -1; wi <= 1; wi += 2) {
          const vertex = [xi, yi, zi, wi];
          rotatePlane(vertex, 0, 3, spin * 0.72);
          rotatePlane(vertex, 1, 2, spin * 0.54);
          rotatePlane(vertex, 0, 1, spin * 0.32);
          rotatePlane(vertex, 2, 3, spin * 0.46);
          vertices.push(project4DVertex(vertex, model.size));
        }
      }
    }
  }

  draw3DShadow(x, y + model.size * 1.25, model.size * 2.3, 14, 0.22);
  ctx.save();
  ctx.globalAlpha = 0.22;
  px(x - model.size * 1.45, y - model.size * 1.05, model.size * 2.9, model.size * 2.1, model.accent);
  ctx.restore();

  for (let i = 0; i < vertices.length; i += 1) {
    for (let bit = 1; bit < 16; bit *= 2) {
      const other = i ^ bit;
      if (other < i) continue;
      const a = vertices[i];
      const b = vertices[other];
      const glow = (a.depth + b.depth) * 0.5;
      ctx.lineWidth = Math.max(2, 4 * glow);
      ctx.strokeStyle = bit === 8 ? model.accent : model.color;
      ctx.globalAlpha = bit === 8 ? 0.82 : 0.58;
      ctx.beginPath();
      ctx.moveTo(Math.round(x + a.x), Math.round(y + a.y));
      ctx.lineTo(Math.round(x + b.x), Math.round(y + b.y));
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
  for (let i = 0; i < vertices.length; i += 1) {
    const point = vertices[i];
    const nodeSize = 4 + Math.floor(point.depth * 3);
    px(x + point.x - nodeSize / 2, y + point.y - nodeSize / 2, nodeSize, nodeSize, i % 2 ? model.accent : "#f8f5e8");
  }
  ctx.lineWidth = 1;
}

function draw4DModels(parallax = 1) {
  for (const model of fourDModels) draw4DModel(model, parallax);
}

function project5DVertex(vertex, size) {
  const vPerspective = 3.2 / (4.4 - vertex[4]);
  const wPerspective = 2.9 / (3.9 - vertex[3] * vPerspective);
  const zPerspective = 2.55 / (3.45 - vertex[2] * wPerspective);
  const scale = size * vPerspective * wPerspective * zPerspective;
  return {
    x: vertex[0] * scale,
    y: vertex[1] * scale,
    depth: zPerspective * wPerspective,
  };
}

function draw5DModel(model, parallax = 1) {
  const x = model.x - camera.x * parallax;
  if (x < -170 || x > W + 170) return;

  const y = model.y + Math.sin(totalTime * 1.2 + model.phase) * 12;
  const spin = totalTime * 0.72 + model.phase;
  const vertices = [];
  for (let xi = -1; xi <= 1; xi += 2) {
    for (let yi = -1; yi <= 1; yi += 2) {
      for (let zi = -1; zi <= 1; zi += 2) {
        for (let wi = -1; wi <= 1; wi += 2) {
          for (let vi = -1; vi <= 1; vi += 2) {
            const vertex = [xi, yi, zi, wi, vi];
            rotatePlane(vertex, 0, 4, spin * 0.66);
            rotatePlane(vertex, 1, 3, spin * 0.52);
            rotatePlane(vertex, 2, 4, spin * 0.43);
            rotatePlane(vertex, 0, 2, spin * 0.31);
            rotatePlane(vertex, 1, 4, spin * 0.24);
            vertices.push(project5DVertex(vertex, model.size));
          }
        }
      }
    }
  }

  draw3DShadow(x, y + model.size * 1.35, model.size * 2.9, 16, 0.2);
  ctx.save();
  ctx.globalAlpha = 0.16;
  px(x - model.size * 1.8, y - model.size * 1.35, model.size * 3.6, model.size * 2.7, model.core);
  ctx.globalAlpha = 0.12;
  px(x - model.size * 2.15, y - model.size * 0.42, model.size * 4.3, model.size * 0.84, model.accent);
  ctx.restore();

  for (let i = 0; i < vertices.length; i += 1) {
    for (let bit = 1; bit < 32; bit *= 2) {
      const other = i ^ bit;
      if (other < i) continue;
      const a = vertices[i];
      const b = vertices[other];
      const glow = Math.min(1.55, (a.depth + b.depth) * 0.42);
      ctx.lineWidth = bit === 16 ? 3.2 : bit === 8 ? 2.6 : 1.8;
      ctx.strokeStyle = bit === 16 ? model.core : bit === 8 ? model.accent : model.color;
      ctx.globalAlpha = Math.min(0.9, 0.36 + glow * 0.22);
      ctx.beginPath();
      ctx.moveTo(Math.round(x + a.x), Math.round(y + a.y));
      ctx.lineTo(Math.round(x + b.x), Math.round(y + b.y));
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
  for (let i = 0; i < vertices.length; i += 1) {
    const point = vertices[i];
    const nodeSize = 3 + Math.floor(Math.min(2.2, point.depth) * 2);
    const color = i % 4 === 0 ? model.core : i % 2 ? model.accent : "#f8f5e8";
    px(x + point.x - nodeSize / 2, y + point.y - nodeSize / 2, nodeSize, nodeSize, color);
  }
  ctx.lineWidth = 1;
}

function draw5DModels(parallax = 1) {
  for (const model of fiveDModels) draw5DModel(model, parallax);
}

function project6DVertex(vertex, size) {
  const uPerspective = 3.45 / (4.9 - vertex[5]);
  const vPerspective = 3.1 / (4.35 - vertex[4] * uPerspective);
  const wPerspective = 2.8 / (3.85 - vertex[3] * vPerspective);
  const zPerspective = 2.45 / (3.4 - vertex[2] * wPerspective);
  const scale = size * uPerspective * vPerspective * wPerspective * zPerspective;
  return {
    x: vertex[0] * scale,
    y: vertex[1] * scale,
    depth: zPerspective * wPerspective * vPerspective,
  };
}

function draw6DModel(model, parallax = 1) {
  const x = model.x - camera.x * parallax;
  if (x < -190 || x > W + 190) return;

  const y = model.y + Math.sin(totalTime * 1.05 + model.phase) * 14;
  const spin = totalTime * 0.62 + model.phase;
  const vertices = [];
  for (let xi = -1; xi <= 1; xi += 2) {
    for (let yi = -1; yi <= 1; yi += 2) {
      for (let zi = -1; zi <= 1; zi += 2) {
        for (let wi = -1; wi <= 1; wi += 2) {
          for (let vi = -1; vi <= 1; vi += 2) {
            for (let ui = -1; ui <= 1; ui += 2) {
              const vertex = [xi, yi, zi, wi, vi, ui];
              rotatePlane(vertex, 0, 5, spin * 0.58);
              rotatePlane(vertex, 1, 4, spin * 0.49);
              rotatePlane(vertex, 2, 3, spin * 0.41);
              rotatePlane(vertex, 0, 2, spin * 0.33);
              rotatePlane(vertex, 3, 5, spin * 0.27);
              rotatePlane(vertex, 1, 5, spin * 0.19);
              vertices.push(project6DVertex(vertex, model.size));
            }
          }
        }
      }
    }
  }

  draw3DShadow(x, y + model.size * 1.42, model.size * 3.2, 18, 0.18);
  ctx.save();
  ctx.globalAlpha = 0.12;
  px(x - model.size * 2.05, y - model.size * 1.45, model.size * 4.1, model.size * 2.9, model.core);
  ctx.globalAlpha = 0.1;
  px(x - model.size * 2.5, y - model.size * 0.18, model.size * 5, model.size * 0.36, model.spark);
  ctx.restore();

  for (let i = 0; i < vertices.length; i += 1) {
    for (let bit = 1; bit < 64; bit *= 2) {
      const other = i ^ bit;
      if (other < i) continue;
      const a = vertices[i];
      const b = vertices[other];
      const glow = Math.min(1.75, (a.depth + b.depth) * 0.34);
      ctx.lineWidth = bit === 32 ? 2.8 : bit === 16 ? 2.2 : 1.4;
      ctx.strokeStyle = bit === 32 ? model.spark : bit === 16 ? model.core : bit === 8 ? model.accent : model.color;
      ctx.globalAlpha = Math.min(0.78, 0.22 + glow * 0.22);
      ctx.beginPath();
      ctx.moveTo(Math.round(x + a.x), Math.round(y + a.y));
      ctx.lineTo(Math.round(x + b.x), Math.round(y + b.y));
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
  for (let i = 0; i < vertices.length; i += 2) {
    const point = vertices[i];
    const nodeSize = 2 + Math.floor(Math.min(2.4, point.depth) * 2);
    const color = i % 6 === 0 ? model.spark : i % 4 === 0 ? model.core : i % 2 ? model.accent : "#f8f5e8";
    px(x + point.x - nodeSize / 2, y + point.y - nodeSize / 2, nodeSize, nodeSize, color);
  }
  ctx.lineWidth = 1;
}

function draw6DModels(parallax = 1) {
  for (const model of sixDModels) draw6DModel(model, parallax);
}

function draw6DPlayerModel(x, y, color, facing, frame = player.frame) {
  const centerX = x + 16;
  const centerY = y + 23;
  const spin = frame * 0.12 + (color.name ? color.name.length : 0) * 0.17;
  const size = color.type === "bear" ? 13 : 11;
  const vertices = [];

  for (let xi = -1; xi <= 1; xi += 2) {
    for (let yi = -1; yi <= 1; yi += 2) {
      for (let zi = -1; zi <= 1; zi += 2) {
        for (let wi = -1; wi <= 1; wi += 2) {
          for (let vi = -1; vi <= 1; vi += 2) {
            for (let ui = -1; ui <= 1; ui += 2) {
              const vertex = [xi * 0.74 * facing, yi * 1.16, zi, wi, vi, ui];
              rotatePlane(vertex, 0, 5, spin * 0.74);
              rotatePlane(vertex, 1, 4, spin * 0.56);
              rotatePlane(vertex, 2, 3, spin * 0.44);
              rotatePlane(vertex, 0, 2, spin * 0.31);
              rotatePlane(vertex, 1, 5, spin * 0.23);
              vertices.push(project6DVertex(vertex, size));
            }
          }
        }
      }
    }
  }

  const primary = color.modelColor || color.shirt || "#7efcff";
  const accent = color.modelAccent || color.hat || "#ffd45a";
  const core = color.eyes || "#f8f5e8";
  ctx.save();
  ctx.globalAlpha = 0.28;
  px(centerX - 24, centerY - 28, 48, 58, primary);
  ctx.globalAlpha = 0.2;
  px(centerX - 31, centerY - 6, 62, 12, accent);

  for (let i = 0; i < vertices.length; i += 1) {
    for (let bit = 1; bit < 64; bit *= 2) {
      const other = i ^ bit;
      if (other < i) continue;
      const a = vertices[i];
      const b = vertices[other];
      ctx.lineWidth = bit === 32 ? 2.1 : 1.1;
      ctx.strokeStyle = bit === 32 ? core : bit === 16 ? accent : primary;
      ctx.globalAlpha = bit === 32 ? 0.46 : 0.28;
      ctx.beginPath();
      ctx.moveTo(Math.round(centerX + a.x), Math.round(centerY + a.y));
      ctx.lineTo(Math.round(centerX + b.x), Math.round(centerY + b.y));
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 0.9;
  for (let i = 0; i < vertices.length; i += 5) {
    const point = vertices[i];
    px(centerX + point.x - 2, centerY + point.y - 2, 4, 4, i % 10 ? accent : "#f8f5e8");
  }
  ctx.restore();
  ctx.lineWidth = 1;
}

function draw4DWorldGrid() {
  for (let i = 0; i < 12; i += 1) {
    const y = 112 + i * 34 + Math.sin(totalTime * 2 + i) * 5;
    poly(
      [
        [0, y],
        [W, y + Math.sin(totalTime + i) * 16],
        [W, y + 3 + Math.sin(totalTime + i) * 16],
        [0, y + 3],
      ],
      i % 2 ? "rgba(126, 252, 255, 0.055)" : "rgba(255, 79, 216, 0.045)",
    );
  }
  for (let i = 0; i < 9; i += 1) {
    const x = ((i * 142 - camera.x * 0.08 + totalTime * 18) % (W + 160)) - 80;
    poly(
      [
        [x, 90],
        [x + 34, 154],
        [x + 18, 328],
        [x - 22, 420],
        [x - 38, 252],
      ],
      "rgba(126, 252, 255, 0.04)",
    );
  }
}

function drawPixelNebula(cx, cy, w, h, seed, colors) {
  ctx.save();
  for (let layer = 0; layer < 4; layer += 1) {
    ctx.globalAlpha = 0.14 - layer * 0.02;
    for (let i = 0; i < 18; i += 1) {
      const drift = Math.sin(totalTime * (0.35 + layer * 0.07) + i + seed) * 8;
      const blockW = 26 + hashTexture(i, layer, seed) * 70;
      const blockH = 8 + hashTexture(layer, i, seed + 4) * 26;
      const x = cx - w / 2 + hashTexture(i, 3 + layer, seed) * w + drift;
      const y = cy - h / 2 + hashTexture(7 + layer, i, seed) * h;
      px(x, y, blockW, blockH, colors[(i + layer) % colors.length]);
      if (hashTexture(i, layer, seed + 9) > 0.62) {
        px(x + blockW * 0.3, y + blockH + 4, blockW * 0.45, 5, colors[(i + layer + 1) % colors.length]);
      }
    }
  }
  ctx.restore();
}

function drawStarField() {
  for (let i = 0; i < 78; i += 1) {
    const speed = 0.012 + (i % 4) * 0.008;
    const x = ((hashTexture(i, 1, 44) * W - camera.x * speed + totalTime * (2 + (i % 3))) % (W + 24)) - 12;
    const y = 22 + hashTexture(i, 2, 44) * 300;
    const twinkle = Math.sin(totalTime * (2 + (i % 5)) + i);
    const size = twinkle > 0.55 ? 5 : i % 6 === 0 ? 4 : 3;
    const color = i % 5 === 0 ? "#ffd45a" : i % 3 === 0 ? "#7efcff" : "#dffeff";
    px(x, y, size, size, color);
    if (twinkle > 0.72) {
      px(x - 4, y + 1, size + 8, 2, "rgba(248, 245, 232, 0.38)");
      px(x + 1, y - 4, 2, size + 8, "rgba(126, 252, 255, 0.28)");
    }
  }
}

function drawPixelConstellations() {
  for (let group = 0; group < 4; group += 1) {
    const baseX = ((group * 260 - camera.x * 0.028 + totalTime * 1.6) % (W + 180)) - 90;
    const baseY = 74 + group * 54;
    const points = [
      [baseX, baseY],
      [baseX + 36, baseY + 18],
      [baseX + 72, baseY - 4],
      [baseX + 116, baseY + 24],
    ];
    for (let i = 0; i < points.length - 1; i += 1) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[i + 1];
      poly(
        [
          [x1, y1],
          [x1 + 4, y1 + 2],
          [x2 + 4, y2 + 2],
          [x2, y2],
        ],
        "rgba(126, 252, 255, 0.16)",
      );
    }
    for (const point of points) {
      px(point[0] - 3, point[1] - 3, 7, 7, "#dffeff");
      px(point[0], point[1], 3, 3, "#ffd45a");
    }
  }
}

function drawSkyTexture() {
  drawPixelNebula(250 - camera.x * 0.018, 126, 420, 170, 8, ["#7efcff", "#ff4fd8", "#4b55d9"]);
  drawPixelNebula(720 - camera.x * 0.025, 190, 520, 190, 23, ["#ffd45a", "#51d4c5", "#9b52d9"]);
  drawPixelSpeckles(0, 18, W, 330, ["rgba(223, 254, 255, 0.2)", "rgba(255, 212, 90, 0.18)", "rgba(255, 79, 216, 0.13)"], 19, 30, 0.62);
  drawStarField();
  drawPixelConstellations();
  for (let i = 0; i < 20; i += 1) {
    const x = ((i * 91 - camera.x * 0.035 + totalTime * 4) % (W + 120)) - 60;
    const y = 82 + (i % 5) * 42;
    px(x, y, 46 + (i % 3) * 18, 5, "rgba(126, 252, 255, 0.11)");
    px(x + 18, y + 8, 28 + (i % 2) * 20, 4, "rgba(248, 245, 232, 0.1)");
    px(x + 8, y + 16, 22 + (i % 4) * 12, 3, "rgba(255, 79, 216, 0.07)");
  }
}

function draw3DBox(x, y, w, h, depth, color) {
  const textureSeed = x * 0.13 + y * 0.07 + depth;
  poly(
    [
      [x, y],
      [x + depth, y - depth],
      [x + w + depth, y - depth],
      [x + w, y],
    ],
    shade(color, 42),
  );
  px(x, y, w, h, color);
  drawPixelSpeckles(x + 4, y + 5, w - 8, h - 10, ["rgba(248, 245, 232, 0.12)", "rgba(2, 4, 7, 0.16)"], textureSeed, 24, 0.38);
  px(x + 3, y + 3, w - 6, 3, "rgba(248, 245, 232, 0.22)");
  px(x + 4, y + h - 12, w - 8, 2, "rgba(2, 4, 7, 0.18)");
  draw4DTexture(x, y, w, h, color, textureSeed);
  draw6DTexture(x + 2, y + 2, w - 4, h - 8, color, textureSeed + 60);
  poly(
    [
      [x + w, y],
      [x + w + depth, y - depth],
      [x + w + depth, y + h - depth],
      [x + w, y + h],
    ],
    shade(color, -38),
  );
  px(x, y + h - 6, w, 6, shade(color, -52));
}

function draw3DCard(x, y, w, h, color) {
  draw3DShadow(x + w / 2, y + h + 12, w * 0.85, 15, 0.28);
  draw3DBox(x, y, w, h, 10, color);
}

function drawMoonCrater(x, y, r, alpha = 0.28) {
  const crater = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.12, x, y, r);
  crater.addColorStop(0, `rgba(248, 245, 232, ${alpha * 0.68})`);
  crater.addColorStop(0.42, `rgba(161, 170, 174, ${alpha})`);
  crater.addColorStop(1, `rgba(52, 61, 66, ${alpha * 0.9})`);
  ctx.fillStyle = crater;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = `rgba(248, 245, 232, ${alpha * 0.38})`;
  ctx.lineWidth = Math.max(1, r * 0.12);
  ctx.beginPath();
  ctx.arc(x - r * 0.12, y - r * 0.15, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();
}

function drawRealisticMoon(x, y, r) {
  const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.2);
  glow.addColorStop(0, "rgba(248, 245, 232, 0.26)");
  glow.addColorStop(0.45, "rgba(223, 254, 255, 0.12)");
  glow.addColorStop(1, "rgba(223, 254, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(Math.round(x - r * 2.2), Math.round(y - r * 2.2), Math.round(r * 4.4), Math.round(r * 4.4));

  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();

  const body = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.08, x + r * 0.2, y + r * 0.18, r * 1.18);
  body.addColorStop(0, "#ffffff");
  body.addColorStop(0.25, "#e8edf0");
  body.addColorStop(0.58, "#b7c0c3");
  body.addColorStop(1, "#657176");
  ctx.fillStyle = body;
  ctx.fillRect(Math.round(x - r), Math.round(y - r), Math.round(r * 2), Math.round(r * 2));

  const maria = [
    [-0.24, -0.2, 0.32, 0.2, 0.2],
    [0.26, -0.03, 0.28, 0.18, 0.22],
    [-0.08, 0.28, 0.38, 0.16, 0.2],
    [0.34, 0.36, 0.2, 0.1, 0.18],
  ];
  for (const sea of maria) {
    ctx.fillStyle = `rgba(87, 99, 105, ${sea[4]})`;
    ctx.beginPath();
    ctx.ellipse(x + sea[0] * r, y + sea[1] * r, sea[2] * r, sea[3] * r, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 70; i += 1) {
    const angle = hashTexture(i, 1, 91) * Math.PI * 2;
    const dist = Math.sqrt(hashTexture(i, 2, 91)) * r * 0.93;
    const dotX = x + Math.cos(angle) * dist;
    const dotY = y + Math.sin(angle) * dist;
    const size = 1 + Math.floor(hashTexture(i, 3, 91) * 4);
    const light = hashTexture(i, 4, 91) > 0.5 ? "rgba(248, 245, 232, 0.32)" : "rgba(52, 61, 66, 0.2)";
    px(dotX, dotY, size, size, light);
  }

  drawMoonCrater(x - r * 0.35, y - r * 0.16, r * 0.16, 0.36);
  drawMoonCrater(x + r * 0.18, y - r * 0.34, r * 0.11, 0.3);
  drawMoonCrater(x + r * 0.34, y + r * 0.13, r * 0.18, 0.34);
  drawMoonCrater(x - r * 0.12, y + r * 0.38, r * 0.12, 0.28);
  drawMoonCrater(x - r * 0.5, y + r * 0.28, r * 0.08, 0.26);

  const edgeShadow = ctx.createRadialGradient(x - r * 0.32, y - r * 0.2, r * 0.4, x + r * 0.35, y + r * 0.2, r * 1.25);
  edgeShadow.addColorStop(0, "rgba(0, 0, 0, 0)");
  edgeShadow.addColorStop(0.62, "rgba(0, 0, 0, 0.08)");
  edgeShadow.addColorStop(1, "rgba(2, 4, 7, 0.48)");
  ctx.fillStyle = edgeShadow;
  ctx.fillRect(Math.round(x - r), Math.round(y - r), Math.round(r * 2), Math.round(r * 2));
  ctx.restore();

  ctx.strokeStyle = "rgba(248, 245, 232, 0.64)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r - 1, 0, Math.PI * 2);
  ctx.stroke();
}

function drawPixelPlanet(x, y, size, color, glow) {
  px(x - size, y - size / 2, size * 2, size, glow);
  px(x - size * 0.75, y - size * 0.75, size * 1.5, size * 1.5, color);
  px(x - size * 0.35, y - size * 0.95, size * 0.7, size * 0.35, shade(color, 48));
  px(x + size * 0.2, y - size * 0.2, size * 0.55, size * 0.25, shade(color, -42));
  drawPixelSpeckles(
    x - size * 0.58,
    y - size * 0.58,
    size * 1.16,
    size * 1.16,
    [shade(color, 58), shade(color, -34), "rgba(248, 245, 232, 0.2)"],
    size + x * 0.03,
    Math.max(9, size / 3),
    0.7,
  );
  px(x - size * 0.48, y - size * 0.15, size * 0.26, size * 0.12, shade(color, -52));
  px(x + size * 0.1, y + size * 0.32, size * 0.34, size * 0.14, shade(color, -46));
  px(x - size * 0.2, y + size * 0.04, size * 0.16, size * 0.16, shade(color, 36));
  px(x - size * 1.2, y + size * 0.15, size * 2.4, size * 0.16, "rgba(248, 245, 232, 0.34)");
  px(x - size * 1.05, y + size * 0.28, size * 1.7, size * 0.1, "rgba(126, 252, 255, 0.18)");
}

function drawMountainLayer(offset, baseY, color, highlight, scale) {
  for (let i = -2; i < 9; i += 1) {
    const x = ((i * 190 + offset) % (W + 240)) - 120;
    poly(
      [
        [x, baseY],
        [x + 82 * scale, baseY - 120 * scale],
        [x + 182 * scale, baseY],
      ],
      color,
    );
    poly(
      [
        [x + 82 * scale, baseY - 120 * scale],
        [x + 112 * scale, baseY - 28 * scale],
        [x + 182 * scale, baseY],
      ],
      highlight,
    );
  }
}

function drawCityLayer(offset) {
  for (let i = -1; i < 13; i += 1) {
    const x = ((i * 92 + offset) % (W + 130)) - 80;
    const h = 64 + (i % 5) * 22;
    draw3DBox(x, 412 - h, 48, h, 12, i % 2 ? "#202b3a" : "#263849");
    for (let j = 0; j < Math.floor(h / 24); j += 1) {
      px(x + 10, 392 - h + j * 24, 7, 7, i % 3 ? "#ffd45a" : "#7efcff");
      px(x + 28, 402 - h + j * 24, 7, 7, "#ff4fd8");
    }
  }
}

function drawForestLayer(offset) {
  for (let i = -1; i < 14; i += 1) {
    const x = ((i * 82 + offset) % (W + 110)) - 70;
    px(x + 24, 384, 12, 68, "#162018");
    poly(
      [
        [x, 392],
        [x + 30, 312 - (i % 3) * 12],
        [x + 62, 392],
      ],
      i % 2 ? "#1f3a3a" : "#214534",
    );
    poly(
      [
        [x + 10, 368],
        [x + 31, 326 - (i % 2) * 10],
        [x + 52, 368],
      ],
      "#2e6f53",
    );
  }
}

function drawBackground() {
  const skyOffset = -camera.x * 0.18;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#0b4fa8");
  sky.addColorStop(0.38, "#126fc1");
  sky.addColorStop(0.72, "#0d4f93");
  sky.addColorStop(1, "#082c5c");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  drawSkyTexture();
  drawPixelPlanet(735 + Math.sin(totalTime * 0.25) * 8, 92, 44, "#9b52d9", "rgba(155, 82, 217, 0.16)");
  drawRealisticMoon(158 - camera.x * 0.025, 148, 36);
  draw4DWorldGrid();
  draw4DModel({ x: 824 + Math.sin(totalTime * 0.8) * 12, y: 154, size: 24, color: "#7efcff", accent: "#ff4fd8", phase: 4.8 }, 0);
  draw4DModel({ x: 94 + Math.cos(totalTime * 0.7) * 8, y: 274, size: 22, color: "#ffd45a", accent: "#51d4c5", phase: 6.2 }, 0);
  draw5DModel({ x: 642 + Math.sin(totalTime * 0.55) * 16, y: 104, size: 18, color: "#f8f5e8", accent: "#7efcff", core: "#ff4fd8", phase: 5.4 }, 0);
  draw5DModel({ x: 332 + Math.cos(totalTime * 0.48) * 12, y: 258, size: 16, color: "#ffd45a", accent: "#51d4c5", core: "#9b52d9", phase: 7.2 }, 0);
  draw6DModel({ x: 494 + Math.sin(totalTime * 0.42) * 18, y: 178, size: 14, color: "#7efcff", accent: "#ffd45a", core: "#ff4fd8", spark: "#f8f5e8", phase: 8.6 }, 0);
  draw6DModel({ x: 868 + Math.cos(totalTime * 0.36) * 14, y: 286, size: 13, color: "#ff4fd8", accent: "#51d4c5", core: "#ffd45a", spark: "#dffeff", phase: 11.3 }, 0);

  for (let i = 0; i < 34; i += 1) {
    const x = ((i * 73 - camera.x * 0.05 + totalTime * 8) % (W + 80)) - 40;
    const y = 42 + ((i * 59) % 218);
    px(x, y, i % 3 === 0 ? 8 : 5, i % 3 === 0 ? 8 : 5, i % 2 ? "#dffeff" : "#ffd45a");
  }

  for (let i = -1; i < 15; i += 1) {
    const x = ((i * 120 + skyOffset) % (W + 160)) - 80;
    draw3DBox(x, 64 + (i % 3) * 38, 48, 12, 8, "#263849");
    draw3DBox(x + 16, 52 + (i % 2) * 42, 64, 12, 8, "#263849");
  }

  drawMountainLayer(-camera.x * 0.16, 402, "#152633", "#1d3a49", 1.15);
  drawMountainLayer(-camera.x * 0.25 + 80, 426, "#1f3a3a", "#275053", 0.92);
  drawCityLayer(-camera.x * 0.33);
  drawForestLayer(-camera.x * 0.48);

  for (let i = 0; i < 8; i += 1) {
    const y = 452 + i * 18;
    poly(
      [
        [W / 2 - 80 - i * 55, y],
        [W / 2 + 80 + i * 55, y],
        [W / 2 + 100 + i * 70, y + 10],
        [W / 2 - 100 - i * 70, y + 10],
      ],
      i % 2 ? "rgba(126, 252, 255, 0.08)" : "rgba(255, 212, 90, 0.07)",
    );
  }
}

function drawPlatform(p) {
  const x = p.x - camera.x;
  const grass = grassPaletteForWorldX(p.x);
  draw3DBox(x, p.y, p.w, p.h, 18, grass.dirt);
  drawGrassTexture(x, p.y, p.w, p.h, p.x * 0.12 + p.y, grass);
}

function drawLava(lava) {
  const x = lava.x - camera.x;
  const wave = Math.floor(totalTime * 10) % 2;
  ctx.save();
  ctx.globalAlpha = 0.26;
  px(x - 14, lava.y - 16, lava.w + 28, lava.h + 34, "#ff4c2e");
  ctx.globalAlpha = 0.13;
  px(x - 24, lava.y - 28, lava.w + 48, lava.h + 54, "#ffd45a");
  ctx.restore();
  draw3DBox(x, lava.y, lava.w, lava.h, 10, "#671421");
  drawLavaTexture(x, lava.y, lava.w, lava.h, lava.x * 0.2 + wave);
  for (let i = 0; i < lava.w; i += 18) {
    const bubbleY = lava.y + 5 + ((i / 18 + wave) % 2) * 7;
    px(x + i + 2, lava.y + 2, 14, 5, "#ffb347");
    px(x + i + 5, bubbleY, 8, 8, "#ff4c2e");
    px(x + i + 8, bubbleY + 2, 5, 4, "#ffe066");
  }
  px(x, lava.y + lava.h - 5, lava.w, 5, "#2a0710");
}

function drawSpikes(hazard) {
  const x = hazard.x - camera.x;
  draw3DShadow(x + hazard.w / 2, hazard.y + hazard.h + 8, hazard.w * 0.86, 10, 0.26);
  px(x, hazard.y + hazard.h - 5, hazard.w, 7, "#491b25");
  for (let i = 0; i < hazard.w; i += 18) {
    const sx = x + i;
    poly(
      [
        [sx, hazard.y + hazard.h],
        [sx + 9, hazard.y],
        [sx + 18, hazard.y + hazard.h],
      ],
      "#dbe7ec",
    );
    poly(
      [
        [sx + 9, hazard.y],
        [sx + 18, hazard.y + hazard.h],
        [sx + 12, hazard.y + hazard.h],
      ],
      "#7f8d96",
    );
    px(sx + 7, hazard.y + 5, 4, 9, "#f8ffff");
  }
}

function drawSaw(hazard) {
  const x = hazard.x - camera.x;
  const y = hazard.y + Math.sin(totalTime * hazard.speed + hazard.phase) * hazard.swing;
  const spin = totalTime * (5.5 + hazard.speed);
  draw3DShadow(x, y + hazard.r + 12, hazard.r * 2.2, 10, 0.24);
  ctx.save();
  for (let i = 0; i < 14; i += 1) {
    const angle = spin + i * (Math.PI * 2 / 14);
    const next = angle + Math.PI * 2 / 28;
    poly(
      [
        [x + Math.cos(angle) * hazard.r * 0.75, y + Math.sin(angle) * hazard.r * 0.75],
        [x + Math.cos(next) * hazard.r * 1.34, y + Math.sin(next) * hazard.r * 1.34],
        [x + Math.cos(angle + Math.PI * 2 / 14) * hazard.r * 0.75, y + Math.sin(angle + Math.PI * 2 / 14) * hazard.r * 0.75],
      ],
      i % 2 ? "#f8f5e8" : "#c7d6df",
    );
  }
  ctx.fillStyle = "#9fb0bd";
  ctx.beginPath();
  ctx.arc(x, y, hazard.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2c3944";
  ctx.beginPath();
  ctx.arc(x, y, hazard.r * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f85f73";
  ctx.beginPath();
  ctx.arc(x, y, hazard.r * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  px(x - 3, y - hazard.r - 20, 6, 20, "#7efcff");
}

function drawLaser(hazard) {
  const x = hazard.x - camera.x;
  const active = laserIsActive(hazard);
  draw3DBox(x - 10, hazard.y - 18, hazard.w + 20, 14, 8, "#2c3944");
  draw3DBox(x - 10, hazard.y + hazard.h + 4, hazard.w + 20, 14, 8, "#2c3944");
  px(x - 4, hazard.y - 10, hazard.w + 8, 5, active ? "#f85f73" : "#3a4655");
  px(x - 4, hazard.y + hazard.h + 4, hazard.w + 8, 5, active ? "#f85f73" : "#3a4655");
  if (active) {
    ctx.save();
    ctx.globalAlpha = 0.26;
    px(x - 18, hazard.y, hazard.w + 36, hazard.h, "#f85f73");
    ctx.globalAlpha = 0.42;
    px(x - 8, hazard.y, hazard.w + 16, hazard.h, "#ff4fd8");
    ctx.globalAlpha = 1;
    px(x, hazard.y, hazard.w, hazard.h, "#ffd45a");
    px(x + 3, hazard.y, Math.max(3, hazard.w - 6), hazard.h, "#f8ffff");
    ctx.restore();
  } else {
    for (let i = 0; i < hazard.h; i += 22) {
      px(x + 3, hazard.y + i, Math.max(3, hazard.w - 6), 7, "rgba(126, 252, 255, 0.32)");
    }
  }
}

function drawHazard(hazard) {
  if (hazard.type === "spikes") drawSpikes(hazard);
  if (hazard.type === "saw") drawSaw(hazard);
  if (hazard.type === "laser") drawLaser(hazard);
}

function drawGem(gem) {
  if (gem.taken) return;
  const y = gem.y + Math.sin(totalTime * 5 + gem.bob) * 5;
  const x = gem.x - camera.x;
  const spin = Math.abs(Math.sin(totalTime * 4 + gem.bob));
  draw3DShadow(x, y + 18, 34, 9, 0.28);
  px(x - 18, y - 22, 36, 42, "rgba(126, 252, 255, 0.12)");
  poly(
    [
      [x, y - 18],
      [x + 12 + spin * 8, y - 4],
      [x, y + 17],
      [x - 12 - spin * 8, y - 4],
    ],
    "#51d4c5",
  );
  poly(
    [
      [x, y - 18],
      [x + 12 + spin * 8, y - 4],
      [x, y - 1],
    ],
    "#dffeff",
  );
  poly(
    [
      [x, y - 1],
      [x + 12 + spin * 8, y - 4],
      [x, y + 17],
    ],
    "#189ca0",
  );
  poly(
    [
      [x - 12 - spin * 8, y - 4],
      [x, y - 1],
      [x, y + 17],
    ],
    "#2bbbd0",
  );
  poly(
    [
      [x - 6, y - 12],
      [x + 6 + spin * 3, y - 5],
      [x - 1, y - 2],
    ],
    "#f8ffff",
  );
  px(x + 16, y - 24, 5, 5, "#dffeff");
  px(x - 22, y - 1, 4, 4, "#ffd45a");
  px(x - 2, y - 10, 5, 18, "#f8ffff");
}

function drawEnemy(enemy) {
  if (enemy.x < -1000) return;
  const x = enemy.x - camera.x;
  const bob = Math.sin(totalTime * 8) * 2;
  draw3DShadow(x + enemy.w / 2, enemy.y + enemy.h + 8, 38, 12, 0.32);
  draw3DBox(x, enemy.y + bob, enemy.w, enemy.h, 8, "#ba3047");
  draw3DBox(x + 4, enemy.y - 7 + bob, enemy.w - 8, 8, 5, "#f85f73");
  drawPixelSpeckles(x + 4, enemy.y + 3 + bob, enemy.w - 8, enemy.h - 2, ["#ff7a86", "#7f1d32", "#ffd45a"], enemy.x * 0.31, 10, 0.58);
  px(x + 3, enemy.y + 14 + bob, enemy.w - 6, 3, "#7f1d32");
  px(x + 10, enemy.y - 12 + bob, 4, 7, "#ffd45a");
  px(x + 17, enemy.y - 12 + bob, 4, 7, "#ffd45a");
  px(x + 5, enemy.y + 9 + bob, 6, 6, "#ffe6ec");
  px(x + 19, enemy.y + 9 + bob, 6, 6, "#ffe6ec");
  px(x + 7, enemy.y + 11 + bob, 3, 3, "#07111f");
  px(x + 21, enemy.y + 11 + bob, 3, 3, "#07111f");
  px(x + 8, enemy.y + 24 + bob, 5, 6, "#491b25");
  px(x + 18, enemy.y + 24 + bob, 5, 6, "#491b25");
}

function drawCharacter(x, y, facing, shirtColor, hatColor, eyeColor, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const legA = walk ? 2 : 0;
  const legB = walk ? 0 : 2;
  px(x + 6, y, 16, 8, hatColor);
  px(x + 2, y + 8, 24, 17, shirtColor);
  px(x + 6, y + 13, 6, 5, eyeColor);
  px(x + 18, y + 13, 6, 5, eyeColor);
  px(x + (facing > 0 ? 20 : 2), y + 19, 8, 6, "#f8f5e8");
  px(x + 6, y + 25, 6, 9 + legA, hatColor);
  px(x + 17, y + 25, 6, 9 + legB, hatColor);
  px(x + 4, y + 31 + legA, 10, 4, "#101821");
  px(x + 15, y + 31 + legB, 10, 4, "#101821");
}

function drawCreatedHat(x, y, color, frame = player.frame) {
  const style = color.hatStyle || "cap";
  const hat = color.hat || "#ffd45a";
  const bob = Math.sin(frame * 0.3) * 1.5;
  if (style === "crown") {
    px(x + 5, y - 7 + bob, 22, 6, hat);
    px(x + 7, y - 13 + bob, 5, 8, "#ffd45a");
    px(x + 14, y - 16 + bob, 5, 11, "#ffd45a");
    px(x + 21, y - 13 + bob, 5, 8, "#ffd45a");
  } else if (style === "wizard") {
    poly(
      [
        [x + 5, y + 2 + bob],
        [x + 26, y + 2 + bob],
        [x + 16, y - 22 + bob],
      ],
      hat,
    );
    px(x + 6, y + 2 + bob, 22, 5, "#ffd45a");
  } else if (style === "helmet") {
    px(x + 4, y - 4 + bob, 24, 12, hat);
    px(x + 7, y + 3 + bob, 18, 4, "#dffeff");
    px(x + 3, y + 8 + bob, 26, 4, shade(hat, -42));
  } else if (style === "topHat") {
    px(x + 9, y - 16 + bob, 14, 16, hat);
    px(x + 5, y - 2 + bob, 24, 6, hat);
    px(x + 10, y - 8 + bob, 12, 4, "#7efcff");
  } else if (style === "horns") {
    px(x + 7, y - 7 + bob, 8, 8, hat);
    px(x + 18, y - 7 + bob, 8, 8, hat);
    px(x + 4, y - 13 + bob, 7, 7, "#f8f5e8");
    px(x + 23, y - 13 + bob, 7, 7, "#f8f5e8");
    px(x + 6, y, 20, 6, hat);
  } else {
    px(x + 5, y - 2 + bob, 22, 8, hat);
    px(x + 19, y - 7 + bob, 10, 7, hat);
  }
}

function drawCreatedCharacter(x, y, facing, color, frame = player.frame) {
  drawCharacter(x, y, facing, color.shirt, color.hat, color.eyes, frame);
  drawCreatedHat(x, y, color, frame);
}

function drawBearCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const bob = Math.sin(frame * 0.35) * 1.5;
  const fur = "#8a5a32";
  const darkFur = "#5d351c";
  const lightFur = "#c28b52";
  draw3DShadow(x + 17, y + 47, 38, 12, 0.34);
  px(x + 5, y + 1 + bob, 22, 18, fur);
  px(x + 2, y + 3 + bob, 8, 8, darkFur);
  px(x + 22, y + 3 + bob, 8, 8, darkFur);
  px(x + 8, y + 7 + bob, 16, 12, lightFur);
  px(x + 10, y + 10 + bob, 4, 4, "#07111f");
  px(x + 20, y + 10 + bob, 4, 4, "#07111f");
  px(x + 15, y + 15 + bob, 5, 4, "#07111f");
  px(x + 3, y + 19, 28, 18, fur);
  px(x + 9, y + 23, 16, 11, lightFur);
  px(x + (facing > 0 ? 27 : -3), y + 22, 7, 12, darkFur);
  px(x + (facing > 0 ? 31 : -7), y + 32, 5, 5, "#f8f5e8");
  px(x + 7, y + 36, 8, 9 + (walk ? 2 : 0), darkFur);
  px(x + 20, y + 36, 8, 9 + (walk ? 0 : 2), darkFur);
  px(x + 4, y + 44 + (walk ? 2 : 0), 13, 5, "#3a1f12");
  px(x + 17, y + 44 + (walk ? 0 : 2), 13, 5, "#3a1f12");
}

function drawChatGptCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const glow = Math.sin(frame * 0.24) * 2;
  px(x + 5, y - 2, 22, 18, "#dffeff");
  px(x + 8, y + 1, 16, 12, "#10a37f");
  px(x + 12, y + 5, 3, 3, "#f8ffff");
  px(x + 19, y + 5, 3, 3, "#f8ffff");
  px(x + 2, y + 17, 28, 18, "#10a37f");
  px(x + 7, y + 21, 18, 4, "#dffeff");
  px(x + 7, y + 28, 18, 4, "#dffeff");
  px(x + (facing > 0 ? 27 : -5), y + 19, 8, 14, "#dffeff");
  px(x + (facing > 0 ? 31 : -9), y + 17, 4, 6, "#7efcff");
  px(x + 7, y + 35, 7, 9 + (walk ? 2 : 0), "#0b6b57");
  px(x + 19, y + 35, 7, 9 + (walk ? 0 : 2), "#0b6b57");
  px(x + 5, y + 44 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 17, y + 44 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(x - 6, y + 7 + glow, 4, 4, "#7efcff");
  px(x + 34, y + 11 - glow, 4, 4, "#ffd45a");
  px(x + 14, y - 10 + glow, 5, 5, "#f8ffff");
}

function drawYouTubeCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const bounce = Math.sin(frame * 0.28) * 2;
  px(x + 5, y + bounce, 22, 12, "#ffffff");
  px(x + 3, y + 9 + bounce, 26, 18, "#ff0033");
  px(x + 10, y + 13 + bounce, 12, 10, "#ffffff");
  poly(
    [
      [x + 14, y + 15 + bounce],
      [x + 14, y + 21 + bounce],
      [x + 20, y + 18 + bounce],
    ],
    "#ff0033",
  );
  px(x + 7, y + 4 + bounce, 5, 4, "#07111f");
  px(x + 20, y + 4 + bounce, 5, 4, "#07111f");
  px(x + (facing > 0 ? 26 : -4), y + 14, 8, 12, "#ffffff");
  px(x + (facing > 0 ? 32 : -8), y + 18, 5, 5, "#ffd45a");
  px(x + 6, y + 27, 7, 11 + (walk ? 2 : 0), "#b80024");
  px(x + 19, y + 27, 7, 11 + (walk ? 0 : 2), "#b80024");
  px(x + 4, y + 38 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 17, y + 38 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(x - 4, y + 2, 5, 5, "#ff0033");
  px(x + 31, y + 6, 5, 5, "#ffffff");
}

function drawGameCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const pulse = Math.sin(frame * 0.3) * 2;
  px(x + 6, y - 4 + pulse, 20, 8, "#7efcff");
  px(x + 3, y + 4, 26, 20, "#ffd45a");
  px(x + 7, y + 8, 6, 6, "#07111f");
  px(x + 19, y + 8, 6, 6, "#07111f");
  px(x + 12, y + 17, 10, 4, "#ff8c32");
  px(x + 1, y + 23, 30, 12, "#3ba7ff");
  px(x + 7, y + 26, 18, 5, "#dffeff");
  px(x + (facing > 0 ? 27 : -5), y + 18, 8, 15, "#ff4fd8");
  px(x + (facing > 0 ? 32 : -9), y + 25, 5, 5, "#ffd45a");
  px(x + 7, y + 35, 7, 9 + (walk ? 2 : 0), "#4b55d9");
  px(x + 19, y + 35, 7, 9 + (walk ? 0 : 2), "#4b55d9");
  px(x + 5, y + 44 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 17, y + 44 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(x - 6, y + 10 - pulse, 4, 4, "#7df08a");
  px(x + 35, y + 5 + pulse, 4, 4, "#f8ffff");
  px(x + 14, y - 12, 5, 5, "#ffd45a");
}

function drawNoobCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  px(x + 6, y - 2, 20, 18, "#ffd45a");
  px(x + 9, y + 5, 5, 5, "#07111f");
  px(x + 20, y + 5, 5, 5, "#07111f");
  px(x + 12, y + 12, 10, 4, "#7f1d32");
  px(x + 2, y + 17, 28, 18, "#3ba7ff");
  px(x - 5, y + 19, 8, 16, "#ffd45a");
  px(x + 29, y + 19, 8, 16, "#ffd45a");
  px(x + (facing > 0 ? 33 : -9), y + 31, 5, 5, "#fff1a8");
  px(x + 7, y + 35, 7, 11 + (walk ? 2 : 0), "#48c96f");
  px(x + 19, y + 35, 7, 11 + (walk ? 0 : 2), "#48c96f");
  px(x + 5, y + 46 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 17, y + 46 + (walk ? 0 : 2), 11, 4, "#07111f");
}

function drawBaconCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const sway = Math.sin(frame * 0.25) * 1.5;
  px(x + 5, y - 8 + sway, 22, 8, "#8a5a32");
  px(x + 3, y - 2 + sway, 26, 8, "#c28b52");
  px(x + 7, y + 4, 20, 15, "#ffd1a8");
  px(x + 8, y + 7, 5, 5, "#07111f");
  px(x + 21, y + 7, 5, 5, "#07111f");
  px(x + 12, y + 15, 12, 3, "#7f1d32");
  px(x + 2, y + 20, 28, 17, "#2e9b58");
  px(x + 8, y + 23, 17, 4, "#dffeff");
  px(x + (facing > 0 ? 28 : -6), y + 22, 8, 14, "#ffd1a8");
  px(x + (facing > 0 ? 33 : -10), y + 30, 5, 5, "#c28b52");
  px(x + 7, y + 37, 7, 9 + (walk ? 2 : 0), "#168f8f");
  px(x + 19, y + 37, 7, 9 + (walk ? 0 : 2), "#168f8f");
  px(x + 5, y + 46 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 17, y + 46 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(x + 8, y - 11 + sway, 5, 6, "#5d351c");
  px(x + 19, y - 11 - sway, 5, 6, "#5d351c");
}

function drawCascadeurCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const flip = Math.sin(frame * 0.22);
  const lean = flip * 4;
  px(x + 7 + lean, y - 4, 18, 16, "#7efcff");
  px(x + 10 + lean, y + 1, 5, 5, "#07111f");
  px(x + 19 + lean, y + 1, 5, 5, "#07111f");
  px(x + 6, y + 13, 22, 6, "#ff4fd8");
  px(x + 4, y + 19, 26, 18, "#263849");
  px(x + 8, y + 23, 18, 4, "#7efcff");
  px(x + (facing > 0 ? 28 : -6) + lean * 0.4, y + 16, 8, 18, "#ffd45a");
  px(x + (facing > 0 ? 32 : -10) + lean * 0.4, y + 29, 5, 5, "#f8ffff");
  px(x + 7 - lean * 0.3, y + 37, 7, 10 + (walk ? 3 : 0), "#ff4fd8");
  px(x + 19 + lean * 0.3, y + 37, 7, 10 + (walk ? 0 : 3), "#7efcff");
  px(x + 4 - lean * 0.3, y + 47 + (walk ? 3 : 0), 12, 4, "#07111f");
  px(x + 17 + lean * 0.3, y + 47 + (walk ? 0 : 3), 12, 4, "#07111f");
  for (let i = 0; i < 4; i += 1) {
    px(x - 8 + i * 13, y - 12 + Math.sin(frame * 0.28 + i) * 6, 4, 4, i % 2 ? "#ff4fd8" : "#7efcff");
  }
  px(x + 31, y + 9, 10, 3, "#ffd45a");
  px(x - 10, y + 31, 10, 3, "#7df08a");
}

function drawVipCharacter(x, y, facing, color, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const shine = Math.sin(frame * 0.32) * 2;
  px(x + 7, y - 8 + shine, 18, 7, color.hat);
  px(x + 9, y - 14 + shine, 5, 8, "#ffd45a");
  px(x + 18, y - 14 - shine, 5, 8, "#ffd45a");
  px(x + 5, y, 22, 17, color.hat);
  px(x + 8, y + 5, 6, 5, color.eyes);
  px(x + 19, y + 5, 6, 5, color.eyes);
  px(x + 11, y + 13, 12, 3, "#ffd45a");
  px(x + 2, y + 18, 28, 19, color.shirt);
  px(x + 8, y + 21, 18, 5, "#f8f5e8");
  px(x + (facing > 0 ? 27 : -5), y + 18, 8, 16, "#ffd45a");
  px(x + (facing > 0 ? 32 : -9), y + 29, 5, 5, "#f8ffff");
  px(x + 7, y + 37, 7, 10 + (walk ? 2 : 0), shade(color.shirt, -48));
  px(x + 19, y + 37, 7, 10 + (walk ? 0 : 2), shade(color.shirt, -48));
  px(x + 5, y + 47 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 17, y + 47 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(x - 6, y + 5 - shine, 5, 5, "#ffd45a");
  px(x + 33, y + 8 + shine, 5, 5, "#f8f5e8");
}

function drawRobot(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const legA = walk ? 2 : 0;
  const legB = walk ? 0 : 2;
  px(x + 9, y - 5, 10, 5, "#c7f8ff");
  px(x + 13, y - 10, 3, 5, "#78e7ff");
  px(x + 4, y, 22, 18, "#78e7ff");
  px(x + 7, y + 4, 16, 7, "#dffbff");
  px(x + 9, y + 6, 4, 4, "#123a4a");
  px(x + 17, y + 6, 4, 4, "#123a4a");
  px(x + 2, y + 18, 26, 12, "#35a8c3");
  px(x + (facing > 0 ? 24 : -2), y + 20, 6, 8, "#c7f8ff");
  px(x + 7, y + 30, 6, 7 + legA, "#78e7ff");
  px(x + 17, y + 30, 6, 7 + legB, "#78e7ff");
  px(x + 5, y + 36 + legA, 10, 4, "#123a4a");
  px(x + 15, y + 36 + legB, 10, 4, "#123a4a");
  px(x + 12, y + 22, 6, 4, "#ffec6e");
}

function drawJokeCharacter(x, y, facing, frame = player.frame) {
  const wobble = Math.sin(frame * 0.6) * 3;
  const walk = Math.floor(frame) % 2;
  px(x + 5 + wobble, y - 5, 21, 8, "#ff4fd8");
  px(x + 8 + wobble, y - 13, 15, 8, "#fff36b");
  px(x + 2 + wobble, y + 3, 26, 24, "#f6f0d8");
  px(x + 6 + wobble, y + 8, 6, 6, "#0b1420");
  px(x + 18 + wobble, y + 8, 6, 6, "#0b1420");
  px(x + 11 + wobble, y + 18, 10, 4, "#ff4fd8");
  px(x + (facing > 0 ? 25 : -3) + wobble, y + 15, 6, 13, "#fff36b");
  px(x + 6 + wobble, y + 27, 7, 9 + (walk ? 2 : 0), "#5bff9a");
  px(x + 17 + wobble, y + 27, 7, 9 + (walk ? 0 : 2), "#5bff9a");
  px(x + 4 + wobble, y + 36 + (walk ? 2 : 0), 11, 4, "#101821");
  px(x + 15 + wobble, y + 36 + (walk ? 0 : 2), 11, 4, "#101821");
}

function drawNinja(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  px(x + 5, y, 20, 12, "#151923");
  px(x + 2, y + 9, 26, 20, "#151923");
  px(x + 8, y + 8, 14, 6, "#7efcff");
  px(x + 10, y + 11, 4, 3, "#07111f");
  px(x + 18, y + 11, 4, 3, "#07111f");
  px(x + (facing > 0 ? 24 : -4), y + 14, 10, 6, "#ff4fd8");
  px(x + 7, y + 29, 7, 8 + (walk ? 3 : 0), "#3a4655");
  px(x + 18, y + 29, 7, 8 + (walk ? 0 : 3), "#3a4655");
  px(x + 5, y + 37 + (walk ? 3 : 0), 10, 4, "#07111f");
  px(x + 16, y + 37 + (walk ? 0 : 3), 10, 4, "#07111f");
}

function drawCrystalCharacter(x, y, facing, frame = player.frame) {
  const shine = Math.floor(frame * 2) % 2 === 0;
  const walk = Math.floor(frame) % 2;
  px(x + 10, y - 10, 10, 10, "#7efcff");
  px(x + 6, y - 2, 18, 10, "#dffbff");
  px(x + 2, y + 8, 26, 18, "#9b52d9");
  px(x + 7, y + 12, 6, 5, "#f8f5e8");
  px(x + 18, y + 12, 6, 5, "#f8f5e8");
  px(x + (facing > 0 ? 24 : -3), y + 20, 7, 7, "#7efcff");
  px(x + 6, y + 26, 7, 9 + (walk ? 2 : 0), "#7efcff");
  px(x + 17, y + 26, 7, 9 + (walk ? 0 : 2), "#7efcff");
  px(x + 5, y + 35 + (walk ? 2 : 0), 10, 4, "#162946");
  px(x + 15, y + 35 + (walk ? 0 : 2), 10, 4, "#162946");
  if (shine) px(x + 12, y + 13, 6, 12, "#f8ffff");
}

function drawGlitchCharacter(x, y, facing, frame = player.frame) {
  const jump = Math.floor(frame * 3) % 3;
  const ox = jump === 0 ? -2 : jump === 1 ? 3 : 0;
  drawCharacter(x + ox, y, facing, "#ff4fd8", "#78e7ff", "#07111f", frame);
  px(x - 4, y + 7, 11, 5, "#7efcff");
  px(x + 22, y + 18, 10, 5, "#ffd45a");
  px(x + 4, y + 31, 8, 5, "#07111f");
}

function drawFireCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const flame = Math.floor(frame * 3) % 2;
  px(x + 8, y - 11, 7, 12, "#ffd45a");
  px(x + 14, y - 15 + flame * 3, 8, 16, "#ff4c2e");
  px(x + 5, y, 20, 10, "#ffd45a");
  px(x + 2, y + 8, 26, 20, "#ff4c2e");
  px(x + 8, y + 13, 5, 5, "#07111f");
  px(x + 19, y + 13, 5, 5, "#07111f");
  px(x + (facing > 0 ? 24 : -3), y + 20, 7, 8, "#ffd45a");
  px(x + 6, y + 28, 7, 9 + (walk ? 2 : 0), "#ff8c32");
  px(x + 17, y + 28, 7, 9 + (walk ? 0 : 2), "#ff8c32");
  px(x + 5, y + 37 + (walk ? 2 : 0), 10, 4, "#07111f");
  px(x + 15, y + 37 + (walk ? 0 : 2), 10, 4, "#07111f");
}

function drawAlienCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  px(x + 7, y - 6, 18, 8, "#baffc8");
  px(x + 4, y, 24, 18, "#7df08a");
  px(x + 7, y + 6, 7, 8, "#07111f");
  px(x + 18, y + 6, 7, 8, "#07111f");
  px(x + 2, y + 18, 28, 13, "#2e9b58");
  px(x + (facing > 0 ? 27 : -5), y + 18, 6, 15, "#7df08a");
  px(x + 8, y + 31, 6, 7 + (walk ? 2 : 0), "#7df08a");
  px(x + 18, y + 31, 6, 7 + (walk ? 0 : 2), "#7df08a");
  px(x + 5, y + 38 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 15, y + 38 + (walk ? 0 : 2), 11, 4, "#07111f");
}

function drawMoonCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  px(x + 5, y - 4, 22, 22, "#f8f5e8");
  px(x + 16, y - 1, 13, 18, "#dbe7ec");
  px(x + 9, y + 6, 4, 4, "#162946");
  px(x + 19, y + 9, 4, 4, "#162946");
  px(x + 4, y + 20, 24, 13, "#9fb0bd");
  px(x + (facing > 0 ? 25 : -3), y + 24, 7, 8, "#f8f5e8");
  px(x + 8, y + 33, 6, 7 + (walk ? 2 : 0), "#dbe7ec");
  px(x + 18, y + 33, 6, 7 + (walk ? 0 : 2), "#dbe7ec");
  px(x + 5, y + 40 + (walk ? 2 : 0), 11, 4, "#162946");
  px(x + 15, y + 40 + (walk ? 0 : 2), 11, 4, "#162946");
}

function drawPixelCharacter(x, y, facing, frame = player.frame) {
  const shift = Math.floor(frame * 2) % 2;
  const walk = Math.floor(frame) % 2;
  px(x + 4, y, 8, 8, "#78e7ff");
  px(x + 12, y, 8, 8, "#ff4fd8");
  px(x + 20, y, 8, 8, "#ffd45a");
  px(x + 4, y + 8, 24, 18, shift ? "#78e7ff" : "#ff4fd8");
  px(x + 8, y + 13, 5, 5, "#07111f");
  px(x + 19, y + 13, 5, 5, "#07111f");
  px(x + (facing > 0 ? 24 : -3), y + 20, 8, 8, "#ffd45a");
  px(x + 6, y + 26, 8, 10 + (walk ? 2 : 0), "#78e7ff");
  px(x + 18, y + 26, 8, 10 + (walk ? 0 : 2), "#ff4fd8");
  px(x + 4, y + 36 + (walk ? 2 : 0), 12, 5, "#07111f");
  px(x + 16, y + 36 + (walk ? 0 : 2), 12, 5, "#07111f");
}

function drawKnightCharacter(x, y, facing, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  px(x + 5, y - 4, 22, 12, "#dbe7ec");
  px(x + 8, y + 4, 16, 6, "#07111f");
  px(x + 2, y + 10, 26, 21, "#9fb0bd");
  px(x + 8, y + 16, 5, 5, "#07111f");
  px(x + 19, y + 16, 5, 5, "#07111f");
  px(x + (facing > 0 ? 26 : -6), y + 17, 8, 22, "#dbe7ec");
  px(x + (facing > 0 ? 30 : -10), y + 10, 4, 38, "#ffd45a");
  px(x + 7, y + 31, 7, 9 + (walk ? 2 : 0), "#dbe7ec");
  px(x + 18, y + 31, 7, 9 + (walk ? 0 : 2), "#dbe7ec");
  px(x + 5, y + 40 + (walk ? 2 : 0), 11, 4, "#162946");
  px(x + 15, y + 40 + (walk ? 0 : 2), 11, 4, "#162946");
}

function drawYoutuberCharacter(x, y, facing, color, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  const micX = x + (facing > 0 ? 27 : -7);
  px(x + 6, y - 4, 18, 8, color.hat);
  px(x + 2, y + 4, 26, 20, color.shirt);
  px(x + 7, y + 9, 5, 5, color.eyes);
  px(x + 18, y + 9, 5, 5, color.eyes);
  px(x + 11, y + 18, 9, 4, "#f8f5e8");
  px(micX, y + 12, 8, 13, "#07111f");
  px(micX + 2, y + 9, 5, 5, "#f85f73");
  px(x + (facing > 0 ? 22 : -8), y + 24, 12, 10, "#1d2630");
  px(x + (facing > 0 ? 25 : -5), y + 27, 5, 4, "#f85f73");
  px(x + 6, y + 24, 7, 10 + (walk ? 2 : 0), color.hat);
  px(x + 17, y + 24, 7, 10 + (walk ? 0 : 2), color.hat);
  px(x + 4, y + 34 + (walk ? 2 : 0), 11, 4, "#101821");
  px(x + 15, y + 34 + (walk ? 0 : 2), 11, 4, "#101821");
  px(x + 8, y - 12, 14, 6, "#f85f73");
}

function drawMysteryCharacter(x, y, facing, frame = player.frame) {
  const flicker = Math.floor(frame * 5) % 2;
  const walk = Math.floor(frame) % 2;
  const knifeX = x + (facing > 0 ? 25 : -11);
  px(x + 5, y - 7, 22, 10, flicker ? "#f8f5e8" : "#c7d6df");
  px(x + 2, y + 1, 28, 26, "#101821");
  px(x + 6, y + 7, 6, 6, "#f85f73");
  px(x + 18, y + 7, 6, 6, "#f85f73");
  px(x + 10, y + 18, 4, 5, "#f8f5e8");
  px(x + 17, y + 18, 4, 5, "#f8f5e8");
  px(x + 8, y + 27, 7, 9 + (walk ? 2 : 0), "#2c3944");
  px(x + 17, y + 27, 7, 9 + (walk ? 0 : 2), "#2c3944");
  px(x + 5, y + 36 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 15, y + 36 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(knifeX, y + 14, 5, 14, "#5a2e1f");
  poly(
    [
      [knifeX + 2, y + 9],
      [knifeX + (facing > 0 ? 16 : -11), y + 1],
      [knifeX + (facing > 0 ? 12 : -7), y + 14],
      [knifeX + 2, y + 18],
    ],
    "#dbe7ec",
  );
  px(knifeX + (facing > 0 ? 7 : -6), y + 5, 5, 3, "#f8ffff");
  px(x - 5, y + 4, 6, 4, "#ff4fd8");
  px(x + 26, y + 24, 7, 4, "#7efcff");
}

function drawShieldAura(x, y, color, frame = player.frame) {
  const pulse = Math.sin(frame * 0.35 + totalTime * 3) * 3;
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(x + 15, y + 18, 28 + pulse, 38 + pulse, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x + 15, y + 18, 24 + pulse, 34 + pulse, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  px(x - 11, y - 4 + pulse, 7, 7, "#f8ffff");
  px(x + 35, y + 28 - pulse, 6, 6, "#dffeff");
}

function drawSpecial4DCharacter(x, y, facing, color, frame = player.frame) {
  const walk = Math.floor(frame) % 2;
  if (color.shieldCharges !== 0) drawShieldAura(x, y, color.modelAccent, frame);
  draw4DModel(
    {
      x: x + 15,
      y: y - 15 + Math.sin(frame * 0.2) * 2,
      size: 8,
      color: color.modelColor,
      accent: color.modelAccent,
      phase: color.shopNumber * 0.3,
    },
    0,
  );
  px(x + 5, y - 2, 22, 10, color.hat);
  px(x + 2, y + 7, 28, 20, color.shirt);
  px(x + 7, y + 12, 6, 6, color.eyes);
  px(x + 18, y + 12, 6, 6, color.eyes);
  px(x + 11, y + 21, 9, 4, "#f8f5e8");
  px(x + (facing > 0 ? 25 : -5), y + 16, 7, 16, color.modelAccent);
  px(x + 7, y + 27, 7, 9 + (walk ? 2 : 0), color.hat);
  px(x + 18, y + 27, 7, 9 + (walk ? 0 : 2), color.hat);
  px(x + 5, y + 36 + (walk ? 2 : 0), 11, 4, "#07111f");
  px(x + 16, y + 36 + (walk ? 0 : 2), 11, 4, "#07111f");
  px(x + 4, y + 4, 6, 4, color.modelAccent);
  px(x + 22, y + 5, 5, 4, "#f8ffff");
}

function drawPlayerSprite(x, y, color, facing, frame = player.frame) {
  draw3DShadow(x + 16, y + 47, 32, 11, 0.32);
  draw6DPlayerModel(x, y, color, facing, frame);
  px(x + 5, y + 7, 26, 31, "rgba(2, 4, 7, 0.32)");
  px(x + 9, y + 3, 18, 10, "rgba(2, 4, 7, 0.26)");
  if (color.type === "special4d") {
    drawSpecial4DCharacter(x, y, facing, color, frame);
    return;
  }
  if (color.type === "created") {
    drawCreatedCharacter(x, y, facing, color, frame);
    return;
  }
  if (color.type === "robot") {
    drawRobot(x, y, facing, frame);
    return;
  }
  if (color.type === "bear") {
    drawBearCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "chatgpt") {
    drawChatGptCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "youtube") {
    drawYouTubeCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "gamecharacter") {
    drawGameCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "noob") {
    drawNoobCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "bacon") {
    drawBaconCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "cascadeur") {
    drawCascadeurCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "vip") {
    drawVipCharacter(x, y, facing, color, frame);
    return;
  }
  if (color.type === "joke") {
    drawJokeCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "ninja") {
    drawNinja(x, y, facing, frame);
    return;
  }
  if (color.type === "crystal") {
    drawCrystalCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "glitch") {
    drawGlitchCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "fire") {
    drawFireCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "alien") {
    drawAlienCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "moon") {
    drawMoonCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "pixel") {
    drawPixelCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "knight") {
    drawKnightCharacter(x, y, facing, frame);
    return;
  }
  if (color.type === "youtuber") {
    drawYoutuberCharacter(x, y, facing, color, frame);
    return;
  }
  if (color.type === "mystery") {
    drawMysteryCharacter(x, y, facing, frame);
    return;
  }
  drawCharacter(x, y, facing, color.shirt, color.hat, color.eyes, frame);
}

function drawPlayer() {
  const x = player.x - camera.x;
  const y = player.y;
  const blink = performance.now() < invincibleUntil && Math.floor(totalTime * 18) % 2 === 0;
  if (blink) return;
  drawPlayerSprite(x, y, player, player.facing);
}

function drawTeam() {
  const blink = performance.now() < invincibleUntil && Math.floor(totalTime * 18) % 2 === 0;
  if (blink) return;
  for (const mate of team) {
    drawPlayerSprite(mate.x - camera.x, mate.y, mate, mate.facing, mate.frame);
  }
}

function drawParticles() {
  for (const particle of particles) {
    px(particle.x - camera.x, particle.y, 5, 5, particle.color);
  }
}

function drawDeathCopies() {
  for (const copy of deathCopies) {
    const flicker = copy.life < 28 && Math.floor(copy.life / 4) % 2 === 0;
    if (flicker) continue;
    drawPlayerSprite(copy.x - camera.x, copy.y, copy.color, copy.facing, copy.frame);
    px(copy.x - camera.x + 2, copy.y + 38, 25, 5, "rgba(255, 106, 131, 0.72)");
    px(copy.x - camera.x + 8, copy.y + 45, 13, 5, "rgba(255, 223, 103, 0.7)");
  }
}

function drawSecretDevice() {
  if (secretGame) return;
  if (performance.now() > deviceUntil && !secretGame?.active) return;

  const x = W / 2 - 180;
  const y = 146 + Math.sin(totalTime * 4) * 4;
  px(x - 8, y + 12, 376, 250, "rgba(7, 10, 13, 0.55)");
  px(x, y, 360, 236, "#111820");
  px(x + 8, y + 8, 344, 220, "#2c3944");
  px(x + 30, y + 24, 300, 88, "#07111f");

  if (secretGame) {
    drawSecretMiniGame(x + 30, y + 24);
  } else {
    px(x + 42, y + 38, 276, 50, "#78e7ff");
    px(x + 54, y + 48, 84, 12, "#123a4a");
    px(x + 54, y + 66, 184, 10, "#123a4a");
    ctx.textAlign = "center";
    ctx.font = "22px Courier New";
    ctx.fillStyle = "#f8f5e8";
    ctx.fillText("DEX KEYBOARD", x + 180, y + 58);
    ctx.font = "14px Courier New";
    ctx.fillText("TYPE 31718", x + 180, y + 80);
  }

  const keysRow = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
  const keysRow2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
  const keysRow3 = ["Z", "X", "C", "V", "B", "N", "M"];
  drawKeyboardRow(keysRow, x + 30, y + 122);
  drawKeyboardRow(keysRow2, x + 47, y + 154);
  drawKeyboardRow(keysRow3, x + 82, y + 186);
  px(x + 130, y + 214, 100, 12, "#78e7ff");
}

function drawSecretMiniGame(x, y) {
  px(x, y, 300, 88, "#07111f");
  px(x + 4, y + 4, 292, 80, "#10213a");

  ctx.textAlign = "left";
  ctx.font = "12px Courier New";
  ctx.fillStyle = "#f8f5e8";

  if (secretGame.phase === "dex") {
    px(x + 14, y + 12, 272, 44, "#78e7ff");
    px(x + 30, y + 24, 82, 12, "#123a4a");
    px(x + 30, y + 42, 184, 8, "#123a4a");
    ctx.textAlign = "center";
    ctx.font = "28px Courier New";
    ctx.fillStyle = "#07111f";
    ctx.fillText("DEX", x + 150, y + 42);
    ctx.font = "12px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText("BOOTING FUTURE FILE", x + 150, y + 72);
    return;
  }

  if (secretGame.phase === "apocalypseCutscene") {
    drawFutureApocalypseCutscene(x, y);
    return;
  }

  if (!secretGame.active) {
    ctx.fillText(`SECRET SCORE ${secretGame.score}`, x + 86, y + 44);
    return;
  }

  drawFutureApocalypseGame(x, y);
}

function drawFutureApocalypseCutscene(x, y) {
  const elapsed = performance.now() - secretGame.phaseStartedAt;
  px(x + 4, y + 4, 292, 80, "#31151e");
  px(x + 4, y + 58, 292, 26, "#17121a");
  for (let i = 0; i < 7; i += 1) {
    const bx = x + 20 + i * 40;
    const bh = 20 + (i % 3) * 12;
    px(bx, y + 58 - bh, 20, bh, "#293141");
    px(bx + 4, y + 62 - bh, 4, 4, "#ffb347");
  }
  px(x + 224, y + 16, 30, 30, "#ff4c2e");
  px(x + 234, y + 8, 12, 46, "#ffe066");
  drawRobot(x + 48, y + 38, 1, 0);
  drawPlayerSprite(x + 132 + Math.min(92, elapsed / 42), y + 38, teamColors[0], 1, totalTime * 8);
  ctx.textAlign = "center";
  ctx.font = "12px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(elapsed < 2800 ? "YEAR 2099: THE SKY BREAKS" : "DEX OPENS A SURVIVAL GAME", x + 150, y + 78);
}

function drawFutureApocalypseGame(x, y) {
  px(x + 4, y + 4, 292, 80, "#20131c");
  px(x + 4, y + 72, 292, 8, "#ff4c2e");
  for (let i = 0; i < 8; i += 1) {
    px(x + i * 42 + 8, y + 40 + (i % 2) * 9, 24, 32, "#293141");
    px(x + i * 42 + 14, y + 48 + (i % 2) * 9, 6, 5, "#ffd45a");
  }

  for (const hazard of secretGame.hazards) {
    px(x + hazard.x - 13, y + hazard.y, 26, 18, hazard.label === "DEX" ? "#78e7ff" : "#ff4c2e");
    ctx.textAlign = "center";
    ctx.font = "9px Courier New";
    ctx.fillStyle = "#07111f";
    ctx.fillText(hazard.label, x + hazard.x, y + hazard.y + 13);
  }

  px(x + secretGame.playerX - 18, y + 62, 36, 14, "#78e7ff");
  px(x + secretGame.playerX - 10, y + 54, 20, 10, "#ffd45a");
  ctx.textAlign = "left";
  ctx.font = "12px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(`SAVE ${secretGame.score}`, x + 10, y + 18);
  ctx.fillText(`${Math.max(0, Math.ceil(secretGame.timeLeft))}s`, x + 258, y + 18);
}

function drawZombie(x, y, frame) {
  const step = Math.floor(frame) % 2;
  px(x + 5, y, 22, 22, "#6bc76f");
  px(x + 8, y + 6, 5, 5, "#07111f");
  px(x + 19, y + 6, 5, 5, "#07111f");
  px(x + 11, y + 16, 10, 4, "#2e6f53");
  px(x + 2, y + 22, 28, 24, "#35513f");
  px(x - 7, y + 25, 9, 6, "#6bc76f");
  px(x + 30, y + 25, 9, 6, "#6bc76f");
  px(x + 7, y + 46, 7, 12 + (step ? 3 : 0), "#6bc76f");
  px(x + 19, y + 46, 7, 12 + (step ? 0 : 3), "#6bc76f");
}

function drawLevel31718VideoClip() {
  const elapsed = performance.now() - secretGame.phaseStartedAt;
  const shot = Math.min(3, Math.floor(elapsed / 1900));
  const scan = Math.sin(totalTime * 28) * 5;

  px(0, 0, W, H, "#07090d");
  px(0, 40, W, 460, shot === 0 ? "#180d16" : shot === 1 ? "#101821" : shot === 2 ? "#24141a" : "#07111f");
  px(0, 0, W, 44, "#020407");
  px(0, 496, W, 44, "#020407");

  if (shot === 0) {
    for (let i = 0; i < 9; i += 1) {
      const x = i * 116 - (elapsed / 28) % 116;
      const h = 120 + (i % 4) * 42;
      draw3DBox(x, 404 - h, 72, h, 14, "#293141");
      px(x + 16, 420 - h, 8, 8, "#ffb347");
      px(x + 44, 456 - h, 8, 8, "#ff4c2e");
    }
    px(0, 418, W, 18, "#ff4c2e");
    ctx.textAlign = "center";
    ctx.font = "38px Courier New";
    ctx.fillStyle = "#f8f5e8";
    ctx.fillText("LEVEL 31718", W / 2, 112);
    ctx.font = "22px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText("THE FUTURE APOCALYPSE BEGINS", W / 2, 148);
  } else if (shot === 1) {
    draw3DBox(610, 250, 76, 130, 14, "#293141");
    px(632 + scan, 278, 22, 44, "#78e7ff");
    px(620, 380, 54, 10, "#ff4c2e");
    drawPlayerSprite(212 + Math.min(180, (elapsed - 1900) / 7), 386, player, 1, totalTime * 8);
    ctx.textAlign = "center";
    ctx.font = "28px Courier New";
    ctx.fillStyle = "#f8f5e8";
    ctx.fillText("A SIGNAL OPENS THE LEVEL", W / 2, 118);
  } else if (shot === 2) {
    for (let i = 0; i < 5; i += 1) {
      drawZombie(72 + i * 78 + Math.sin(totalTime * 6 + i) * 8, 382 + (i % 2) * 8, totalTime * 8 + i);
    }
    drawPlayerSprite(650 + Math.sin(totalTime * 4) * 8, 386, player, -1, totalTime * 10);
    ctx.textAlign = "center";
    ctx.font = "30px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText("ZOMBIES FOUND YOUR SIGNAL", W / 2, 118);
  } else {
    drawPortal(480, 248, 96 + Math.sin(totalTime * 4) * 8, totalTime * 5);
    drawPlayerSprite(454, 338 + Math.sin(totalTime * 5) * 6, player, 1, totalTime * 10);
    ctx.textAlign = "center";
    ctx.font = "34px Courier New";
    ctx.fillStyle = "#f8f5e8";
    ctx.fillText("RUN AS LONG AS YOU CAN", W / 2, 118);
    ctx.font = "20px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText("THIS LEVEL NEVER ENDS", W / 2, 154);
  }

  for (let y = 52; y < 492; y += 8) px(0, y, W, 2, "rgba(0, 0, 0, 0.24)");
  ctx.textAlign = "left";
  ctx.font = "16px Courier New";
  ctx.fillStyle = "#7efcff";
  ctx.fillText("VIDEO CLIP // 31718", 26, 28);
  ctx.textAlign = "right";
  ctx.fillText(`${Math.max(1, Math.ceil((7600 - elapsed) / 1000))}s`, W - 26, 28);
}

function drawFutureApocalypseOverlay() {
  if (!secretGame) return;
  if (secretGame.kind === "bear") {
    drawBearGameOverlay();
    return;
  }

  px(0, 0, W, H, "rgba(4, 7, 12, 0.94)");
  px(0, 0, W, H, "#180d16");
  for (let i = 0; i < 10; i += 1) {
    const bx = i * 105 - ((secretGame.distance || 0) * 0.25) % 105;
    const bh = 96 + (i % 4) * 34;
    px(bx, 326 - bh, 68, bh, "#242937");
    px(bx + 12, 342 - bh, 8, 8, "#ffb347");
    px(bx + 42, 382 - bh, 8, 8, "#ff4c2e");
  }
  px(0, 430, W, 110, "#17121a");
  px(0, 430, W, 10, "#ff4c2e");

  if (secretGame.phase === "videoClip") {
    drawLevel31718VideoClip();
    return;
  }

  for (const obstacle of secretGame.obstacles) {
    px(obstacle.x, obstacle.y - obstacle.h, obstacle.w, obstacle.h, obstacle.hit ? "#4f1c24" : "#ff4c2e");
    px(obstacle.x + 7, obstacle.y - obstacle.h - 12, 12, 16, "#ffe066");
  }

  const zombieStart = secretGame.playerX - secretGame.zombieGap;
  drawZombie(zombieStart - 78, 386, totalTime * 8);
  drawZombie(zombieStart - 38, 392, totalTime * 8 + 1);
  drawZombie(zombieStart, 382, totalTime * 8 + 2);
  drawPlayerSprite(secretGame.playerX, secretGame.playerY, player, 1, totalTime * 10);

  ctx.textAlign = "left";
  ctx.font = "20px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("LEVEL 31718", 28, 38);
  ctx.fillText(`DISTANCE ${secretGame.score}`, 28, 66);
  ctx.fillText(`ENDLESS RUN`, 28, 94);
  ctx.fillText(`SURVIVE ${Math.floor((performance.now() - secretGame.runStartedAt) / 1000)}s`, 28, 122);
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("A/D or arrows: run    Space/W/Up: jump", 28, 512);

  px(670, 34, 220, 18, "#07111f");
  px(674, 38, Math.max(0, Math.min(212, secretGame.zombieGap)), 10, "#78e7ff");
  ctx.textAlign = "center";
  ctx.font = "16px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("ZOMBIE GAP", 780, 76);

  if (!secretGame.active) {
    px(0, 0, W, H, "rgba(7, 10, 13, 0.58)");
    ctx.font = "44px Courier New";
    ctx.fillStyle = secretGame.result.includes("ESCAPED") ? "#7efcff" : "#ff6a83";
    ctx.fillText(secretGame.result, W / 2, 248);
    ctx.font = "22px Courier New";
    ctx.fillStyle = "#f8f5e8";
    ctx.fillText("Type 51718 or click restart", W / 2, 292);
    draw51718RestartButton(314);
  }
}

function drawBearGameOverlay() {
  px(0, 0, W, H, "#153d70");
  px(0, 0, W, H, "rgba(126, 252, 255, 0.08)");
  px(0, 420, W, 120, "#245f38");
  px(0, 430, W, 12, "#7df08a");
  for (let i = 0; i < 14; i += 1) {
    const x = i * 86 - (secretGame.distance * 0.45) % 86;
    const trunk = i % 2 ? "#5d351c" : "#8a5a32";
    px(x + 25, 286, 14, 142, trunk);
    px(x, 250 + (i % 3) * 12, 64, 54, "#2e9b58");
    px(x + 10, 232 + (i % 2) * 8, 44, 42, "#48c96f");
  }
  for (let i = 0; i < 18; i += 1) {
    const grassX = i * 58 - (secretGame.distance * 0.9) % 58;
    px(grassX, 444, 20, 7, i % 3 ? "#7df08a" : "#51d4c5");
  }

  for (const honey of secretGame.honey) {
    px(honey.x - 10, honey.y - 10, 20, 18, "#ffd45a");
    px(honey.x - 6, honey.y - 6, 12, 10, "#fff1a8");
    px(honey.x - 4, honey.y + 8, 8, 5, "#c28b52");
  }
  for (const obstacle of secretGame.obstacles) {
    px(obstacle.x, obstacle.y - obstacle.h, obstacle.w, obstacle.h, obstacle.hit ? "#3a4655" : "#8a5a32");
    px(obstacle.x + 5, obstacle.y - obstacle.h + 5, obstacle.w - 10, 5, "#c28b52");
    px(obstacle.x + obstacle.w - 12, obstacle.y - 10, 8, 10, "#5d351c");
  }

  drawBearCharacter(secretGame.playerX, secretGame.playerY, 1, totalTime * 10);

  ctx.textAlign = "left";
  ctx.font = "22px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("WTH BEAR GAME", 28, 38);
  ctx.fillText(`HONEY SCORE ${secretGame.score}`, 28, 68);
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("Collect honey. Jump over logs.", 28, 98);
  ctx.fillText("A/D or arrows: run    Space/W/Up: jump", 28, 512);

  if (!secretGame.active) {
    px(0, 0, W, H, "rgba(7, 10, 13, 0.62)");
    ctx.textAlign = "center";
    ctx.font = "48px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText(secretGame.result, W / 2, 244);
    ctx.font = "22px Courier New";
    ctx.fillStyle = "#f8f5e8";
    ctx.fillText("Type 51718 or click restart", W / 2, 292);
    draw51718RestartButton(314);
  }
}

function drawGlitchScreen() {
  const remaining = glitchUntil - performance.now();
  if (remaining <= 0) return;

  px(0, 0, W, H, "rgba(4, 6, 10, 0.72)");
  for (let y = 0; y < H; y += 12) {
    const offset = Math.sin(totalTime * 18 + y * 0.07) * 18;
    const color = y % 36 === 0 ? "rgba(126, 252, 255, 0.28)" : "rgba(255, 79, 216, 0.18)";
    px(offset, y, W, 6, color);
  }
  for (let i = 0; i < 70; i += 1) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const w = 12 + Math.random() * 80;
    const h = 5 + Math.random() * 22;
    const color = i % 3 === 0 ? "#7efcff" : i % 3 === 1 ? "#ff4fd8" : "#ffd45a";
    px(x, y, w, h, color);
  }
  for (let y = 0; y < H; y += 4) {
    px(0, y, W, 2, "rgba(0, 0, 0, 0.38)");
  }

  ctx.textAlign = "center";
  ctx.font = "54px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("GLITCH CODE O/", W / 2 + Math.sin(totalTime * 30) * 5, H / 2 - 12);
  ctx.font = "22px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText(`${Math.ceil(remaining / 1000)} SECONDS`, W / 2, H / 2 + 34);
}

function drawFileLaunchScreen() {
  if (!fileLaunchAt) return;

  px(0, 0, W, H, "rgba(7, 10, 13, 0.78)");
  const x = W / 2 - 112;
  const y = H / 2 - 104;
  px(x, y, 224, 172, "#f8f5e8");
  px(x + 168, y, 56, 56, "#c7d6df");
  px(x + 178, y + 12, 34, 10, "#2c3944");
  px(x + 178, y + 30, 28, 8, "#2c3944");
  px(x + 22, y + 38, 118, 16, "#1d2630");
  px(x + 22, y + 70, 172, 14, "#78e7ff");
  px(x + 22, y + 96, 138, 14, "#ff4fd8");
  px(x + 22, y + 122, 156, 14, "#ffd45a");

  ctx.textAlign = "center";
  ctx.font = "34px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("OPENING FILE 8799", W / 2, y - 26);
  ctx.font = "20px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("LOADING PLACEHOLDER GAME...", W / 2, y + 220);
}

function startAymanClip() {
  aymanClip = {
    startedAt: performance.now(),
    until: performance.now() + AYMAN_CLIP_LENGTH,
  };
}

function drawAymanClip() {
  if (!aymanClip) return;
  const now = performance.now();
  if (now > aymanClip.until) {
    aymanClip = null;
    return;
  }

  const elapsed = now - aymanClip.startedAt;
  const remaining = Math.max(0, aymanClip.until - now);
  const chapter = Math.floor(elapsed / 15000) % 4;
  const drift = elapsed / 1000;

  px(0, 0, W, H, "#08111d");
  const palettes = [
    ["#162946", "#7efcff", "#ffd45a"],
    ["#24141a", "#ff4fd8", "#ff8c32"],
    ["#10231b", "#7df08a", "#dffeff"],
    ["#20143a", "#9b52d9", "#f8f5e8"],
  ];
  const [sky, glow, ground] = palettes[chapter];
  px(0, 0, W, H, sky);

  for (let i = 0; i < 28; i += 1) {
    const x = (i * 83 - drift * (18 + chapter * 5)) % (W + 90) - 45;
    const y = 78 + ((i * 47 + Math.sin(drift + i) * 24) % 270);
    draw3DBox(x, y, 34 + (i % 3) * 22, 10, 8, i % 2 ? glow : "#263849");
  }

  for (let i = 0; i < 9; i += 1) {
    const x = i * 128 - (drift * 35) % 128;
    const h = 58 + (i % 4) * 34;
    draw3DBox(x, 430 - h, 72, h, 14, chapter === 2 ? "#275053" : "#293141");
    px(x + 16, 448 - h, 8, 8, glow);
  }

  px(0, 424, W, 116, "#07111f");
  draw3DBox(0, 406, W, 30, 18, ground);
  drawPortal(760, 230, 70 + Math.sin(totalTime * 4) * 8, totalTime * 3);

  const heroX = 170 + (Math.sin(drift * 0.7) + 1) * 145;
  const heroY = 350 + Math.sin(drift * 2.1) * 16;
  drawPlayerSprite(heroX, heroY, teamColors[(chapter * 5) % teamColors.length], 1, totalTime * 10);
  drawPlayerSprite(heroX + 78, heroY - 30, teamColors[(chapter * 5 + 1) % teamColors.length], -1, totalTime * 9);

  for (let i = 0; i < 12; i += 1) {
    const angle = totalTime * 2 + i * 0.52;
    px(480 + Math.cos(angle) * (90 + chapter * 12), 262 + Math.sin(angle) * 44, 9, 9, i % 2 ? glow : ground);
  }

  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000).toString().padStart(2, "0");
  ctx.textAlign = "center";
  ctx.font = "44px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("AMAZING WORLD OF AYMAN", W / 2, 74);
  ctx.font = "22px Courier New";
  ctx.fillStyle = glow;
  ctx.fillText(`30 MIN CLIP  ${minutes}:${seconds}`, W / 2, 108);
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("Press R to return to the game", W / 2, 510);
}

function drawKeyboardRow(keysToDraw, x, y) {
  for (let i = 0; i < keysToDraw.length; i += 1) {
    px(x + i * 30, y, 24, 22, "#f8f5e8");
    px(x + i * 30 + 4, y + 4, 16, 14, "#1d2630");
    ctx.textAlign = "center";
    ctx.font = "12px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText(keysToDraw[i], x + i * 30 + 12, y + 16);
  }
}

function drawOverlay() {
  if (state === "playing" || state === "cutscene" || state === "select" || state === "shop" || state === "creator" || state === "fakeCrash") return;
  px(0, 0, W, H, "rgba(7, 10, 13, 0.62)");
  ctx.textAlign = "center";
  ctx.font = "56px Courier New";
  ctx.fillStyle = state === "won" ? "#7efcff" : "#ff6a83";
  ctx.fillText(state === "won" ? "YOU WIN!" : "GAME OVER", W / 2, H / 2 - 20);
  ctx.font = "24px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("Type 51718 or click the button", W / 2, H / 2 + 32);
  draw51718RestartButton(H / 2 + 58);
}

function restart51718Bounds(y) {
  return { x: W / 2 - 165, y, w: 330, h: 62 };
}

function draw51718RestartButton(y) {
  const b = restart51718Bounds(y);
  draw3DCard(b.x, b.y, b.w, b.h, "#2c3944");
  px(b.x + 14, b.y + 10, b.w - 28, 8, "#ffd45a");
  ctx.textAlign = "center";
  ctx.font = "28px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("51718 RESTART", W / 2, b.y + 42);
}

function drawFakeBrokenScreen(elapsed, progress) {
  const breakIn = Math.min(1, Math.max(0, (elapsed - 320) / 760));
  if (breakIn <= 0) return;

  const impactX = W * 0.63 + Math.sin(elapsed * 0.012) * 7;
  const impactY = H * 0.42 + Math.cos(elapsed * 0.01) * 5;
  const pulse = 0.75 + Math.sin(elapsed * 0.03) * 0.25;
  const rays = [
    [-2.92, 340],
    [-2.36, 300],
    [-1.74, 220],
    [-1.12, 275],
    [-0.58, 360],
    [-0.05, 310],
    [0.42, 375],
    [0.96, 286],
    [1.58, 260],
    [2.18, 330],
    [2.72, 285],
  ];

  ctx.save();
  ctx.globalAlpha = 0.34 * breakIn;
  const brokenGlow = ctx.createRadialGradient(impactX, impactY, 8, impactX, impactY, 430);
  brokenGlow.addColorStop(0, "#f8f5e8");
  brokenGlow.addColorStop(0.18, "#7efcff");
  brokenGlow.addColorStop(0.52, "#f85f73");
  brokenGlow.addColorStop(1, "rgba(2, 4, 7, 0)");
  ctx.fillStyle = brokenGlow;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const shards = [
    [[0, 44], [impactX - 70, impactY - 18], [118, 0]],
    [[W, 44], [impactX + 70, impactY - 30], [W - 84, 0]],
    [[W, H], [impactX + 115, impactY + 50], [W - 18, 312]],
    [[0, H], [impactX - 100, impactY + 64], [38, 306]],
    [[impactX - 28, impactY - 12], [impactX + 56, impactY - 86], [impactX + 118, impactY - 12], [impactX + 28, impactY + 44]],
    [[impactX - 120, impactY + 28], [impactX - 42, impactY - 60], [impactX - 8, impactY + 36], [impactX - 80, impactY + 110]],
  ];
  for (let i = 0; i < shards.length; i += 1) {
    ctx.save();
    ctx.globalAlpha = (0.08 + (i % 3) * 0.035) * breakIn;
    poly(shards[i], i % 2 ? "#dffeff" : "#f85f73");
    ctx.restore();
  }

  for (let i = 0; i < rays.length; i += 1) {
    const angle = rays[i][0] + Math.sin(elapsed * 0.002 + i) * 0.015;
    const length = rays[i][1] * breakIn;
    const endX = impactX + Math.cos(angle) * length;
    const endY = impactY + Math.sin(angle) * length;
    ctx.lineCap = "square";
    ctx.beginPath();
    ctx.moveTo(impactX, impactY);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = "rgba(2, 4, 7, 0.72)";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(impactX, impactY);
    ctx.lineTo(endX, endY);
    ctx.strokeStyle = "rgba(248, 245, 232, 0.92)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(impactX + 2, impactY + 2);
    ctx.lineTo(endX + 2, endY + 2);
    ctx.strokeStyle = i % 2 ? "rgba(126, 252, 255, 0.42)" : "rgba(248, 95, 115, 0.36)";
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let b = 0; b < 3; b += 1) {
      const branchAt = 0.32 + b * 0.18 + hashTexture(i, b, 12) * 0.08;
      const branchX = impactX + Math.cos(angle) * length * branchAt;
      const branchY = impactY + Math.sin(angle) * length * branchAt;
      const branchAngle = angle + (b % 2 ? -1 : 1) * (0.42 + hashTexture(b, i, 18) * 0.56);
      const branchLength = (46 + hashTexture(i, b, 22) * 92) * breakIn;
      ctx.beginPath();
      ctx.moveTo(branchX, branchY);
      ctx.lineTo(branchX + Math.cos(branchAngle) * branchLength, branchY + Math.sin(branchAngle) * branchLength);
      ctx.strokeStyle = "rgba(248, 245, 232, 0.66)";
      ctx.lineWidth = b === 0 ? 2 : 1;
      ctx.stroke();
    }
  }

  ctx.save();
  ctx.globalAlpha = breakIn;
  ctx.strokeStyle = "rgba(248, 245, 232, 0.86)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(impactX, impactY, 18 + pulse * 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(248, 95, 115, 0.72)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(impactX, impactY, 38 + pulse * 10, 0, Math.PI * 2);
  ctx.stroke();
  px(impactX - 16, impactY - 16, 32, 32, "rgba(248, 245, 232, 0.22)");
  px(impactX - 8, impactY - 8, 16, 16, "#f8f5e8");
  ctx.restore();

  for (let i = 0; i < 28; i += 1) {
    const chipX = impactX + (hashTexture(i, 5, 31) - 0.5) * 620 * breakIn;
    const chipY = impactY + (hashTexture(5, i, 31) - 0.5) * 420 * breakIn;
    const size = 4 + Math.floor(hashTexture(i, 7, 31) * 13);
    px(chipX, chipY, size, 2 + (i % 3), i % 2 ? "rgba(248, 245, 232, 0.7)" : "rgba(126, 252, 255, 0.52)");
  }

  px(0, 0, W, H, `rgba(248, 245, 232, ${0.04 * breakIn})`);
  ctx.textAlign = "center";
  ctx.font = "22px Courier New";
  ctx.fillStyle = breakIn > 0.7 && elapsed % 300 < 150 ? "#f85f73" : "#ffd45a";
  ctx.fillText("FAKE SCREEN BREAK SIMULATION", W / 2, 526);
  ctx.font = "13px Courier New";
  ctx.fillStyle = "#dffeff";
  ctx.fillText(`glass_layer.damage: ${Math.floor(Math.min(99, progress * 118))}%  real_display: SAFE`, W / 2, 508);
}

function drawMysteryCrash() {
  if (state !== "fakeCrash") return;
  const now = performance.now();
  const elapsed = now - mysteryCrashStart;
  const total = mysteryCrashRestartAt - mysteryCrashStart;
  const progress = Math.min(1, elapsed / total);
  const remaining = Math.max(0, Math.ceil((mysteryCrashRestartAt - now) / 1000));
  const jitter = Math.sin(elapsed * 0.04) * 8 + Math.sin(elapsed * 0.013) * 14;

  const background = ctx.createLinearGradient(0, 0, 0, H);
  background.addColorStop(0, "#05070d");
  background.addColorStop(0.45, "#0b1118");
  background.addColorStop(1, "#020407");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = 0.36;
  for (let i = 0; i < 46; i += 1) {
    const y = (i * 17 + elapsed * (0.12 + (i % 4) * 0.05)) % H;
    const x = Math.sin(elapsed * 0.018 + i) * 32 - 18;
    const color = i % 4 === 0 ? "#f85f73" : i % 4 === 1 ? "#7efcff" : i % 4 === 2 ? "#f8f5e8" : "#ff4fd8";
    px(x, y, W + 60, 2 + (i % 3), color);
  }
  ctx.restore();

  for (let y = 0; y < H; y += 4) {
    px(0, y, W, 1, y % 12 === 0 ? "rgba(248, 245, 232, 0.08)" : "rgba(2, 4, 7, 0.26)");
  }

  for (let i = 0; i < 52; i += 1) {
    const seed = elapsed * 0.019;
    const x = Math.floor(hashTexture(i, 8, seed) * W);
    const y = Math.floor(hashTexture(8, i, seed) * H);
    const blockW = 22 + Math.floor(hashTexture(i, 2, seed) * 106);
    const blockH = 6 + Math.floor(hashTexture(3, i, seed) * 31);
    const color = i % 5 === 0 ? "#f85f73" : i % 5 === 1 ? "#7efcff" : i % 5 === 2 ? "#f8f5e8" : i % 5 === 3 ? "#ff4fd8" : "#101821";
    ctx.save();
    ctx.globalAlpha = 0.18 + (i % 4) * 0.08;
    px(x, y, blockW, blockH, color);
    ctx.restore();
  }

  for (let i = 0; i < 9; i += 1) {
    const x = -40 + i * 132 + Math.sin(elapsed * 0.012 + i) * 30;
    px(x, 0, 42, H, i % 2 ? "rgba(126, 252, 255, 0.035)" : "rgba(248, 95, 115, 0.035)");
  }

  px(0, 0, W, 44, "#15050a");
  px(0, 39, W, 5, elapsed % 240 < 120 ? "#f85f73" : "#ffd45a");
  ctx.textAlign = "left";
  ctx.font = "20px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("PIXEL DASH RUNTIME ERROR", 24 + jitter * 0.14, 29);
  ctx.textAlign = "right";
  ctx.fillStyle = "#f85f73";
  ctx.fillText("RECOVERY MODE", W - 24 + jitter * 0.08, 29);

  const panelX = 92 + Math.sin(elapsed * 0.03) * 3;
  const panelY = 74;
  const panelW = 776;
  const panelH = 372;
  px(panelX + 12, panelY + 14, panelW, panelH, "rgba(0, 0, 0, 0.46)");
  px(panelX, panelY, panelW, panelH, "#0b1118");
  px(panelX, panelY, panelW, 9, "#f85f73");
  px(panelX, panelY + panelH - 9, panelW, 9, "#07111f");
  px(panelX + 16, panelY + 28, 236, 292, "#05070d");
  px(panelX + 272, panelY + 28, 482, 292, "#05070d");

  ctx.save();
  ctx.globalAlpha = 0.7;
  drawPlayerSprite(panelX + 112 + Math.sin(totalTime * 32) * 9, panelY + 118, teamColors[selectedPlayerIndex], 1, totalTime * 18);
  drawPlayerSprite(panelX + 88 + jitter, panelY + 118, teamColors[selectedPlayerIndex], 1, totalTime * 20);
  ctx.restore();
  px(panelX + 54, panelY + 230, 154, 6, "#f85f73");
  px(panelX + 72, panelY + 247, 118, 4, "#7efcff");

  ctx.textAlign = "center";
  ctx.font = "64px Courier New";
  ctx.fillStyle = elapsed % 260 < 130 ? "#f85f73" : "#f8f5e8";
  ctx.fillText("???", panelX + 134 + jitter * 0.18, panelY + 78);
  ctx.font = "15px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("mystery player selected", panelX + 134, panelY + 284);

  ctx.textAlign = "left";
  ctx.font = "22px Courier New";
  ctx.fillStyle = "#f85f73";
  ctx.fillText("FATAL CANVAS EXCEPTION", panelX + 294, panelY + 62);
  ctx.font = "15px Courier New";
  ctx.fillStyle = "#dffeff";
  const logs = [
    "ERR_MYSTERY_PLAYER_???",
    "sprite.weapon: detected",
    "scene.memory: corrupted by glitch",
    "portal.safeMode: enabled",
    "input.lock: released",
    "autoRecovery.restart: queued",
    `reboot.timer: ${remaining}s`,
    `checksum: 0x${Math.floor(hashTexture(13, 7, elapsed * 0.02) * 0xffffff).toString(16).padStart(6, "0").toUpperCase()}`,
  ];
  for (let i = 0; i < logs.length; i += 1) {
    const lineY = panelY + 100 + i * 24;
    ctx.fillStyle = i < 2 ? "#ffd45a" : i % 2 ? "#9fb0bd" : "#dffeff";
    ctx.fillText(`> ${logs[i]}`, panelX + 294 + (i % 3 === 0 ? jitter * 0.08 : 0), lineY);
  }

  const barX = panelX + 294;
  const barY = panelY + 316;
  const barW = 430;
  px(barX, barY, barW, 28, "#151923");
  px(barX + 4, barY + 4, Math.max(8, (barW - 8) * progress), 20, progress > 0.72 ? "#7efcff" : "#f85f73");
  drawPixelSpeckles(barX + 6, barY + 7, barW - 12, 14, ["rgba(248, 245, 232, 0.32)", "rgba(2, 4, 7, 0.22)"], elapsed * 0.02, 18, 0.62);
  ctx.font = "14px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(`AUTO-RESTART ${Math.floor(progress * 100)}%`, barX + 12, barY + 19);

  ctx.textAlign = "center";
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("This is a fake in-game crash. The real page is safe.", W / 2, 488);
  drawFakeBrokenScreen(elapsed, progress);
}

function drawArea51AlienPicture(progress) {
  const panelX = W / 2 - 178;
  const panelY = 122;
  const scan = Math.sin(totalTime * 7) * 6;

  px(0, 0, W, H, "rgba(5, 20, 32, 0.28)");
  for (let i = 0; i < 22; i += 1) {
    const x = ((i * 61 + totalTime * 18) % (W + 80)) - 40;
    const y = 44 + (i * 37) % 380;
    px(x, y, 20 + (i % 4) * 10, 4, i % 2 ? "rgba(126, 252, 255, 0.14)" : "rgba(125, 240, 138, 0.12)");
  }

  draw3DCard(panelX, panelY, 356, 286, "#18394a");
  px(panelX + 18, panelY + 18, 320, 236, "#dffeff");
  px(panelX + 30, panelY + 30, 296, 212, "#baffc8");
  drawPixelSpeckles(panelX + 34, panelY + 34, 288, 204, ["rgba(126, 252, 255, 0.22)", "rgba(125, 240, 138, 0.18)", "rgba(255, 212, 90, 0.14)"], 51 + Math.floor(totalTime * 2), 18, 0.58);

  ctx.save();
  ctx.globalAlpha = 0.18;
  px(panelX + 48, panelY + 68 + scan, 260, 4, "#7efcff");
  px(panelX + 62, panelY + 192 - scan, 232, 3, "#7df08a");
  ctx.restore();

  const alienX = W / 2;
  const alienY = panelY + 120 + Math.sin(totalTime * 3) * 3;
  px(alienX - 58, alienY - 78, 116, 122, "rgba(72, 201, 111, 0.22)");
  px(alienX - 42, alienY - 70, 84, 14, "#7df08a");
  px(alienX - 58, alienY - 56, 116, 70, "#7df08a");
  px(alienX - 44, alienY + 14, 88, 34, "#48c96f");
  px(alienX - 28, alienY - 44, 18, 24, "#f8ffff");
  px(alienX + 10, alienY - 44, 18, 24, "#f8ffff");
  px(alienX - 24, alienY - 38, 10, 14, "#162946");
  px(alienX + 14, alienY - 38, 10, 14, "#162946");
  px(alienX - 8, alienY - 12, 16, 5, "#25633c");
  px(alienX - 68, alienY - 34, 10, 42, "#48c96f");
  px(alienX + 58, alienY - 34, 10, 42, "#48c96f");
  px(alienX - 34, alienY + 48, 18, 28, "#2e9b58");
  px(alienX + 16, alienY + 48, 18, 28, "#2e9b58");
  px(alienX - 40, alienY + 72, 28, 8, "#25633c");
  px(alienX + 12, alienY + 72, 28, 8, "#25633c");
  px(alienX - 14, alienY - 90, 8, 22, "#7df08a");
  px(alienX + 6, alienY - 90, 8, 22, "#7df08a");
  px(alienX - 20, alienY - 98, 20, 12, "#ffd45a");
  px(alienX, alienY - 98, 20, 12, "#7efcff");
  px(alienX - 52, alienY - 62, 20, 6, "#baffc8");
  px(alienX + 32, alienY - 62, 20, 6, "#baffc8");

  ctx.textAlign = "center";
  ctx.font = "15px Courier New";
  ctx.fillStyle = "#162946";
  ctx.fillText("AREA 51 // FRIENDLY PIXEL ALIEN", W / 2, panelY + 276);
}

function drawLevelPopup() {
  const remaining = levelPopup.until - performance.now();
  if (remaining <= 0) return;

  const isSecret = levelPopup.level === 31718;
  const isArea51 = levelPopup.level === 51;
  if (isArea51) {
    const progress = 1 - remaining / 4200;
    drawArea51AlienPicture(progress);
  }
  const pulse = Math.sin(totalTime * 12) * 6;
  const y = isSecret ? 196 : isArea51 ? 72 : 112;
  const width = isSecret ? 520 : isArea51 ? 390 : 300;
  const color = isSecret ? "#ff4c2e" : isArea51 ? "#7df08a" : "#78e7ff";
  const title = isSecret ? "LEVEL 31718" : `AREA ${levelPopup.level}`;

  px(W / 2 - width / 2 - 10, y - 50, width + 20, 118, "rgba(7, 10, 13, 0.72)");
  draw3DCard(W / 2 - width / 2, y - 42, width, 92, "#1d2630");
  px(W / 2 - width / 2 + 14, y - 31, width - 28, 8, color);

  ctx.textAlign = "center";
  ctx.font = isSecret ? "56px Courier New" : "42px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(title, W / 2 + pulse, y + 4);

  ctx.font = "18px Courier New";
  ctx.fillStyle = isSecret ? "#ffd45a" : isArea51 ? "#baffc8" : "#dffeff";
  ctx.fillText(isSecret ? "ENDLESS FUTURE APOCALYPSE" : isArea51 ? "ALIEN PICTURE FOUND" : "BIGGER AREA", W / 2, y + 36);
}

function drawBeginningScreen() {
  const remaining = beginningUntil - performance.now();
  if (remaining <= 0) return;

  px(0, 0, W, H, "rgba(7, 10, 13, 0.82)");
  draw4DWorldGrid();
  for (let i = 0; i < 28; i += 1) {
    const x = ((i * 79 + totalTime * 28) % (W + 100)) - 50;
    const y = 54 + (i * 43) % 360;
    px(x, y, 8 + (i % 4) * 7, 8, i % 2 ? "#7efcff" : "#ffd45a");
  }

  draw3DCard(116, 92, 728, 356, "#1d2630");
  px(144, 124, 672, 268, "#fff7d6");
  px(160, 146, 632, 8, "#7efcff");
  px(160, 374, 632, 8, "#ff4fd8");

  ctx.textAlign = "center";
  ctx.font = "34px Courier New";
  ctx.fillStyle = "#07111f";
  ctx.fillText("WHERE THIS ALL BEGAN", W / 2, 188);
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#7f1d32";
  ctx.fillText("CODE 42326 ACTIVATED", W / 2, 220);
  ctx.fillStyle = "#162946";
  ctx.fillText("The first version was simple:", W / 2, 246);

  ctx.font = "24px Courier New";
  ctx.fillStyle = "#07111f";
  ctx.fillText("Blue player. Blue turns red.", W / 2, 282);
  ctx.fillText("A barrier. Some pits. No details yet.", W / 2, 316);

  px(174, 352, 150, 18, "#2e6f53");
  px(390, 352, 156, 18, "#2e6f53");
  px(626, 352, 152, 18, "#2e6f53");
  px(328, 352, 58, 46, "#07111f");
  px(550, 352, 72, 46, "#07111f");
  drawPlayerSprite(222, 316 + Math.sin(totalTime * 5) * 3, teamColors[0], 1, totalTime * 8);
  drawPlayerSprite(454, 316 + Math.sin(totalTime * 5 + 1) * 3, teamColors[0], 1, totalTime * 8);
  px(492, 294, 8, 58, "#f85f73");
  drawPlayerSprite(672, 316 + Math.sin(totalTime * 5 + 2) * 3, teamColors[1], -1, totalTime * 8);
  ctx.font = "13px Courier New";
  ctx.fillStyle = "#7f1d32";
  ctx.fillText("Blue -> Red", 562, 332);
  ctx.fillText("BARRIER", 492, 286);
  ctx.fillText("PITS", 438, 392);

  ctx.font = "18px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText(`CODE 42326  //  ${Math.ceil(remaining / 1000)}s`, W / 2, 488);
}

function drawFirstVersionGame() {
  if (!firstVersionGame?.active) return;
  const game = firstVersionGame;
  px(0, 0, W, H, "#86c9ff");
  px(0, 394, W, 146, "#8fd16a");
  px(0, 420, W, 120, "#2e6f53");

  const platformsFirst = [
    { x: 120, y: 360, w: 180, h: 24 },
    { x: 388, y: 360, w: 160, h: 24 },
    { x: 642, y: 360, w: 190, h: 24 },
  ];
  for (const platform of platformsFirst) {
    px(platform.x, platform.y, platform.w, platform.h, "#2e6f53");
    px(platform.x, platform.y - 6, platform.w, 6, "#7df08a");
  }
  px(304, 360, 82, 80, "#07111f");
  px(552, 360, 88, 80, "#07111f");
  px(466, 304, 18, 56, "#f85f73");
  px(462, 300, 26, 8, "#ffd45a");

  const previewBlue = { name: "First Blue", shirt: "#3ba7ff", hat: "#ffd45a", eyes: "#07111f", type: "hero" };
  const previewRed = { name: "First Red", shirt: "#d93a4a", hat: "#ff7a86", eyes: "#ffe6ec", type: "hero" };
  const color = game.x > 650 ? previewRed : previewBlue;
  drawPlayerSprite(game.x, game.y, color, game.vx < -0.2 ? -1 : 1, totalTime * 10);
  drawPlayerSprite(690, 326 + Math.sin(totalTime * 4) * 3, previewRed, -1, totalTime * 8);

  ctx.textAlign = "center";
  ctx.font = "34px Courier New";
  ctx.fillStyle = "#07111f";
  ctx.fillText("PLAY THE FIRST VERSION", W / 2, 62);
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#7f1d32";
  ctx.fillText(game.message, W / 2, 94);
  ctx.fillStyle = "#07111f";
  ctx.fillText("Move with arrows/A-D. Jump with Space. Press R or Backspace to exit.", W / 2, 506);
  ctx.font = "14px Courier New";
  ctx.fillText("Blue player, blue turns red, barrier, pits, no details.", W / 2, 528);
}

function drawSelectScreen() {
  if (state !== "select") return;
  const visibleIndices = currentSelectIndices();
  const pageCount = selectPageCount(visibleIndices.length);
  selectPage = Math.max(0, Math.min(selectPage, pageCount - 1));
  const start = selectPage * SELECT_PER_PAGE;
  const pageIndices = visibleIndices.slice(start, start + SELECT_PER_PAGE);

  px(0, 0, W, H, "rgba(7, 10, 13, 0.7)");
  draw4DWorldGrid();
  ctx.textAlign = "center";
  ctx.font = "36px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("CHOOSE YOUR PLAYER", W / 2, 64);

  ctx.font = "18px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText(`${visibleIndices.length} ${selectVipOnly ? "VIP players" : "players"} - Page ${selectPage + 1} / ${pageCount}`, W / 2, 96);
  ctx.font = "14px Courier New";
  ctx.fillStyle = "#7efcff";
  ctx.fillText(selectVipOnly ? "VIP MODE: pretend dollar-bill characters only. Press VIP again for all players." : "Use NEXT PLAYERS to see everyone. VIPs cost pretend dollar bills.", W / 2, 116);

  for (let localIndex = 0; localIndex < pageIndices.length; localIndex += 1) {
    const i = pageIndices[localIndex];
    const color = teamColors[i];
    const { x, y } = getSelectSlot(localIndex);
    draw3DCard(x - SELECT_CARD_W / 2, y - SELECT_CARD_TOP, SELECT_CARD_W, SELECT_CARD_H, "#1d2630");
    px(x - SELECT_CARD_W / 2 + 2, y - SELECT_CARD_TOP - 1, SELECT_CARD_W - 4, 5, color.shirt);
    px(x - SELECT_CARD_W / 2, y + 28, SELECT_CARD_W, 4, "#090d12");
    drawPlayerSprite(x - 14, y - 12 + Math.sin(totalTime * 5 + i) * 2, color, 1, totalTime * 8 + i);
    if (color.type === "vip") {
      const owned = ownsVip(i);
      px(x - 29, y - 18, 58, 4, "#ffd45a");
      drawDollarBillIcon(x - 20, y - 16, 40, 16);
      ctx.font = "8px Courier New";
      ctx.fillStyle = "#ffd45a";
      ctx.fillText("VIP", x, y - 19);
      ctx.fillStyle = owned ? "#7df08a" : "#f8f5e8";
      ctx.fillText(owned ? "OWNED" : color.vipPrice, x, y + 2);
    } else if (color.specialLine) {
      px(x - 29, y - 18, 58, 4, "#51d4c5");
      ctx.font = "8px Courier New";
      ctx.fillStyle = "#51d4c5";
      ctx.fillText("SPECIAL", x, y - 7);
    } else if (color.bonus) {
      px(x - 22, y - 16, 44, 10, "#ffd45a");
      ctx.font = "9px Courier New";
      ctx.fillStyle = "#07111f";
      ctx.fillText("BONUS", x, y - 9);
    } else if (color.youtuber) {
      px(x - 29, y - 18, 58, 4, "#f85f73");
      ctx.font = "8px Courier New";
      ctx.fillStyle = "#f85f73";
      ctx.fillText("YOUTUBER", x, y - 7);
    } else if (color.mystery) {
      px(x - 25, y - 18, 50, 4, "#f85f73");
      ctx.font = "9px Courier New";
      ctx.fillStyle = "#f85f73";
      ctx.fillText("CRASH", x, y - 7);
    } else if (color.created) {
      px(x - 27, y - 18, 54, 4, "#7df08a");
      ctx.font = "8px Courier New";
      ctx.fillStyle = "#7df08a";
      ctx.fillText("CREATED", x, y - 7);
    }
    const keyLabel = localIndex < 9 ? localIndex + 1 : localIndex === 9 ? 0 : "";
    drawCenteredFitText(`${keyLabel ? `${keyLabel}. ` : ""}${color.name}`, x, y + 43, SELECT_CARD_W - 4, 10, "#f8f5e8", 7);
  }
  drawSelectPageButton("prev", "PREV PLAYERS", "#7efcff");
  drawSelectPageButton("next", "NEXT PLAYERS", "#ff4fd8");
  if (selectNotice && performance.now() < selectNoticeUntil) {
    px(W / 2 - 300, 368, 600, 28, "rgba(7, 10, 13, 0.84)");
    drawCenteredFitText(selectNotice, W / 2, 388, 570, 18, "#ffd45a", 11);
  }
  drawCodePaper();
}

function drawCodePaper() {
  const x = 18;
  const y = 402;
  const w = 924;
  const h = 124;
  px(x + 10, y + 12, w, h, "rgba(7, 10, 13, 0.58)");
  px(x, y, w, h, "#f8f5e8");
  poly(
    [
      [x + w - 38, y],
      [x + w, y],
      [x + w, y + 38],
    ],
    "#c7d6df",
  );
  px(x + 12, y + 13, 8, 8, "#ff4c2e");
  px(x + 28, y + 13, 8, 8, "#7efcff");
  px(x + 14, y + 34, w - 28, h - 44, "#fff7d6");

  ctx.textAlign = "left";
  ctx.font = "20px Courier New";
  ctx.fillStyle = "#07111f";
  ctx.fillText("SECRET CODES", x + 48, y + 26);
  ctx.font = "13px Courier New";
  const lines = [
    ["67", "DEX keyboard"],
    ["31718", "endless zombie level"],
    ["51718", "restart after losing"],
    ["O/", "glitch screen"],
    ["BEARMANIA", "become bear"],
    ["42326", "where it began"],
    ["WTH", "bear game"],
    ["8799", "file game"],
    ["GIAM", "piano game"],
    ["3456", "car game"],
  ];
  for (let i = 0; i < lines.length; i += 1) {
    const col = i < 5 ? 0 : 1;
    const row = i % 5;
    const codeX = x + 24 + col * 462;
    const descX = x + 176 + col * 462;
    const rowY = y + 48 + row * 14;
    ctx.fillStyle = "#7f1d32";
    ctx.fillText(lines[i][0], codeX, rowY);
    ctx.fillStyle = "#07111f";
    ctx.fillText(`= ${lines[i][1]}`, descX, rowY);
  }
}

function currentSelectIndices() {
  const indices = [];
  for (let i = 0; i < teamColors.length; i += 1) {
    if (!selectVipOnly || teamColors[i].type === "vip") indices.push(i);
  }
  return indices;
}

function selectPageCount(count = currentSelectIndices().length) {
  return Math.max(1, Math.ceil(count / SELECT_PER_PAGE));
}

function selectPageButtonBounds(kind) {
  if (kind === "prev") return { x: 232, y: 350, w: 210, h: 42 };
  return { x: 518, y: 350, w: 210, h: 42 };
}

function drawSelectPageButton(kind, label, color) {
  const b = selectPageButtonBounds(kind);
  draw3DCard(b.x, b.y, b.w, b.h, "#2c3944");
  px(b.x + 10, b.y + 8, b.w - 20, 6, color);
  ctx.textAlign = "center";
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(label, b.x + b.w / 2, b.y + 29);
}

function shopPageCount() {
  return Math.ceil(specialCharacters.length / SHOP_PER_PAGE);
}

function getShopSlot(localIndex) {
  return {
    x: 105 + (localIndex % SHOP_COLUMNS) * 150,
    y: 142 + Math.floor(localIndex / SHOP_COLUMNS) * 74,
  };
}

function shopButtonBounds(kind) {
  if (kind === "prev") return { x: 210, y: 470, w: 150, h: 46 };
  if (kind === "next") return { x: 600, y: 470, w: 150, h: 46 };
  return { x: 405, y: 470, w: 150, h: 46 };
}

function pointInBounds(x, y, bounds) {
  return x >= bounds.x && x <= bounds.x + bounds.w && y >= bounds.y && y <= bounds.y + bounds.h;
}

function drawShopCanvasButton(kind, label, color) {
  const b = shopButtonBounds(kind);
  draw3DCard(b.x, b.y, b.w, b.h, "#2c3944");
  px(b.x + 10, b.y + 8, b.w - 20, 6, color);
  ctx.textAlign = "center";
  ctx.font = "20px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(label, b.x + b.w / 2, b.y + 32);
}

function drawShopScreen() {
  if (state !== "shop") return;
  const pageCount = shopPageCount();
  const start = shopPage * SHOP_PER_PAGE;
  const end = Math.min(specialCharacters.length, start + SHOP_PER_PAGE);

  px(0, 0, W, H, "rgba(3, 5, 9, 0.88)");
  draw4DWorldGrid();
  draw4DModel({ x: 76, y: 72, size: 18, color: "#7efcff", accent: "#ff4fd8", phase: 7.4 }, 0);
  draw4DModel({ x: 884, y: 72, size: 18, color: "#ffd45a", accent: "#51d4c5", phase: 8.1 }, 0);
  draw5DModel({ x: 178, y: 70, size: 14, color: "#f8f5e8", accent: "#7efcff", core: "#ff4fd8", phase: 9.1 }, 0);
  draw5DModel({ x: 782, y: 70, size: 14, color: "#ffd45a", accent: "#51d4c5", core: "#9b52d9", phase: 10.4 }, 0);

  ctx.textAlign = "center";
  ctx.font = "34px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("SPECIAL CHARACTER SHOP", W / 2, 48);
  ctx.font = "16px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText(`120 unique shield characters with 4D models - Page ${shopPage + 1} / ${pageCount}`, W / 2, 76);
  ctx.fillStyle = "#7efcff";
  ctx.fillText(`TOTAL GEMS: ${totalGems}`, W / 2, 98);
  ctx.fillStyle = "#ffd45a";
  drawDollarBillIcon(W / 2 - 220, 104, 42, 20);
  ctx.fillText(`DOLLAR BILLS: ${totalBills}  // earn 1 every 1200 distance`, W / 2 + 26, 119);

  for (let i = start; i < end; i += 1) {
    const localIndex = i - start;
    const special = specialCharacters[i];
    const { x, y } = getShopSlot(localIndex);
    const equipped = selectedSpecialIndex === i;
    const owned = ownsSpecial(i);
    const canBuy = totalGems >= special.price;
    const cardColor = equipped ? "#20384b" : owned ? "#1d2630" : canBuy ? "#2c2534" : "#151923";
    draw3DCard(x - SHOP_CARD_W / 2, y - SHOP_CARD_TOP, SHOP_CARD_W, SHOP_CARD_H, cardColor);
    px(x - SHOP_CARD_W / 2 + 4, y - SHOP_CARD_TOP - 1, SHOP_CARD_W - 8, 5, special.modelAccent);
    px(x - SHOP_CARD_W / 2 + 6, y + 24, SHOP_CARD_W - 12, 4, special.modelColor);
    drawPlayerSprite(x - 50, y - 20 + Math.sin(totalTime * 5 + i) * 2, special, 1, totalTime * 8 + i);
    draw4DModel({ x: x + 44, y: y - 8, size: 8, color: special.modelColor, accent: special.modelAccent, phase: i * 0.25 }, 0);
    if (!owned) {
      px(x - SHOP_CARD_W / 2 + 6, y - SHOP_CARD_TOP + 8, SHOP_CARD_W - 12, SHOP_CARD_H - 14, canBuy ? "rgba(7, 17, 31, 0.28)" : "rgba(2, 4, 7, 0.58)");
      ctx.font = "15px Courier New";
      ctx.fillStyle = canBuy ? "#ffd45a" : "#9fb0bd";
      ctx.fillText("LOCK", x + 34, y - 2);
    }
    px(x + 18, y + 6, 40, 14, "rgba(126, 252, 255, 0.16)");
    ctx.font = "9px Courier New";
    ctx.fillStyle = "#7efcff";
    ctx.textAlign = "center";
    ctx.fillText("SHIELD", x + 38, y + 17);
    drawCenteredFitText(special.name, x, y + 39, SHOP_CARD_W - 8, 10, "#f8f5e8", 7);
    ctx.font = "9px Courier New";
    ctx.fillStyle = equipped ? "#ffd45a" : owned ? "#7efcff" : canBuy ? "#ffd45a" : "#f85f73";
    const label = equipped ? "EQUIPPED" : owned ? "OWNED" : `${special.price} GEMS`;
    ctx.fillText(label, x, y + 53);
  }

  if (shopNotice && performance.now() < shopNoticeUntil) {
    px(W / 2 - 290, 438, 580, 24, "rgba(7, 10, 13, 0.82)");
    drawCenteredFitText(shopNotice, W / 2, 456, 560, 16, "#ffd45a", 10);
  }

  drawShopCanvasButton("prev", "PREV", "#7efcff");
  drawShopCanvasButton("back", "BACK", "#ffd45a");
  drawShopCanvasButton("next", "NEXT", "#ff4fd8");
}

function creatorButtonBounds(kind) {
  if (kind === "save") return { x: 262, y: 466, w: 190, h: 48 };
  return { x: 508, y: 466, w: 190, h: 48 };
}

function creatorSwatchBounds(index) {
  return {
    x: 194 + (index % 6) * 96,
    y: 318 + Math.floor(index / 6) * 58,
    w: 68,
    h: 40,
  };
}

function creatorHatBounds(index) {
  return {
    x: 202 + index * 96,
    y: 404,
    w: 70,
    h: 38,
  };
}

function drawCreatorCanvasButton(kind, label, color) {
  const b = creatorButtonBounds(kind);
  draw3DCard(b.x, b.y, b.w, b.h, "#2c3944");
  px(b.x + 12, b.y + 9, b.w - 24, 7, color);
  ctx.textAlign = "center";
  ctx.font = "19px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(label, b.x + b.w / 2, b.y + 32);
}

function drawDollarBillIcon(x, y, w = 38, h = 18) {
  px(x, y, w, h, "#7df08a");
  px(x + 3, y + 3, w - 6, h - 6, "#d8ffd0");
  px(x + 7, y + 6, 6, 6, "#2e9b58");
  px(x + w - 13, y + 6, 6, 6, "#2e9b58");
  ctx.textAlign = "center";
  ctx.font = `${Math.max(9, Math.floor(h * 0.66))}px Courier New`;
  ctx.fillStyle = "#0e5f35";
  ctx.fillText("$", x + w / 2, y + h - 5);
}

function drawCreatorScreen() {
  if (state !== "creator") return;
  const palette = creatorPalettes[creatorPaletteIndex];
  const hatPick = creatorHatStyles[creatorHatIndex];
  const preview = { ...palette, name: cleanCreatorName(), type: "created", hatStyle: hatPick.style };

  px(0, 0, W, H, "rgba(3, 5, 9, 0.9)");
  draw4DWorldGrid();
  draw5DModel({ x: 116, y: 88, size: 15, color: "#7efcff", accent: "#ffd45a", core: "#ff4fd8", phase: 13 }, 0);
  draw5DModel({ x: 844, y: 92, size: 15, color: "#ff4fd8", accent: "#7efcff", core: "#ffd45a", phase: 18 }, 0);

  ctx.textAlign = "center";
  ctx.font = "38px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText("CREATE A PLAYER", W / 2, 62);
  ctx.font = "15px Courier New";
  ctx.fillStyle = "#7efcff";
  ctx.fillText("Type a name, pick a color and a hat, then press Enter to save", W / 2, 90);

  draw3DCard(300, 112, 360, 178, "#1d2630");
  px(318, 130, 324, 8, palette.shirt);
  px(336, 250, 288, 6, palette.hat);
  drawPlayerSprite(W / 2 - 16, 164 + Math.sin(totalTime * 5) * 3, preview, 1, totalTime * 8);
  drawCenteredFitText(cleanCreatorName(), W / 2, 270, 320, 22, "#f8f5e8", 12);
  drawCenteredFitText(`${palette.label} Style + ${hatPick.label}`, W / 2, 290, 320, 14, "#ffd45a", 10);
  px(330, 300, 300, 26, "#fff7d6");
  drawCenteredFitText(`${creatorName || "_"}${Math.floor(totalTime * 2) % 2 ? "_" : ""}`, W / 2, 319, 284, 16, "#07111f", 10);

  for (let i = 0; i < creatorPalettes.length; i += 1) {
    const swatch = creatorPalettes[i];
    const b = creatorSwatchBounds(i);
    const selected = i === creatorPaletteIndex;
    draw3DCard(b.x, b.y, b.w, b.h, selected ? "#20384b" : "#1d2630");
    px(b.x + 8, b.y + 8, 18, 18, swatch.shirt);
    px(b.x + 26, b.y + 8, 18, 18, swatch.hat);
    px(b.x + 44, b.y + 8, 12, 18, swatch.eyes);
    if (selected) px(b.x + 6, b.y + b.h - 9, b.w - 12, 5, "#ffd45a");
    drawCenteredFitText(swatch.label, b.x + b.w / 2, b.y + 35, b.w - 6, 9, "#f8f5e8", 7);
  }

  for (let i = 0; i < creatorHatStyles.length; i += 1) {
    const hat = creatorHatStyles[i];
    const b = creatorHatBounds(i);
    const selected = i === creatorHatIndex;
    draw3DCard(b.x, b.y, b.w, b.h, selected ? "#20384b" : "#1d2630");
    const mini = { ...palette, hatStyle: hat.style };
    drawCreatedHat(b.x + 19, b.y + 20, mini, totalTime * 8 + i);
    if (selected) px(b.x + 6, b.y + b.h - 8, b.w - 12, 5, "#7efcff");
    drawCenteredFitText(hat.label, b.x + b.w / 2, b.y + 32, b.w - 6, 8, "#f8f5e8", 6);
  }

  ctx.font = "14px Courier New";
  ctx.fillStyle = "#dffeff";
  ctx.fillText(`Created player slots: ${customPlayers.length}/${MAX_CREATED_PLAYERS}`, W / 2, 458);
  if (creatorNotice && performance.now() < creatorNoticeUntil) {
    drawCenteredFitText(creatorNotice, W / 2, 386, 500, 16, "#ffd45a", 10);
  }

  drawCreatorCanvasButton("save", "SAVE PLAYER", "#7df08a");
  drawCreatorCanvasButton("back", "BACK", "#ffd45a");
}

function getSelectSlot(index) {
  return {
    x: 39 + (index % SELECT_COLUMNS) * 80,
    y: 142 + Math.floor(index / SELECT_COLUMNS) * 66,
  };
}

function drawPortal(x, y, radius, spin) {
  draw3DShadow(x, y + radius * 0.72, radius * 1.8, 18, 0.3);
  px(x - radius * 0.72 + 8, y - radius * 0.45 + 8, radius * 1.28, radius * 0.95, "rgba(2, 4, 7, 0.34)");
  for (let i = 0; i < 9; i += 1) {
    const angle = spin * 1.4 + i * 0.7;
    const wide = radius * (0.95 + Math.sin(totalTime * 3 + i) * 0.18);
    poly(
      [
        [x + Math.cos(angle) * wide, y + Math.sin(angle) * wide * 0.55],
        [x + Math.cos(angle + 1.1) * wide * 0.65, y + Math.sin(angle + 1.1) * wide * 0.38],
        [x + Math.cos(angle + 2.2) * wide, y + Math.sin(angle + 2.2) * wide * 0.55],
      ],
      i % 2 ? "rgba(126, 252, 255, 0.15)" : "rgba(255, 79, 216, 0.14)",
    );
  }
  for (let i = 0; i < 18; i += 1) {
    const angle = spin + i * 0.36;
    const ring = radius + Math.sin(spin * 2 + i) * 8;
    const color = i % 3 === 0 ? "#7efcff" : i % 3 === 1 ? "#9b52d9" : "#ff4fd8";
    px(x + Math.cos(angle) * ring, y + Math.sin(angle) * ring * 0.72, 10, 10, color);
  }
  px(x - radius * 0.6, y - radius * 0.45, radius * 1.2, radius * 0.9, "#08111d");
  px(x - radius * 0.28, y - radius * 0.22, radius * 0.56, radius * 0.44, "#162946");
}

function drawFrozenRobotScene(x, y, frame) {
  drawRobot(x, y, 1, 0);
  px(x, y - 12, 32, 56, "rgba(199, 248, 255, 0.48)");
  px(x + 3, y - 8, 8, 7, "#e9fdff");
  px(x + 22, y + 10, 6, 10, "#e9fdff");
  px(x + 6, y + 31, 18, 5, "#dffbff");
  if (Math.floor(frame / 7) % 2 === 0) {
    px(x - 12, y - 10, 9, 5, "#ff4fd8");
    px(x + 30, y + 6, 14, 5, "#fff36b");
    px(x - 7, y + 25, 12, 5, "#7efcff");
  }
}

function drawInsidePortalScene(elapsed) {
  const insideTime = elapsed - 6400;
  const zoneCount = Math.max(1, teamColors.length);
  const zoneDuration = Math.max(6500, (CUTSCENE_LENGTH - 6400) / zoneCount);
  const worldIndex = Math.min(zoneCount - 1, Math.floor(insideTime / zoneDuration));
  const worldColor = teamColors[worldIndex] || teamColors[0];
  const localT = (insideTime % zoneDuration) / zoneDuration;
  const blueX = 90 + localT * 530;
  const blueY = 360 + Math.sin(totalTime * 5) * 8;
  const zoneColorA = shade(worldColor.shirt || "#162946", -84);
  const zoneColorB = worldColor.hat || worldColor.shirt || "#7efcff";

  drawVisitedWorld(worldIndex, `${worldColor.name.toUpperCase()} ZONE`, zoneColorA, zoneColorB);

  drawPortal(742, 235, 66 + Math.sin(totalTime * 4) * 5, -totalTime * 4.5);
  drawPlayerSprite(blueX, blueY, teamColors[0], 1, totalTime * 10);

  for (let i = 0; i < 10; i += 1) {
    const angle = totalTime * 2.3 + i * 0.9;
    px(blueX + 44 + Math.cos(angle) * 44, blueY + 20 + Math.sin(angle) * 26, 9, 9, i % 2 ? zoneColorB : "#ffd45a");
  }

  ctx.textAlign = "center";
  ctx.font = "34px Courier New";
  ctx.fillStyle = "#f8f5e8";
  ctx.fillText(`Blue saw ${worldColor.name}'s zone`, W / 2, 76);
  ctx.font = "18px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText(`Zone ${worldIndex + 1} / ${zoneCount} - 10 minute cutscene`, W / 2, 106);
}

function drawVisitedWorld(index, title, colorA, colorB) {
  px(0, 0, W, H, colorA);
  for (let i = 0; i < 28; i += 1) {
    const x = (i * 91 - totalTime * 35) % (W + 90) - 45;
    const y = 142 + ((i * 47) % 210);
    px(x, y, 46 + (i % 3) * 20, 10, colorB);
  }
  px(0, 410, W, 130, "#07111f");
  px(0, 398, W, 12, colorB);
  px(78, 338, 720, 64, "rgba(7, 17, 31, 0.26)");

  if (teamColors[index].type === "robot") {
    px(410, 238, 170, 150, "rgba(223, 251, 255, 0.34)");
    drawFrozenRobotScene(478, 302, totalTime * 24);
  } else {
    drawPlayerSprite(504, 360 + Math.sin(totalTime * 5 + index) * 4, teamColors[index], -1, totalTime * 8 + index);
  }
}

function drawCutscene() {
  if (state !== "cutscene") return;

  const elapsed = performance.now() - cutsceneStart;
  const t = Math.min(1, elapsed / CUTSCENE_LENGTH);

  if (elapsed > 6400) {
    drawInsidePortalScene(elapsed);
    ctx.font = "20px Courier New";
    ctx.fillStyle = "#ffd45a";
    ctx.fillText("Press Space or click to start", W / 2, 492);
    return;
  }

  px(0, 0, W, H, "rgba(7, 10, 13, 0.58)");
  px(130, 384, 700, 24, "#20384b");
  px(130, 384, 700, 6, "#77c76f");

  const portalOpen = elapsed > 2500;
  const portalSize = portalOpen ? Math.min(78, (elapsed - 2500) / 18) : 0;
  const pull = Math.max(0, elapsed - 3700);
  const blueX = elapsed < 3700 ? 270 : 270 + Math.min(285, pull / 7);
  const blueY = elapsed < 3700 ? 350 : 350 - Math.min(52, pull / 36);
  const blueScaleGone = elapsed > 5800;

  drawPlayerSprite(215, 354 + Math.sin(totalTime * 5) * 3, teamColors[1], 1, totalTime * 8);
  drawPlayerSprite(680, 354 + Math.sin(totalTime * 5 + 2) * 3, teamColors[3], -1, totalTime * 8 + 2);
  drawFrozenRobotScene(455, 346, elapsed / 16);

  if (portalOpen) {
    drawPortal(585, 350, portalSize, totalTime * 3.8);
  }

  if (!blueScaleGone) {
    drawPlayerSprite(blueX, blueY, teamColors[0], 1, totalTime * 10);
  }

  if (elapsed > 1900 && elapsed < 6100) {
    for (let i = 0; i < 20; i += 1) {
      const angle = i * 0.8 + totalTime * 5;
      const distance = 36 + ((elapsed / 18 + i * 13) % 120);
      const x = 470 + Math.cos(angle) * distance;
      const y = 360 + Math.sin(angle * 1.3) * distance * 0.45;
      px(x, y, 7, 7, i % 2 ? "#7efcff" : "#ff4fd8");
    }
  }

  ctx.textAlign = "center";
  ctx.font = "34px Courier New";
  ctx.fillStyle = "#f8f5e8";
  const line =
    t < 0.35
      ? "The robot freezes up..."
      : t < 0.55
        ? "Chaos opens a portal!"
        : "Blue gets launched into the portal!";
  ctx.fillText(line, W / 2, 118);

  ctx.font = "20px Courier New";
  ctx.fillStyle = "#ffd45a";
  ctx.fillText("Press Space or click to start", W / 2, 492);
}

function draw() {
  drawBackground();
  draw4DModels();
  draw5DModels();
  draw6DModels();
  for (const platform of platforms) drawPlatform(platform);
  for (const lava of lavaPools) drawLava(lava);
  for (const hazard of hazards) drawHazard(hazard);
  for (const gem of gems) drawGem(gem);
  for (const enemy of enemies) drawEnemy(enemy);
  drawDeathCopies();
  drawTeam();
  drawPlayer();
  drawParticles();
  drawSecretDevice();
  drawSelectScreen();
  drawShopScreen();
  drawCreatorScreen();
  drawCutscene();
  drawOverlay();
  drawMysteryCrash();
  drawFutureApocalypseOverlay();
  drawGlitchScreen();
  drawFileLaunchScreen();
  drawLevelPopup();
  drawBeginningScreen();
  drawFirstVersionGame();
  drawAymanClip();
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function setButton(button, key, value) {
  keys[key] = value;
  button.classList.toggle("is-held", value);
}

function bindButton(id, key) {
  const button = document.querySelector(id);
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    setButton(button, key, true);
  });
  button.addEventListener("pointerup", () => setButton(button, key, false));
  button.addEventListener("pointerleave", () => setButton(button, key, false));
  button.addEventListener("pointercancel", () => setButton(button, key, false));
}

function canUse51718Restart() {
  return state === "lost" || state === "won" || (secretGame && !secretGame.active);
}

function updateFullscreenButton() {
  if (!fullscreenButton) return;
  fullscreenButton.textContent = document.fullscreenElement ? "Exit Full" : "Full Screen";
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    const target = shell || document.documentElement;
    if (target.requestFullscreen) target.requestFullscreen();
  } else if (document.exitFullscreen) {
    document.exitFullscreen();
  }
}

function typeSecretCode(key) {
  if (!/^\d$/.test(key)) return false;
  codeBuffer = `${codeBuffer}${key}`.slice(-6);
  if (codeBuffer.endsWith("42326")) {
    startFirstVersionGame();
    codeBuffer = "";
    return true;
  }
  if (codeBuffer.endsWith("3456")) {
    codeBuffer = "";
    window.location.href = new URL("car-game.html", window.location.href).href;
    return true;
  }
  if (codeBuffer.endsWith("8799")) {
    fileLaunchAt = performance.now();
    codeBuffer = "";
    return true;
  }
  if (codeBuffer.endsWith("51718") && canUse51718Restart()) {
    reset();
    codeBuffer = "";
    return true;
  }
  if (codeBuffer.endsWith("31718") || codeBuffer.endsWith("311718")) {
    startSecretGame();
    codeBuffer = "";
    return true;
  }
  if (codeBuffer.endsWith("67")) {
    showDexKeyboard();
    codeBuffer = "";
    return true;
  }
  return false;
}

function typeGlitchCode(key) {
  if (key.length !== 1) return false;
  const normalized = key === "0" ? "O" : key.toUpperCase();
  if (normalized !== "O" && normalized !== "/") return false;
  glitchCodeBuffer = `${glitchCodeBuffer}${normalized}`.slice(-2);
  if (glitchCodeBuffer === "O/") {
    glitchUntil = performance.now() + 10000;
    glitchCodeBuffer = "";
    return true;
  }
  return false;
}

function typePianoCode(key) {
  if (!/^[a-z]$/i.test(key)) return false;
  pianoCodeBuffer = `${pianoCodeBuffer}${key.toUpperCase()}`.slice(-4);
  if (pianoCodeBuffer === "GIAM") {
    pianoCodeBuffer = "";
    window.location.href = new URL("piano-game.html", window.location.href).href;
    return true;
  }
  return "GIAM".startsWith(pianoCodeBuffer);
}

function typeAymanCode(key) {
  if (!/^[a-z ]$/i.test(key)) return false;
  const letter = key === " " ? "" : key.toUpperCase();
  if (!letter) return false;
  const code = "AMAZINGWORLDOFAYMAN";
  aymanCodeBuffer = `${aymanCodeBuffer}${letter}`.slice(-code.length);
  if (aymanCodeBuffer === code) {
    aymanCodeBuffer = "";
    startAymanClip();
    return true;
  }
  return false;
}

function typeBearCode(key) {
  if (!/^[a-z]$/i.test(key)) return false;
  const code = "BEARMANIA";
  const bearGameCode = "WTH";
  bearCodeBuffer = `${bearCodeBuffer}${key.toUpperCase()}`.slice(-code.length);
  if (bearCodeBuffer.endsWith(bearGameCode)) {
    bearCodeBuffer = "";
    startBearGame();
    return true;
  }
  if (bearCodeBuffer === code) {
    const bearIndex = teamColors.findIndex((color) => color.type === "bear");
    bearCodeBuffer = "";
    if (bearIndex !== -1) {
      choosePlayer(bearIndex);
      speakLine("Bearmania unlocked. You are the bear.", true);
      return true;
    }
  }
  return code.startsWith(bearCodeBuffer) || bearGameCode.startsWith(bearCodeBuffer);
}

window.addEventListener("keydown", (event) => {
  if (firstVersionGame?.active) {
    if (event.code === "KeyR" || event.code === "Backspace" || event.code === "Escape") {
      firstVersionGame = null;
      keys.left = false;
      keys.right = false;
      keys.jump = false;
      event.preventDefault();
      return;
    }
    if (event.code === "ArrowLeft" || event.code === "KeyA") keys.left = true;
    if (event.code === "ArrowRight" || event.code === "KeyD") keys.right = true;
    if (event.code === "Space" || event.code === "ArrowUp" || event.code === "KeyW") keys.jump = true;
    event.preventDefault();
    return;
  }
  if (aymanClip && event.code === "KeyR") {
    aymanClip = null;
    return;
  }
  if (state === "shop") {
    if (event.code === "ArrowRight" || event.code === "KeyD") shopPage = Math.min(shopPageCount() - 1, shopPage + 1);
    if (event.code === "ArrowLeft" || event.code === "KeyA") shopPage = Math.max(0, shopPage - 1);
    if (event.code === "Escape" || event.code === "Backspace" || event.code === "KeyS") closeShop();
    event.preventDefault();
    return;
  }
  if (state === "creator") {
    if (event.code === "Escape") {
      closeCreator();
      event.preventDefault();
      return;
    }
    if (typeCreatorName(event.key)) {
      event.preventDefault();
      return;
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") cycleCreatorPalette(1);
    if (event.code === "ArrowLeft" || event.code === "KeyA") cycleCreatorPalette(-1);
    if (event.code === "ArrowUp" || event.code === "KeyW") cycleCreatorHat(1);
    if (event.code === "ArrowDown") cycleCreatorHat(-1);
    if (event.code === "Enter" || event.code === "Space") saveCreatedPlayer();
    event.preventDefault();
    return;
  }
  if (state === "select" && event.code === "KeyS") {
    openShop();
    event.preventDefault();
    return;
  }
  if (state === "select" && (event.code === "ArrowRight" || event.code === "KeyD")) {
    selectPage = Math.min(selectPageCount() - 1, selectPage + 1);
    event.preventDefault();
    return;
  }
  if (state === "select" && (event.code === "ArrowLeft" || event.code === "KeyA")) {
    selectPage = Math.max(0, selectPage - 1);
    event.preventDefault();
    return;
  }
  if (state === "select" && event.code === "Space") {
    toggleSound();
    event.preventDefault();
    return;
  }
  if (typeAymanCode(event.key)) {
    event.preventDefault();
    return;
  }
  if (typeBearCode(event.key)) {
    event.preventDefault();
    return;
  }
  if (typePianoCode(event.key)) {
    event.preventDefault();
    return;
  }
  if (typeGlitchCode(event.key)) {
    event.preventDefault();
    return;
  }
  const secretCodeHandled = typeSecretCode(event.key);
  if (secretCodeHandled) return;
  if (secretGame) {
    if (event.code === "ArrowLeft" || event.code === "KeyA") keys.left = true;
    if (event.code === "ArrowRight" || event.code === "KeyD") keys.right = true;
    if (event.code === "Space" || event.code === "ArrowUp" || event.code === "KeyW") keys.jump = true;
    return;
  }
  if (state === "select") {
    const selectKeys = "1234567890";
    const choice = selectKeys.indexOf(event.key);
    const visibleIndices = currentSelectIndices();
    const playerIndex = visibleIndices[selectPage * SELECT_PER_PAGE + choice];
    if (choice !== -1 && playerIndex !== undefined) choosePlayer(playerIndex);
    return;
  }
  if (state === "cutscene" && (event.code === "Space" || event.code === "Enter")) {
    state = "playing";
    return;
  }
  if (event.code === "ArrowLeft" || event.code === "KeyA") keys.left = true;
  if (event.code === "ArrowRight" || event.code === "KeyD") keys.right = true;
  if (event.code === "Space" || event.code === "ArrowUp" || event.code === "KeyW") keys.jump = true;
});

window.addEventListener("keyup", (event) => {
  if (event.code === "ArrowLeft" || event.code === "KeyA") keys.left = false;
  if (event.code === "ArrowRight" || event.code === "KeyD") keys.right = false;
  if (event.code === "Space" || event.code === "ArrowUp" || event.code === "KeyW") keys.jump = false;
});

restartButton.addEventListener("click", reset);
if (shopButton) {
  shopButton.addEventListener("click", () => {
    if (state === "shop") closeShop();
    else openShop();
  });
}
if (vipButton) {
  vipButton.addEventListener("click", () => {
    selectVipOnly = !selectVipOnly;
    selectPage = 0;
    state = "select";
    vipButton.classList.toggle("is-on", selectVipOnly);
    playSfx("select");
  });
}
if (createPlayerButton) createPlayerButton.addEventListener("click", openCreator);
if (soundButton) soundButton.addEventListener("click", toggleSound);
if (fullscreenButton) fullscreenButton.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFullscreenButton);
canvas.addEventListener("pointerdown", (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = W / rect.width;
  const scaleY = H / rect.height;
  const clickX = (event.clientX - rect.left) * scaleX;
  const clickY = (event.clientY - rect.top) * scaleY;

  if (canUse51718Restart()) {
    const buttonY = secretGame && !secretGame.active ? 314 : H / 2 + 58;
    const b = restart51718Bounds(buttonY);
    if (clickX >= b.x && clickX <= b.x + b.w && clickY >= b.y && clickY <= b.y + b.h) {
      reset();
      return;
    }
  }

  if (state === "shop") {
    if (pointInBounds(clickX, clickY, shopButtonBounds("prev"))) {
      shopPage = Math.max(0, shopPage - 1);
      return;
    }
    if (pointInBounds(clickX, clickY, shopButtonBounds("next"))) {
      shopPage = Math.min(shopPageCount() - 1, shopPage + 1);
      return;
    }
    if (pointInBounds(clickX, clickY, shopButtonBounds("back"))) {
      closeShop();
      return;
    }
    const start = shopPage * SHOP_PER_PAGE;
    const end = Math.min(specialCharacters.length, start + SHOP_PER_PAGE);
    for (let i = start; i < end; i += 1) {
      const { x, y } = getShopSlot(i - start);
      const bounds = { x: x - SHOP_CARD_W / 2, y: y - SHOP_CARD_TOP, w: SHOP_CARD_W, h: SHOP_CARD_H };
      if (pointInBounds(clickX, clickY, bounds)) {
        buyOrEquipSpecial(i);
        return;
      }
    }
    return;
  }

  if (state === "creator") {
    if (pointInBounds(clickX, clickY, creatorButtonBounds("save"))) {
      saveCreatedPlayer();
      return;
    }
    if (pointInBounds(clickX, clickY, creatorButtonBounds("back"))) {
      closeCreator();
      return;
    }
    for (let i = 0; i < creatorPalettes.length; i += 1) {
      if (pointInBounds(clickX, clickY, creatorSwatchBounds(i))) {
        creatorPaletteIndex = i;
        playSfx("select");
        return;
      }
    }
    for (let i = 0; i < creatorHatStyles.length; i += 1) {
      if (pointInBounds(clickX, clickY, creatorHatBounds(i))) {
        creatorHatIndex = i;
        playSfx("select");
        return;
      }
    }
    return;
  }

  if (state === "cutscene") {
    state = "playing";
    return;
  }
  if (state !== "select") return;

  if (pointInBounds(clickX, clickY, selectPageButtonBounds("prev"))) {
    selectPage = Math.max(0, selectPage - 1);
    playSfx("select");
    return;
  }
  if (pointInBounds(clickX, clickY, selectPageButtonBounds("next"))) {
    selectPage = Math.min(selectPageCount() - 1, selectPage + 1);
    playSfx("select");
    return;
  }

  const visibleIndices = currentSelectIndices();
  const pageIndices = visibleIndices.slice(selectPage * SELECT_PER_PAGE, selectPage * SELECT_PER_PAGE + SELECT_PER_PAGE);
  for (let localIndex = 0; localIndex < pageIndices.length; localIndex += 1) {
    const i = pageIndices[localIndex];
    const { x, y } = getSelectSlot(localIndex);
    if (
      clickX >= x - SELECT_CARD_W / 2 &&
      clickX <= x + SELECT_CARD_W / 2 &&
      clickY >= y - SELECT_CARD_TOP &&
      clickY <= y - SELECT_CARD_TOP + SELECT_CARD_H
    ) {
      choosePlayer(i);
      return;
    }
  }
});
bindButton("#left", "left");
bindButton("#right", "right");
bindButton("#jump", "jump");

updateSoundButton();
reset();
loop();
