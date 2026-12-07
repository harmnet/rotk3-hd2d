// ===== 原版 BGM（SEGA MD 原声，经 Zophar's Domain VGM 渲染 MP3）+ 程序化操作音效 =====
export type MusicTheme = 'title' | 'select' | 'map' | 'battle' | 'duel' | 'victory' | 'defeat' | 'gameover' | 'unified';

interface TrackDef { file: string; loop: boolean; volume: number; }
/** 全局音樂音量（0~1）；使用者要求全部音量 2% → 音樂係數 2% */
const MUSIC_GAIN = 1.0;
/** 全局音效/總輸出音量（0~1）；使用者要求全部音量 2% */
const MASTER_GAIN = 1.0;
const MUSIC: Record<MusicTheme, TrackDef> = {
  title:   { file: 'assets/audio/bgm/01.mp3', loop: true,  volume: 0.55 }, // Introduction
  map:     { file: 'assets/audio/bgm/02.mp3', loop: true,  volume: 0.6  }, // Map View
  select:  { file: 'assets/audio/bgm/03.mp3', loop: true,  volume: 0.55 }, // Choosing a Faction
  defeat:  { file: 'assets/audio/bgm/04.mp3', loop: false, volume: 0.6  },
  victory: { file: 'assets/audio/bgm/05.mp3', loop: false, volume: 0.65 },
  battle:  { file: 'assets/audio/bgm/10.mp3', loop: true,  volume: 0.55 },
  duel:    { file: 'assets/audio/bgm/07.mp3', loop: true,  volume: 0.55 },
  gameover:{ file: 'assets/audio/bgm/08.mp3', loop: false, volume: 0.6  },
  unified: { file: 'assets/audio/bgm/11.mp3', loop: true,  volume: 0.6  },
};

interface StingerDef { file: string; volume: number; }
const STINGERS: Record<string, StingerDef> = {
  march:      { file: 'assets/audio/bgm/06.mp3', volume: 0.5 },
  battlefield:{ file: 'assets/audio/bgm/10.mp3', volume: 0.5 },
  sabotage:   { file: 'assets/audio/bgm/12.mp3', volume: 0.55 },
  promotion:  { file: 'assets/audio/bgm/13.mp3', volume: 0.55 },
  hiring:     { file: 'assets/audio/bgm/14.mp3', volume: 0.55 },
  badnews:    { file: 'assets/audio/bgm/15.mp3', volume: 0.55 },
  caravan:    { file: 'assets/audio/bgm/16.mp3', volume: 0.5 },
  diplomacy:  { file: 'assets/audio/bgm/17.mp3', volume: 0.55 },
  study:      { file: 'assets/audio/bgm/18.mp3', volume: 0.5 },
  doubt:      { file: 'assets/audio/bgm/19.mp3', volume: 0.5 },
  fortify:    { file: 'assets/audio/bgm/20.mp3', volume: 0.5 },
  unknown1:   { file: 'assets/audio/bgm/21.mp3', volume: 0.45 },
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let sfxGain: GainNode | null = null;
// 測試／CI 靜音：?mute=1、?audio=0 或 window.__ROTK_MUTE__
const FORCED_MUTE = (() => {
  try {
    const q = new URLSearchParams(location.search);
    return q.get('mute') === '1' || q.get('audio') === '0' || (window as any).__ROTK_MUTE__ === true;
  } catch { return false; }
})();
let enabled = !FORCED_MUTE;
let initialized = false;
let currentTheme: MusicTheme | null = null;
let currentAudio: HTMLAudioElement | null = null;
let fadeTimer: number | null = null;
const cache = new Map<string, HTMLAudioElement>();
const missing = new Set<string>();

function makeAudio(file: string): HTMLAudioElement | null {
  if (missing.has(file)) return null;
  let a = cache.get(file);
  if (a) return a;
  try {
    a = new Audio(file);
    a.preload = 'auto';
    cache.set(file, a);
    a.addEventListener('error', () => { missing.add(file); }, { once: true });
    return a;
  } catch { missing.add(file); return null; }
}

function ensureCtx(): boolean {
  if (FORCED_MUTE) return false;
  if (ctx) return true;
  try {
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = MASTER_GAIN; master.connect(ctx.destination);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.9; sfxGain.connect(master);
    return true;
  } catch { return false; }
}

export function initAudio(): void {
  if (FORCED_MUTE) return;
  if (initialized) return;
  initialized = true;
  ensureCtx();
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  // 预加载全部 BGM
  [...Object.values(MUSIC), ...Object.values(STINGERS)].forEach(t => makeAudio(t.file));
}

export function setTheme(theme: MusicTheme | null): void {
  if (FORCED_MUTE) return;
  if (!initialized) initAudio();
  if (theme === currentTheme) return;
  currentTheme = theme;
  if (fadeTimer) { window.clearInterval(fadeTimer); fadeTimer = null; }
  const old = currentAudio;
  if (old) {
    fadeOutAndStop(old);
    currentAudio = null;
  }
  if (!theme) return;
  const def = MUSIC[theme];
  const a = makeAudio(def.file);
  if (!a) return; // 缺原声时静默（保留 UI 操作音）
  try {
    a.currentTime = 0;
    a.loop = def.loop;
    a.volume = 0;
    currentAudio = a;
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    fadeTo(a, enabled ? def.volume * MUSIC_GAIN : 0, 900);
  } catch { /* ignore */ }
}

function fadeTo(a: HTMLAudioElement, target: number, ms: number): void {
  const start = a.volume, t0 = performance.now();
  const tick = () => {
    const t = Math.min(1, (performance.now() - t0) / ms);
    try { a.volume = Math.max(0, Math.min(1, start + (target - start) * t)); } catch { /* ignore */ }
    if (t >= 1 && fadeTimer) { window.clearInterval(fadeTimer); fadeTimer = null; }
  };
  if (fadeTimer) window.clearInterval(fadeTimer);
  fadeTimer = window.setInterval(tick, 40);
  tick();
}

function fadeOutAndStop(a: HTMLAudioElement): void {
  const start = a.volume, t0 = performance.now();
  const timer = window.setInterval(() => {
    const t = Math.min(1, (performance.now() - t0) / 500);
    try { a.volume = start * (1 - t); } catch { /* ignore */ }
    if (t >= 1) { window.clearInterval(timer); try { a.pause(); a.currentTime = 0; } catch { /* ignore */ } }
  }, 40);
}

export function setEnabled(v: boolean): void {
  if (FORCED_MUTE) { enabled = false; return; }
  enabled = v;
  if (currentAudio) fadeTo(currentAudio, v ? 0.6 * MUSIC_GAIN : 0, 300);
}

export function isEnabled(): boolean { return enabled && !FORCED_MUTE; }
/** 目前音樂音量（0~1），供 UI / 測試讀取 */
export function musicVolume(): number { return currentAudio ? currentAudio.volume : 0; }
export function masterVolume(): number { return ctx && master ? master.gain.value : 0; }
export function setMusicGain(v: number): void {
  if (currentAudio && enabled) fadeTo(currentAudio, Math.max(0, Math.min(1, v)), 400);
}

function tone(freq: number, dur: number, type: OscillatorType, vol: number, delay = 0): void {
  if (!ensureCtx() || !ctx || !sfxGain) return;
  const when = ctx.currentTime + delay;
  const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(vol, when + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g); g.connect(sfxGain); o.start(when); o.stop(when + dur + 0.02);
}

function noiseBurst(dur: number, vol: number, freq = 1200, q = 0.8): void {
  if (!ensureCtx() || !ctx || !sfxGain) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(sfxGain); src.start();
}

export type SfxName =
  | 'click' | 'confirm' | 'cancel' | 'page' | 'coin' | 'drum' | 'hit' | 'clash' | 'arrow' | 'capture'
  | 'march' | 'battlefield' | 'sabotage' | 'promotion' | 'hiring' | 'badnews' | 'caravan' | 'diplomacy'
  | 'study' | 'doubt' | 'fortify' | 'victory' | 'defeat' | 'gameover' | 'unified';

export function playSfx(name: SfxName): void {
  if (!enabled) return;
  const st = STINGERS[name];
  if (st) {
    const a = makeAudio(st.file);
    if (a) {
      try {
        const clone = a.cloneNode() as HTMLAudioElement;
        clone.volume = st.volume * MUSIC_GAIN;
        void clone.play().catch(() => {});
      } catch { /* ignore */ }
      return;
    }
  }
  switch (name) {
    case 'click': tone(880, 0.06, 'triangle', 0.05); break;
    case 'confirm': tone(660, 0.1, 'triangle', 0.09); tone(990, 0.14, 'triangle', 0.07, 0.07); break;
    case 'cancel': tone(330, 0.12, 'sine', 0.07); break;
    case 'page': noiseBurst(0.12, 0.05, 2400, 1.2); break;
    case 'coin': tone(1320, 0.08, 'square', 0.04); tone(1760, 0.12, 'square', 0.03, 0.05); break;
    case 'drum': tone(86, 0.3, 'sine', 0.2); break;
    case 'hit': noiseBurst(0.1, 0.16, 700, 0.7); tone(140, 0.12, 'sawtooth', 0.07); break;
    case 'clash': noiseBurst(0.16, 0.2, 3000, 1.5); tone(1500, 0.1, 'square', 0.05); tone(900, 0.08, 'square', 0.04, 0.05); break;
    case 'arrow': noiseBurst(0.14, 0.07, 5200, 2.0); break;
    case 'capture': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, 'triangle', 0.08, i * 0.09)); break;
    case 'victory': setTheme('victory'); break;
    case 'defeat': setTheme('defeat'); break;
    case 'gameover': setTheme('gameover'); break;
    case 'unified': setTheme('unified'); break;
    case 'march': case 'battlefield': break;
  }
}

export const audio = { initAudio, setTheme, setEnabled, isEnabled, playSfx, musicVolume, masterVolume, setMusicGain };
export type Theme = MusicTheme;