'use strict';

/**
 * Shadow Arena — Step 8: Dash/Roll Dodge, Pause & Arcade Ladder
 * Fixed internal resolution: 1280 x 720 (16:9)
 */

// 3-stage Shadow Fight 2-style Arcade Ladder
const ARCADE_STAGES = [
  { name: 'DOJO INITIATE', arena: 'dojo', difficulty: 'easy', weapon: 'fists', accent: '#d69e66', mask: 'straw_hat' },
  { name: 'SAKURA ACOLYTE', arena: 'sakura', difficulty: 'normal', weapon: 'nunchaku', accent: '#e87ca0', mask: 'cowl' },
  { name: 'KORATH', arena: 'storm', difficulty: 'master', weapon: 'glaive', accent: '#d95796', mask: 'void_helm' },
];

// Arena visual themes (bright backlit mist so pure-black SF2 silhouettes pop sharply!)
const ARENA_THEMES = {
  dojo: {
    label: 'DOJO',
    sky: ['#261a0e', '#59391b', '#c98838', '#f5d282'],
    moonHalo: ['rgba(255, 244, 198, 0.72)', 'rgba(248, 194, 96, 0.36)', 'rgba(218, 138, 48, 0)'],
    moonDisc: ['#fffdf0', '#f7cf78'],
    mountainFar: '#6e4923',
    mountainNear: '#3b2410',
    mist: 'rgba(248, 206, 128, 0.38)',
    floor: ['#090706', '#050404', '#020202'],
    floorGlow: 'rgba(255, 210, 120, 0.14)',
    floorRim: 'rgba(255, 214, 128, 0.35)',
    lanternGlow: ['rgba(255, 168, 72, 0.5)', 'rgba(217, 108, 42, 0.18)', 'rgba(217, 93, 57, 0)'],
    lanternBody: '#eb8838',
  },
  sakura: {
    label: 'SAKURA',
    sky: ['#23142e', '#5a2b4c', '#c97896', '#f7cbd6'],
    moonHalo: ['rgba(255, 232, 240, 0.65)', 'rgba(246, 176, 200, 0.3)', 'rgba(220, 120, 158, 0)'],
    moonDisc: ['#fff8fb', '#f5bfd0'],
    mountainFar: '#592e49',
    mountainNear: '#2d1527',
    mist: 'rgba(246, 192, 210, 0.32)',
    floor: ['#0b070c', '#060407', '#020203'],
    floorGlow: 'rgba(255, 192, 212, 0.14)',
    floorRim: 'rgba(248, 192, 212, 0.35)',
    lanternGlow: ['rgba(255, 168, 190, 0.45)', 'rgba(224, 114, 148, 0.16)', 'rgba(224, 114, 148, 0)'],
    lanternBody: '#e882a0',
  },
  storm: {
    label: 'STORM',
    sky: ['#0b1320', '#1d324a', '#4f7698', '#a8cbe4'],
    moonHalo: ['rgba(222, 240, 255, 0.6)', 'rgba(136, 184, 224, 0.25)', 'rgba(92, 138, 184, 0)'],
    moonDisc: ['#f2f8ff', '#a9c9e4'],
    mountainFar: '#1f3348',
    mountainNear: '#0f1b28',
    mist: 'rgba(164, 204, 236, 0.3)',
    floor: ['#070a0f', '#040609', '#020203'],
    floorGlow: 'rgba(156, 202, 240, 0.14)',
    floorRim: 'rgba(180, 218, 248, 0.36)',
    lanternGlow: ['rgba(130, 196, 248, 0.42)', 'rgba(84, 142, 204, 0.16)', 'rgba(84, 142, 204, 0)'],
    lanternBody: '#6ba8d8',
  },
};

// Weapon profiles modify the primary strike (J / ,)
const WEAPONS = {
  fists: {
    label: 'FISTS',
    attackLabel: 'PUNCH',
    duration: 0.28,
    activeStart: 0.06,
    activeEnd: 0.16,
    damage: 8,
    knockback: 260,
    hitstun: 0.24,
    hitstop: 0.045,
    shake: 4,
    lungeSpeed: 0,
    hitbox: { offsetX: 16, offsetY: -152, width: 92, height: 38 },
  },
  katana: {
    label: 'KATANA',
    attackLabel: 'SLASH',
    duration: 0.33,
    activeStart: 0.08,
    activeEnd: 0.2,
    damage: 11,
    knockback: 310,
    hitstun: 0.27,
    hitstop: 0.06,
    shake: 6,
    lungeSpeed: 120,
    hitbox: { offsetX: 18, offsetY: -164, width: 132, height: 58 },
  },
  nunchaku: {
    label: 'NUNCHAKU',
    attackLabel: 'FLURRY',
    duration: 0.22,
    activeStart: 0.05,
    activeEnd: 0.14,
    damage: 7,
    knockback: 210,
    hitstun: 0.24,
    hitstop: 0.038,
    shake: 4,
    lungeSpeed: 65,
    hitbox: { offsetX: 18, offsetY: -152, width: 110, height: 48 },
  },
  sai: {
    label: 'TWIN SAI',
    attackLabel: 'PIERCE',
    duration: 0.24,
    activeStart: 0.05,
    activeEnd: 0.15,
    damage: 10,
    knockback: 235,
    hitstun: 0.26,
    hitstop: 0.048,
    shake: 5,
    lungeSpeed: 155,
    hitbox: { offsetX: 18, offsetY: -156, width: 120, height: 48 },
  },
  odachi: {
    label: 'ODACHI',
    attackLabel: 'CLEAVE',
    duration: 0.39,
    activeStart: 0.1,
    activeEnd: 0.24,
    damage: 14,
    knockback: 390,
    hitstun: 0.32,
    hitstop: 0.075,
    shake: 9,
    lungeSpeed: 170,
    hitbox: { offsetX: 18, offsetY: -170, width: 156, height: 70 },
  },
  glaive: {
    label: 'VOID GLAIVE',
    attackLabel: 'VOID REAP',
    duration: 0.4,
    activeStart: 0.1,
    activeEnd: 0.24,
    damage: 13,
    knockback: 375,
    hitstun: 0.3,
    hitstop: 0.07,
    shake: 8,
    lungeSpeed: 150,
    hitbox: { offsetX: 20, offsetY: -168, width: 162, height: 68 },
  },
};

// AI difficulty profiles
const AI_PROFILES = {
  easy: {
    label: 'EASY',
    moveSpeed: 230,
    blockChance: 0.16,
    blockSuperChance: 0.2,
    attackChanceClose: 0.42,
    attackChanceMid: 0.24,
    cooldownMin: 0.78,
    cooldownRand: 0.65,
    decisionPause: 0.36,
  },
  normal: {
    label: 'NORMAL',
    moveSpeed: 295,
    blockChance: 0.34,
    blockSuperChance: 0.45,
    attackChanceClose: 0.62,
    attackChanceMid: 0.42,
    cooldownMin: 0.45,
    cooldownRand: 0.55,
    decisionPause: 0.26,
  },
  master: {
    label: 'MASTER',
    moveSpeed: 350,
    blockChance: 0.52,
    blockSuperChance: 0.65,
    attackChanceClose: 0.78,
    attackChanceMid: 0.58,
    cooldownMin: 0.26,
    cooldownRand: 0.32,
    decisionPause: 0.18,
  },
};

// 1. Central configuration (easy to tweak later)
const CONFIG = {
  width: 1280,
  height: 720,
  groundY: 578,
  arenaLeft: 108,
  arenaRight: 1172,
  playerSpawnX: 350,
  opponentSpawnX: 930,
  dustCount: 42,
  gravity: 2150,
  moveSpeed: 390,
  jumpVelocity: -920,
  groundAccel: 3400,
  groundFriction: 2900,
  airAccel: 1550,
  knockbackFriction: 1700,
  fighterMinGap: 114,
  playerScale: 1.66, // ~320px-352px tall heroic samurai (~45%-49% of 720px height)
  opponentScale: 1.76, // ~340px-380px imposing Void Champion boss silhouette
  maxHealth: 100,
  kickHoldDelay: 0.18,       // tap shorter than this = simple kick; hold longer = charge
  superKickChargeTime: 0.7,  // seconds to fill the charge bar after charging starts
  blockChipMultiplier: 0.2,  // blocked attacks deal 20% damage
  blockKnockbackScale: 0.42,
  comboResetTime: 1.8,       // seconds before combo counter resets
  maxShadow: 100,
  dashSpeed: 760,
  dashDuration: 0.22,
  dashCooldown: 0.65,
  roundsToWin: 2,            // best of 3
  roundTime: 99,
  roundIntroDuration: 2.05,
  roundEndDuration: 2.5,
};

// Attack timing, damage, knockback, and local hitbox definitions
// Local coordinates: +x = forward (facing direction), -y = upward from feet
const ATTACK_DATA = {
  punch: WEAPONS.fists,
  kick: {
    label: 'KICK',
    duration: 0.36,
    activeStart: 0.08,
    activeEnd: 0.2,
    damage: 12,
    knockback: 380,
    hitstun: 0.3,
    hitstop: 0.06,
    shake: 7,
    lungeSpeed: 80,
    hitbox: { offsetX: 18, offsetY: -120, width: 112, height: 50 },
  },
  super_kick: {
    label: 'SUPER KICK',
    duration: 0.56,
    activeStart: 0.1,
    activeEnd: 0.28,
    damage: 25,
    knockback: 720,
    hitstun: 0.55,
    hitstop: 0.11,
    shake: 15,
    lungeSpeed: 420,
    knockdown: true,
    hitbox: { offsetX: 16, offsetY: -132, width: 132, height: 64 },
  },
  chain2: {
    label: 'DOUBLE SLASH',
    duration: 0.3,
    activeStart: 0.06,
    activeEnd: 0.19,
    damage: 11,
    knockback: 310,
    hitstun: 0.28,
    hitstop: 0.055,
    shake: 7,
    lungeSpeed: 190,
    hitbox: { offsetX: 16, offsetY: -162, width: 138, height: 64 },
  },
  low_sweep: {
    label: 'LOW SWEEP',
    duration: 0.34,
    activeStart: 0.08,
    activeEnd: 0.21,
    damage: 10,
    knockback: 290,
    hitstun: 0.34,
    hitstop: 0.055,
    shake: 7,
    lungeSpeed: 210,
    knockdown: true,
    hitbox: { offsetX: 14, offsetY: -76, width: 126, height: 66 },
  },
  heavy_slam: {
    label: 'VOID SLAM',
    duration: 0.56,
    activeStart: 0.22,
    activeEnd: 0.36,
    damage: 19,
    knockback: 460,
    hitstun: 0.48,
    hitstop: 0.095,
    shake: 16,
    lungeSpeed: 240,
    knockdown: true,
    hitbox: { offsetX: 12, offsetY: -186, width: 170, height: 158 },
  },
  shadow: {
    label: 'SHADOW STRIKE',
    duration: 0.44,
    activeStart: 0.07,
    activeEnd: 0.26,
    damage: 28,
    knockback: 690,
    hitstun: 0.52,
    hitstop: 0.12,
    shake: 16,
    lungeSpeed: 860,
    knockdown: true,
    hitbox: { offsetX: 10, offsetY: -158, width: 152, height: 102 },
  },
};

function getAttackData(fighter, attackName) {
  if (attackName === 'punch') {
    const w = WEAPONS[fighter.weapon] || WEAPONS.fists;
    return { ...w, label: w.attackLabel };
  }
  return ATTACK_DATA[attackName];
}

// 2. Grab HTML elements
const canvas = document.getElementById('game-canvas');
let ctx = canvas.getContext('2d');
const startScreen = document.getElementById('start-screen');
const arenaUI = document.getElementById('arena-ui');
const playButton = document.getElementById('play-button');
const playerHealthEl = document.getElementById('player-health');
const opponentHealthEl = document.getElementById('opponent-health');
const playerShadowEl = document.getElementById('player-shadow');
const opponentShadowEl = document.getElementById('opponent-shadow');
const playerShadowBarEl = playerShadowEl.parentElement;
const opponentShadowBarEl = opponentShadowEl.parentElement;
const playerStateEl = document.getElementById('player-state');
const opponentStateEl = document.getElementById('opponent-state');
const playerPipsEl = document.getElementById('player-pips');
const opponentPipsEl = document.getElementById('opponent-pips');
const roundLabelEl = document.getElementById('round-label');
const roundTimerEl = document.getElementById('round-timer');
const roundBannerEl = document.getElementById('round-banner');
const bannerTextEl = document.getElementById('banner-text');
const bannerSubEl = document.getElementById('banner-sub');
const actionToastEl = document.getElementById('action-toast');
const matchOverEl = document.getElementById('match-over');
const matchEyebrowEl = document.getElementById('match-eyebrow');
const matchTitleEl = document.getElementById('match-title');
const matchScoreEl = document.getElementById('match-score');
const matchRewardsEl = document.getElementById('match-rewards');
const rematchButton = document.getElementById('rematch-button');
const menuButton = document.getElementById('menu-button');
const pauseOverlayEl = document.getElementById('pause-overlay');
const resumeButton = document.getElementById('resume-button');
const pauseRestartButton = document.getElementById('pause-restart-button');
const pauseMenuButton = document.getElementById('pause-menu-button');
const hudPauseBtn = document.getElementById('hud-pause-btn');
const soundToggleBtn = document.getElementById('sound-toggle');
const playerNameEl = document.getElementById('player-name');
const opponentNameEl = document.getElementById('opponent-name');
const vsScreenEl = document.getElementById('vs-screen');
const vsFightBtn = document.getElementById('vs-fight-btn');
const controlsHintEl = document.getElementById('controls-hint');
const playerComboEl = document.getElementById('player-combo');
const opponentComboEl = document.getElementById('opponent-combo');

canvas.width = CONFIG.width;
canvas.height = CONFIG.height;

// Pure Web Audio API sound effects (no external audio files needed)
const SFX = (() => {
  let audioCtx = null;
  let noiseBuffer = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (!noiseBuffer && audioCtx) {
      const length = Math.floor(audioCtx.sampleRate * 0.4);
      noiseBuffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return audioCtx;
  }

  function playWhoosh(pitch = 1) {
    const ctxAudio = ensureContext();
    if (!ctxAudio || !noiseBuffer) return;

    const now = ctxAudio.currentTime;
    const src = ctxAudio.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.6, now);
    filter.frequency.setValueAtTime(420 * pitch, now);
    filter.frequency.exponentialRampToValueAtTime(140 * pitch, now + 0.14);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    src.connect(filter).connect(gain).connect(ctxAudio.destination);
    src.start(now);
    src.stop(now + 0.16);
  }

  function playHit(kind = 'punch') {
    const ctxAudio = ensureContext();
    if (!ctxAudio || !noiseBuffer) return;

    const now = ctxAudio.currentTime;
    const isSuper = kind === 'super_kick';
    const isKick = kind === 'kick';

    // Low body thud
    const osc = ctxAudio.createOscillator();
    osc.type = isSuper ? 'triangle' : 'sine';
    const startFreq = isSuper ? 190 : (isKick ? 150 : 125);
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + (isSuper ? 0.28 : 0.14));

    const thudGain = ctxAudio.createGain();
    thudGain.gain.setValueAtTime(isSuper ? 0.42 : (isKick ? 0.3 : 0.22), now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + (isSuper ? 0.3 : 0.15));

    osc.connect(thudGain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + (isSuper ? 0.31 : 0.16));

    // Crisp impact snap
    const noise = ctxAudio.createBufferSource();
    noise.buffer = noiseBuffer;
    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isSuper ? 2600 : 1600, now);

    const snapGain = ctxAudio.createGain();
    snapGain.gain.setValueAtTime(isSuper ? 0.28 : 0.16, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + (isSuper ? 0.18 : 0.08));

    noise.connect(filter).connect(snapGain).connect(ctxAudio.destination);
    noise.start(now);
    noise.stop(now + (isSuper ? 0.2 : 0.09));
  }

  function playBlock() {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.08);

    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(640, now);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(filter).connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  function playChargeTick(progress) {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sine';
    const freq = 260 + progress * 480;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.07);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playSuperLaunch() {
    playWhoosh(0.65);
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.28);

    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(filter).connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.31);
  }

  function playGong(baseFreq = 110) {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const freqs = [baseFreq, baseFreq * 1.5, baseFreq * 2.02];
    freqs.forEach((f, idx) => {
      const osc = ctxAudio.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, now + 0.95);

      const gain = ctxAudio.createGain();
      gain.gain.setValueAtTime(0.16 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);

      osc.connect(gain).connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 1.0);
    });
  }

  function playClick() {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.05);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  function playShadowStrike() {
    playWhoosh(0.5);
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;

    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.36);

    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(980, now);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    osc.connect(filter).connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  function playSlash() {
    playWhoosh(1.75);
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.09);

    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playStep() {
    const ctxAudio = ensureContext();
    if (!ctxAudio || !noiseBuffer) return;
    const now = ctxAudio.currentTime;
    const src = ctxAudio.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240 + Math.random() * 90, now);
    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    src.connect(filter).connect(gain).connect(ctxAudio.destination);
    src.start(now);
    src.stop(now + 0.06);
  }

  function playLand(intensity = 0.7) {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    const vol = Math.min(0.28, 0.09 + intensity * 0.16);
    const osc = ctxAudio.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.13);
    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function playBladeDraw() {
    const ctxAudio = ensureContext();
    if (!ctxAudio || !noiseBuffer) return;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(3400, now + 0.18);
    osc.frequency.exponentialRampToValueAtTime(2100, now + 0.34);
    const g = ctxAudio.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(g).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.38);

    const n = ctxAudio.createBufferSource();
    n.buffer = noiseBuffer;
    const f = ctxAudio.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.setValueAtTime(3200, now);
    const ng = ctxAudio.createGain();
    ng.gain.setValueAtTime(0.04, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    n.connect(f).connect(ng).connect(ctxAudio.destination);
    n.start(now);
    n.stop(now + 0.27);
  }

  function playMetallicClang() {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    [820, 1290, 1895, 2410].forEach((freq, i) => {
      const osc = ctxAudio.createOscillator();
      osc.type = i % 2 === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 40, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, now + 0.18);
      const g = ctxAudio.createGain();
      g.gain.setValueAtTime(0.075 / (i + 1), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.2);
      osc.connect(g).connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    });
  }

  function playGlaiveSwing() {
    playWhoosh(0.55);
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.2);
    const f = ctxAudio.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(420, now);
    const g = ctxAudio.createGain();
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(f).connect(g).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function playEnergyWave() {
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.34);
    const f = ctxAudio.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.setValueAtTime(2.5, now);
    f.frequency.setValueAtTime(1400, now);
    f.frequency.exponentialRampToValueAtTime(320, now + 0.34);
    const g = ctxAudio.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(f).connect(g).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  function playSlowMoKO() {
    playGong(76);
    const ctxAudio = ensureContext();
    if (!ctxAudio) return;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.65);
    const g = ctxAudio.createGain();
    g.gain.setValueAtTime(0.36, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    osc.connect(g).connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.72);
  }

  function playBodySlam() {
    playLand(1.25);
    const ctxAudio = ensureContext();
    if (!ctxAudio || !noiseBuffer) return;
    const now = ctxAudio.currentTime;
    const src = ctxAudio.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctxAudio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    const gain = ctxAudio.createGain();
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    src.connect(filter).connect(gain).connect(ctxAudio.destination);
    src.start(now);
    src.stop(now + 0.25);
  }

  function toggleMute() {
    muted = !muted;
    soundToggleBtn.textContent = muted ? 'SFX: OFF' : 'SFX: ON';
    soundToggleBtn.classList.toggle('muted', muted);
    if (!muted) playClick();
    return muted;
  }

  return {
    playWhoosh,
    playHit,
    playBlock,
    playChargeTick,
    playSuperLaunch,
    playShadowStrike,
    playSlash,
    playGong,
    playStep,
    playLand,
    playBodySlam,
    playBladeDraw,
    playMetallicClang,
    playGlaiveSwing,
    playEnergyWave,
    playSlowMoKO,
    playClick,
    toggleMute,
  };
})();

// 3. Input tracking
const keys = new Set();
const attackQueueP1 = [];
const attackQueueP2 = [];

const PLAYER1_CONTROLS = {
  left: 'KeyA',
  right: 'KeyD',
  up: 'KeyW',
  down: 'KeyS',
  punch: 'KeyJ',
  kick: 'KeyK',
  block: 'KeyL',
  shadow: 'KeyU',
  dash: 'ShiftLeft',
  queue: attackQueueP1,
};

const PLAYER2_CONTROLS = {
  left: 'ArrowLeft',
  right: 'ArrowRight',
  up: 'ArrowUp',
  down: 'ArrowDown',
  punch: 'Comma',
  kick: 'Period',
  block: 'Slash',
  shadow: 'ShiftRight',
  dash: 'Enter',
  queue: attackQueueP2,
};

function isHolding(code) {
  return keys.has(code);
}

// 4. Create fighter objects
function createFighter(options) {
  return {
    name: options.name,
    x: options.x,
    y: CONFIG.groundY,
    vx: 0,
    vy: 0,
    facing: options.facing,
    grounded: true,
    health: CONFIG.maxHealth,
    maxHealth: CONFIG.maxHealth,
    accentColor: options.accentColor,
    rimColor: options.rimColor,
    breathOffset: options.breathOffset,
    // Action / animation state
    action: 'idle', // 'idle' | 'walk' | 'jump' | 'crouch' | 'punch' | 'kick' | 'charge' | 'super_kick' | 'block' | 'hit' | 'ko'
    attack: null,   // null | 'punch' | 'kick' | 'super_kick'
    attackTimer: 0,
    attackHasHit: false,
    kickHoldTimer: 0,
    chargingKick: false,
    kickCharge: 0, // 0..1
    requireKickRelease: false, // prevents re-charging automatically while K stays held after firing
    hitstunTimer: 0,
    hitFlashTimer: 0,
    blockFlashTimer: 0,
    walkCycle: 0,
    isBlocking: false,
    isKO: false,
    comboCount: 0,
    comboTimer: 0,
    chargeSoundTimer: 0,
    weapon: 'fists',
    mask: 'none',
    shadowEnergy: 0,
    afterimageTimer: 0,
    dashTimer: 0,
    dashCooldownTimer: 0,
    dashDir: 1,
    // Smooth secondary animation & physics springs
    animOx: 0,
    animOy: 0,
    animRot: 0,
    animSx: 1,
    animSy: 1,
    animSkew: 0,
    landSquash: 0,
    lastStepHalf: 0,
    koBounceDone: false,
    koSpin: 0,
    skidDustTimer: 0,
    // SF2 combat choreography: 2-hit chain, knockdown/getup, wakeup i-frames
    chainWindow: 0,
    queuedChain: false,
    knockdownTimer: 0,
    getupTimer: 0,
    wakeupIframes: 0,
    jumpFlipAngle: 0,
    rollAngle: 0,
  };
}

// 5. Game state
const state = {
  mode: 'menu', // 'menu' or 'playing'
  activeScreen: 'menu', // 'menu' | 'chapters' | 'character' | 'shop' | 'settings' | 'controls'
  paused: false,
  gameMode: 'ai', // 'ai' | 'pvp' | 'arcade'
  arcadeStage: 0,
  arena: 'dojo', // 'dojo' | 'sakura' | 'storm'
  weapon: 'fists', // 'fists' | 'katana' | 'nunchaku' | 'sai' | 'odachi'
  aura: 'cyan',
  mask: 'none',
  difficulty: 'normal', // 'easy' | 'normal' | 'master'
  time: 0,
  lastTimestamp: 0,
  hitstopTimer: 0,
  slowMoTimer: 0,
  introKainDrawn: false,
  introKorathPlanted: false,
  shakeTimer: 0,
  shakeMagnitude: 0,
  showHitboxes: false,
  toastTimer: 0,
  shadowFlash: 0,
  lightningFlash: 0,
  nextLightningTimer: 3.5,
  // Round / match state
  roundNumber: 1,
  roundTime: CONFIG.roundTime,
  roundPhase: 'intro', // 'intro' | 'active' | 'round_over' | 'match_over'
  roundPhaseTimer: 0,
  roundWasDraw: false,
  playerWins: 0,
  opponentWins: 0,
  introFightShown: false,
  // Opponent AI brain
  ai: {
    decision: 'idle', // 'idle' | 'approach' | 'retreat' | 'block'
    timer: 0.4,
    attackCooldown: 0.7,
    blockDuration: 0,
  },
  dust: createDustParticles(CONFIG.dustCount),
  petals: createSakuraPetals(38),
  rain: createRainDrops(125),
  ripples: [],     // floor splash ripples during storm
  afterimages: [], // shadow dash ghost silhouettes
  slashWaves: [],  // traveling cyan iaijutsu & magenta void shockwave projectiles
  dustPuffs: [],   // grounded step/jump/land/skid/KO dust clouds
  effects: [],     // hit sparks
  rings: [],       // expanding shockwave rings for super kick / shadow impacts
  player: createFighter({
    name: 'KAIN',
    x: CONFIG.playerSpawnX,
    facing: 1,
    accentColor: '#6ec6e6',
    rimColor: 'rgba(110, 198, 230, 0.72)',
    breathOffset: 0,
  }),
  opponent: createFighter({
    name: 'KORATH',
    x: CONFIG.opponentSpawnX,
    facing: -1,
    accentColor: '#d95796',
    rimColor: 'rgba(217, 87, 150, 0.72)',
    breathOffset: Math.PI * 0.65,
  }),
};

// 6. Ambient weather & particle generators
function createDustParticles(count) {
  const particles = [];
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * CONFIG.width,
      y: Math.random() * (CONFIG.groundY + 15),
      radius: 0.8 + Math.random() * 2,
      speedX: (Math.random() - 0.5) * 14,
      speedY: -6 - Math.random() * 14,
      alpha: 0.12 + Math.random() * 0.32,
      warm: Math.random() < 0.35,
    });
  }
  return particles;
}

function createSakuraPetals(count) {
  const petals = [];
  for (let i = 0; i < count; i += 1) {
    petals.push({
      x: Math.random() * CONFIG.width,
      y: Math.random() * CONFIG.groundY,
      size: 4 + Math.random() * 5,
      speedX: -28 - Math.random() * 44,
      speedY: 28 + Math.random() * 42,
      swayOffset: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 3.2,
      alpha: 0.55 + Math.random() * 0.38,
    });
  }
  return petals;
}

function createRainDrops(count) {
  const drops = [];
  for (let i = 0; i < count; i += 1) {
    drops.push({
      x: Math.random() * (CONFIG.width + 180),
      y: Math.random() * CONFIG.groundY,
      length: 14 + Math.random() * 20,
      speed: 780 + Math.random() * 320,
      alpha: 0.18 + Math.random() * 0.34,
    });
  }
  return drops;
}

// 7. Hit spark visual effect on impact
function spawnHitSpark(x, y, color, count, isSuper = false) {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (isSuper ? 200 : 130) + Math.random() * (isSuper ? 480 : 340);
    state.effects.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (isSuper ? 100 : 60),
      life: (isSuper ? 0.28 : 0.18) + Math.random() * 0.2,
      maxLife: isSuper ? 0.48 : 0.34,
      size: (isSuper ? 3.5 : 2.5) + Math.random() * (isSuper ? 4.5 : 3.5),
      color: i % 3 === 0 ? '#fff6db' : (isSuper && i % 2 === 0 ? '#ffb347' : color),
    });
  }

  if (isSuper) {
    state.rings.push({
      x,
      y,
      radius: 14,
      maxRadius: 118,
      life: 0.28,
      maxLife: 0.28,
      color: '#ffd080',
    });
  }
}

function spawnDustPuff(x, y, count = 5, spread = 120, upward = 65, sizeMin = 8, sizeMax = 20) {
  for (let i = 0; i < count; i += 1) {
    const dir = (Math.random() - 0.5) * 2;
    state.dustPuffs.push({
      x: x + (Math.random() - 0.5) * 34,
      y: y - Math.random() * 8,
      vx: dir * spread * (0.4 + Math.random() * 0.7),
      vy: -upward * (0.35 + Math.random() * 0.8),
      size: sizeMin + Math.random() * (sizeMax - sizeMin),
      grow: 28 + Math.random() * 24,
      life: 0.34 + Math.random() * 0.26,
      maxLife: 0.6,
      alpha: 0.28 + Math.random() * 0.18,
    });
  }
}

function showToast(text, duration = 0.85) {
  actionToastEl.textContent = text;
  actionToastEl.classList.add('visible');
  state.toastTimer = duration;
}

function showBanner(text, subtext = '') {
  bannerTextEl.textContent = text;
  bannerSubEl.textContent = subtext;
  roundBannerEl.classList.remove('hidden');
}

function hideBanner() {
  roundBannerEl.classList.add('hidden');
}

// 8. Reset fighters and start/restart rounds & matches
function resetFighterState(fighter, spawnX, facing) {
  fighter.x = spawnX;
  fighter.y = CONFIG.groundY;
  fighter.vx = 0;
  fighter.vy = 0;
  fighter.facing = facing;
  fighter.grounded = true;
  fighter.health = CONFIG.maxHealth;
  fighter.action = 'idle';
  fighter.attack = null;
  fighter.attackTimer = 0;
  fighter.attackHasHit = false;
  fighter.kickHoldTimer = 0;
  fighter.chargingKick = false;
  fighter.kickCharge = 0;
  fighter.requireKickRelease = false;
  fighter.hitstunTimer = 0;
  fighter.hitFlashTimer = 0;
  fighter.blockFlashTimer = 0;
  fighter.walkCycle = 0;
  fighter.isBlocking = false;
  fighter.isKO = false;
  fighter.comboCount = 0;
  fighter.comboTimer = 0;
  fighter.chargeSoundTimer = 0;
  fighter.afterimageTimer = 0;
  fighter.dashTimer = 0;
  fighter.dashCooldownTimer = 0;
  fighter.animOx = 0;
  fighter.animOy = 0;
  fighter.animRot = 0;
  fighter.animSx = 1;
  fighter.animSy = 1;
  fighter.animSkew = 0;
  fighter.landSquash = 0;
  fighter.lastStepHalf = 0;
  fighter.koBounceDone = false;
  fighter.koSpin = 0;
  fighter.skidDustTimer = 0;
  fighter.chainWindow = 0;
  fighter.queuedChain = false;
  fighter.knockdownTimer = 0;
  fighter.getupTimer = 0;
  fighter.wakeupIframes = 0;
  fighter.jumpFlipAngle = 0;
  fighter.rollAngle = 0;
}

function assignWeapons() {
  state.player.weapon = state.weapon;
  state.player.mask = state.mask;
  const auraHex = (typeof getAuraColor === 'function' ? getAuraColor(state.aura) : '#6ec6e6');
  state.player.accentColor = auraHex;
  state.player.rimColor = auraHex;
  if (state.gameMode === 'pvp') {
    state.opponent.weapon = 'glaive';
    state.opponent.mask = 'void_helm';
    state.opponent.accentColor = '#d95796';
    state.opponent.rimColor = 'rgba(217, 87, 150, 0.72)';
  } else if (state.gameMode === 'arcade') {
    const stage = ARCADE_STAGES[state.arcadeStage] || ARCADE_STAGES[0];
    state.arena = stage.arena;
    state.difficulty = stage.difficulty;
    state.opponent.weapon = stage.weapon;
    state.opponent.mask = stage.mask || 'void_helm';
    state.opponent.name = stage.name;
    state.opponent.accentColor = stage.accent;
    state.opponent.rimColor = stage.accent;
  } else {
    state.opponent.name = 'KORATH';
    state.opponent.mask = 'void_helm';
    state.opponent.weapon = 'glaive';
    state.opponent.accentColor = '#d95796';
    state.opponent.rimColor = 'rgba(217, 87, 150, 0.72)';
  }
}

function updateComboDisplay(fighter, el, pop = false) {
  if (fighter.comboCount >= 2 && fighter.comboTimer > 0) {
    el.querySelector('.combo-num').textContent = String(fighter.comboCount);
    el.classList.remove('hidden');
    if (pop) {
      el.classList.remove('pop');
      // Force quick reflow so rapid hits re-trigger the pop scale
      void el.offsetWidth;
      el.classList.add('pop');
      window.setTimeout(() => el.classList.remove('pop'), 140);
    }
  } else {
    el.classList.add('hidden');
  }
}

function startRound() {
  assignWeapons();
  resetFighterState(state.player, CONFIG.playerSpawnX, 1);
  resetFighterState(state.opponent, CONFIG.opponentSpawnX, -1);

  state.effects.length = 0;
  state.rings.length = 0;
  state.afterimages.length = 0;
  state.dustPuffs.length = 0;
  state.slashWaves.length = 0;
  state.slowMoTimer = 0;
  state.introKainDrawn = false;
  state.introKorathPlanted = false;
  state.shadowFlash = 0;
  attackQueueP1.length = 0;
  attackQueueP2.length = 0;
  state.hitstopTimer = 0;
  state.shakeTimer = 0;
  state.roundTime = CONFIG.roundTime;
  state.roundPhase = 'intro';
  state.roundPhaseTimer = CONFIG.roundIntroDuration;
  state.roundWasDraw = false;
  state.introFightShown = false;

  state.ai.decision = 'idle';
  state.ai.timer = 0.4;
  state.ai.attackCooldown = 0.7;
  state.ai.blockDuration = 0;

  actionToastEl.classList.remove('visible');
  const roundSub = state.gameMode === 'pvp'
    ? `1P VS 2P · ${ARENA_THEMES[state.arena].label}`
    : state.gameMode === 'arcade'
      ? `STAGE ${state.arcadeStage + 1}/${ARCADE_STAGES.length} · ${ARCADE_STAGES[state.arcadeStage].name}`
      : `${AI_PROFILES[state.difficulty].label} · ${ARENA_THEMES[state.arena].label}`;
  showBanner(`ROUND ${state.roundNumber}`, roundSub);
  SFX.playGong(115);
  updateComboDisplay(state.player, playerComboEl);
  updateComboDisplay(state.opponent, opponentComboEl);
  updateHUD();
}

function updateModeLabels() {
  const isPvp = state.gameMode === 'pvp';
  const isArcade = state.gameMode === 'arcade';
  if (playerNameEl) playerNameEl.textContent = 'KAIN';
  opponentNameEl.textContent = isPvp
    ? 'KORATH (P2)'
    : (isArcade ? ARCADE_STAGES[state.arcadeStage].name : 'KORATH');
  state.opponent.name = isPvp
    ? 'Korath'
    : (isArcade ? ARCADE_STAGES[state.arcadeStage].name : 'Korath');
  if (isPvp) {
    controlsHintEl.innerHTML =
      '<strong>P1:</strong> <kbd>A</kbd><kbd>D</kbd> <kbd>W</kbd><kbd>S</kbd> <kbd>J</kbd> Strike <kbd>K</kbd> Kick/Super <kbd>L</kbd> Block <kbd>U</kbd> Shadow <kbd>L-Shift</kbd> Dash &nbsp;|&nbsp; ' +
      '<strong>P2:</strong> Arrows <kbd>,</kbd> Strike <kbd>.</kbd> Kick/Super <kbd>/</kbd> Block <kbd>R-Shift</kbd> Shadow <kbd>Enter</kbd> Dash';
  } else {
    controlsHintEl.innerHTML =
      '<kbd>A</kbd>/<kbd>D</kbd> Move &middot; <kbd>W</kbd> Jump &middot; <kbd>S</kbd> Crouch &middot; ' +
      '<kbd>J</kbd> Strike &middot; <kbd>K</kbd> Kick/Super &middot; <kbd>L</kbd> Block &middot; ' +
      '<kbd>U</kbd> Shadow &middot; <kbd>Shift</kbd> Dash &middot; <kbd>P</kbd> Pause &middot; <kbd>M</kbd> Mute';
  }
}

function startNewMatch() {
  state.paused = false;
  pauseOverlayEl.classList.add('hidden');
  state.roundNumber = 1;
  state.playerWins = 0;
  state.opponentWins = 0;
  state.player.shadowEnergy = 0;
  state.opponent.shadowEnergy = 0;
  updateModeLabels();
  matchOverEl.classList.add('hidden');
  rematchButton.textContent = 'REMATCH';
  startRound();
}

function togglePause() {
  if (state.mode !== 'playing' || state.roundPhase === 'match_over') return;
  state.paused = !state.paused;
  pauseOverlayEl.classList.toggle('hidden', !state.paused);
  if (state.paused) keys.clear();
  SFX.playClick();
}

function finishRound(reason) {
  if (state.roundPhase !== 'active') return;

  const p = state.player;
  const o = state.opponent;

  p.attack = null;
  p.chargingKick = false;
  p.kickCharge = 0;
  p.isBlocking = false;
  o.attack = null;
  o.chargingKick = false;
  o.kickCharge = 0;
  o.isBlocking = false;
  attackQueueP1.length = 0;
  attackQueueP2.length = 0;

  state.roundPhase = 'round_over';
  state.roundPhaseTimer = CONFIG.roundEndDuration;
  state.roundWasDraw = false;

  const headline = reason === 'time' ? 'TIME UP!' : 'K.O.!';
  if (reason === 'ko') {
    state.slowMoTimer = 0.58;
    SFX.playSlowMoKO();
  } else {
    SFX.playGong(88);
  }

  if (p.health > o.health) {
    state.playerWins += 1;
    if (reason === 'ko') {
      o.isKO = true;
      o.action = 'ko';
      o.grounded = false;
      o.vy = -510;
      o.vx = p.facing * 390;
      o.koBounceDone = false;
      o.koSpin = 0;
      spawnDustPuff(o.x, CONFIG.groundY, 10, 210, 90, 12, 26);
    }
    showBanner(headline, `PLAYER 1 WINS ROUND ${state.roundNumber}`);
  } else if (o.health > p.health) {
    state.opponentWins += 1;
    if (reason === 'ko') {
      p.isKO = true;
      p.action = 'ko';
      p.grounded = false;
      p.vy = -510;
      p.vx = o.facing * 390;
      p.koBounceDone = false;
      p.koSpin = 0;
      spawnDustPuff(p.x, CONFIG.groundY, 10, 210, 90, 12, 26);
    }
    showBanner(headline, `${state.opponent.name.toUpperCase()} WINS ROUND ${state.roundNumber}`);
  } else {
    state.roundWasDraw = true;
    showBanner('DRAW!', 'REMATCH ROUND');
  }

  updateHUD();
}

function showMatchOver() {
  state.roundPhase = 'match_over';
  hideBanner();

  const playerWonMatch = state.playerWins >= CONFIG.roundsToWin;
  const isPvp = state.gameMode === 'pvp';
  const isArcade = state.gameMode === 'arcade';
  const hasNextStage = isArcade && playerWonMatch && state.arcadeStage < ARCADE_STAGES.length - 1;

  if (hasNextStage) {
    matchEyebrowEl.textContent = `Stage ${state.arcadeStage + 1} Cleared`;
    matchTitleEl.textContent = 'VICTORY';
    rematchButton.textContent = 'NEXT STAGE';
  } else if (isArcade && playerWonMatch) {
    matchEyebrowEl.textContent = 'Arcade Ladder Complete';
    matchTitleEl.textContent = 'CHAMPION';
    rematchButton.textContent = 'PLAY AGAIN';
  } else {
    matchEyebrowEl.textContent = isPvp ? 'Local Duel Complete' : (playerWonMatch ? 'Arena Champion' : 'Match Complete');
    matchTitleEl.textContent = isPvp
      ? (playerWonMatch ? 'PLAYER 1 WINS' : 'PLAYER 2 WINS')
      : (playerWonMatch ? 'VICTORY' : 'DEFEAT');
    rematchButton.textContent = isArcade ? 'RETRY STAGE' : 'REMATCH';
  }

  matchTitleEl.classList.toggle('win', playerWonMatch);
  matchTitleEl.classList.toggle('loss', !playerWonMatch);
  matchScoreEl.textContent = `${state.playerWins} — ${state.opponentWins}`;

  if (typeof grantMatchRewards === 'function') {
    const rewardText = grantMatchRewards(playerWonMatch);
    if (matchRewardsEl) matchRewardsEl.textContent = rewardText;
  }

  matchOverEl.classList.remove('hidden');
  SFX.playGong(playerWonMatch ? 165 : 74);
}

// 9. Screen transitions (with dramatic Kain vs. Korath VS Face-Off!)
let vsTimer = null;

function launchArenaNow() {
  if (vsTimer) {
    window.clearTimeout(vsTimer);
    vsTimer = null;
  }
  vsScreenEl.classList.add('hidden');
  state.mode = 'playing';
  state.activeScreen = 'playing';
  if (state.gameMode === 'arcade' && state.arcadeStage >= ARCADE_STAGES.length) {
    state.arcadeStage = 0;
  }
  updateModeLabels();
  if (typeof hideAllMenuScreens === 'function') hideAllMenuScreens();
  startScreen.classList.add('hidden');
  arenaUI.classList.remove('hidden');
  startNewMatch();
}

function startGame() {
  SFX.playClick();
  SFX.playGong(96);
  if (typeof hideAllMenuScreens === 'function') hideAllMenuScreens();
  startScreen.classList.add('hidden');
  state.activeScreen = 'vs';
  vsScreenEl.classList.remove('hidden');
  if (vsTimer) window.clearTimeout(vsTimer);
  vsTimer = window.setTimeout(launchArenaNow, 2600);
}

vsFightBtn.addEventListener('click', () => {
  SFX.playClick();
  launchArenaNow();
});

function returnToMenu() {
  SFX.playClick();
  if (vsTimer) {
    window.clearTimeout(vsTimer);
    vsTimer = null;
  }
  vsScreenEl.classList.add('hidden');
  state.mode = 'menu';
  state.paused = false;
  keys.clear();
  attackQueueP1.length = 0;
  attackQueueP2.length = 0;
  hideBanner();
  pauseOverlayEl.classList.add('hidden');
  matchOverEl.classList.add('hidden');
  playerComboEl.classList.add('hidden');
  opponentComboEl.classList.add('hidden');
  arenaUI.classList.add('hidden');
  if (typeof openScreen === 'function') {
    openScreen('menu');
  } else {
    startScreen.classList.remove('hidden');
  }
}

playButton.addEventListener('click', startGame);
rematchButton.addEventListener('click', () => {
  SFX.playClick();
  const playerWonMatch = state.playerWins >= CONFIG.roundsToWin;
  if (state.gameMode === 'arcade' && playerWonMatch) {
    if (state.arcadeStage < ARCADE_STAGES.length - 1) {
      state.arcadeStage += 1;
    } else {
      state.arcadeStage = 0;
    }
  }
  startNewMatch();
});
menuButton.addEventListener('click', returnToMenu);
resumeButton.addEventListener('click', togglePause);
if (hudPauseBtn) hudPauseBtn.addEventListener('click', togglePause);
pauseRestartButton.addEventListener('click', () => {
  SFX.playClick();
  startNewMatch();
});
pauseMenuButton.addEventListener('click', returnToMenu);
soundToggleBtn.addEventListener('click', () => {
  SFX.toggleMute();
  if (typeof syncSettingsUI === 'function') syncSettingsUI();
});

// 10. Keyboard events (using event.code so Caps Lock never breaks controls)
window.addEventListener('keydown', (event) => {
  if (!event.repeat && event.code === 'KeyM') {
    const isMuted = SFX.toggleMute();
    if (typeof syncSettingsUI === 'function') syncSettingsUI();
    if (state.mode === 'playing') {
      showToast(isMuted ? 'SOUND OFF' : 'SOUND ON', 0.7);
    }
    return;
  }

  // Handle Space/Enter skip on the Kain vs. Korath VS screen
  if (state.activeScreen === 'vs') {
    if (event.code === 'Space' || event.code === 'Enter') {
      event.preventDefault();
      launchArenaNow();
    } else if (event.code === 'Escape') {
      returnToMenu();
    }
    return;
  }

  // Handle Q / E / Esc inside the new multi-screen menu UI
  if (state.mode === 'menu' && typeof handleMenuKey === 'function') {
    if (handleMenuKey(event)) return;
  }

  if (event.code === 'Escape' && state.mode === 'playing') {
    returnToMenu();
    return;
  }

  if (state.mode !== 'playing' || state.paused) return;

  // Prevent browser scrolling / quick-find on P2 arrow & slash keys
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Slash'].includes(event.code)) {
    event.preventDefault();
  }

  keys.add(event.code);

  // Trigger single-press actions without key-repeat spam
  if (!event.repeat) {
    if (event.code === 'KeyP' && state.roundPhase !== 'match_over') {
      togglePause();
      return;
    }
    if (state.paused) return;

    if (event.code === PLAYER1_CONTROLS.punch && state.roundPhase === 'active') {
      const p1 = state.player;
      if (p1.attack === 'punch' && p1.chainWindow > 0) {
        p1.queuedChain = true;
      } else if (isHolding(PLAYER1_CONTROLS.down) && p1.grounded && !p1.attack) {
        PLAYER1_CONTROLS.queue.push('low_sweep');
      } else {
        PLAYER1_CONTROLS.queue.push('punch');
      }
    }
    if (event.code === PLAYER1_CONTROLS.dash && state.roundPhase === 'active') {
      tryStartDash(state.player, PLAYER1_CONTROLS);
    }
    if (event.code === PLAYER1_CONTROLS.shadow && state.roundPhase === 'active') {
      if (state.player.shadowEnergy >= CONFIG.maxShadow) {
        PLAYER1_CONTROLS.queue.push('shadow');
      }
    }
    if (state.gameMode === 'pvp' && event.code === PLAYER2_CONTROLS.punch && state.roundPhase === 'active') {
      const p2 = state.opponent;
      if (p2.attack === 'punch' && p2.chainWindow > 0) {
        p2.queuedChain = true;
      } else if (isHolding(PLAYER2_CONTROLS.down) && p2.grounded && !p2.attack) {
        PLAYER2_CONTROLS.queue.push('low_sweep');
      } else {
        PLAYER2_CONTROLS.queue.push('punch');
      }
    }
    if (state.gameMode === 'pvp' && event.code === PLAYER2_CONTROLS.dash && state.roundPhase === 'active') {
      tryStartDash(state.opponent, PLAYER2_CONTROLS);
    }
    if (state.gameMode === 'pvp' && event.code === PLAYER2_CONTROLS.shadow && state.roundPhase === 'active') {
      if (state.opponent.shadowEnergy >= CONFIG.maxShadow) {
        PLAYER2_CONTROLS.queue.push('shadow');
      }
    }
    if (event.code === 'KeyH') {
      state.showHitboxes = !state.showHitboxes;
      showToast(state.showHitboxes ? 'HITBOXES ON' : 'HITBOXES OFF', 0.8);
    }
    if (event.code === 'KeyR') {
      startNewMatch();
      showToast('MATCH RESET', 0.8);
    }
  }
});

function handleKickRelease(fighter, controls) {
  if (
    state.mode === 'playing' &&
    state.roundPhase === 'active' &&
    !fighter.requireKickRelease &&
    !fighter.chargingKick &&
    fighter.kickHoldTimer > 0 &&
    fighter.kickHoldTimer < CONFIG.kickHoldDelay &&
    !fighter.attack &&
    fighter.hitstunTimer <= 0
  ) {
    controls.queue.push('kick');
  }
  fighter.kickHoldTimer = 0;
  fighter.chargingKick = false;
  fighter.kickCharge = 0;
  fighter.requireKickRelease = false;
}

window.addEventListener('keyup', (event) => {
  keys.delete(event.code);
  if (event.code === PLAYER1_CONTROLS.kick) {
    handleKickRelease(state.player, PLAYER1_CONTROLS);
  }
  if (state.gameMode === 'pvp' && event.code === PLAYER2_CONTROLS.kick) {
    handleKickRelease(state.opponent, PLAYER2_CONTROLS);
  }
});

window.addEventListener('blur', () => {
  keys.clear();
  for (const f of [state.player, state.opponent]) {
    f.kickHoldTimer = 0;
    f.chargingKick = false;
    f.kickCharge = 0;
    f.requireKickRelease = false;
  }
});

// 11. Hitbox & hurtbox geometry helpers (scaled to match heroic-size warriors)
function getFighterScale(fighter) {
  return fighter === state.opponent ? CONFIG.opponentScale : CONFIG.playerScale;
}

function getHurtbox(fighter) {
  const s = getFighterScale(fighter);
  const isCrouching = fighter.action === 'crouch' && fighter.grounded;
  const width = (isCrouching ? 64 : 58) * s;
  const height = (isCrouching ? 124 : 190) * s;
  return {
    x: fighter.x - width * 0.5,
    y: fighter.y - height,
    width,
    height,
  };
}

function getActiveHitbox(attacker) {
  if (!attacker.attack) return null;
  const data = getAttackData(attacker, attacker.attack);
  if (attacker.attackTimer < data.activeStart || attacker.attackTimer > data.activeEnd) {
    return null;
  }

  const s = getFighterScale(attacker);
  const box = data.hitbox;
  const width = box.width * s;
  const height = box.height * s;
  const x = attacker.facing === 1
    ? attacker.x + box.offsetX * s
    : attacker.x - box.offsetX * s - width;

  return {
    x,
    y: attacker.y + box.offsetY * s,
    width,
    height,
    data,
  };
}

function boxesOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

// 12. Utility: move a number toward a target value by at most maxDelta
function moveToward(value, target, maxDelta) {
  if (value < target) return Math.min(value + maxDelta, target);
  if (value > target) return Math.max(value - maxDelta, target);
  return target;
}

// 13. Update logic
function update(dt) {
  let simDt = dt;
  if (state.slowMoTimer > 0) {
    state.slowMoTimer = Math.max(0, state.slowMoTimer - dt);
    simDt = dt * 0.3;
  }
  dt = simDt;
  state.time += dt;

  // Update ambient atmosphere matching the selected arena
  if (state.arena === 'dojo') {
    for (const p of state.dust) {
      p.x += (p.speedX + Math.sin(state.time * 0.7 + p.y * 0.02) * 8) * dt;
      p.y += p.speedY * dt;

      if (p.y < -10) {
        p.y = CONFIG.groundY + 10;
        p.x = Math.random() * CONFIG.width;
      }
      if (p.x < -10) p.x = CONFIG.width + 10;
      if (p.x > CONFIG.width + 10) p.x = -10;
    }
  } else if (state.arena === 'sakura') {
    for (const petal of state.petals) {
      petal.x += (petal.speedX + Math.sin(state.time * 1.4 + petal.swayOffset) * 26) * dt;
      petal.y += petal.speedY * dt;
      petal.angle += petal.spin * dt;

      if (petal.y > CONFIG.groundY + 14 || petal.x < -30) {
        petal.y = -12 - Math.random() * 40;
        petal.x = Math.random() * (CONFIG.width + 160);
      }
    }
  } else if (state.arena === 'storm') {
    for (const drop of state.rain) {
      drop.x -= drop.speed * 0.22 * dt;
      drop.y += drop.speed * dt;

      if (drop.y >= CONFIG.groundY + 4) {
        if (Math.random() < 0.25 && state.ripples.length < 28) {
          state.ripples.push({ x: drop.x, y: CONFIG.groundY + Math.random() * 46, r: 2, life: 0.26, maxLife: 0.26 });
        }
        drop.y = -20 - Math.random() * 140;
        drop.x = Math.random() * (CONFIG.width + 260);
      }
    }
    for (let i = state.ripples.length - 1; i >= 0; i -= 1) {
      const rp = state.ripples[i];
      rp.life -= dt;
      rp.r += 42 * dt;
      if (rp.life <= 0) state.ripples.splice(i, 1);
    }
    if (state.lightningFlash > 0) {
      state.lightningFlash = Math.max(0, state.lightningFlash - dt * 2.4);
    }
    state.nextLightningTimer -= dt;
    if (state.nextLightningTimer <= 0) {
      state.lightningFlash = 0.36 + Math.random() * 0.26;
      state.nextLightningTimer = 4.2 + Math.random() * 5.8;
    }
  }

  // Update toast timer
  if (state.toastTimer > 0) {
    state.toastTimer -= dt;
    if (state.toastTimer <= 0) {
      actionToastEl.classList.remove('visible');
    }
  }

  // Decay screen shake
  if (state.shakeTimer > 0) {
    state.shakeTimer = Math.max(0, state.shakeTimer - dt);
  }

  // Decay combo timers smoothly
  if (state.player.comboTimer > 0) {
    state.player.comboTimer = Math.max(0, state.player.comboTimer - dt);
    if (state.player.comboTimer <= 0) {
      state.player.comboCount = 0;
      updateComboDisplay(state.player, playerComboEl);
    }
  }
  if (state.opponent.comboTimer > 0) {
    state.opponent.comboTimer = Math.max(0, state.opponent.comboTimer - dt);
    if (state.opponent.comboTimer <= 0) {
      state.opponent.comboCount = 0;
      updateComboDisplay(state.opponent, opponentComboEl);
    }
  }

  // Update traveling Shadow / Void slash wave projectiles
  for (let i = state.slashWaves.length - 1; i >= 0; i -= 1) {
    const w = state.slashWaves[i];
    w.x += w.vx * dt;
    w.life -= dt;
    if (!w.hasHit && state.roundPhase === 'active') {
      const defender = w.owner === state.player ? state.opponent : state.player;
      if (defender.dashTimer <= 0 && defender.wakeupIframes <= 0 && defender.knockdownTimer <= 0) {
        const box = { x: w.x - 36, y: w.y - 135, width: 72, height: 185 };
        if (boxesOverlap(box, getHurtbox(defender))) {
          w.hasHit = true;
          const blocked = defender.isBlocking && defender.grounded && defender.facing !== w.facing;
          if (blocked) {
            defender.health = Math.max(0, defender.health - 4);
            defender.vx = w.facing * 240;
            defender.blockFlashTimer = 0.2;
            SFX.playMetallicClang();
            spawnHitSpark(w.x, w.y - 50, '#d8f4ff', 14, false);
            showToast('BLOCKED! -4', 0.65);
          } else {
            defender.health = Math.max(0, defender.health - w.damage);
            defender.vx = w.facing * 520;
            defender.vy = -340;
            defender.grounded = false;
            defender.attack = null;
            defender.knockdownTimer = 0.44;
            defender.action = 'knockdown';
            defender.koSpin = 0;
            defender.hitFlashTimer = 0.16;
            state.shakeTimer = 0.18;
            state.shakeMagnitude = 12;
            SFX.playHit('super_kick');
            spawnHitSpark(w.x, w.y - 50, w.color, 22, true);
            spawnDustPuff(defender.x, CONFIG.groundY, 10, 220, 80, 10, 22);
            showToast(w.owner === state.player ? 'IAIJUTSU WAVE!' : 'VOID WAVE!', 0.85);
          }
          if (defender.health <= 0) finishRound('ko');
        }
      }
    }
    if (w.life <= 0 || w.x < -120 || w.x > CONFIG.width + 120) {
      state.slashWaves.splice(i, 1);
    }
  }

  // Update grounded dust puffs (footsteps, jumps, landings, skids, KO slams)
  for (let i = state.dustPuffs.length - 1; i >= 0; i -= 1) {
    const d = state.dustPuffs[i];
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.vx *= Math.max(0, 1 - dt * 3.8);
    d.vy *= Math.max(0, 1 - dt * 2.5);
    d.size += d.grow * dt;
    d.life -= dt;
    if (d.life <= 0) state.dustPuffs.splice(i, 1);
  }

  // Smooth spring decay for landing compression & cross-state pose smoothing
  for (const f of [state.player, state.opponent]) {
    if (f.landSquash > 0) f.landSquash = Math.max(0, f.landSquash - dt * 5.2);
    if (f.skidDustTimer > 0) f.skidDustTimer = Math.max(0, f.skidDustTimer - dt);
  }

  // Update hit sparks
  for (let i = state.effects.length - 1; i >= 0; i -= 1) {
    const fx = state.effects[i];
    fx.x += fx.vx * dt;
    fx.y += fx.vy * dt;
    fx.vy += 680 * dt;
    fx.life -= dt;
    if (fx.life <= 0) state.effects.splice(i, 1);
  }

  // Decay shadow strike dim flash & fade afterimages
  if (state.shadowFlash > 0) {
    state.shadowFlash = Math.max(0, state.shadowFlash - dt * 1.9);
  }
  for (let i = state.afterimages.length - 1; i >= 0; i -= 1) {
    state.afterimages[i].life -= dt;
    if (state.afterimages[i].life <= 0) state.afterimages.splice(i, 1);
  }

  // Update expanding shockwave rings
  for (let i = state.rings.length - 1; i >= 0; i -= 1) {
    const ring = state.rings[i];
    ring.life -= dt;
    const progress = 1 - Math.max(0, ring.life / ring.maxLife);
    ring.radius = 14 + (ring.maxRadius - 14) * (1 - Math.pow(1 - progress, 3));
    if (ring.life <= 0) state.rings.splice(i, 1);
  }

  if (state.mode !== 'playing' || state.paused) return;

  // Brief hitstop freeze-frame makes punches and kicks feel punchy
  if (state.hitstopTimer > 0) {
    state.hitstopTimer = Math.max(0, state.hitstopTimer - dt);
    return;
  }

  // Round phase state machine (with live pre-fight martial arts intro gestures!)
  if (state.roundPhase === 'intro') {
    state.roundPhaseTimer -= dt;
    const progress = 1 - Math.max(0, state.roundPhaseTimer / CONFIG.roundIntroDuration);

    // Korath plants his glaive butt into the stone floor early in the intro
    if (!state.introKorathPlanted && progress >= 0.28) {
      state.introKorathPlanted = true;
      spawnDustPuff(state.opponent.x - 10, CONFIG.groundY, 7, 150, 46, 8, 18);
      SFX.playLand(0.85);
      state.shakeTimer = 0.08;
      state.shakeMagnitude = 3.5;
    }

    // Kain slightly draws/unsheathes his Shadow Katana with a bright cyan glint
    if (!state.introKainDrawn && progress >= 0.48) {
      state.introKainDrawn = true;
      SFX.playBladeDraw();
      spawnHitSpark(state.player.x + 56, state.player.y - 178, '#8be8ff', 8, false);
    }

    if (!state.introFightShown && state.roundPhaseTimer <= 0.65) {
      state.introFightShown = true;
      showBanner('FIGHT!', '');
      SFX.playGong(190);
    }
    if (state.roundPhaseTimer <= 0) {
      state.roundPhase = 'active';
      hideBanner();
    }
    updateHUD();
    return;
  }

  if (state.roundPhase === 'round_over') {
    state.roundPhaseTimer -= dt;
    // Let knockback finish sliding dramatically after KO
    state.player.vx = moveToward(state.player.vx, 0, CONFIG.knockbackFriction * dt);
    state.opponent.vx = moveToward(state.opponent.vx, 0, CONFIG.knockbackFriction * dt);
    state.player.x += state.player.vx * dt;
    state.opponent.x += state.opponent.vx * dt;
    applyGravity(state.player, dt);
    applyGravity(state.opponent, dt);
    keepInsideArena(state.player);
    keepInsideArena(state.opponent);

    if (state.roundPhaseTimer <= 0) {
      if (state.playerWins >= CONFIG.roundsToWin || state.opponentWins >= CONFIG.roundsToWin) {
        showMatchOver();
      } else {
        if (!state.roundWasDraw) state.roundNumber += 1;
        startRound();
      }
    }
    updateHUD();
    return;
  }

  if (state.roundPhase === 'match_over') {
    updateHUD();
    return;
  }

  // Active duel!
  state.roundTime = Math.max(0, state.roundTime - dt);
  if (state.roundTime <= 0) {
    finishRound('time');
    return;
  }

  updateHumanFighter(state.player, PLAYER1_CONTROLS, dt);
  if (state.gameMode === 'pvp') {
    updateHumanFighter(state.opponent, PLAYER2_CONTROLS, dt);
  } else {
    updateOpponentAI(dt);
  }
  resolvePushbox();
  updateCombatHits();
  keepInsideArena(state.player);
  keepInsideArena(state.opponent);
  updateFacing();
  updateHUD();
}

function triggerAttack(fighter, attackName) {
  const data = getAttackData(fighter, attackName);
  fighter.attack = attackName;
  fighter.attackTimer = 0;
  fighter.attackHasHit = false;
  fighter.kickHoldTimer = 0;
  fighter.chargingKick = false;
  fighter.kickCharge = 0;
  fighter.isBlocking = false;
  fighter.action = attackName;

  fighter.chainWindow = attackName === 'punch' ? 0.32 : 0;
  fighter.queuedChain = false;

  if (attackName === 'shadow') {
    fighter.shadowEnergy = 0;
    state.shadowFlash = 0.55;
    showToast(fighter === state.player ? 'IAIJUTSU DASH!' : 'VOID WAVE!', 0.9);
    SFX.playShadowStrike();
    SFX.playEnergyWave();
    // Spawn traveling cyan iaijutsu slash wave (Kain) or magenta void wave (Korath)
    state.slashWaves.push({
      owner: fighter,
      x: fighter.x + fighter.facing * 90,
      y: fighter.y - 125,
      vx: fighter.facing * 760,
      facing: fighter.facing,
      damage: 14,
      color: fighter === state.player ? '#6ee4ff' : '#e058b0',
      life: 0.72,
      maxLife: 0.72,
      hasHit: false,
    });
  } else if (attackName === 'heavy_slam') {
    SFX.playGlaiveSwing();
  } else if (attackName === 'super_kick') {
    SFX.playSuperLaunch();
  } else if (attackName === 'chain2') {
    SFX.playSlash();
  } else if (attackName === 'low_sweep') {
    SFX.playWhoosh(0.75);
    spawnDustPuff(fighter.x + fighter.facing * 40, CONFIG.groundY, 5, 160, 42, 7, 16);
  } else if (attackName === 'kick') {
    SFX.playWhoosh(0.85);
  } else if (fighter.weapon === 'glaive') {
    SFX.playGlaiveSwing();
  } else if (fighter.weapon === 'katana' || fighter.weapon === 'odachi') {
    SFX.playSlash();
  } else {
    SFX.playWhoosh(fighter.weapon === 'nunchaku' ? 1.5 : 1.25);
  }

  if (data.lungeSpeed > 0) {
    fighter.vx = fighter.facing * data.lungeSpeed;
    if (fighter.grounded) {
      spawnDustPuff(fighter.x, CONFIG.groundY, attackName === 'shadow' || attackName === 'super_kick' ? 10 : 5, 180, 50, 8, 20);
    }
  } else if (fighter.grounded) {
    fighter.vx *= 0.25;
  }
}

function tryStartDash(fighter, controls) {
  if (fighter.attack || fighter.hitstunTimer > 0 || fighter.dashTimer > 0 || fighter.dashCooldownTimer > 0) {
    return;
  }
  const moveLeft = isHolding(controls.left);
  const moveRight = isHolding(controls.right);
  const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

  fighter.dashDir = dir !== 0 ? dir : -fighter.facing; // default neutral dash = quick back-step evade
  fighter.dashTimer = CONFIG.dashDuration;
  fighter.dashCooldownTimer = CONFIG.dashCooldown;
  fighter.chargingKick = false;
  fighter.kickCharge = 0;
  fighter.kickHoldTimer = 0;
  fighter.isBlocking = false;
  fighter.action = 'dash';
  fighter.vx = fighter.dashDir * CONFIG.dashSpeed;
  spawnDustPuff(fighter.x, CONFIG.groundY, 8, 190, 52, 8, 20);
  SFX.playWhoosh(1.65);
}

function updateHumanFighter(p, controls, dt) {
  if (p.hitFlashTimer > 0) p.hitFlashTimer = Math.max(0, p.hitFlashTimer - dt);
  if (p.blockFlashTimer > 0) p.blockFlashTimer = Math.max(0, p.blockFlashTimer - dt);
  if (p.dashCooldownTimer > 0) p.dashCooldownTimer = Math.max(0, p.dashCooldownTimer - dt);
  if (p.chainWindow > 0) p.chainWindow = Math.max(0, p.chainWindow - dt);
  if (p.wakeupIframes > 0) p.wakeupIframes = Math.max(0, p.wakeupIframes - dt);
  p.isBlocking = false;

  // Knockdown -> lie briefly -> push up with wake-up invulnerability
  if (p.knockdownTimer > 0) {
    p.attack = null;
    p.chargingKick = false;
    p.kickCharge = 0;
    p.action = 'knockdown';
    p.vx = moveToward(p.vx, 0, CONFIG.knockbackFriction * dt);
    p.x += p.vx * dt;
    applyGravity(p, dt);
    if (p.grounded) {
      p.knockdownTimer = Math.max(0, p.knockdownTimer - dt);
      if (p.knockdownTimer <= 0) {
        p.getupTimer = 0.34;
        p.wakeupIframes = 0.48;
      }
    }
    return;
  }

  if (p.getupTimer > 0) {
    p.getupTimer = Math.max(0, p.getupTimer - dt);
    p.action = 'getup';
    p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * dt);
    p.x += p.vx * dt;
    applyGravity(p, dt);
    return;
  }

  // Brief invulnerable dash/roll with fading afterimages
  if (p.dashTimer > 0) {
    p.dashTimer = Math.max(0, p.dashTimer - dt);
    p.action = 'dash';
    p.afterimageTimer -= dt;
    if (p.afterimageTimer <= 0) {
      state.afterimages.push({
        x: p.x,
        y: p.y,
        facing: p.facing,
        life: 0.2,
        maxLife: 0.2,
        color: p.accentColor,
        isKorath: p === state.opponent,
        spriteKey: 'idle',
      });
      p.afterimageTimer = 0.04;
    }
    p.x += p.vx * dt;
    p.vx = moveToward(p.vx, 0, 900 * dt);
    applyGravity(p, dt);
    if (p.dashTimer <= 0) {
      p.action = p.grounded ? 'idle' : 'jump';
    }
    return;
  }

  // Hitstun interrupts attacks/charges briefly when struck
  if (p.hitstunTimer > 0) {
    p.hitstunTimer = Math.max(0, p.hitstunTimer - dt);
    p.attack = null;
    p.chargingKick = false;
    p.kickCharge = 0;
    p.kickHoldTimer = 0;
    p.action = 'hit';
    p.vx = moveToward(p.vx, 0, CONFIG.knockbackFriction * dt);
    p.x += p.vx * dt;
    applyGravity(p, dt);
    return;
  }

  const holdingKick = isHolding(controls.kick);

  // Consume queued quick-punch or tap-kick input if ready
  if (controls.queue.length > 0 && !p.attack) {
    const nextAttack = controls.queue.shift();
    triggerAttack(p, nextAttack);
  } else if (controls.queue.length > 1) {
    controls.queue.shift();
  }

  // Currently executing a strike, kick, super kick, or shadow dash
  if (p.attack) {
    const data = getAttackData(p, p.attack);
    p.attackTimer += dt;
    if (p.attack === 'shadow') {
      p.afterimageTimer -= dt;
      if (p.afterimageTimer <= 0) {
        state.afterimages.push({ x: p.x, y: p.y, facing: p.facing, isKorath: p === state.opponent, spriteKey: p.attack === 'shadow' ? 'slash' : 'idle', life: 0.26, maxLife: 0.26 });
        p.afterimageTimer = 0.045;
      }
    }
    if (p.grounded) {
      const frictionScale = (p.attack === 'super_kick' || p.attack === 'shadow') ? 0.55 : 1;
      p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * frictionScale * dt);
    }
    if (p.attack === 'punch' && p.queuedChain && p.attackTimer >= data.duration * 0.56) {
      triggerAttack(p, 'chain2');
      return;
    }
    if (p.attackTimer >= data.duration) {
      p.attack = null;
      p.attackTimer = 0;
      p.attackHasHit = false;
      p.queuedChain = false;
      p.action = p.grounded ? 'idle' : 'jump';
    }
  } else if (holdingKick && !p.requireKickRelease) {
    // Short tap (< kickHoldDelay) throws a simple kick on release.
    // Longer hold (>= kickHoldDelay) charges the Super Kick bar and fires automatically at 100%!
    p.kickHoldTimer += dt;

    if (p.kickHoldTimer >= CONFIG.kickHoldDelay) {
      p.chargingKick = true;
      p.action = 'charge';
      p.kickCharge = Math.min(1, p.kickCharge + dt / CONFIG.superKickChargeTime);

      p.chargeSoundTimer -= dt;
      if (p.chargeSoundTimer <= 0) {
        SFX.playChargeTick(p.kickCharge);
        p.chargeSoundTimer = 0.12;
      }

      if (p.grounded) {
        p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * dt);
      }

      if (Math.random() < 0.45) {
        state.effects.push({
          x: p.x + (Math.random() - 0.5) * 60,
          y: p.y - Math.random() * 45,
          vx: (Math.random() - 0.5) * 40,
          vy: -90 - Math.random() * 140,
          life: 0.22,
          maxLife: 0.22,
          size: 2 + Math.random() * 2.5,
          color: p.kickCharge > 0.65 ? '#ffd080' : p.accentColor,
        });
      }

      if (p.kickCharge >= 1) {
        p.requireKickRelease = true;
        state.shakeTimer = 0.08;
        state.shakeMagnitude = 3.5;
        showToast('SUPER KICK!', 0.65);
        triggerAttack(p, 'super_kick');
      }
    } else if (p.grounded) {
      p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * dt);
    }
  } else {
    if (p.chargingKick || p.kickHoldTimer > 0) {
      p.kickHoldTimer = 0;
      p.chargingKick = false;
      p.kickCharge = 0;
    }

    const moveLeft = isHolding(controls.left);
    const moveRight = isHolding(controls.right);
    const holdingCrouch = isHolding(controls.down);
    const holdingBlock = isHolding(controls.block);
    const wantJump = isHolding(controls.up);

    const moveDir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

    if (p.grounded && holdingBlock) {
      p.action = 'block';
      p.isBlocking = true;
      p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * dt);
    } else if (p.grounded && holdingCrouch) {
      p.action = 'crouch';
      p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * dt);
    } else {
      const accel = p.grounded ? CONFIG.groundAccel : CONFIG.airAccel;
      const targetVx = moveDir * CONFIG.moveSpeed;
      if (moveDir !== 0) {
        p.vx = moveToward(p.vx, targetVx, accel * dt);
      } else if (p.grounded) {
        p.vx = moveToward(p.vx, 0, CONFIG.groundFriction * dt);
      } else {
        p.vx = moveToward(p.vx, 0, CONFIG.airAccel * 0.25 * dt);
      }

      if (wantJump && p.grounded) {
        p.vy = CONFIG.jumpVelocity;
        p.grounded = false;
        p.landSquash = -0.18; // upward launch stretch
        spawnDustPuff(p.x, CONFIG.groundY, 7, 175, 55, 8, 18);
        SFX.playWhoosh(1.45);
      }

      if (!p.grounded) {
        p.action = 'jump';
      } else if (Math.abs(p.vx) > 25) {
        p.action = 'walk';
        p.walkCycle += dt * (Math.abs(p.vx) / CONFIG.moveSpeed) * 9.8;
        const stepHalf = Math.floor(p.walkCycle / Math.PI);
        if (stepHalf !== p.lastStepHalf) {
          p.lastStepHalf = stepHalf;
          spawnDustPuff(p.x - Math.sign(p.vx) * 18, CONFIG.groundY, 3, 95, 36, 6, 13);
          SFX.playStep();
        }
      } else {
        p.action = 'idle';
        p.lastStepHalf = 0;
      }
    }
  }

  p.x += p.vx * dt;
  applyGravity(p, dt);
}

/**
 * Simple, fair Opponent AI that approaches, spaces, blocks incoming moves,
 * and throws punches and kicks with readable pauses so duels feel fun.
 */
function updateOpponentAI(dt) {
  const o = state.opponent;
  const p = state.player;
  const ai = state.ai;
  const profile = AI_PROFILES[state.difficulty];

  if (o.hitFlashTimer > 0) o.hitFlashTimer = Math.max(0, o.hitFlashTimer - dt);
  if (o.blockFlashTimer > 0) o.blockFlashTimer = Math.max(0, o.blockFlashTimer - dt);
  if (ai.attackCooldown > 0) ai.attackCooldown = Math.max(0, ai.attackCooldown - dt);
  if (o.wakeupIframes > 0) o.wakeupIframes = Math.max(0, o.wakeupIframes - dt);
  o.isBlocking = false;

  if (o.knockdownTimer > 0) {
    o.attack = null;
    o.action = 'knockdown';
    o.vx = moveToward(o.vx, 0, CONFIG.knockbackFriction * dt);
    o.x += o.vx * dt;
    applyGravity(o, dt);
    if (o.grounded) {
      o.knockdownTimer = Math.max(0, o.knockdownTimer - dt);
      if (o.knockdownTimer <= 0) {
        o.getupTimer = 0.36;
        o.wakeupIframes = 0.48;
      }
    }
    return;
  }

  if (o.getupTimer > 0) {
    o.getupTimer = Math.max(0, o.getupTimer - dt);
    o.action = 'getup';
    o.vx = moveToward(o.vx, 0, CONFIG.groundFriction * dt);
    o.x += o.vx * dt;
    applyGravity(o, dt);
    return;
  }

  // Hitstun interrupts whatever the Opponent is doing
  if (o.hitstunTimer > 0) {
    o.hitstunTimer = Math.max(0, o.hitstunTimer - dt);
    o.attack = null;
    o.action = 'hit';
    o.vx = moveToward(o.vx, 0, CONFIG.knockbackFriction * dt);
    o.x += o.vx * dt;
    applyGravity(o, dt);
    return;
  }

  // Finish ongoing attack animation
  if (o.attack) {
    const data = getAttackData(o, o.attack);
    o.attackTimer += dt;
    if (o.attack === 'shadow') {
      o.afterimageTimer -= dt;
      if (o.afterimageTimer <= 0) {
        state.afterimages.push({ x: o.x, y: o.y, facing: o.facing, isKorath: true, spriteKey: o.attack === 'shadow' ? 'slash' : 'idle', life: 0.26, maxLife: 0.26 });
        o.afterimageTimer = 0.045;
      }
    }
    if (o.grounded) {
      const frictionScale = o.attack === 'shadow' ? 0.55 : 1;
      o.vx = moveToward(o.vx, 0, CONFIG.groundFriction * frictionScale * dt);
    }
    if (o.attackTimer >= data.duration) {
      o.attack = null;
      o.attackTimer = 0;
      o.attackHasHit = false;
      o.action = o.grounded ? 'idle' : 'jump';
      ai.attackCooldown = profile.cooldownMin + Math.random() * profile.cooldownRand;
      ai.timer = 0.16;
    }
    o.x += o.vx * dt;
    applyGravity(o, dt);
    return;
  }

  const dist = Math.abs(p.x - o.x);
  const towardPlayer = p.x >= o.x ? 1 : -1;

  // Hold block briefly if already defending
  if (ai.blockDuration > 0) {
    ai.blockDuration = Math.max(0, ai.blockDuration - dt);
    o.action = 'block';
    o.isBlocking = true;
    o.vx = moveToward(o.vx, 0, CONFIG.groundFriction * dt);
    o.x += o.vx * dt;
    applyGravity(o, dt);
    return;
  }

  // Re-evaluate AI action periodically
  ai.timer -= dt;
  if (ai.timer <= 0) {
    const playerThreatening = Boolean(p.attack) || p.chargingKick;

    // Occasional defensive block when Player 1 swings or charges nearby
    const blockProb = p.chargingKick ? profile.blockSuperChance : profile.blockChance;
    if (o.shadowEnergy >= CONFIG.maxShadow && dist < 440 && dist > 110 && Math.random() < (state.difficulty === 'master' ? 0.65 : 0.35)) {
      triggerAttack(o, 'shadow');
      return;
    } else if (playerThreatening && dist < 290 && Math.random() < blockProb) {
      ai.decision = 'block';
      ai.blockDuration = 0.4 + Math.random() * 0.28;
      ai.timer = ai.blockDuration;
    } else if (dist > 255) {
      // Far away -> close the gap
      ai.decision = Math.random() < 0.86 ? 'approach' : 'idle';
      ai.timer = profile.decisionPause + Math.random() * 0.24;
    } else if (dist <= 190 && ai.attackCooldown <= 0 && Math.random() < profile.attackChanceClose) {
      const r = Math.random();
      if (r < 0.5) triggerAttack(o, 'punch');
      else if (r < 0.78) triggerAttack(o, 'low_sweep');
      else triggerAttack(o, 'heavy_slam');
      return;
    } else if (dist <= 265 && ai.attackCooldown <= 0 && Math.random() < profile.attackChanceMid) {
      triggerAttack(o, Math.random() < 0.55 ? 'heavy_slam' : 'kick');
      return;
    } else {
      // Footwork mix
      const roll = Math.random();
      if (roll < 0.45) ai.decision = 'approach';
      else if (roll < 0.72) ai.decision = 'retreat';
      else ai.decision = 'idle';
      ai.timer = profile.decisionPause + Math.random() * 0.22;
    }
  }

  // Execute chosen movement
  let targetVx = 0;
  if (ai.decision === 'approach' && dist > 152) {
    targetVx = towardPlayer * profile.moveSpeed;
  } else if (ai.decision === 'retreat') {
    targetVx = -towardPlayer * (profile.moveSpeed * 0.78);
  }

  if (targetVx !== 0) {
    o.vx = moveToward(o.vx, targetVx, CONFIG.groundAccel * 0.8 * dt);
  } else {
    o.vx = moveToward(o.vx, 0, CONFIG.groundFriction * dt);
  }

  if (!o.grounded) {
    o.action = 'jump';
  } else if (Math.abs(o.vx) > 25) {
    o.action = 'walk';
    o.walkCycle += dt * (Math.abs(o.vx) / profile.moveSpeed) * 8.8;
    const stepHalf = Math.floor(o.walkCycle / Math.PI);
    if (stepHalf !== o.lastStepHalf) {
      o.lastStepHalf = stepHalf;
      spawnDustPuff(o.x - Math.sign(o.vx) * 20, CONFIG.groundY, 3, 95, 34, 7, 14);
      SFX.playStep();
    }
  } else {
    o.action = 'idle';
    o.lastStepHalf = 0;
  }

  o.x += o.vx * dt;
  applyGravity(o, dt);
}

function applyGravity(fighter, dt) {
  const wasAirborne = !fighter.grounded;
  fighter.vy += CONFIG.gravity * dt;
  fighter.y += fighter.vy * dt;

  // Skid dust when sliding backward hard after taking a hit
  if (fighter.grounded && fighter.hitstunTimer > 0 && Math.abs(fighter.vx) > 150 && fighter.skidDustTimer <= 0) {
    spawnDustPuff(fighter.x, CONFIG.groundY, 2, 70, 28, 7, 14);
    fighter.skidDustTimer = 0.06;
  }

  // Dramatic airborne knockdown/KO rotation arc
  if ((fighter.isKO || fighter.knockdownTimer > 0) && !fighter.grounded) {
    fighter.koSpin = Math.min(1.48, fighter.koSpin + dt * 4.8);
  }

  // Mid-air tucked flip angle when jumping forward/back over the arena
  if (!fighter.grounded && !fighter.isKO && fighter.knockdownTimer <= 0 && Math.abs(fighter.vx) > 220) {
    fighter.jumpFlipAngle += dt * 7.8 * Math.sign(fighter.vx * fighter.facing);
  } else {
    fighter.jumpFlipAngle = 0;
  }

  if (fighter.y >= CONFIG.groundY) {
    const impactSpeed = fighter.vy;
    fighter.y = CONFIG.groundY;
    fighter.jumpFlipAngle = 0;

    if ((fighter.isKO || fighter.knockdownTimer > 0) && !fighter.koBounceDone && impactSpeed > 180) {
      // Heavy dramatic knockdown/KO body slam + realistic bounce!
      fighter.koBounceDone = true;
      fighter.vy = -impactSpeed * 0.32;
      fighter.vx *= 0.55;
      fighter.grounded = false;
      state.shakeTimer = fighter.isKO ? 0.22 : 0.14;
      state.shakeMagnitude = fighter.isKO ? 12 : 7;
      spawnDustPuff(fighter.x, CONFIG.groundY, fighter.isKO ? 14 : 9, 240, 95, 12, 26);
      SFX.playBodySlam();
    } else {
      fighter.vy = 0;
      fighter.grounded = true;
      if (wasAirborne && impactSpeed > 220) {
        const intensity = Math.min(1, impactSpeed / 920);
        fighter.landSquash = Math.min(0.28, intensity * 0.28);
        spawnDustPuff(fighter.x, CONFIG.groundY, Math.round(5 + intensity * 6), 160 + intensity * 120, 48, 8, 20);
        SFX.playLand(intensity);
        if (intensity > 0.72) {
          state.shakeTimer = Math.max(state.shakeTimer, 0.08);
          state.shakeMagnitude = Math.max(state.shakeMagnitude, 4);
        }
      }
    }
  }
}

// Keep fighters from overlapping when standing on the same ground plane
function resolvePushbox() {
  const p = state.player;
  const o = state.opponent;

  // Allow cleanly jumping right over the opponent's heroic-scale shoulders
  const verticalOverlap = Math.abs(p.y - o.y) < 195;
  if (!verticalOverlap) return;

  const dx = o.x - p.x;
  const dist = Math.abs(dx);
  if (dist < CONFIG.fighterMinGap) {
    const push = (CONFIG.fighterMinGap - dist) * 0.5;
    const dir = dx >= 0 ? 1 : -1;
    p.x -= dir * push;
    o.x += dir * push;
  }
}

function keepInsideArena(fighter) {
  if (fighter.x < CONFIG.arenaLeft) {
    fighter.x = CONFIG.arenaLeft;
    if (fighter.vx < 0) fighter.vx = 0;
  } else if (fighter.x > CONFIG.arenaRight) {
    fighter.x = CONFIG.arenaRight;
    if (fighter.vx > 0) fighter.vx = 0;
  }
}

// Auto-face each other when not locked into an attack or hitstun
function updateFacing() {
  const p = state.player;
  const o = state.opponent;

  if (!p.attack && p.hitstunTimer <= 0 && Math.abs(o.x - p.x) > 4) {
    p.facing = o.x >= p.x ? 1 : -1;
  }
  if (!o.attack && o.hitstunTimer <= 0 && Math.abs(p.x - o.x) > 4) {
    o.facing = p.x >= o.x ? 1 : -1;
  }
}

// Symmetric hit detection for both Player 1 -> Opponent and Opponent -> Player 1
function updateCombatHits() {
  checkAttackHit(state.player, state.opponent);
  if (state.roundPhase === 'active') {
    checkAttackHit(state.opponent, state.player);
  }
}

function checkAttackHit(attacker, defender) {
  if (!attacker.attack || attacker.attackHasHit) return;

  const hitbox = getActiveHitbox(attacker);
  if (!hitbox) return;

  // Dash & wake-up recovery give brief invulnerability frames (no cheap spam!)
  if (defender.dashTimer > 0 || defender.wakeupIframes > 0 || defender.knockdownTimer > 0) return;

  const hurtbox = getHurtbox(defender);
  if (!boxesOverlap(hitbox, hurtbox)) return;

  attacker.attackHasHit = true;
  const { data } = hitbox;
  const isSuperKick = attacker.attack === 'super_kick';
  const isShadow = attacker.attack === 'shadow';

  // Compute exact impact point where hitbox & hurtbox overlap
  const impactX = Math.max(hitbox.x, hurtbox.x) +
    (Math.min(hitbox.x + hitbox.width, hurtbox.x + hurtbox.width) - Math.max(hitbox.x, hurtbox.x)) * 0.5;
  const impactY = Math.max(hitbox.y, hurtbox.y) +
    (Math.min(hitbox.y + hitbox.height, hurtbox.y + hurtbox.height) - Math.max(hitbox.y, hurtbox.y)) * 0.5;

  const blocked = defender.isBlocking && defender.grounded && defender.facing !== attacker.facing;

  if (blocked) {
    const chipDamage = Math.max(1, Math.round(data.damage * CONFIG.blockChipMultiplier));
    defender.health = Math.max(0, defender.health - chipDamage);
    defender.vx = attacker.facing * data.knockback * CONFIG.blockKnockbackScale;
    defender.blockFlashTimer = 0.16;

    // Blocking grants a bit of Shadow Energy to both fighters
    if (!isShadow) {
      attacker.shadowEnergy = Math.min(CONFIG.maxShadow, attacker.shadowEnergy + 8);
    }
    defender.shadowEnergy = Math.min(CONFIG.maxShadow, defender.shadowEnergy + 12);

    // Reset attacker's combo on blocked hit
    attacker.comboCount = 0;
    attacker.comboTimer = 0;
    updateComboDisplay(attacker, attacker === state.player ? playerComboEl : opponentComboEl);

    state.hitstopTimer = (isSuperKick || isShadow) ? 0.065 : 0.035;
    state.shakeTimer = 0.08;
    state.shakeMagnitude = (isSuperKick || isShadow) ? 6 : 2.5;

    SFX.playMetallicClang();
    spawnHitSpark(impactX, impactY, '#f0f8ff', (isSuperKick || isShadow) ? 18 : 10, false);
    showToast(`BLOCKED! -${chipDamage}`, 0.65);
  } else {
    defender.health = Math.max(0, defender.health - data.damage);
    defender.hitstunTimer = data.hitstun;
    defender.hitFlashTimer = 0.14;
    defender.vx = attacker.facing * data.knockback;
    if (data.knockdown) {
      defender.vy = isShadow ? -430 : (isSuperKick ? -470 : -340);
      defender.grounded = false;
      defender.knockdownTimer = 0.42;
      defender.koSpin = 0;
      defender.koBounceDone = false;
      spawnDustPuff(defender.x, CONFIG.groundY, 10, 220, 85, 10, 24);
      if (attacker.attack === 'heavy_slam') {
        state.rings.push({ x: impactX, y: CONFIG.groundY - 12, radius: 18, maxRadius: 150, life: 0.3, maxLife: 0.3, color: '#e058b0' });
        SFX.playBodySlam();
      }
    } else if (attacker.attack === 'kick') {
      defender.vy = -210;
      defender.grounded = false;
      spawnDustPuff(defender.x, CONFIG.groundY, 6, 150, 50, 8, 18);
    } else {
      spawnDustPuff(defender.x, CONFIG.groundY, 4, 110, 38, 7, 15);
    }
    defender.attack = null;
    defender.chargingKick = false;
    defender.kickCharge = 0;
    defender.comboCount = 0;
    defender.comboTimer = 0;

    // Build Shadow Energy on hit (and a little comeback energy for the defender)
    if (!isShadow) {
      attacker.shadowEnergy = Math.min(CONFIG.maxShadow, attacker.shadowEnergy + (isSuperKick ? 28 : 18));
    }
    defender.shadowEnergy = Math.min(CONFIG.maxShadow, defender.shadowEnergy + 12);

    // Increment attacker's combo counter
    attacker.comboCount += 1;
    attacker.comboTimer = CONFIG.comboResetTime;
    updateComboDisplay(attacker, attacker === state.player ? playerComboEl : opponentComboEl, true);
    updateComboDisplay(defender, defender === state.player ? playerComboEl : opponentComboEl);

    state.hitstopTimer = data.hitstop;
    state.shakeTimer = 0.16;
    state.shakeMagnitude = data.shake;

    SFX.playHit(isShadow ? 'super_kick' : attacker.attack);
    const sparkColor = isShadow ? '#c88dff' : attacker.accentColor;
    const sparkCount = (isSuperKick || isShadow) ? 28 : (attacker.attack === 'kick' ? 15 : 10);
    spawnHitSpark(impactX, impactY, sparkColor, sparkCount, isSuperKick || isShadow);
    showToast(`${data.label}! -${data.damage}`, (isSuperKick || isShadow) ? 0.95 : 0.72);
  }

  if (defender.health <= 0) {
    finishRound('ko');
  }
}

function updateHUD() {
  playerHealthEl.style.width = `${(state.player.health / state.player.maxHealth) * 100}%`;
  opponentHealthEl.style.width = `${(state.opponent.health / state.opponent.maxHealth) * 100}%`;
  playerShadowEl.style.width = `${(state.player.shadowEnergy / CONFIG.maxShadow) * 100}%`;
  opponentShadowEl.style.width = `${(state.opponent.shadowEnergy / CONFIG.maxShadow) * 100}%`;
  playerShadowBarEl.classList.toggle('ready', state.player.shadowEnergy >= CONFIG.maxShadow);
  opponentShadowBarEl.classList.toggle('ready', state.opponent.shadowEnergy >= CONFIG.maxShadow);
  playerStateEl.textContent = state.player.action.replace('_', ' ').toUpperCase();
  opponentStateEl.textContent = state.opponent.action.replace('_', ' ').toUpperCase();

  roundLabelEl.textContent = `ROUND ${state.roundNumber}`;
  const secondsLeft = Math.ceil(state.roundTime);
  roundTimerEl.textContent = String(secondsLeft).padStart(2, '0');
  roundTimerEl.classList.toggle('low', secondsLeft <= 15 && state.roundPhase === 'active');

  const playerPips = playerPipsEl.querySelectorAll('.pip');
  playerPips.forEach((pip, index) => pip.classList.toggle('won', index < state.playerWins));

  const opponentPips = opponentPipsEl.querySelectorAll('.pip');
  opponentPips.forEach((pip, index) => pip.classList.toggle('won', index < state.opponentWins));
}

// 14. Render step (draws the whole scene from back to front)
function render() {
  ctx.save();

  // Subtle camera shake on heavy hits
  if (state.shakeTimer > 0) {
    const strength = state.shakeMagnitude * (state.shakeTimer / 0.14);
    const offsetX = (Math.random() - 0.5) * strength * 2;
    const offsetY = (Math.random() - 0.5) * strength * 1.4;
    ctx.translate(offsetX, offsetY);
  }

  drawSkyAndMoon();
  drawMountains();
  drawDojoSilhouette();
  drawMistLayer();
  drawLanterns();
  drawGround();

  if (state.shadowFlash > 0) {
    ctx.fillStyle = `rgba(52, 16, 88, ${state.shadowFlash * 0.55})`;
    ctx.fillRect(-16, -16, CONFIG.width + 32, CONFIG.height + 32);
  }

  drawAfterimages();
  drawFighter(state.opponent);
  drawFighter(state.player);

  if (state.showHitboxes) {
    drawDebugBoxes(state.opponent);
    drawDebugBoxes(state.player);
  }

  drawDustPuffs();
  drawSlashWaves();
  drawHitSparks();
  drawChargeBar(state.player);
  drawChargeBar(state.opponent);
  drawWeatherParticles();
  drawVignette();

  if (state.arena === 'storm' && state.lightningFlash > 0) {
    ctx.fillStyle = `rgba(214, 234, 255, ${state.lightningFlash})`;
    ctx.fillRect(-16, -16, CONFIG.width + 32, CONFIG.height + 32);
  }

  ctx.restore();
}

function drawSkyAndMoon() {
  const theme = ARENA_THEMES[state.arena];
  const sky = ctx.createLinearGradient(0, 0, 0, CONFIG.groundY);
  sky.addColorStop(0, theme.sky[0]);
  sky.addColorStop(0.48, theme.sky[1]);
  sky.addColorStop(0.82, theme.sky[2]);
  sky.addColorStop(1, theme.sky[3]);
  ctx.fillStyle = sky;
  ctx.fillRect(-16, -16, CONFIG.width + 32, CONFIG.height + 32);

  const moonX = CONFIG.width * 0.5;
  const moonY = 215;

  const halo = ctx.createRadialGradient(moonX, moonY, 55, moonX, moonY, 340);
  halo.addColorStop(0, theme.moonHalo[0]);
  halo.addColorStop(0.45, theme.moonHalo[1]);
  halo.addColorStop(1, theme.moonHalo[2]);
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 340, 0, Math.PI * 2);
  ctx.fill();

  const moonFill = ctx.createLinearGradient(moonX, moonY - 95, moonX, moonY + 95);
  moonFill.addColorStop(0, theme.moonDisc[0]);
  moonFill.addColorStop(1, theme.moonDisc[1]);
  ctx.fillStyle = moonFill;
  ctx.beginPath();
  ctx.arc(moonX, moonY, 92, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(23, 24, 34, 0.34)';
  const cloudShift = Math.sin(state.time * 0.15) * 18;
  ctx.beginPath();
  ctx.ellipse(moonX - 30 + cloudShift, moonY + 50, 165, 22, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawMountains() {
  const theme = ARENA_THEMES[state.arena];
  ctx.fillStyle = theme.mountainFar;
  ctx.beginPath();
  ctx.moveTo(0, CONFIG.groundY);
  ctx.lineTo(0, 410);
  ctx.lineTo(150, 340);
  ctx.lineTo(310, 395);
  ctx.lineTo(485, 315);
  ctx.lineTo(660, 375);
  ctx.lineTo(835, 305);
  ctx.lineTo(1010, 385);
  ctx.lineTo(1165, 330);
  ctx.lineTo(CONFIG.width, 395);
  ctx.lineTo(CONFIG.width, CONFIG.groundY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = theme.mountainNear;
  ctx.beginPath();
  ctx.moveTo(0, CONFIG.groundY);
  ctx.lineTo(0, 465);
  ctx.lineTo(220, 415);
  ctx.lineTo(430, 470);
  ctx.lineTo(640, 425);
  ctx.lineTo(870, 465);
  ctx.lineTo(1090, 410);
  ctx.lineTo(CONFIG.width, 455);
  ctx.lineTo(CONFIG.width, CONFIG.groundY);
  ctx.closePath();
  ctx.fill();
}

function drawDojoSilhouette() {
  ctx.fillStyle = '#0d0f17';
  ctx.fillRect(0, 495, CONFIG.width, CONFIG.groundY - 495);

  ctx.fillStyle = '#1c1d28';
  ctx.fillRect(0, 490, CONFIG.width, 8);

  for (let x = 28; x < CONFIG.width; x += 64) {
    ctx.fillStyle = '#151620';
    ctx.fillRect(x, 498, 10, CONFIG.groundY - 498);
  }

  drawPillar(52);
  drawPillar(CONFIG.width - 88);

  // Top sweeping eaves
  ctx.fillStyle = '#090a10';
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(CONFIG.width + 20, 0);
  ctx.lineTo(CONFIG.width + 20, 62);
  ctx.quadraticCurveTo(CONFIG.width - 110, 118, CONFIG.width - 270, 74);
  ctx.lineTo(CONFIG.width - 300, 46);
  ctx.lineTo(300, 46);
  ctx.lineTo(270, 74);
  ctx.quadraticCurveTo(110, 118, -20, 62);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(232, 168, 108, 0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.quadraticCurveTo(110, 116, 270, 74);
  ctx.moveTo(CONFIG.width, 64);
  ctx.quadraticCurveTo(CONFIG.width - 110, 116, CONFIG.width - 270, 74);
  ctx.stroke();

  // Distant pagoda silhouette
  const cx = CONFIG.width * 0.5;
  ctx.fillStyle = '#12131d';
  ctx.fillRect(cx - 56, 405, 112, 90);
  ctx.fillRect(cx - 42, 345, 84, 62);

  ctx.beginPath();
  ctx.moveTo(cx - 95, 412);
  ctx.quadraticCurveTo(cx, 385, cx + 95, 412);
  ctx.lineTo(cx + 68, 392);
  ctx.lineTo(cx - 68, 392);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx - 72, 350);
  ctx.quadraticCurveTo(cx, 315, cx + 72, 350);
  ctx.lineTo(cx + 42, 330);
  ctx.lineTo(cx - 42, 330);
  ctx.closePath();
  ctx.fill();

  ctx.fillRect(cx - 3, 290, 6, 40);

  ctx.fillStyle = 'rgba(232, 146, 84, 0.25)';
  ctx.fillRect(cx - 18, 430, 36, 54);
}

function drawPillar(x) {
  ctx.fillStyle = '#0c0d14';
  ctx.fillRect(x, 60, 36, CONFIG.groundY - 60);
  ctx.fillStyle = 'rgba(232, 180, 128, 0.08)';
  ctx.fillRect(x + (x < CONFIG.width / 2 ? 32 : 0), 60, 4, CONFIG.groundY - 60);
}

function drawMistLayer() {
  const theme = ARENA_THEMES[state.arena];
  const mist = ctx.createLinearGradient(0, 440, 0, CONFIG.groundY);
  mist.addColorStop(0, 'rgba(218, 178, 148, 0)');
  mist.addColorStop(1, theme.mist);
  ctx.fillStyle = mist;
  ctx.fillRect(0, 440, CONFIG.width, CONFIG.groundY - 440);
}

function drawLanterns() {
  drawLantern(175, 165, 0);
  drawLantern(CONFIG.width - 175, 165, 1.8);
}

function drawLantern(anchorX, ropeBottomY, phase) {
  const theme = ARENA_THEMES[state.arena];
  const sway = Math.sin(state.time * (state.arena === 'storm' ? 2.4 : 1.15) + phase) * (state.arena === 'storm' ? 12 : 6);
  const x = anchorX + sway;
  const y = ropeBottomY;

  ctx.strokeStyle = '#1b1c24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(anchorX, 55);
  ctx.lineTo(x, y - 24);
  ctx.stroke();

  const flicker = 0.94 + Math.sin(state.time * 5.2 + phase) * 0.06;
  const glow = ctx.createRadialGradient(x, y, 8, x, y, 130 * flicker);
  glow.addColorStop(0, theme.lanternGlow[0]);
  glow.addColorStop(0.5, theme.lanternGlow[1]);
  glow.addColorStop(1, theme.lanternGlow[2]);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, 130 * flicker, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.lanternBody;
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 228, 178, 0.78)';
  ctx.beginPath();
  ctx.ellipse(x, y, 7, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#121218';
  ctx.fillRect(x - 11, y - 25, 22, 5);
  ctx.fillRect(x - 9, y + 20, 18, 5);
}

function drawGround() {
  const theme = ARENA_THEMES[state.arena];
  const groundHeight = CONFIG.height - CONFIG.groundY;

  const floorGrad = ctx.createLinearGradient(0, CONFIG.groundY, 0, CONFIG.height);
  floorGrad.addColorStop(0, theme.floor[0]);
  floorGrad.addColorStop(0.18, theme.floor[1]);
  floorGrad.addColorStop(1, theme.floor[2]);
  ctx.fillStyle = floorGrad;
  ctx.fillRect(-16, CONFIG.groundY, CONFIG.width + 32, groundHeight + 16);

  const floorGlow = ctx.createRadialGradient(
    CONFIG.width * 0.5,
    CONFIG.groundY + 12,
    40,
    CONFIG.width * 0.5,
    CONFIG.groundY + 12,
    460
  );
  floorGlow.addColorStop(0, theme.floorGlow);
  floorGlow.addColorStop(1, 'rgba(235, 190, 145, 0)');
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, CONFIG.groundY, CONFIG.width, groundHeight);

  ctx.strokeStyle = 'rgba(255, 232, 206, 0.06)';
  ctx.lineWidth = 1.5;
  for (let i = -6; i <= 6; i += 1) {
    const topX = CONFIG.width * 0.5 + i * 95;
    const bottomX = CONFIG.width * 0.5 + i * 165;
    ctx.beginPath();
    ctx.moveTo(topX, CONFIG.groundY);
    ctx.lineTo(bottomX, CONFIG.height);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(255, 232, 206, 0.07)';
  ctx.beginPath();
  ctx.moveTo(0, CONFIG.groundY + 34);
  ctx.lineTo(CONFIG.width, CONFIG.groundY + 34);
  ctx.moveTo(0, CONFIG.groundY + 86);
  ctx.lineTo(CONFIG.width, CONFIG.groundY + 86);
  ctx.stroke();

  ctx.fillStyle = theme.floorRim;
  ctx.fillRect(0, CONFIG.groundY, CONFIG.width, 3);
}

/**
 * Returns joint positions in local fighter space (+x forward, -y up)
 * so every fighting stance has distinct, crisp silhouette limb poses.
 */
function getFighterPose(fighter) {
  const breath = Math.sin(state.time * 2.8 + fighter.breathOffset);
  const bob = breath * 4;
  const sway = breath * 2;

  // Default idle martial-arts guard pose
  let pose = {
    hip: { x: 0, y: -82 + bob * 0.4 },
    shoulder: { x: 4 + sway * 0.3, y: -142 + bob },
    head: { x: 6 + sway * 0.45, y: -170 + bob },
    backLeg: [{ x: -34, y: -42 }, { x: -42, y: -4 }],
    frontLeg: [{ x: 32, y: -42 }, { x: 38, y: -4 }],
    backArm: [{ x: 32, y: -126 + bob }, { x: 48, y: -146 + bob }],
    frontArm: [{ x: 10, y: -108 + bob * 0.8 }, { x: 36, y: -120 + bob }],
    trail: null,
  };

  if (fighter.action === 'walk') {
    const step = Math.sin(fighter.walkCycle);
    const liftA = Math.max(0, Math.cos(fighter.walkCycle)) * 18;
    const liftB = Math.max(0, -Math.cos(fighter.walkCycle)) * 18;
    const bodyBob = Math.abs(step) * 5;
    pose = {
      hip: { x: 4, y: -80 - bodyBob },
      shoulder: { x: 14, y: -140 - bodyBob },
      head: { x: 18, y: -168 - bodyBob },
      backLeg: [
        { x: -12 - step * 26, y: -40 - liftB * 0.5 },
        { x: -24 - step * 44, y: -4 - liftB },
      ],
      frontLeg: [
        { x: 16 + step * 26, y: -40 - liftA * 0.5 },
        { x: 24 + step * 44, y: -4 - liftA },
      ],
      backArm: [
        { x: 38 + step * 8, y: -122 - bodyBob },
        { x: 54 + step * 12, y: -142 - bodyBob },
      ],
      frontArm: [
        { x: 12 - step * 8, y: -106 - bodyBob },
        { x: 38 - step * 10, y: -118 - bodyBob },
      ],
      trail: null,
    };
  } else if (fighter.action === 'jump') {
    const rising = fighter.vy < 0;
    pose = {
      hip: { x: 0, y: -92 },
      shoulder: { x: 8, y: -152 },
      head: { x: 12, y: -180 },
      backLeg: [{ x: -26, y: -58 }, { x: -46, y: rising ? -26 : -14 }],
      frontLeg: [{ x: 36, y: -62 }, { x: 16, y: rising ? -30 : -18 }],
      backArm: [{ x: 34, y: -146 }, { x: 50, y: -168 }],
      frontArm: [{ x: -14, y: -128 }, { x: 6, y: -146 }],
      trail: null,
    };
  } else if (fighter.action === 'crouch') {
    pose = {
      hip: { x: -4, y: -48 },
      shoulder: { x: 14, y: -92 },
      head: { x: 20, y: -114 },
      backLeg: [{ x: -34, y: -32 }, { x: -44, y: -4 }],
      frontLeg: [{ x: 34, y: -28 }, { x: 28, y: -4 }],
      backArm: [{ x: 34, y: -86 }, { x: 46, y: -106 }],
      frontArm: [{ x: 22, y: -74 }, { x: 44, y: -86 }],
      trail: null,
    };
  } else if (fighter.action === 'block') {
    pose = {
      hip: { x: -4, y: -78 + bob * 0.25 },
      shoulder: { x: -2, y: -136 + bob * 0.4 },
      head: { x: 2, y: -162 + bob * 0.4 },
      backLeg: [{ x: -30, y: -40 }, { x: -46, y: -4 }],
      frontLeg: [{ x: 28, y: -42 }, { x: 32, y: -4 }],
      backArm: [{ x: 26, y: -128 + bob * 0.4 }, { x: 26, y: -164 + bob * 0.4 }],
      frontArm: [{ x: 20, y: -118 + bob * 0.4 }, { x: 28, y: -158 + bob * 0.4 }],
      trail: null,
    };
  } else if (fighter.action === 'punch') {
    const data = getAttackData(fighter, 'punch');
    const t = fighter.attackTimer / data.duration;
    // Fast snap extension during active window
    let ext = 0;
    if (t < 0.22) ext = -0.25 * (t / 0.22); // quick pullback windup
    else if (t < 0.56) ext = 1;             // full sharp jab
    else ext = Math.max(0, 1 - (t - 0.56) / 0.44);

    const punchX = 36 + ext * 70;
    const punchY = -132 - ext * 4;
    const shoulderX = 8 + ext * 16;

    pose = {
      hip: { x: ext * 8, y: -82 },
      shoulder: { x: shoulderX, y: -140 },
      head: { x: 10 + ext * 14, y: -168 },
      backLeg: [{ x: -30, y: -42 }, { x: -48, y: -4 }],
      frontLeg: [{ x: 34, y: -42 }, { x: 46, y: -4 }],
      backArm: [{ x: -12, y: -122 }, { x: 10, y: -140 }],
      frontArm: [{ x: shoulderX + 24 + ext * 26, y: -134 }, { x: punchX, y: punchY }],
      trail: ext > 0.65 ? { type: 'punch', x1: shoulderX + 18, y1: -136, x2: punchX + 10, y2: punchY } : null,
    };
  } else if (fighter.action === 'charge') {
    const charge = fighter.kickCharge;
    const tremor = Math.sin(state.time * 55) * (1.2 + charge * 2.5);
    const crouch = charge * 12;
    pose = {
      hip: { x: -12 + tremor, y: -76 + crouch * 0.5 },
      shoulder: { x: -24 + tremor, y: -130 + crouch },
      head: { x: -22 + tremor, y: -158 + crouch },
      backLeg: [{ x: -38, y: -38 }, { x: -46, y: -4 }],
      frontLeg: [{ x: 26 + charge * 10, y: -62 - charge * 10 }, { x: 10, y: -32 - charge * 14 }],
      backArm: [{ x: -44, y: -116 + crouch }, { x: -28, y: -140 + crouch }],
      frontArm: [{ x: 6, y: -114 + crouch }, { x: 28, y: -130 + crouch }],
      trail: null,
    };
  } else if (fighter.action === 'kick') {
    const data = ATTACK_DATA.kick;
    const t = fighter.attackTimer / data.duration;
    let ext = 0;
    if (t < 0.24) ext = 0.2 * (t / 0.24);
    else if (t < 0.56) ext = 1;
    else ext = Math.max(0, 1 - (t - 0.56) / 0.44);

    const leanBack = -ext * 18;
    const kneeX = 28 + ext * 40;
    const kneeY = -88 - ext * 8;
    const footX = ext < 0.5 ? 24 : 48 + ext * 76;
    const footY = ext < 0.5 ? -56 : -94 - ext * 10;

    pose = {
      hip: { x: 4, y: -86 },
      shoulder: { x: 2 + leanBack, y: -142 },
      head: { x: leanBack, y: -170 },
      backLeg: [{ x: -14, y: -44 }, { x: -16, y: -4 }],
      frontLeg: [{ x: kneeX, y: kneeY }, { x: footX, y: footY }],
      backArm: [{ x: leanBack - 16, y: -124 }, { x: leanBack - 32, y: -136 }],
      frontArm: [{ x: 14 + leanBack * 0.5, y: -116 }, { x: 36 + leanBack * 0.5, y: -130 }],
      trail: ext > 0.7 ? { type: 'kick', x: 8, y: -86, radius: 118 } : null,
    };
  } else if (fighter.action === 'super_kick') {
    const data = ATTACK_DATA.super_kick;
    const t = fighter.attackTimer / data.duration;
    let ext = 0;
    if (t < 0.16) ext = 0.25 * (t / 0.16);   // tight coiled snap
    else if (t < 0.58) ext = 1;              // explosive full super kick
    else ext = Math.max(0, 1 - (t - 0.58) / 0.42);

    const leanBack = -ext * 26;
    const kneeX = 32 + ext * 48;
    const kneeY = -92 - ext * 12;
    const footX = ext < 0.5 ? 24 : 58 + ext * 92;
    const footY = ext < 0.5 ? -56 : -98 - ext * 18;

    pose = {
      hip: { x: 6 + ext * 10, y: -86 },
      shoulder: { x: 2 + leanBack, y: -142 },
      head: { x: leanBack, y: -170 },
      backLeg: [{ x: -12, y: -44 }, { x: -14, y: -4 }],
      frontLeg: [{ x: kneeX, y: kneeY }, { x: footX, y: footY }],
      backArm: [{ x: leanBack - 18, y: -124 }, { x: leanBack - 38, y: -136 }],
      frontArm: [{ x: 16 + leanBack * 0.5, y: -116 }, { x: 40 + leanBack * 0.5, y: -130 }],
      trail: ext > 0.65 ? { type: 'super_kick', x: 12, y: -86, radius: 138 } : null,
    };
  } else if (fighter.action === 'hit') {
    pose = {
      hip: { x: -8, y: -80 },
      shoulder: { x: -24, y: -136 },
      head: { x: -34, y: -164 },
      backLeg: [{ x: -38, y: -42 }, { x: -48, y: -4 }],
      frontLeg: [{ x: 18, y: -42 }, { x: 32, y: -4 }],
      backArm: [{ x: -8, y: -120 }, { x: 16, y: -102 }],
      frontArm: [{ x: -2, y: -148 }, { x: 22, y: -158 }],
      trail: null,
    };
  } else if (fighter.action === 'shadow') {
    const t = fighter.attackTimer / ATTACK_DATA.shadow.duration;
    const ext = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.55) / 0.45);
    pose = {
      hip: { x: 14, y: -74 },
      shoulder: { x: 34, y: -124 },
      head: { x: 42, y: -150 },
      backLeg: [{ x: -24, y: -38 }, { x: -56, y: -6 }],
      frontLeg: [{ x: 38, y: -38 }, { x: 48, y: -4 }],
      backArm: [{ x: -8, y: -116 }, { x: -34, y: -108 }],
      frontArm: [{ x: 64, y: -128 }, { x: 96 + ext * 18, y: -126 }],
      trail: { type: 'shadow', x: 38, y: -112, radius: 132 },
    };
  } else if (fighter.action === 'dash') {
    pose = {
      hip: { x: 0, y: -56 },
      shoulder: { x: -16, y: -96 },
      head: { x: -24, y: -120 },
      backLeg: [{ x: -34, y: -28 }, { x: -50, y: -4 }],
      frontLeg: [{ x: 30, y: -32 }, { x: 44, y: -4 }],
      backArm: [{ x: -40, y: -88 }, { x: -56, y: -76 }],
      frontArm: [{ x: 14, y: -88 }, { x: 34, y: -96 }],
      trail: null,
    };
  } else if (fighter.action === 'ko') {
    pose = {
      hip: { x: -12, y: -32 },
      shoulder: { x: -44, y: -44 },
      head: { x: -64, y: -58 },
      backLeg: [{ x: 14, y: -14 }, { x: 40, y: -4 }],
      frontLeg: [{ x: 24, y: -10 }, { x: 54, y: -4 }],
      backArm: [{ x: -28, y: -22 }, { x: -6, y: -8 }],
      frontArm: [{ x: -42, y: -18 }, { x: -20, y: -4 }],
      trail: null,
    };
  }

  return pose;
}

// Real hand-crafted Shadow Fight 2 pure-black silhouette sprites
function loadImg(src) {
  const img = new Image();
  img.src = src;
  return img;
}

const SPRITES = {
  kain: {
    nativeFacing: 1, // sprites face RIGHT
    idle: {
      img: loadImg('assets/kain-idle.png'),
      hit: loadImg('assets/kain-idle-hit.png'),
      anchorX: 0.304,
      targetH: 342,
    },
    slash: {
      img: loadImg('assets/kain-slash.png'),
      hit: loadImg('assets/kain-slash-hit.png'),
      anchorX: 0.290,
      targetH: 302,
    },
    kick: {
      img: loadImg('assets/kain-kick.png'),
      hit: loadImg('assets/kain-kick-hit.png'),
      anchorX: 0.299,
      targetH: 368,
    },
  },
  korath: {
    nativeFacing: -1, // sprites face LEFT
    idle: {
      img: loadImg('assets/korath-idle.png'),
      hit: loadImg('assets/korath-idle-hit.png'),
      anchorX: 0.680,
      targetH: 368,
    },
    slash: {
      img: loadImg('assets/korath-slash.png'),
      hit: loadImg('assets/korath-slash-hit.png'),
      anchorX: 0.706,
      targetH: 356,
    },
    kick: {
      img: loadImg('assets/korath-slash.png'),
      hit: loadImg('assets/korath-slash-hit.png'),
      anchorX: 0.706,
      targetH: 352,
    },
  },
};

function getSpriteSpec(fighter) {
  const bank = fighter === state.opponent ? SPRITES.korath : SPRITES.kain;
  let key = 'idle';
  if (fighter.action === 'punch' || fighter.action === 'chain2' || fighter.action === 'heavy_slam' || fighter.action === 'shadow' || fighter.action === 'low_sweep') key = 'slash';
  else if (fighter.action === 'kick' || fighter.action === 'super_kick') key = 'kick';
  return { bank, spec: bank[key], key };
}

function drawFighter(fighter) {
  const flash = fighter.hitFlashTimer > 0;
  const isKorath = fighter === state.opponent;
  const { bank, spec } = getSpriteSpec(fighter);
  const sprite = flash ? spec.hit : spec.img;

  ctx.save();
  ctx.translate(fighter.x, fighter.y);

  // Soft layered contact shadow planted on the arena floor beneath the fighter
  const heightAboveGround = Math.max(0, CONFIG.groundY - fighter.y);
  const shadowScale = Math.max(0.32, 1 - heightAboveGround / 420);
  const shadowW = (isKorath ? 132 : 108) * shadowScale;
  ctx.fillStyle = `rgba(0, 0, 0, ${0.34 * shadowScale})`;
  ctx.beginPath();
  ctx.ellipse(0, CONFIG.groundY - fighter.y + 8, shadowW * 1.24, 21 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(0, 0, 0, ${0.68 * shadowScale})`;
  ctx.beginPath();
  ctx.ellipse(0, CONFIG.groundY - fighter.y + 5, shadowW * 0.88, 12 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Compute realistic target martial-arts pose curve
  const breath = Math.sin(state.time * 2.9 + fighter.breathOffset);
  let targetOx = 0;
  let targetOy = 0;
  let targetRot = 0;
  let targetSx = 1;
  let targetSy = 1;
  let targetSkew = 0;
  let smoothRate = 18;

  // Dynamic sweeping arc metadata (animated smoothly across active attack window!)
  let arcProgress = -1;

  if (state.roundPhase === 'intro') {
    // Live pre-fight martial arts intro gestures (no frozen fighters!)
    const prog = 1 - Math.max(0, state.roundPhaseTimer / CONFIG.roundIntroDuration);
    if (!isKorath) {
      // KAIN: upright breathing -> grip adjust -> draw blade glint -> drop into low samurai guard
      if (prog < 0.35) {
        targetSy = 1.03;
        targetRot = -0.04;
      } else if (prog < 0.7) {
        const d = (prog - 0.35) / 0.35;
        targetOx = -14 + Math.sin(d * Math.PI) * 26;
        targetRot = 0.08 * Math.sin(d * Math.PI);
        targetSy = 0.98;
      } else {
        const s = (prog - 0.7) / 0.3;
        targetSy = 0.96 + 0.04 * s;
        targetRot = 0.04 * (1 - s);
      }
    } else {
      // KORATH: plant glaive -> roll spiked shoulders -> hoist heavy polearm guard
      if (prog < 0.35) {
        targetSy = 0.92;
        targetRot = 0.06;
      } else if (prog < 0.7) {
        const r = (prog - 0.35) / 0.35;
        targetSy = 0.94 + Math.sin(r * Math.PI) * 0.1;
        targetSx = 1.04 + Math.sin(r * Math.PI) * 0.06;
        targetRot = -0.07 * Math.sin(r * Math.PI);
      } else {
        targetSy = 1;
        targetRot = 0;
      }
    }
    smoothRate = 12;
  } else if (fighter.action === 'idle') {
    targetSy = 1 + breath * 0.022;
    targetSx = 1 - breath * 0.015;
    targetRot = breath * 0.012;
  } else if (fighter.action === 'walk') {
    const stride = Math.sin(fighter.walkCycle || 0);
    const bounce = Math.abs(stride);
    const movingForward = (fighter.vx * fighter.facing) > 0;
    const speedRatio = Math.min(1, Math.abs(fighter.vx) / CONFIG.moveSpeed);
    targetOy = -bounce * 16 * speedRatio;
    targetRot = (movingForward ? 0.11 : -0.07) * speedRatio + stride * 0.032;
    targetSkew = (movingForward ? -0.065 : 0.045) * speedRatio;
    targetSy = 1 + bounce * 0.026 - (1 - bounce) * 0.03;
    targetSx = 1 - bounce * 0.015;
    smoothRate = 22;
  } else if (fighter.action === 'jump') {
    const vyNorm = Math.max(-1, Math.min(1, fighter.vy / 850));
    targetRot = fighter.jumpFlipAngle !== 0
      ? Math.max(-0.42, Math.min(0.42, Math.sin(fighter.jumpFlipAngle) * 0.36))
      : -vyNorm * 0.12;
    targetSy = 1 + Math.abs(vyNorm) * 0.08;
    targetSx = 1 - Math.abs(vyNorm) * 0.05;
    smoothRate = 16;
  } else if (fighter.action === 'crouch') {
    targetSy = 0.68;
    targetSx = 1.12;
    targetRot = 0.05;
    targetSkew = -0.04;
    smoothRate = 20;
  } else if (fighter.action === 'charge') {
    const charge = fighter.kickCharge || 0;
    const tremor = Math.sin(state.time * 66) * (1.8 + charge * 4.2);
    targetOx = tremor - 18 * charge;
    targetSy = 0.88 - charge * 0.11;
    targetSx = 1.06 + charge * 0.08;
    targetRot = -0.18 - charge * 0.12;
    targetSkew = 0.06 * charge;
    smoothRate = 28;
  } else if (fighter.action === 'block') {
    const recoil = fighter.blockFlashTimer > 0 ? -18 : 0;
    targetOx = -14 + recoil;
    targetRot = -0.13 + (fighter.blockFlashTimer > 0 ? -0.08 : 0);
    targetSy = 0.94;
    targetSx = 1.05;
    smoothRate = 26;
  } else if (fighter.action === 'punch') {
    // 3-phase weapon strike: coil back -> explosive whip lunge -> smooth settle
    const data = getAttackData(fighter, 'punch');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    if (t < 0.24) {
      const w = t / 0.24;
      targetOx = -32 * w;
      targetRot = -0.15 * w;
      targetSy = 1 + 0.04 * w;
      targetSx = 1 - 0.04 * w;
    } else if (t < 0.56) {
      const s = (t - 0.24) / 0.32;
      const snap = 1 - Math.pow(1 - s, 3);
      targetOx = -32 + 86 * snap;
      targetRot = -0.15 + 0.31 * snap;
      targetSkew = -0.16 * snap;
      targetSx = 1 + 0.09 * snap;
      targetSy = 1 - 0.05 * snap;
      arcProgress = s;
    } else {
      const r = (t - 0.56) / 0.44;
      const ease = 1 - r;
      targetOx = 54 * ease * ease;
      targetRot = 0.16 * ease;
      targetSkew = -0.16 * ease * ease;
    }
    smoothRate = 40;
  } else if (fighter.action === 'kick') {
    // Chamber -> snappy high whip kick -> recoil settle
    const data = getAttackData(fighter, 'kick');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    if (t < 0.24) {
      const w = t / 0.24;
      targetOx = -22 * w;
      targetSy = 1 - 0.06 * w;
      targetRot = 0.08 * w;
    } else if (t < 0.58) {
      const s = (t - 0.24) / 0.34;
      const snap = 1 - Math.pow(1 - s, 3);
      targetOx = -22 + 64 * snap;
      targetOy = -12 * Math.sin(s * Math.PI);
      targetRot = isKorath ? 0.14 * snap : -0.07 * snap;
      targetSkew = -0.12 * snap;
      arcProgress = s;
    } else {
      const r = (t - 0.58) / 0.42;
      targetOx = 42 * (1 - r);
      targetRot = (isKorath ? 0.14 : -0.07) * (1 - r);
    }
    smoothRate = 38;
  } else if (fighter.action === 'super_kick') {
    const data = getAttackData(fighter, 'super_kick');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    if (t < 0.16) {
      const w = t / 0.16;
      targetOx = -38 * w;
      targetSy = 0.86;
      targetRot = -0.22 * w;
    } else if (t < 0.58) {
      const s = (t - 0.16) / 0.42;
      const snap = 1 - Math.pow(1 - s, 3);
      targetOx = -38 + 104 * snap;
      targetOy = -26 * Math.sin(s * Math.PI);
      targetRot = isKorath ? 0.2 * snap : -0.12 * snap;
      targetSkew = -0.22 * snap;
      targetSx = 1.12;
      targetSy = 1.04;
      arcProgress = s;
    } else {
      const r = (t - 0.58) / 0.42;
      targetOx = 66 * (1 - r) * (1 - r);
      targetSkew = -0.22 * (1 - r);
    }
    smoothRate = 42;
  } else if (fighter.action === 'shadow') {
    const data = getAttackData(fighter, 'shadow');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    if (t < 0.14) {
      targetOx = -36;
      targetRot = -0.18;
      targetSy = 0.88;
    } else if (t < 0.62) {
      const s = (t - 0.14) / 0.48;
      targetOx = 72;
      targetOy = -14 * Math.sin(s * Math.PI);
      targetRot = 0.2;
      targetSkew = -0.26;
      targetSx = 1.14;
      arcProgress = s;
    } else {
      const r = (t - 0.62) / 0.38;
      targetOx = 72 * (1 - r) * (1 - r);
      targetRot = 0.2 * (1 - r);
    }
    smoothRate = 45;
  } else if (fighter.action === 'dash') {
    const dir = (fighter.dashDir || -fighter.facing) * fighter.facing;
    targetRot = dir * 0.26;
    targetSkew = -dir * 0.22;
    targetSy = 0.86;
    targetSx = 1.12;
    smoothRate = 34;
  } else if (fighter.action === 'hit') {
    const wobble = Math.sin(state.time * 48) * 0.04;
    targetRot = -0.26 + wobble;
    targetOx = -28;
    targetSkew = 0.12;
    targetSy = 0.96;
    smoothRate = 32;
  } else if (fighter.action === 'chain2') {
    const data = getAttackData(fighter, 'chain2');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    if (t < 0.2) {
      targetOx = -24;
      targetRot = 0.14;
      targetSkew = 0.12;
    } else if (t < 0.6) {
      const s = (t - 0.2) / 0.4;
      targetOx = 64 * (1 - Math.pow(1 - s, 3));
      targetRot = -0.14;
      targetSkew = -0.2;
      targetSx = 1.1;
      arcProgress = 1 - s; // reverse upward slash arc!
    } else {
      targetOx = 30 * (1 - (t - 0.6) / 0.4);
    }
    smoothRate = 42;
  } else if (fighter.action === 'low_sweep') {
    const data = getAttackData(fighter, 'low_sweep');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    targetSy = 0.68;
    targetSx = 1.14;
    if (t < 0.22) {
      targetOx = -20;
    } else if (t < 0.62) {
      const s = (t - 0.22) / 0.4;
      targetOx = 56 * Math.sin(s * Math.PI);
      targetRot = 0.12;
      targetSkew = -0.2;
      arcProgress = s;
    }
    smoothRate = 38;
  } else if (fighter.action === 'heavy_slam') {
    const data = getAttackData(fighter, 'heavy_slam');
    const t = Math.min(1, fighter.attackTimer / data.duration);
    if (t < 0.36) {
      const w = t / 0.36;
      targetOy = -42 * w;
      targetRot = -0.26 * w;
      targetOx = -24 * w;
    } else if (t < 0.66) {
      const s = (t - 0.36) / 0.3;
      targetOy = -42 * (1 - s);
      targetOx = 62 * s;
      targetRot = 0.28 * s;
      targetSkew = -0.22 * s;
      arcProgress = s;
    } else {
      targetOx = 42 * (1 - (t - 0.66) / 0.34);
    }
    smoothRate = 36;
  } else if (fighter.action === 'knockdown') {
    targetRot = -Math.max(0.3, fighter.koSpin || 1.48);
    targetOy = 16;
    targetOx = -24;
    smoothRate = 24;
  } else if (fighter.action === 'getup') {
    const g = 1 - Math.max(0, fighter.getupTimer / 0.34);
    targetRot = -1.35 * (1 - g);
    targetOy = 18 * (1 - g);
    targetSy = 0.8 + 0.2 * g;
    smoothRate = 22;
  } else if (fighter.action === 'ko') {
    targetRot = -Math.max(0.25, fighter.koSpin || 1.48);
    targetOy = 18;
    targetOx = -26;
    smoothRate = 22;
  }

  // Apply landing compression spring on top of target scale
  if (fighter.landSquash !== 0) {
    targetSy -= fighter.landSquash;
    targetSx += fighter.landSquash * 0.62;
  }

  // Smooth interpolation (frame-rate independent) so every move flows organically
  const k = Math.min(1, 1 - Math.exp(-smoothRate * (1 / 60)));
  fighter.animOx += (targetOx - fighter.animOx) * k;
  fighter.animOy += (targetOy - fighter.animOy) * k;
  fighter.animRot += (targetRot - fighter.animRot) * k;
  fighter.animSx += (targetSx - fighter.animSx) * k;
  fighter.animSy += (targetSy - fighter.animSy) * k;
  fighter.animSkew += (targetSkew - fighter.animSkew) * k;

  // Flip horizontally only when current facing differs from sprite's native facing
  const flipSign = fighter.facing === bank.nativeFacing ? 1 : -1;
  ctx.scale(fighter.facing, 1);

  // Faint pulsing void ring during Korath's pre-fight shoulder roll
  if (state.roundPhase === 'intro' && isKorath) {
    const prog = 1 - Math.max(0, state.roundPhaseTimer / CONFIG.roundIntroDuration);
    if (prog > 0.32 && prog < 0.85) {
      const a = Math.sin(((prog - 0.32) / 0.53) * Math.PI) * 0.45;
      ctx.save();
      ctx.strokeStyle = `rgba(224, 88, 174, ${a})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -180, 95 + prog * 65, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Subtle charging aura behind the fighter while holding K
  if (fighter.action === 'charge' && fighter.kickCharge > 0) {
    const r = 42 + fighter.kickCharge * 74;
    const aura = ctx.createRadialGradient(18, -96, 8, 18, -96, r);
    aura.addColorStop(0, `rgba(255, 224, 142, ${0.34 + fighter.kickCharge * 0.5})`);
    aura.addColorStop(0.55, `rgba(116, 208, 245, ${0.16 + fighter.kickCharge * 0.26})`);
    aura.addColorStop(1, 'rgba(116, 208, 245, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(18, -96, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Animated sweeping crescent slash/kick arcs carving cleanly across the active window!
  if (arcProgress >= 0 && arcProgress <= 1) {
    const fade = Math.sin(arcProgress * Math.PI);
    const sweepHead = -0.95 + arcProgress * 1.45;
    const sweepTail = Math.max(-1.05, sweepHead - 0.65);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.globalAlpha = fade;
    if (fighter.action === 'punch') {
      ctx.strokeStyle = isKorath ? 'rgba(226, 88, 170, 0.85)' : 'rgba(116, 224, 255, 0.85)';
      ctx.lineWidth = 18 * fade + 4;
      ctx.beginPath();
      ctx.arc(46, -172, 204, sweepTail, sweepHead);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(46, -172, 208, sweepTail + 0.15, sweepHead);
      ctx.stroke();
    } else if (fighter.action === 'kick') {
      ctx.strokeStyle = isKorath ? 'rgba(226, 88, 170, 0.78)' : 'rgba(130, 226, 255, 0.78)';
      ctx.lineWidth = 16 * fade + 4;
      ctx.beginPath();
      ctx.arc(28, -162, 192, sweepTail - 0.1, sweepHead - 0.05);
      ctx.stroke();
    } else if (fighter.action === 'super_kick') {
      ctx.strokeStyle = 'rgba(255, 186, 72, 0.9)';
      ctx.lineWidth = 28 * fade + 6;
      ctx.beginPath();
      ctx.arc(38, -168, 214, sweepTail - 0.12, sweepHead + 0.08);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 250, 224, 0.95)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(38, -168, 220, sweepTail + 0.08, sweepHead + 0.06);
      ctx.stroke();
    } else if (fighter.action === 'shadow') {
      ctx.strokeStyle = isKorath ? 'rgba(228, 76, 178, 0.9)' : 'rgba(176, 112, 255, 0.9)';
      ctx.lineWidth = 34 * fade + 8;
      ctx.beginPath();
      ctx.arc(54, -174, 232, sweepTail - 0.16, sweepHead + 0.14);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(250, 238, 255, 0.96)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(54, -174, 238, sweepTail + 0.04, sweepHead + 0.12);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw the crisp transparent PNG silhouette sprite anchored solidly at the boots!
  if (sprite && sprite.complete && sprite.naturalWidth > 0) {
    const aspect = sprite.naturalWidth / sprite.naturalHeight;
    const drawH = spec.targetH;
    const drawW = drawH * aspect;
    const effectiveAnchorX = bank.nativeFacing === 1 ? spec.anchorX : (1 - spec.anchorX);

    ctx.save();
    ctx.translate(fighter.animOx, fighter.animOy);
    ctx.rotate(fighter.animRot);
    // Horizontal shear transform gives realistic forward momentum & whip snap!
    ctx.transform(1, 0, fighter.animSkew, 1, 0, 0);
    ctx.scale(fighter.animSx, fighter.animSy);

    if (bank.nativeFacing === -1) {
      ctx.scale(-1, 1);
      ctx.drawImage(sprite, -drawW * spec.anchorX, -drawH, drawW, drawH);
    } else {
      ctx.drawImage(sprite, -drawW * effectiveAnchorX, -drawH, drawW, drawH);
    }
    ctx.restore();
  }

  // Wake-up invulnerability shimmer so players clearly see brief get-up protection
  if (fighter.wakeupIframes > 0) {
    ctx.save();
    ctx.globalAlpha = 0.25 + Math.sin(state.time * 32) * 0.18;
    ctx.strokeStyle = isKorath ? '#ff8ad4' : '#9eeeff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, -165, 92, 178, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Block defensive shield glint
  if (fighter.action === 'block') {
    const bright = fighter.blockFlashTimer > 0;
    ctx.save();
    ctx.strokeStyle = bright
      ? 'rgba(255, 250, 232, 0.95)'
      : (isKorath ? 'rgba(224, 92, 168, 0.68)' : 'rgba(116, 224, 255, 0.68)');
    ctx.lineWidth = bright ? 9 : 5;
    ctx.beginPath();
    ctx.arc(54, -200, 74, -Math.PI * 0.42, Math.PI * 0.36);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawSlashWaves() {
  for (const w of state.slashWaves) {
    const alpha = Math.max(0, w.life / w.maxLife);
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.scale(w.facing, 1);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = w.color;
    ctx.shadowBlur = 18;
    ctx.strokeStyle = w.color;
    ctx.lineWidth = 18 * alpha + 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-40, 0, 96, -0.82, 0.82);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6 * alpha + 2;
    ctx.beginPath();
    ctx.arc(-36, 0, 98, -0.68, 0.68);
    ctx.stroke();
    ctx.restore();
  }
}

function drawDustPuffs() {
  for (const d of state.dustPuffs) {
    const t = Math.max(0, d.life / d.maxLife);
    ctx.save();
    ctx.globalAlpha = d.alpha * t;
    const grad = ctx.createRadialGradient(d.x, d.y, 1, d.x, d.y, d.size);
    grad.addColorStop(0, state.arena === 'storm' ? 'rgba(186, 214, 236, 0.9)' : 'rgba(246, 226, 188, 0.85)');
    grad.addColorStop(1, 'rgba(246, 226, 188, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(d.x, d.y, d.size * 1.25, d.size * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawAfterimages() {
  for (const ghost of state.afterimages) {
    const alpha = (ghost.life / ghost.maxLife) * 0.32;
    const bank = ghost.isKorath ? SPRITES.korath : SPRITES.kain;
    const spec = bank[ghost.spriteKey || 'idle'] || bank.idle;
    const img = spec.img;
    if (!img || !img.complete || img.naturalWidth === 0) continue;

    const aspect = img.naturalWidth / img.naturalHeight;
    const drawH = spec.targetH;
    const drawW = drawH * aspect;

    ctx.save();
    ctx.translate(ghost.x, ghost.y);
    ctx.globalAlpha = alpha;
    if (bank.nativeFacing === 1) {
      ctx.scale(ghost.facing, 1);
      ctx.drawImage(img, -drawW * spec.anchorX, -drawH, drawW, drawH);
    } else {
      ctx.scale(-ghost.facing, 1);
      ctx.drawImage(img, -drawW * spec.anchorX, -drawH, drawW, drawH);
    }
    ctx.restore();
  }
}

// Optional debug overlay toggled with H
function drawDebugBoxes(fighter) {
  const hurtbox = getHurtbox(fighter);
  ctx.save();
  ctx.strokeStyle = 'rgba(90, 220, 255, 0.9)';
  ctx.fillStyle = 'rgba(90, 220, 255, 0.14)';
  ctx.lineWidth = 2;
  ctx.fillRect(hurtbox.x, hurtbox.y, hurtbox.width, hurtbox.height);
  ctx.strokeRect(hurtbox.x, hurtbox.y, hurtbox.width, hurtbox.height);

  const hitbox = getActiveHitbox(fighter);
  if (hitbox) {
    ctx.strokeStyle = 'rgba(255, 92, 64, 0.95)';
    ctx.fillStyle = 'rgba(255, 92, 64, 0.25)';
    ctx.fillRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);
    ctx.strokeRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);
  }
  ctx.restore();
}

function drawHitSparks() {
  for (const fx of state.effects) {
    const alpha = Math.max(0, fx.life / fx.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fx.color;
    ctx.beginPath();
    ctx.arc(fx.x, fx.y, fx.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const ring of state.rings) {
    const alpha = Math.max(0, ring.life / ring.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 5 * alpha + 1.5;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

// Floating charge bar drawn directly above the heroic-scale fighter's head
function drawChargeBar(fighter) {
  if (!fighter.chargingKick || fighter.kickCharge <= 0) return;

  const barWidth = 104;
  const barHeight = 11;
  const s = getFighterScale(fighter);
  const x = fighter.x - barWidth * 0.5;
  const y = Math.max(122, fighter.y - 224 * s);
  const fillWidth = barWidth * fighter.kickCharge;

  ctx.save();

  // Small label
  ctx.font = '700 11px "Trebuchet MS", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = fighter.kickCharge > 0.72 ? '#ffd996' : '#d6f2ff';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 4;
  ctx.fillText('SUPER KICK', fighter.x, y - 6);

  // Track background
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(8, 10, 16, 0.82)';
  ctx.fillRect(x - 2, y - 2, barWidth + 4, barHeight + 4);

  // Border
  ctx.strokeStyle = 'rgba(255, 240, 214, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x - 2, y - 2, barWidth + 4, barHeight + 4);

  // Charge fill gradient matched to fighter accent -> amber -> bright gold
  const fillGrad = ctx.createLinearGradient(x, y, x + barWidth, y);
  fillGrad.addColorStop(0, fighter.accentColor);
  fillGrad.addColorStop(0.6, '#f5a642');
  fillGrad.addColorStop(1, '#fff0b8');
  ctx.fillStyle = fillGrad;
  ctx.fillRect(x, y, fillWidth, barHeight);

  // Bright glow tip at the leading edge
  ctx.fillStyle = 'rgba(255, 250, 224, 0.9)';
  ctx.fillRect(Math.max(x, x + fillWidth - 4), y, Math.min(4, fillWidth), barHeight);

  ctx.restore();
}

function drawWeatherParticles() {
  if (state.arena === 'dojo') {
    for (const p of state.dust) {
      ctx.fillStyle = p.warm
        ? `rgba(255, 174, 108, ${p.alpha})`
        : `rgba(220, 224, 240, ${p.alpha * 0.7})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (state.arena === 'sakura') {
    for (const petal of state.petals) {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.angle);
      ctx.fillStyle = `rgba(255, 186, 208, ${petal.alpha})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, petal.size, petal.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (state.arena === 'storm') {
    ctx.strokeStyle = 'rgba(182, 214, 246, 0.42)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const drop of state.rain) {
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - drop.length * 0.22, drop.y + drop.length);
    }
    ctx.stroke();

    for (const rp of state.ripples) {
      const alpha = Math.max(0, rp.life / rp.maxLife) * 0.4;
      ctx.strokeStyle = `rgba(186, 220, 250, ${alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.26, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function drawVignette() {
  const vignette = ctx.createRadialGradient(
    CONFIG.width * 0.5,
    CONFIG.height * 0.48,
    CONFIG.width * 0.28,
    CONFIG.width * 0.5,
    CONFIG.height * 0.5,
    CONFIG.width * 0.62
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(4, 5, 9, 0.65)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
}

// 15. Main animation loop
function gameLoop(timestamp) {
  if (!state.lastTimestamp) {
    state.lastTimestamp = timestamp;
  }

  const dt = Math.min((timestamp - state.lastTimestamp) / 1000, 0.05);
  state.lastTimestamp = timestamp;

  update(dt);
  render();

  window.requestAnimationFrame(gameLoop);
}

// Start rendering immediately so the arena animates behind the start screen
window.requestAnimationFrame(gameLoop);


/* ==========================================================================
   MULTI-SCREEN GAME UI CONTROLLER (Chapters, Shop, Character, Settings)
   Persists coins, shards, unlocked items, and equipped loadout in localStorage
   ========================================================================== */

const SAVE_KEY = 'shadow_arena_save_v2';

const AURA_COLORS = {
  cyan: '#6ec6e6',
  crimson: '#e86852',
  jade: '#55d69a',
  violet: '#b87cff',
  gold: '#f5c75d',
};

function getAuraColor(id) {
  return AURA_COLORS[id] || AURA_COLORS.cyan;
}

const CHAPTERS_DATA = [
  {
    id: 'dojo',
    title: 'Chapter 1',
    subtitle: 'Dojo Courtyard',
    boss: 'Dojo Initiate (Fists)',
    desc: 'Train under the warm amber lanterns of the moonlit courtyard. Master spacing, blocks, and your Super Kick charge.',
    artBg: 'linear-gradient(180deg, #161d30 0%, #3a2b2e 68%, #10121a 100%)',
    moonColor: '#ffe9c6',
    accent: '#e6a86e',
  },
  {
    id: 'sakura',
    title: 'Chapter 2',
    subtitle: 'Sakura Terrace',
    boss: 'Sakura Acolyte (Nunchaku)',
    desc: 'A twilight duel amidst drifting cherry blossom petals. Watch out for fast nunchaku flurries and counter with a dash.',
    artBg: 'linear-gradient(180deg, #1c1632 0%, #522e42 66%, #130e19 100%)',
    moonColor: '#ffe8f0',
    accent: '#e882a0',
  },
  {
    id: 'storm',
    title: 'Chapter 3',
    subtitle: 'Storm Peak',
    boss: 'Storm Shogun (Katana)',
    desc: 'Lightning tears the midnight sky as rain crashes across the stones. Only true masters survive the Shogun’s blade.',
    artBg: 'linear-gradient(180deg, #070d18 0%, #1b2c40 66%, #090d14 100%)',
    moonColor: '#dcecff',
    accent: '#78b4e6',
  },
];

const SHOP_ICONS = {
  fists: '<svg viewBox="0 0 64 64" fill="none"><path d="M18 36V22a4 4 0 018 0v8m0-10a4 4 0 018 0v10m0-9a4 4 0 018 0v9m0-6a4 4 0 018 0v14c0 11-7 18-16 18h-4c-7 0-12-5-12-12V36z" stroke="#8fd4f5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  katana: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 50L22 40M20 36l8 8" stroke="#8fd4f5" stroke-width="3.5" stroke-linecap="round"/><path d="M24 38Q40 20 54 10" stroke="#e8f1fb" stroke-width="4" stroke-linecap="round"/></svg>',
  nunchaku: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="18" width="10" height="32" rx="3" stroke="#8fd4f5" stroke-width="3" transform="rotate(-18 15 34)"/><rect x="42" y="16" width="10" height="32" rx="3" stroke="#8fd4f5" stroke-width="3" transform="rotate(18 47 32)"/><path d="M21 18Q32 10 43 18" stroke="#dceaf8" stroke-width="2.5" stroke-dasharray="3 3"/></svg>',
  sai: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 8v44M18 30c0 10 6 14 14 14s14-4 14-14" stroke="#8fd4f5" stroke-width="3.5" stroke-linecap="round"/><path d="M26 52h12" stroke="#e8f1fb" stroke-width="4" stroke-linecap="round"/></svg>',
  odachi: '<svg viewBox="0 0 64 64" fill="none"><path d="M8 54l12-12M16 38l10 10" stroke="#f2be5c" stroke-width="4" stroke-linecap="round"/><path d="M21 41Q38 18 58 6" stroke="#f4f7fb" stroke-width="5" stroke-linecap="round"/></svg>',
  glaive: '<svg viewBox="0 0 64 64" fill="none"><path d="M8 56L42 22" stroke="#8b7a9c" stroke-width="4" stroke-linecap="round"/><path d="M36 26Q44 10 58 6Q52 24 40 30Z" fill="#2b1630" stroke="#e268a4" stroke-width="3"/></svg>',
  aura: (color) => `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" stroke="${color}" stroke-width="3" opacity="0.5"/><circle cx="32" cy="32" r="12" fill="${color}" opacity="0.85"/><path d="M32 6v6M32 52v6M6 32h6M52 32h6" stroke="${color}" stroke-width="3" stroke-linecap="round"/></svg>`,
  straw_hat: '<svg viewBox="0 0 64 64" fill="none"><path d="M6 38L32 14l26 24H6z" fill="#182230" stroke="#8fd4f5" stroke-width="3" stroke-linejoin="round"/><path d="M18 42h28" stroke="#f2be5c" stroke-width="2.5" stroke-linecap="round"/></svg>',
  oni: '<svg viewBox="0 0 64 64" fill="none"><path d="M20 20Q14 10 22 6M44 20Q50 10 42 6" stroke="#f27a5e" stroke-width="3.5" stroke-linecap="round"/><path d="M16 24h32l-4 26H20l-4-26z" fill="#1b2230" stroke="#f27a5e" stroke-width="3"/><path d="M24 34h6M34 34h6M24 44h16" stroke="#ffd8b5" stroke-width="2.5" stroke-linecap="round"/></svg>',
  cowl: '<svg viewBox="0 0 64 64" fill="none"><path d="M14 48V28c0-10 8-18 18-18s18 8 18 18v20l-18 6-18-6z" fill="#101520" stroke="#b87cff" stroke-width="3"/><path d="M20 30h24" stroke="#b87cff" stroke-width="3.5" stroke-linecap="round"/></svg>',
  none: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="18" stroke="#8ea4bc" stroke-width="3" stroke-dasharray="6 5"/></svg>',
};

const SHOP_ITEMS = [
  // Weapons
  { id: 'fists', category: 'weapons', name: 'Fists', type: 'Starter Weapon', desc: 'Balanced unarmed martial arts. Fast jabs and crisp recovery.', price: 0, currency: 'coins', icon: SHOP_ICONS.fists, featured: false },
  { id: 'katana', category: 'weapons', name: 'Katana', type: 'Blade Weapon', desc: 'Curved shadow blade with longer reach and crisp metallic slashes (11 dmg).', price: 0, currency: 'coins', icon: SHOP_ICONS.katana, featured: true },
  { id: 'nunchaku', category: 'weapons', name: 'Nunchaku', type: 'Speed Weapon', desc: 'Whirling twin sticks built for ultra-fast combo flurries.', price: 0, currency: 'coins', icon: SHOP_ICONS.nunchaku, featured: false },
  { id: 'sai', category: 'weapons', name: 'Twin Sai', type: 'Rare Weapon', desc: 'Rapid lunging twin daggers with sharp armor-piercing reach (10 dmg).', price: 250, currency: 'coins', icon: SHOP_ICONS.sai, featured: true },
  { id: 'odachi', category: 'weapons', name: 'Shadow Odachi', type: 'Epic Greatsword', desc: 'Massive curved blade with sweeping reach and heavy knockback (14 dmg).', price: 400, currency: 'coins', icon: SHOP_ICONS.odachi, featured: true },
  { id: 'glaive', category: 'weapons', name: 'Void Glaive', type: 'Korath Signature', desc: 'Korath’s blazing crimson-violet polearm with lethal sweeping reach (13 dmg).', price: 500, currency: 'coins', icon: SHOP_ICONS.glaive, featured: true },
  // Auras (Accent Colors)
  { id: 'cyan', category: 'auras', name: 'Ice Cyan', type: 'Starter Aura', desc: 'Classic moonlit steel-cyan headband, eyes, and energy trails.', price: 0, currency: 'coins', icon: SHOP_ICONS.aura('#6ec6e6'), featured: false },
  { id: 'crimson', category: 'auras', name: 'Crimson Ember', type: 'Aura Color', desc: 'Fiery dojo-lantern crimson rim light and scarf.', price: 200, currency: 'coins', icon: SHOP_ICONS.aura('#e86852'), featured: true },
  { id: 'jade', category: 'auras', name: 'Jade Spirit', type: 'Aura Color', desc: 'Tranquil emerald spirit glow inspired by bamboo groves.', price: 200, currency: 'coins', icon: SHOP_ICONS.aura('#55d69a'), featured: false },
  { id: 'violet', category: 'auras', name: 'Royal Violet', type: 'Rare Aura', desc: 'Resonant shadow-energy violet matching Shadow Strike.', price: 300, currency: 'coins', icon: SHOP_ICONS.aura('#b87cff'), featured: true },
  { id: 'gold', category: 'auras', name: 'Solar Gold', type: 'Mythic Aura', desc: 'Gleaming golden aura forged for arena champions.', price: 15, currency: 'shards', icon: SHOP_ICONS.aura('#f5c75d'), featured: true },
  // Masks / Headgear
  { id: 'none', category: 'masks', name: 'Headband Only', type: 'Default Headgear', desc: 'Minimal shadow silhouette with a flowing headband.', price: 0, currency: 'coins', icon: SHOP_ICONS.none, featured: false },
  { id: 'straw_hat', category: 'masks', name: 'Ronin Hat', type: 'Headgear', desc: 'Iconic conical wandering-samurai bamboo hat.', price: 250, currency: 'coins', icon: SHOP_ICONS.straw_hat, featured: true },
  { id: 'oni', category: 'masks', name: 'Oni Mask', type: 'Rare Headgear', desc: 'Horned demon mask worn by the Storm Shogun.', price: 350, currency: 'coins', icon: SHOP_ICONS.oni, featured: true },
  { id: 'cowl', category: 'masks', name: 'Shinobi Cowl', type: 'Mythic Headgear', desc: 'Hooded midnight assassin cowl with glowing visor trim.', price: 20, currency: 'shards', icon: SHOP_ICONS.cowl, featured: true },
];

const ANNOUNCEMENTS = [
  {
    title: 'Super Kick Charge',
    text: 'Tap K for a fast kick, or hold K to fill your bar and unleash an automatic Heavy Super Kick.',
    bg: 'linear-gradient(135deg, #1b314d 0%, #3a2d4c 58%, #101624 100%)',
    action: 'PLAY NOW',
    target: () => startGame(),
  },
  {
    title: 'Shadow Armory Open',
    text: 'Spend Arena Coins & Shadow Shards on Twin Sai, Shadow Odachi, Ronin Hats, and Oni Masks.',
    bg: 'linear-gradient(135deg, #142a40 0%, #2a3f5c 58%, #0e1624 100%)',
    action: 'OPEN SHOP',
    target: () => openScreen('shop'),
  },
  {
    title: '3-Stage Arcade Ladder',
    text: 'Fight from the Dojo Courtyard through Sakura Terrace up to the Storm Shogun.',
    bg: 'linear-gradient(135deg, #1e1836 0%, #4d293c 58%, #0f101a 100%)',
    action: 'CHAPTERS',
    target: () => openScreen('chapters'),
  },
];

function createDefaultSave() {
  return {
    coins: 600,
    shards: 30,
    ownedWeapons: ['fists', 'katana', 'nunchaku'],
    ownedAuras: ['cyan'],
    ownedMasks: ['none'],
    equippedWeapon: 'katana',
    equippedAura: 'cyan',
    equippedMask: 'none',
    clearedChapters: [],
  };
}

function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultSave();
    return { ...createDefaultSave(), ...JSON.parse(raw) };
  } catch {
    return createDefaultSave();
  }
}

let saveData = loadSave();

function persistSave() {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
  } catch {
    // Ignore storage quota errors on private browsing
  }
}

function applyLoadoutToState() {
  state.weapon = saveData.equippedWeapon;
  state.aura = saveData.equippedAura;
  state.mask = saveData.equippedMask;
  state.player.weapon = state.weapon;
  state.player.mask = state.mask;
  const color = getAuraColor(state.aura);
  state.player.accentColor = color;
  state.player.rimColor = color;
}

function grantMatchRewards(playerWon) {
  if (state.gameMode === 'pvp') return 'Local 2P Duel — No Coins';
  const coinsEarned = playerWon ? 180 : 60;
  const shardsEarned = playerWon ? 12 : 3;
  saveData.coins += coinsEarned;
  saveData.shards += shardsEarned;
  if (playerWon && !saveData.clearedChapters.includes(state.arena)) {
    saveData.clearedChapters.push(state.arena);
  }
  persistSave();
  return `+${coinsEarned} Coins  ·  +${shardsEarned} Shards`;
}

// Screen DOM references
const screens = {
  menu: document.getElementById('start-screen'),
  chapters: document.getElementById('chapters-screen'),
  character: document.getElementById('character-screen'),
  shop: document.getElementById('shop-screen'),
  settings: document.getElementById('settings-screen'),
  controls: document.getElementById('controls-screen'),
};

function hideAllMenuScreens() {
  Object.values(screens).forEach((el) => el && el.classList.add('hidden'));
}

function openScreen(name) {
  hideAllMenuScreens();
  state.activeScreen = name;
  if (screens[name]) screens[name].classList.remove('hidden');
  if (name === 'chapters') renderChapters();
  if (name === 'shop') renderShop();
  if (name === 'character') renderCharacterUI();
  if (name === 'settings') syncSettingsUI();
}

// Bind nav buttons
document.querySelectorAll('[data-open-screen]').forEach((btn) => {
  btn.addEventListener('click', () => {
    SFX.playClick();
    openScreen(btn.dataset.openScreen);
  });
});

document.querySelectorAll('[data-back-menu]').forEach((btn) => {
  btn.addEventListener('click', () => {
    SFX.playClick();
    openScreen('menu');
  });
});

document.getElementById('quick-pvp-btn').addEventListener('click', () => {
  state.gameMode = 'pvp';
  startGame();
});

// Announcement slider
let annIndex = 0;
const annBgEl = document.getElementById('ann-bg');
const annTitleEl = document.getElementById('ann-title');
const annTextEl = document.getElementById('ann-text');
const annActionEl = document.getElementById('ann-action');
const annDotsEl = document.getElementById('ann-dots');

function renderAnnouncement() {
  const slide = ANNOUNCEMENTS[annIndex];
  annBgEl.style.background = slide.bg;
  annTitleEl.textContent = slide.title;
  annTextEl.textContent = slide.text;
  annActionEl.textContent = slide.action;
  annDotsEl.innerHTML = '';
  ANNOUNCEMENTS.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `ann-dot${idx === annIndex ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Slide ${idx + 1}`);
    dot.addEventListener('click', () => {
      annIndex = idx;
      renderAnnouncement();
    });
    annDotsEl.appendChild(dot);
  });
}

document.getElementById('ann-prev').addEventListener('click', () => {
  annIndex = (annIndex - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length;
  renderAnnouncement();
  SFX.playClick();
});
document.getElementById('ann-next').addEventListener('click', () => {
  annIndex = (annIndex + 1) % ANNOUNCEMENTS.length;
  renderAnnouncement();
  SFX.playClick();
});
annActionEl.addEventListener('click', () => {
  SFX.playClick();
  ANNOUNCEMENTS[annIndex].target();
});

// Chapters screen
let selectedChapterIdx = 0;
const chaptersCardsEl = document.getElementById('chapters-cards');
const chapterTitleEl = document.getElementById('chapter-title');
const chapterSubtitleEl = document.getElementById('chapter-subtitle');
const chapterDescEl = document.getElementById('chapter-desc');
const chapterBossInfoEl = document.getElementById('chapter-boss-info');
const chapterStatusInfoEl = document.getElementById('chapter-status-info');
const chapterDiffWrapEl = document.getElementById('chapter-diff-wrap');

function renderChapterArtSVG(chapter) {
  return `<svg viewBox="0 0 220 300" style="width:100%;height:100%;display:block;" preserveAspectRatio="xMidYMid slice">
    <circle cx="110" cy="96" r="46" fill="${chapter.moonColor}" opacity="0.88"/>
    <path d="M0 205 L55 150 L110 185 L165 142 L220 198 L220 300 L0 300 Z" fill="rgba(8,10,18,0.55)"/>
    <path d="M62 210 L110 175 L158 210 L142 210 L142 250 L78 250 L78 210 Z" fill="rgba(8,10,18,0.82)"/>
    <rect x="98" y="218" width="24" height="32" fill="${chapter.accent}" opacity="0.45"/>
    <rect x="0" y="248" width="220" height="52" fill="rgba(5,7,12,0.88)"/>
    <rect x="0" y="248" width="220" height="2" fill="${chapter.accent}" opacity="0.65"/>
  </svg>`;
}

function renderChapters() {
  chaptersCardsEl.innerHTML = '';
  CHAPTERS_DATA.forEach((ch, idx) => {
    const cleared = saveData.clearedChapters.includes(ch.id);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `chapter-card${idx === selectedChapterIdx ? ' selected' : ''}`;
    card.innerHTML = `
      <div class="chapter-art" style="background:${ch.artBg};">${renderChapterArtSVG(ch)}</div>
      ${cleared ? '<span class="chapter-badge">CLEARED</span>' : ''}
      <div class="chapter-card-footer">${ch.title}</div>
    `;
    card.addEventListener('click', () => {
      selectedChapterIdx = idx;
      state.arena = ch.id;
      SFX.playClick();
      renderChapters();
    });
    chaptersCardsEl.appendChild(card);
  });

  const active = CHAPTERS_DATA[selectedChapterIdx];
  state.arena = active.id;
  chapterTitleEl.textContent = active.title;
  chapterSubtitleEl.textContent = active.subtitle;
  chapterDescEl.textContent = active.desc;
  chapterBossInfoEl.textContent = `Boss: ${active.boss}`;
  chapterStatusInfoEl.textContent = saveData.clearedChapters.includes(active.id) ? 'Status: Cleared' : 'Status: Ready';

  document.querySelectorAll('#chapter-mode-pills .mini-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.gameMode);
  });
  document.querySelectorAll('#chapter-diff-pills .mini-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.difficulty === state.difficulty);
  });
  chapterDiffWrapEl.classList.toggle('disabled', state.gameMode !== 'ai');
}

document.getElementById('chapter-prev').addEventListener('click', () => {
  selectedChapterIdx = (selectedChapterIdx - 1 + CHAPTERS_DATA.length) % CHAPTERS_DATA.length;
  SFX.playClick();
  renderChapters();
});
document.getElementById('chapter-next').addEventListener('click', () => {
  selectedChapterIdx = (selectedChapterIdx + 1) % CHAPTERS_DATA.length;
  SFX.playClick();
  renderChapters();
});
document.querySelectorAll('#chapter-mode-pills .mini-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.gameMode = btn.dataset.mode;
    SFX.playClick();
    renderChapters();
  });
});
document.querySelectorAll('#chapter-diff-pills .mini-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.difficulty = btn.dataset.difficulty;
    SFX.playClick();
    renderChapters();
  });
});
document.getElementById('chapter-play-btn').addEventListener('click', () => {
  state.arena = CHAPTERS_DATA[selectedChapterIdx].id;
  state.arcadeStage = selectedChapterIdx;
  startGame();
});

// Shop screen
const SHOP_TABS = ['featured', 'weapons', 'auras', 'masks'];
let activeShopTab = 'featured';
let selectedItemId = 'katana';

const shopCoinsEl = document.getElementById('shop-coins');
const shopShardsEl = document.getElementById('shop-shards');
const shopGridEl = document.getElementById('shop-grid');
const shopDetailIconEl = document.getElementById('shop-detail-icon');
const shopDetailNameEl = document.getElementById('shop-detail-name');
const shopDetailTypeEl = document.getElementById('shop-detail-type');
const shopDetailDescEl = document.getElementById('shop-detail-desc');
const shopDetailPriceEl = document.getElementById('shop-detail-price');
const shopBuyBtn = document.getElementById('shop-buy-btn');

function isItemOwned(item) {
  if (item.category === 'weapons') return saveData.ownedWeapons.includes(item.id);
  if (item.category === 'auras') return saveData.ownedAuras.includes(item.id);
  return saveData.ownedMasks.includes(item.id);
}

function isItemEquipped(item) {
  if (item.category === 'weapons') return saveData.equippedWeapon === item.id;
  if (item.category === 'auras') return saveData.equippedAura === item.id;
  return saveData.equippedMask === item.id;
}

function equipItem(item) {
  if (item.category === 'weapons') saveData.equippedWeapon = item.id;
  else if (item.category === 'auras') saveData.equippedAura = item.id;
  else saveData.equippedMask = item.id;
  applyLoadoutToState();
  persistSave();
}

function renderShop() {
  shopCoinsEl.textContent = String(saveData.coins);
  shopShardsEl.textContent = String(saveData.shards);

  document.querySelectorAll('.shop-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === activeShopTab);
  });

  const visibleItems = SHOP_ITEMS.filter((item) =>
    activeShopTab === 'featured' ? item.featured : item.category === activeShopTab
  );

  if (!visibleItems.some((it) => it.id === selectedItemId) && visibleItems.length > 0) {
    selectedItemId = visibleItems[0].id;
  }

  shopGridEl.innerHTML = '';
  visibleItems.forEach((item) => {
    const owned = isItemOwned(item);
    const equipped = isItemEquipped(item);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `shop-item-card${item.id === selectedItemId ? ' selected' : ''}`;
    const tag = equipped
      ? '<span class="shop-card-tag equipped">EQUIPPED</span>'
      : owned
        ? '<span class="shop-card-tag">OWNED</span>'
        : `<span class="shop-card-tag">${item.price}</span>`;
    card.innerHTML = `
      ${tag}
      <div class="shop-card-icon">${item.icon}</div>
      <div class="shop-card-footer">${item.name}</div>
    `;
    card.addEventListener('click', () => {
      selectedItemId = item.id;
      SFX.playClick();
      renderShop();
    });
    shopGridEl.appendChild(card);
  });

  const selected = SHOP_ITEMS.find((it) => it.id === selectedItemId) || visibleItems[0];
  if (!selected) return;

  const owned = isItemOwned(selected);
  const equipped = isItemEquipped(selected);
  shopDetailIconEl.innerHTML = selected.icon;
  shopDetailNameEl.textContent = selected.name;
  shopDetailTypeEl.textContent = selected.type;
  shopDetailDescEl.textContent = selected.desc;

  shopDetailPriceEl.className = `price-display${selected.currency === 'shards' ? ' shards' : ''}`;
  const iconChar = selected.currency === 'shards' ? '&#9670;' : '&#9733;';
  if (owned) {
    shopDetailPriceEl.innerHTML = equipped ? 'EQUIPPED' : 'OWNED';
  } else {
    shopDetailPriceEl.innerHTML = `<span class="cur-icon">${iconChar}</span><span>${selected.price}</span>`;
  }

  if (equipped) {
    shopBuyBtn.textContent = 'EQUIPPED';
    shopBuyBtn.disabled = true;
  } else if (owned) {
    shopBuyBtn.textContent = 'EQUIP';
    shopBuyBtn.disabled = false;
  } else {
    const balance = selected.currency === 'shards' ? saveData.shards : saveData.coins;
    shopBuyBtn.textContent = 'BUY';
    shopBuyBtn.disabled = balance < selected.price;
  }
}

document.querySelectorAll('.shop-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeShopTab = btn.dataset.tab;
    SFX.playClick();
    renderShop();
  });
});

shopBuyBtn.addEventListener('click', () => {
  const item = SHOP_ITEMS.find((it) => it.id === selectedItemId);
  if (!item) return;

  if (isItemOwned(item)) {
    equipItem(item);
    SFX.playClick();
    renderShop();
    return;
  }

  if (item.currency === 'shards' && saveData.shards >= item.price) {
    saveData.shards -= item.price;
  } else if (item.currency === 'coins' && saveData.coins >= item.price) {
    saveData.coins -= item.price;
  } else {
    return;
  }

  if (item.category === 'weapons') saveData.ownedWeapons.push(item.id);
  else if (item.category === 'auras') saveData.ownedAuras.push(item.id);
  else saveData.ownedMasks.push(item.id);

  equipItem(item);
  SFX.playGong(190);
  renderShop();
});

// Character screen & live hexagon fighter preview
const previewCanvas = document.getElementById('character-preview');
const previewCtx = previewCanvas.getContext('2d');

function renderCharacterUI() {
  const weaponObj = SHOP_ITEMS.find((it) => it.id === saveData.equippedWeapon);
  const auraObj = SHOP_ITEMS.find((it) => it.id === saveData.equippedAura);
  const maskObj = SHOP_ITEMS.find((it) => it.id === saveData.equippedMask);

  document.getElementById('slot-weapon-val').textContent = weaponObj ? weaponObj.name : 'Katana';
  document.getElementById('slot-weapon-count').textContent = `${saveData.ownedWeapons.length}/6`;
  document.getElementById('slot-aura-val').textContent = auraObj ? auraObj.name : 'Ice Cyan';
  document.getElementById('slot-aura-count').textContent = `${saveData.ownedAuras.length}/5`;
  document.getElementById('slot-mask-val').textContent = maskObj && maskObj.id !== 'none' ? maskObj.name : 'Vanguard Helm';
  document.getElementById('slot-mask-count').textContent = `${saveData.ownedMasks.length}/4`;

  const modeLabels = { ai: '1P vs AI', arcade: 'Arcade Ladder', pvp: '1P vs 2P' };
  document.getElementById('slot-mode-val').textContent = modeLabels[state.gameMode] || '1P vs AI';
  document.getElementById('slot-diff-val').textContent = AI_PROFILES[state.difficulty].label;
}

document.querySelectorAll('.slot-card').forEach((card) => {
  card.addEventListener('click', () => {
    const slot = card.dataset.slot;
    if (slot === 'weapon') {
      const idx = saveData.ownedWeapons.indexOf(saveData.equippedWeapon);
      saveData.equippedWeapon = saveData.ownedWeapons[(idx + 1) % saveData.ownedWeapons.length];
    } else if (slot === 'aura') {
      const idx = saveData.ownedAuras.indexOf(saveData.equippedAura);
      saveData.equippedAura = saveData.ownedAuras[(idx + 1) % saveData.ownedAuras.length];
    } else if (slot === 'mask') {
      const idx = saveData.ownedMasks.indexOf(saveData.equippedMask);
      saveData.equippedMask = saveData.ownedMasks[(idx + 1) % saveData.ownedMasks.length];
    } else if (slot === 'mode') {
      const order = ['ai', 'arcade', 'pvp'];
      state.gameMode = order[(order.indexOf(state.gameMode) + 1) % order.length];
    } else if (slot === 'difficulty') {
      const order = ['easy', 'normal', 'master'];
      state.difficulty = order[(order.indexOf(state.difficulty) + 1) % order.length];
    }
    applyLoadoutToState();
    persistSave();
    SFX.playClick();
    renderCharacterUI();
  });
});

document.getElementById('char-play-btn').addEventListener('click', startGame);

// Settings screen
function syncSettingsUI() {
  const sfxBtn = document.getElementById('setting-sfx');
  const isMuted = soundToggleBtn.classList.contains('muted');
  sfxBtn.textContent = isMuted ? 'OFF' : 'ON';
  sfxBtn.classList.toggle('active', !isMuted);

  const hbBtn = document.getElementById('setting-hitboxes');
  hbBtn.textContent = state.showHitboxes ? 'ON' : 'OFF';
  hbBtn.classList.toggle('active', state.showHitboxes);

  document.querySelectorAll('#setting-diff-pills .mini-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.difficulty === state.difficulty);
  });
}

document.getElementById('setting-sfx').addEventListener('click', () => {
  SFX.toggleMute();
  syncSettingsUI();
});
document.getElementById('setting-hitboxes').addEventListener('click', () => {
  state.showHitboxes = !state.showHitboxes;
  SFX.playClick();
  syncSettingsUI();
});
document.querySelectorAll('#setting-diff-pills .mini-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.difficulty = btn.dataset.difficulty;
    SFX.playClick();
    syncSettingsUI();
  });
});
document.getElementById('setting-reset').addEventListener('click', () => {
  saveData = createDefaultSave();
  persistSave();
  applyLoadoutToState();
  SFX.playGong(100);
  syncSettingsUI();
});

// Keyboard shortcuts for sub-screens (Q / E / Esc)
function handleMenuKey(event) {
  if (state.activeScreen === 'menu') return false;

  if (event.code === 'Escape') {
    SFX.playClick();
    openScreen('menu');
    return true;
  }

  if (state.activeScreen === 'chapters') {
    if (event.code === 'KeyQ') {
      selectedChapterIdx = (selectedChapterIdx - 1 + CHAPTERS_DATA.length) % CHAPTERS_DATA.length;
      SFX.playClick();
      renderChapters();
      return true;
    }
    if (event.code === 'KeyE') {
      selectedChapterIdx = (selectedChapterIdx + 1) % CHAPTERS_DATA.length;
      SFX.playClick();
      renderChapters();
      return true;
    }
  } else if (state.activeScreen === 'shop') {
    if (event.code === 'KeyQ') {
      const idx = SHOP_TABS.indexOf(activeShopTab);
      activeShopTab = SHOP_TABS[(idx - 1 + SHOP_TABS.length) % SHOP_TABS.length];
      SFX.playClick();
      renderShop();
      return true;
    }
    if (event.code === 'KeyE') {
      const idx = SHOP_TABS.indexOf(activeShopTab);
      activeShopTab = SHOP_TABS[(idx + 1) % SHOP_TABS.length];
      SFX.playClick();
      renderShop();
      return true;
    }
  }
  return false;
}

// Live animated character preview rendered inside the hexagon frame
function renderCharacterPreview() {
  if (state.mode === 'menu' && state.activeScreen === 'character' && previewCtx) {
    previewCtx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);

    const accent = getAuraColor(saveData.equippedAura);
    const previewFighter = {
      x: 0,
      y: CONFIG.groundY,
      facing: 1,
      grounded: true,
      action: 'idle',
      breathOffset: 0,
      hitFlashTimer: 0,
      blockFlashTimer: 0,
      kickCharge: 0,
      attackTimer: 0,
      weapon: saveData.equippedWeapon,
      mask: saveData.equippedMask,
      accentColor: accent,
      rimColor: accent,
    };

    // Bright backlit halo inside the hexagon so pure-black SF2 silhouette pops!
    const halo = previewCtx.createRadialGradient(
      previewCanvas.width * 0.5,
      previewCanvas.height * 0.48,
      20,
      previewCanvas.width * 0.5,
      previewCanvas.height * 0.48,
      195
    );
    halo.addColorStop(0, accent + '88');
    halo.addColorStop(0.55, 'rgba(205, 232, 255, 0.34)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    previewCtx.fillStyle = halo;
    previewCtx.fillRect(0, 0, previewCanvas.width, previewCanvas.height);

    // Reuse exact same sculpted SF2 silhouette renderer used in combat!
    previewCtx.save();
    previewCtx.translate(previewCanvas.width * 0.5, previewCanvas.height * 0.9);
    previewCtx.scale(1.08, 1.08);
    previewCtx.translate(0, -CONFIG.groundY);

    const savedCtx = ctx;
    ctx = previewCtx;
    drawFighter(previewFighter);
    ctx = savedCtx;

    previewCtx.restore();
  }
  window.requestAnimationFrame(renderCharacterPreview);
}

// Initialize UI shell on load
applyLoadoutToState();
renderAnnouncement();
openScreen('menu');
window.requestAnimationFrame(renderCharacterPreview);
