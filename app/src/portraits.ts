// ===== 武將頭像系統 v2：AI 立繪優先；其餘／自訂武將用「漢風剪影」程序化頭像（不是卡通臉） =====
import { GAME_DATA } from './data';
import extraPortraitMapRaw from './data/officer-portraits.json';
import type { OfficerStats, PortraitAppearance } from './types';

export type PortraitSource = HTMLImageElement | HTMLCanvasElement;

const W = 512, H = 640;
const cache = new Map<string, HTMLCanvasElement>();
const customPortraits = new Map<string, HTMLImageElement>();
const extraPortraitMap = extraPortraitMapRaw as Record<string, string>;
const customDefs = new Map<string, { stats?: OfficerStats; appearance?: PortraitAppearance }>();

/** 開局/讀檔前預載自訂武將選用的立繪，避免先顯示剪影再跳圖 */
export function preloadCustomPortraits(state: any): Promise<void> {
  const officers: any[] = state && state.officers ? Object.values(state.officers) : [];
  const items = officers.filter(o => o && o.portraitPath);
  return Promise.all(items.map(o => new Promise<void>(resolve => {
    const prev = customPortraits.get(o.name);
    if (prev && prev.dataset.src === o.portraitPath) { resolve(); return; }
    const img = new Image();
    img.dataset.src = o.portraitPath;
    img.onload = () => { customPortraits.set(o.name, img); resolve(); };
    img.onerror = () => resolve();
    img.src = o.portraitPath;
  }))).then(() => undefined);
}

export function registerCustomPortrait(name: string, img: HTMLImageElement): void { customPortraits.set(name, img); }
export function customPortraitOf(name: string): HTMLImageElement | undefined { return customPortraits.get(name); }
export function extraPortraitPath(name: string): string | undefined { return extraPortraitMap[name]; }
export function registerCustomOfficer(name: string, stats?: OfficerStats, appearance?: PortraitAppearance, portraitPath?: string): void {
  customDefs.set(name, { stats, appearance });
  cache.clear();
  if (portraitPath) {
    const prev = customPortraits.get(name);
    if (!prev || prev.dataset.src !== portraitPath) {
      const img = new Image();
      img.dataset.src = portraitPath;
      img.onload = () => {
        customPortraits.set(name, img);
        try { window.dispatchEvent(new Event('rotk:portraits')); } catch { /* ignore */ }
      };
      img.src = portraitPath;
    }
  }
}

const FEMALE_NAMES = new Set(['貂蟬','孫尚香','祝融','大喬','小喬','甄姬','蔡文姬','黃月英','王元姬','辛憲英','吳國太','鄒氏','樊氏','甘夫人','糜夫人','卞夫人','丁夫人','曹節','郭女王']);
const SPECIAL: Record<string, Partial<PortraitAppearance>> = {
  '夏侯惇': { scar: 2, face: 0, beard: 1, hat: 1 },
  '關羽': { beard: 2, hat: 2, robeHue: 2, face: 1 },
  '張飛': { beard: 3, hat: 1, face: 3, armor: 2 },
  '呂布': { hat: 1, armor: 2, face: 3, robeHue: 0 },
  '董卓': { beard: 3, face: 2, armor: 2, age: 2 },
  '諸葛亮': { hat: 2, beard: 1, face: 1, robeHue: 4 },
  '司馬懿': { face: 2, beard: 1, hat: 0, age: 1 },
  '趙雲': { hat: 1, armor: 2, face: 0, robeHue: 9 },
  '孫權': { hat: 3, face: 1, beard: 1, robeHue: 0 },
  '曹操': { hat: 3, face: 2, beard: 1, robeHue: 5 },
  '劉備': { hat: 3, face: 1, beard: 1, robeHue: 2 },
  '孫堅': { hat: 1, armor: 2, face: 0, beard: 2 },
  '袁紹': { hat: 3, face: 1, beard: 1, robeHue: 4 },
  '劉表': { hat: 0, face: 1, beard: 2, robeHue: 3 },
  '馬騰': { hat: 1, armor: 2, face: 3, beard: 3 },
  '劉璋': { hat: 0, face: 1, beard: 1, robeHue: 5 },
  '龐統': { face: 2, beard: 1, hat: 5, robeHue: 6 },
  '張角': { hat: 4, beard: 2, face: 3, robeHue: 8 },
  '許褚': { hat: 1, armor: 2, face: 3, beard: 3 },
  '典韋': { hat: 1, armor: 2, face: 3, beard: 3, scar: 1 },
};

const HUE = [
  ['#7a2f27', '#d47a66'], ['#2f5d45', '#74b492'], ['#2b3f63', '#7292c8'], ['#6b5524', '#d0ad60'],
  ['#4a2f5c', '#9a7dbd'], ['#1f4f5c', '#61a3b8'], ['#5c3a22', '#bf8a5c'], ['#1f5c52', '#64bba9'],
  ['#5c2323', '#bd7373'], ['#323a44', '#8493a3'], ['#5c4a10', '#d0ba50'], ['#3f2a5c', '#977fc9'],
];

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function factionColorOf(name: string): string {
  const o = GAME_DATA.officers.find(o => o.name === name);
  if (o) {
    for (const sc of GAME_DATA.scenarios) {
      for (const p of sc.officers) {
        if (p.officerId === o.id && p.faction) {
          const f = GAME_DATA.factions.find(f => f.name === p.faction);
          if (f) return f.color;
        }
      }
    }
  }
  return '#8a6a3a';
}

function parseAppearanceText(txt: string): Partial<PortraitAppearance> | null {
  if (!txt) return null;
  const out: Partial<PortraitAppearance> = {};
  if (/女|郡主|美人|夫人|公主|太后/.test(txt)) { out.female = true; out.beard = 0; }
  if (/少年|青年|年輕|英氣|二十/.test(txt)) out.age = 0;
  else if (/老|白鬚|白髮|灰鬚|年邁/.test(txt)) out.age = 2;
  else out.age = 1;
  if (/虯髯|絡腮/.test(txt)) out.beard = 3;
  else if (/長鬚|美髯|三縷/.test(txt)) out.beard = 2;
  else if (/短鬚|細鬚/.test(txt)) out.beard = 1;
  else if (/無鬚|無須|淨白/.test(txt)) out.beard = 0;
  if (/眼罩|獨眼/.test(txt)) out.scar = 2;
  else if (/刀疤|傷疤|疤痕/.test(txt)) out.scar = 1;
  if (/道冠|道袍|天師/.test(txt)) out.hat = 4;
  else if (/冕|帝冠|王冠/.test(txt)) out.hat = 3;
  else if (/綸巾|諸葛巾/.test(txt)) out.hat = 2;
  else if (/頭盔|鐵盔|銀盔|金盔|兜鍪/.test(txt)) out.hat = 1;
  else if (/進賢冠|冠|朝服|儒服|深衣/.test(txt)) out.hat = 0;
  else out.hat = 5;
  if (/重甲|鐵甲|鎧|札甲|銀甲|金甲/.test(txt)) out.armor = 2;
  else if (/皮甲|輕甲|甲/.test(txt)) out.armor = 1;
  else if (/華服|錦袍|玉帶/.test(txt)) out.armor = 3;
  else out.armor = 0;
  if (/剛毅|兇悍|勇猛|桀驁/.test(txt)) out.face = 0;
  else if (/儒雅|溫和|沉靜|清雅/.test(txt)) out.face = 1;
  else if (/陰鷙|權臣|毒士/.test(txt)) out.face = 2;
  else if (/豪邁|魁梧|粗豪/.test(txt)) out.face = 3;
  else if (/清秀|俊美|美貌/.test(txt)) out.face = 4;
  return out;
}

function derive(opts: { name: string; stats?: OfficerStats; appearance?: PortraitAppearance }): PortraitAppearance {
  if (opts.appearance) return opts.appearance;
  const name = opts.name;
  const dataOfficer = GAME_DATA.officers.find(x => x.name === name) as any;
  const parsed = dataOfficer && dataOfficer.appearance ? parseAppearanceText(dataOfficer.appearance) : null;
  if (parsed) {
    const female = !!parsed.female;
    const st = opts.stats;
    const might = st?.might ?? 60, intel = st?.intellect ?? 60;
    return {
      age: parsed.age ?? 1, face: parsed.face ?? (might >= 100 ? 0 : intel >= 100 ? 1 : 1),
      beard: female ? 0 : (parsed.beard ?? 1), hat: parsed.hat ?? (might >= 90 ? 1 : 5),
      armor: parsed.armor ?? (might >= 90 ? 2 : 1), robeHue: hash(name) % 12,
      scar: parsed.scar ?? 0, female,
    };
  }
  const sp = SPECIAL[name];
  if (sp) return { age: 1, face: 0, beard: 1, hat: 1, armor: 2, robeHue: hash(name) % 12, scar: 0, ...sp };
  const female = FEMALE_NAMES.has(name) || /女|郡主|美人|夫人/.test(name);
  const st = opts.stats;
  const might = st?.might ?? 60, intel = st?.intellect ?? 60, virtue = st?.virtue ?? 60, stamina = st?.stamina ?? 80;
  const age = stamina >= 115 ? 0 : stamina <= 66 ? 2 : 1;
  const face = might >= 112 ? 3 : intel >= 106 ? 1 : virtue <= 40 ? 2 : might >= 92 ? 0 : 4;
  const h = hash(name);
  const beard = female ? 0 : age === 2 ? 2 : age === 0 ? (h % 3 === 0 ? 1 : 0) : (h % 5 === 0 ? 3 : 1 + (h % 2));
  const hat = female ? 5 : might >= 92 ? 1 : intel >= 100 ? (h % 2 ? 0 : 2) : age === 2 ? 0 : 5;
  const armor = might >= 90 ? 2 : might >= 70 ? 1 : 0;
  let robeHue = h % 12;
  const fc = factionColorOf(name);
  if (fc.startsWith('#') && fc.length === 7) {
    const r = parseInt(fc.slice(1, 3), 16), g = parseInt(fc.slice(3, 5), 16), b = parseInt(fc.slice(5, 7), 16);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    if (max - min > 18) {
      let hh = 0;
      if (max === r) hh = ((g - b) / (max - min)) % 6;
      else if (max === g) hh = (b - r) / (max - min) + 2;
      else hh = (r - g) / (max - min) + 4;
      robeHue = ((Math.round(hh * 2) % 12) + 12) % 12;
    }
  }
  return { age, face, beard, hat, armor, robeHue, scar: name === '夏侯惇' ? 2 : 0, female };
}

function drawBackground(ctx: CanvasRenderingContext2D, accent: string, robe: string, R: () => number): void {
  const g = ctx.createRadialGradient(W * 0.42, H * 0.34, 30, W * 0.5, H * 0.5, W * 0.9);
  g.addColorStop(0, accent + 'bb'); g.addColorStop(0.42, '#1b1410'); g.addColorStop(1, '#070504');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // 遠山剪影
  ctx.save();
  ctx.globalAlpha = 0.5; ctx.fillStyle = '#000';
  const base = H * 0.78;
  ctx.beginPath(); ctx.moveTo(0, base);
  for (let i = 0; i <= 12; i++) {
    const x = (i / 12) * W;
    const y = base - Math.sin(i * 1.7 + R() * 2) * 40 - R() * 30;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.restore();
  // 墨痕
  for (let i = 0; i < 18; i++) {
    ctx.save();
    ctx.globalAlpha = 0.05 + R() * 0.07;
    ctx.strokeStyle = R() < 0.5 ? '#000' : robe;
    ctx.lineWidth = 6 + R() * 26;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(R() * W, R() * H);
    ctx.quadraticCurveTo(R() * W, R() * H, R() * W, R() * H);
    ctx.stroke(); ctx.restore();
  }
}

function headPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, hw: number): void {
  // 3/4 朝左的側臉輪廓
  ctx.beginPath();
  ctx.moveTo(cx - hw * 0.50, cy - hw * 0.30);
  ctx.quadraticCurveTo(cx - hw * 0.62, cy + hw * 0.08, cx - hw * 0.54, cy + hw * 0.34);
  // 鼻
  ctx.lineTo(cx - hw * 0.66, cy + hw * 0.42);
  ctx.lineTo(cx - hw * 0.54, cy + hw * 0.48);
  // 唇/下巴
  ctx.quadraticCurveTo(cx - hw * 0.52, cy + hw * 0.66, cx - hw * 0.32, cy + hw * 0.78);
  ctx.quadraticCurveTo(cx - hw * 0.02, cy + hw * 0.92, cx + hw * 0.22, cy + hw * 0.72);
  ctx.quadraticCurveTo(cx + hw * 0.48, cy + hw * 0.52, cx + hw * 0.54, cy + hw * 0.16);
  ctx.quadraticCurveTo(cx + hw * 0.62, cy - hw * 0.22, cx + hw * 0.38, cy - hw * 0.48);
  ctx.quadraticCurveTo(cx + hw * 0.06, cy - hw * 0.66, cx - hw * 0.22, cy - hw * 0.54);
  ctx.quadraticCurveTo(cx - hw * 0.46, cy - hw * 0.46, cx - hw * 0.50, cy - hw * 0.30);
  ctx.closePath();
}

function drawHat(ctx: CanvasRenderingContext2D, hat: number, cx: number, top: number, hw: number, fill: string, accent: string): void {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 2;
  switch (hat) {
    case 0:
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.52, top + 10);
      ctx.lineTo(cx - hw * 0.30, top - 44);
      ctx.quadraticCurveTo(cx - hw * 0.02, top - 62, cx + hw * 0.28, top - 42);
      ctx.lineTo(cx + hw * 0.52, top + 12);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accent; ctx.globalAlpha = 0.5; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - hw * 0.34, top + 2); ctx.lineTo(cx + hw * 0.34, top + 2); ctx.stroke();
      break;
    case 1:
      ctx.beginPath();
      ctx.arc(cx, top + 16, hw * 0.58, Math.PI, 0);
      ctx.lineTo(cx + hw * 0.58, top + 24);
      ctx.lineTo(cx - hw * 0.58, top + 24);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.moveTo(cx, top - 18); ctx.quadraticCurveTo(cx + 12, top - 46, cx + 30, top - 58); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(cx + 30, top - 58, 6, 0, Math.PI * 2); ctx.fill();
      break;
    case 2:
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.58, top + 12);
      ctx.quadraticCurveTo(cx - hw * 0.22, top - 30, cx + hw * 0.46, top - 8);
      ctx.quadraticCurveTo(cx + hw * 0.62, top + 8, cx + hw * 0.48, top + 20);
      ctx.lineTo(cx - hw * 0.54, top + 20);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = accent; ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.moveTo(cx - hw * 0.44, top + 2); ctx.lineTo(cx + hw * 0.40, top - 2); ctx.stroke();
      break;
    case 3:
      ctx.fillStyle = fill;
      ctx.fillRect(cx - hw * 0.62, top - 8, hw * 1.24, 10);
      ctx.fillRect(cx - hw * 0.46, top - 28, hw * 0.92, 9);
      ctx.fillStyle = accent; ctx.globalAlpha = 0.9;
      for (let i = 0; i < 5; i++) ctx.fillRect(cx - hw * 0.36 + i * hw * 0.18, top - 24, 3, 16);
      break;
    case 4:
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.26, top + 10);
      ctx.quadraticCurveTo(cx, top - 36, cx + hw * 0.26, top + 10);
      ctx.closePath(); ctx.fill();
      break;
    default:
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.52, top + 12);
      ctx.quadraticCurveTo(cx, top - 20, cx + hw * 0.50, top + 12);
      ctx.lineTo(cx + hw * 0.44, top + 22);
      ctx.lineTo(cx - hw * 0.48, top + 22);
      ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawBeard(ctx: CanvasRenderingContext2D, beard: number, cx: number, cy: number, hw: number, fill: string): void {
  if (beard === 0) return;
  ctx.save(); ctx.fillStyle = fill;
  ctx.beginPath();
  if (beard === 1) {
    ctx.moveTo(cx - hw * 0.34, cy + hw * 0.52);
    ctx.quadraticCurveTo(cx - hw * 0.20, cy + hw * 0.78, cx - hw * 0.02, cy + hw * 0.68);
    ctx.quadraticCurveTo(cx + hw * 0.18, cy + hw * 0.74, cx + hw * 0.26, cy + hw * 0.50);
    ctx.quadraticCurveTo(cx - hw * 0.02, cy + hw * 0.58, cx - hw * 0.34, cy + hw * 0.52);
  } else if (beard === 2) {
    ctx.moveTo(cx - hw * 0.36, cy + hw * 0.46);
    ctx.quadraticCurveTo(cx - hw * 0.24, cy + hw * 1.25, cx - hw * 0.02, cy + hw * 1.55);
    ctx.quadraticCurveTo(cx + hw * 0.22, cy + hw * 1.10, cx + hw * 0.28, cy + hw * 0.48);
    ctx.quadraticCurveTo(cx - hw * 0.04, cy + hw * 0.62, cx - hw * 0.36, cy + hw * 0.46);
  } else if (beard === 3) {
    ctx.moveTo(cx - hw * 0.48, cy + hw * 0.34);
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const x = cx - hw * 0.48 + t * hw * 0.94;
      const y = cy + hw * 0.42 + Math.sin(t * Math.PI * 3.2) * hw * 0.10;
      ctx.quadraticCurveTo(x + 3, y + hw * 0.12, x, y + hw * 0.30);
    }
    ctx.quadraticCurveTo(cx, cy + hw * 0.54, cx - hw * 0.48, cy + hw * 0.34);
  } else {
    ctx.moveTo(cx - hw * 0.08, cy + hw * 0.62);
    ctx.quadraticCurveTo(cx - hw * 0.02, cy + hw * 1.04, cx + hw * 0.10, cy + hw * 0.58);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function makePortrait(name: string, stats?: OfficerStats, appearance?: PortraitAppearance): HTMLCanvasElement {
  const ap = derive({ name, stats, appearance });
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d')!;
  const seed = hash(name + ap.age + ap.face + ap.beard + ap.hat + ap.robeHue);
  let x = seed;
  const R = () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
  const [robe, accent] = HUE[ap.robeHue % 12];
  const ink = '#0d0a08';
  const bodyInk = '#16110d';
  const rimWarm = 'rgba(255,205,140,.9)';
  const rimCool = 'rgba(115,225,200,.55)';
  const cx = W * 0.45, cy = H * 0.38, hw = W * (ap.female ? 0.27 : 0.30);

  drawBackground(ctx, accent, robe, R);

  // 肩/袍（近黑剪影）
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-30, H);
  ctx.quadraticCurveTo(W * 0.10, H * 0.70, W * 0.30, H * 0.615);
  ctx.quadraticCurveTo(W * 0.38, H * 0.585, cx, H * 0.585);
  ctx.quadraticCurveTo(W * 0.72, H * 0.585, W * 0.84, H * 0.64);
  ctx.quadraticCurveTo(W * 1.02, H * 0.72, W + 30, H);
  ctx.closePath();
  const rg = ctx.createLinearGradient(0, H * 0.58, 0, H);
  rg.addColorStop(0, bodyInk); rg.addColorStop(1, ink);
  ctx.fillStyle = rg; ctx.fill();
  // 袍色微光
  ctx.globalAlpha = 0.30; ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(W * 0.10, H);
  ctx.quadraticCurveTo(W * 0.18, H * 0.74, W * 0.32, H * 0.66);
  ctx.lineTo(W * 0.20, H); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  // 甲片/衣紋
  ctx.strokeStyle = 'rgba(216,179,106,.18)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const y = H * 0.70 + i * H * 0.06;
    ctx.beginPath(); ctx.moveTo(W * 0.12, y); ctx.quadraticCurveTo(cx, y + 10, W * 0.9, y - 6); ctx.stroke();
  }
  ctx.restore();

  // 脖
  ctx.fillStyle = bodyInk;
  ctx.fillRect(cx - hw * 0.26, cy + hw * 0.82, hw * 0.52, hw * 0.42);

  // 頭部剪影
  ctx.save();
  headPath(ctx, cx, cy, hw);
  const hg = ctx.createLinearGradient(cx - hw, cy - hw, cx + hw, cy + hw);
  hg.addColorStop(0, '#2a1f17'); hg.addColorStop(0.5, '#17120e'); hg.addColorStop(1, '#0b0806');
  ctx.fillStyle = hg; ctx.fill();
  // 顴骨/眉骨微弱高光
  ctx.save();
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#8a6a4a';
  ctx.beginPath(); ctx.ellipse(cx - hw * 0.22, cy + hw * 0.05, hw * 0.21, hw * 0.16, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // 鬢髮
  ctx.fillStyle = '#080605';
  ctx.beginPath();
  ctx.moveTo(cx + hw * 0.36, cy - hw * 0.46);
  ctx.quadraticCurveTo(cx + hw * 0.56, cy + hw * 0.06, cx + hw * 0.44, cy + hw * 0.46);
  ctx.quadraticCurveTo(cx + hw * 0.30, cy + hw * 0.10, cx + hw * 0.26, cy - hw * 0.30);
  ctx.closePath(); ctx.fill();
  ctx.restore();

  // 鬍鬚剪影
  drawBeard(ctx, ap.beard, cx, cy, hw, '#0a0705');

  // 冠帽
  drawHat(ctx, ap.hat, cx, cy - hw * 0.52, hw, '#100c09', accent);

  // 眼罩/刀疤
  if (ap.scar === 2) {
    ctx.fillStyle = '#060403';
    ctx.beginPath(); ctx.ellipse(cx - hw * 0.24, cy + hw * 0.02, hw * 0.16, hw * 0.11, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#060403'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - hw * 0.46, cy - hw * 0.04); ctx.lineTo(cx - hw * 0.02, cy + hw * 0.10); ctx.stroke();
  } else if (ap.scar === 1) {
    ctx.strokeStyle = 'rgba(120,60,45,.6)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - hw * 0.06, cy + hw * 0.10); ctx.lineTo(cx + hw * 0.06, cy + hw * 0.44); ctx.stroke();
  }

  // 邊緣光（左暖右冷）
  ctx.save();
  ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  ctx.strokeStyle = rimWarm; ctx.shadowColor = 'rgba(255,195,120,.9)'; ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.moveTo(cx - hw * 0.50, cy - hw * 0.28);
  ctx.quadraticCurveTo(cx - hw * 0.64, cy + hw * 0.10, cx - hw * 0.52, cy + hw * 0.40);
  ctx.lineTo(cx - hw * 0.64, cy + hw * 0.45);
  ctx.quadraticCurveTo(cx - hw * 0.48, cy + hw * 0.70, cx - hw * 0.18, cy + hw * 0.84);
  ctx.stroke();
  ctx.strokeStyle = rimCool; ctx.shadowColor = 'rgba(90,210,190,.7)';
  ctx.beginPath();
  ctx.moveTo(cx + hw * 0.52, cy - hw * 0.26);
  ctx.quadraticCurveTo(cx + hw * 0.58, cy + hw * 0.20, cx + hw * 0.28, cy + hw * 0.62);
  ctx.stroke();
  // 肩線輪廓光
  ctx.strokeStyle = 'rgba(255,210,150,.35)'; ctx.lineWidth = 2.4; ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(W * 0.06, H * 0.82);
  ctx.quadraticCurveTo(W * 0.16, H * 0.70, W * 0.33, H * 0.635);
  ctx.stroke();
  ctx.restore();

  // 紙紋顆粒
  for (let i = 0; i < 1100; i++) {
    ctx.fillStyle = R() < 0.55 ? 'rgba(255,235,200,.028)' : 'rgba(0,0,0,.055)';
    ctx.fillRect(R() * W, R() * H, 1.3, 1.3);
  }
  // 暗角
  const vg = ctx.createRadialGradient(W * 0.45, H * 0.42, W * 0.18, W * 0.5, H * 0.5, W * 0.82);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.66)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  // 金色內框
  ctx.strokeStyle = 'rgba(216,179,106,.45)'; ctx.lineWidth = 3; ctx.strokeRect(14, 14, W - 28, H - 28);

  // 直排姓名
  const chars = name.split('');
  ctx.font = '600 58px "Songti TC","Songti SC","Noto Serif CJK TC",serif';
  ctx.fillStyle = 'rgba(240,228,198,.92)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,.85)'; ctx.shadowBlur = 10;
  chars.slice(0, 4).forEach((ch, i) => ctx.fillText(ch, W * 0.865, H * 0.26 + i * 64));
  ctx.shadowBlur = 0;
  // 底部色帶
  ctx.fillStyle = robe; ctx.globalAlpha = 0.75; ctx.fillRect(0, H - 52, W, 52); ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(250,235,205,.8)'; ctx.font = '22px "Songti TC","Songti SC",serif'; ctx.textAlign = 'left';
  const label = ap.female ? '女將' : (ap.armor >= 2 ? '武將' : (ap.hat === 0 || ap.hat === 2 ? '文臣' : '武將'));
  ctx.fillText(label, 28, H - 24);
  ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(250,235,205,.55)';
  ctx.fillText(ap.age === 2 ? '老成' : ap.age === 0 ? '少年' : '壯年', W - 28, H - 24);
  // 朱印
  ctx.fillStyle = '#9e2b24'; ctx.fillRect(W - 116, H - 168, 84, 84);
  ctx.strokeStyle = 'rgba(255,230,190,.75)'; ctx.lineWidth = 3; ctx.strokeRect(W - 110, H - 162, 72, 72);
  ctx.fillStyle = '#f4dcb4'; ctx.font = '600 50px "Songti TC",serif'; ctx.textAlign = 'center';
  ctx.fillText(chars[0] || '將', W - 74, H - 114);
  return cv;
}

export function portraitCanvas(name: string, stats?: OfficerStats, dress?: string, appearance?: PortraitAppearance): HTMLCanvasElement {
  const reg = customDefs.get(name);
  const st = stats ?? reg?.stats;
  const ap = appearance ?? reg?.appearance;
  const key = [name, st?.might, st?.intellect, st?.virtue, st?.stamina, dress, JSON.stringify(ap)].join('|');
  let cv = cache.get(key);
  if (!cv) { cv = makePortrait(name, st, ap); cache.set(key, cv); }
  return cv;
}

export function portraitDataURL(name: string, stats?: OfficerStats, appearance?: PortraitAppearance): string {
  return portraitCanvas(name, stats, undefined, appearance).toDataURL('image/png');
}

export function clearPortraitCache(): void { cache.clear(); }