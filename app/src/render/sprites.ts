// ===== 程序化角色/建築/場景貼圖 =====
// 城池、部隊 token、戰場與一騎討背景。全部 Canvas2D 生成，帶暖光與投影，HD-2D 立體感。

import { mulberry32, Noise2D, clamp, lerp, type Rng } from './rand';
import { createCanvas, ctx2d, buildGrainTexture } from './procgen';

type Ctx = CanvasRenderingContext2D;

function grainOverlay(ctx: Ctx, w: number, h: number, alpha: number, seed: number): void {
  const g = buildGrainTexture(128, seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  // source-atop：只作用在既有像素上，避免在透明背景留下方形色塊
  ctx.globalCompositeOperation = 'source-atop';
  const pat = ctx.createPattern(g, 'repeat');
  if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, w, h); }
  ctx.restore();
}

// ---------------------------------------------------------------- 城池

function stoneWall(ctx: Ctx, x: number, y: number, w: number, h: number, light: number, warm: boolean): void {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, warm ? 'rgb(' + (222 * light) + ',' + (200 * light) + ',' + (152 * light) + ')' : 'rgb(' + (180 * light) + ',' + (178 * light) + ',' + (166 * light) + ')');
  g.addColorStop(0.55, warm ? 'rgb(' + (186 * light) + ',' + (160 * light) + ',' + (116 * light) + ')' : 'rgb(' + (142 * light) + ',' + (140 * light) + ',' + (130 * light) + ')');
  g.addColorStop(1, warm ? 'rgb(' + (118 * light) + ',' + (94 * light) + ',' + (64 * light) + ')' : 'rgb(' + (90 * light) + ',' + (90 * light) + ',' + (86 * light) + ')');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  // 磚縫
  ctx.save();
  ctx.strokeStyle = 'rgba(43,32,21,' + (0.28 * light) + ')';
  ctx.lineWidth = Math.max(0.7, w * 0.004);
  const rows = Math.max(3, Math.round(h / 13));
  for (let r = 1; r < rows; r++) {
    const yy = y + (h / rows) * r;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    const off = (r % 2) * 9;
    for (let xx = x + off; xx < x + w; xx += 20) {
      ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + h / rows); ctx.stroke();
    }
  }
  ctx.restore();
  // 頂部受光
  ctx.fillStyle = 'rgba(255,239,200,' + (0.42 * light) + ')';
  ctx.fillRect(x, y, w, Math.max(1.2, h * 0.05));
  ctx.fillStyle = 'rgba(20,14,8,0.35)';
  ctx.fillRect(x, y + h - Math.max(1, h * 0.05), w, Math.max(1, h * 0.05));
}

function crenels(ctx: Ctx, x: number, y: number, w: number, size: number, count: number, light: number): void {
  const step = w / count;
  for (let i = 0; i < count; i++) {
    const bx = x + step * i + step * 0.18;
    const bw = step * 0.64;
    const g = ctx.createLinearGradient(bx, y - size, bx + bw, y);
    g.addColorStop(0, 'rgba(' + Math.round(226 * light) + ',' + Math.round(206 * light) + ',' + Math.round(164 * light) + ',1)');
    g.addColorStop(1, 'rgba(' + Math.round(152 * light) + ',' + Math.round(126 * light) + ',' + Math.round(86 * light) + ',1)');
    ctx.fillStyle = g;
    ctx.fillRect(bx, y - size, bw, size);
    ctx.fillStyle = 'rgba(255,244,214,' + (0.3 * light) + ')';
    ctx.fillRect(bx, y - size, bw, Math.max(1, size * 0.16));
  }
}

function pagodaRoof(ctx: Ctx, cx: number, baseY: number, w: number, h: number, tone: 'dark' | 'blue', light: number): void {
  const half = w / 2;
  const tip = h * 0.62;
  const g = ctx.createLinearGradient(cx - half, baseY - h, cx + half, baseY);
  if (tone === 'dark') {
    g.addColorStop(0, 'rgb(' + Math.round(96 * light) + ',' + Math.round(104 * light) + ',' + Math.round(106 * light) + ')');
    g.addColorStop(0.5, 'rgb(' + Math.round(64 * light) + ',' + Math.round(72 * light) + ',' + Math.round(76 * light) + ')');
    g.addColorStop(1, 'rgb(' + Math.round(34 * light) + ',' + Math.round(40 * light) + ',' + Math.round(44 * light) + ')');
  } else {
    g.addColorStop(0, 'rgb(' + Math.round(92 * light) + ',' + Math.round(110 * light) + ',' + Math.round(126 * light) + ')');
    g.addColorStop(0.5, 'rgb(' + Math.round(58 * light) + ',' + Math.round(74 * light) + ',' + Math.round(90 * light) + ')');
    g.addColorStop(1, 'rgb(' + Math.round(30 * light) + ',' + Math.round(42 * light) + ',' + Math.round(54 * light) + ')');
  }
  ctx.beginPath();
  ctx.moveTo(cx - half, baseY);
  ctx.quadraticCurveTo(cx - half * 0.62, baseY - h * 0.1, cx - half * 0.30, baseY - h);
  ctx.lineTo(cx + half * 0.30, baseY - h);
  ctx.quadraticCurveTo(cx + half * 0.62, baseY - h * 0.1, cx + half, baseY);
  ctx.quadraticCurveTo(cx, baseY - tip * 0.18, cx - half, baseY);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();
  // 屋脊高光
  ctx.strokeStyle = 'rgba(226,212,170,' + (0.5 * light) + ')';
  ctx.lineWidth = Math.max(1, w * 0.012);
  ctx.beginPath();
  ctx.moveTo(cx - half * 0.30, baseY - h);
  ctx.lineTo(cx + half * 0.30, baseY - h);
  ctx.stroke();
  // 飛檐
  ctx.strokeStyle = 'rgba(24,22,20,' + (0.75 * light) + ')';
  ctx.lineWidth = Math.max(1.2, w * 0.02);
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + dir * half * 0.30, baseY - h);
    ctx.quadraticCurveTo(cx + dir * half * 0.72, baseY - h * 0.16, cx + dir * half * 1.06, baseY - h * 0.30);
    ctx.stroke();
  }
  // 瓦面豎紋
  ctx.save();
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = Math.max(0.6, w * 0.005);
  for (let i = -4; i <= 4; i++) {
    const t = i / 4;
    ctx.beginPath();
    ctx.moveTo(cx + t * half * 0.32, baseY - h + 1);
    ctx.quadraticCurveTo(cx + t * half * 0.7, baseY - h * 0.45, cx + t * half * 1.0, baseY - 1);
    ctx.stroke();
  }
  ctx.restore();
}

function woodBody(ctx: Ctx, x: number, y: number, w: number, h: number, light: number, windows: boolean): void {
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, 'rgb(' + Math.round(113 * light) + ',' + Math.round(80 * light) + ',' + Math.round(50 * light) + ')');
  g.addColorStop(0.45, 'rgb(' + Math.round(150 * light) + ',' + Math.round(108 * light) + ',' + Math.round(68 * light) + ')');
  g.addColorStop(1, 'rgb(' + Math.round(88 * light) + ',' + Math.round(60 * light) + ',' + Math.round(38 * light) + ')');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  // 立柱
  ctx.fillStyle = 'rgba(58,36,20,' + (0.65 * light) + ')';
  for (let i = 0; i <= 3; i++) {
    ctx.fillRect(x + (w / 3) * i - Math.max(1, w * 0.015), y, Math.max(2, w * 0.03), h);
  }
  // 橫樑
  ctx.fillStyle = 'rgba(48,30,16,' + (0.5 * light) + ')';
  ctx.fillRect(x, y + h * 0.06, w, Math.max(1.5, h * 0.09));
  if (windows) {
    const cols = 3, rows = 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = x + w * (0.12 + c * 0.31), wy = y + h * 0.34, ww = w * 0.20, wh = h * 0.4;
        ctx.fillStyle = 'rgba(28,22,14,' + (0.8 * light) + ')';
        ctx.fillRect(wx, wy, ww, wh);
        ctx.strokeStyle = 'rgba(214,180,118,' + (0.5 * light) + ')';
        ctx.lineWidth = Math.max(0.8, w * 0.006);
        ctx.strokeRect(wx + ww * 0.12, wy + wh * 0.1, ww * 0.76, wh * 0.8);
      }
    }
  }
  // 門
  ctx.fillStyle = 'rgba(32,20,12,0.85)';
  ctx.fillRect(x + w * 0.40, y + h * 0.28, w * 0.20, h * 0.72);
  ctx.fillStyle = 'rgba(216,178,104,' + (0.35 * light) + ')';
  ctx.fillRect(x + w * 0.40, y + h * 0.28, w * 0.20, Math.max(1, h * 0.035));
}

function littleTree(ctx: Ctx, x: number, y: number, s: number, light: number): void {
  ctx.beginPath();
  ctx.ellipse(x, y - s * 0.7, s * 0.7, s * 0.95, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(50,72,44,' + (0.9 * light) + ')';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - s * 0.18, y - s * 1.05, s * 0.46, s * 0.62, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(88,112,62,' + (0.8 * light) + ')';
  ctx.fill();
  ctx.fillStyle = 'rgba(54,36,20,0.9)';
  ctx.fillRect(x - s * 0.09, y - s * 0.35, s * 0.18, s * 0.35);
}

function pagodaTier(ctx: Ctx, cx: number, baseY: number, bodyW: number, bodyH: number, roofH: number, light: number, tone: 'dark' | 'blue'): number {
  woodBody(ctx, cx - bodyW / 2, baseY - bodyH, bodyW, bodyH, light, true);
  pagodaRoof(ctx, cx, baseY - bodyH + 2, bodyW * 1.55, roofH, tone, light);
  return baseY - bodyH - roofH * 0.94;
}

/** 程序化城池 sprite（512x512，透明背景，底部為地基） */
export type CityStyleId = 'north' | 'central' | 'south' | 'west' | 'northwest';

export function buildCitySprite(variant: 'a' | 'b' | 'c', seed = 11, style: CityStyleId = 'central', tier = 1): HTMLCanvasElement {
  const S = 512;
  const c = createCanvas(S, S);
  const ctx = ctx2d(c);
  const rnd = mulberry32(seed * 131 + (variant === 'a' ? 1 : variant === 'b' ? 2 : 3) * 17);
  const light = variant === 'a' ? 1.0 : variant === 'b' ? 0.93 : 0.86;
  const groundY = 486;
  const grandeur = variant === 'a' ? 1 : variant === 'b' ? 0.86 : 0.66;
  const warm = true;

  // 後景房屋（霧化）
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 5; i++) {
    const hx = 150 + i * 62 + rnd() * 18;
    const hh = 34 + rnd() * 26;
    const hw = 54 + rnd() * 26;
    ctx.fillStyle = 'rgba(120,104,80,0.9)';
    ctx.fillRect(hx, groundY - 104 - hh, hw, hh);
    pagodaRoof(ctx, hx + hw / 2, groundY - 104 - hh + 4, hw * 1.3, 22, 'dark', 0.8);
  }
  ctx.restore();

  const keepW = 150 * grandeur + 70;
  const cx = S / 2;
  // 中央塔樓
  let y = groundY - 34; // 台基頂
  // 台基
  stoneWall(ctx, cx - keepW * 0.82, y, keepW * 1.64, 40, light, warm);
  crenels(ctx, cx - keepW * 0.82, y, keepW * 0.32, 10, 4, light);
  crenels(ctx, cx + keepW * 0.5, y, keepW * 0.32, 10, 4, light);
  // 塔身 3 層
  const tiers = variant === 'a' ? 3 : variant === 'b' ? 2 : 1;
  let baseY = y + 2;
  let bw = keepW * 0.98;
  for (let t = 0; t < tiers; t++) {
    const bh = (variant === 'a' ? 54 : 46) * (1 - t * 0.08);
    const rh = (variant === 'a' ? 40 : 34) * (1 - t * 0.06);
    baseY = pagodaTier(ctx, cx, baseY, bw, bh, rh, light, t % 2 === 0 ? 'blue' : 'dark');
    bw *= 0.76;
  }
  // 塔剎
  const apex = baseY;
  ctx.strokeStyle = 'rgba(240,214,150,' + (0.95 * light) + ')';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(cx, apex + 6); ctx.lineTo(cx, apex - 26); ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(cx, apex - 2 - i * 8, 5 - i, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(246,214,142,0.95)';
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(cx, apex - 30, 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,226,150,1)';
  ctx.fill();

  // 兩側角樓
  const towerY = groundY - 92;
  for (const dir of [-1, 1]) {
    const tx = cx + dir * keepW * 1.02;
    const tw = 72 * grandeur + 34;
    woodBody(ctx, tx - tw / 2, towerY, tw, 92, light * 0.95, false);
    pagodaRoof(ctx, tx, towerY + 2, tw * 1.65, 30, 'dark', light);
    pagodaRoof(ctx, tx, towerY - 30, tw * 1.15, 24, 'blue', light * 1.02);
    crenels(ctx, tx - tw / 2, towerY + 6, tw, 9, 3, light);
  }

  // 城牆（前景）
  const wallW = 420;
  const wallH = 78;
  const wallY = groundY - wallH;
  stoneWall(ctx, cx - wallW / 2, wallY, wallW, wallH, light, warm);
  crenels(ctx, cx - wallW / 2, wallY, wallW, 12, 13, light);
  // 城門
  const gateW = 74, gateH = 58;
  ctx.beginPath();
  ctx.moveTo(cx - gateW / 2, groundY);
  ctx.lineTo(cx - gateW / 2, groundY - gateH * 0.55);
  ctx.quadraticCurveTo(cx, groundY - gateH * 1.25, cx + gateW / 2, groundY - gateH * 0.55);
  ctx.lineTo(cx + gateW / 2, groundY);
  ctx.closePath();
  const gateG = ctx.createLinearGradient(cx, groundY - gateH, cx, groundY);
  gateG.addColorStop(0, 'rgb(58,38,22)');
  gateG.addColorStop(1, 'rgb(24,16,10)');
  ctx.fillStyle = gateG;
  ctx.fill();
  ctx.strokeStyle = 'rgba(226,188,120,0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // 城門樓
  woodBody(ctx, cx - 58, wallY - 44, 116, 44, light, false);
  pagodaRoof(ctx, cx, wallY - 42, 172, 34, 'blue', light);
  // 門釘
  ctx.fillStyle = 'rgba(226,188,120,0.5)';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    ctx.beginPath(); ctx.arc(cx - 18 + j * 36, groundY - 30 + i * 15, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  // 周圍樹木
  const treeN = variant === 'a' ? 5 : 3;
  for (let i = 0; i < treeN; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const tx = cx + side * (wallW / 2 + 18 + rnd() * 26);
    const ty = groundY - 6 + rnd() * 6;
    littleTree(ctx, tx, ty, 16 + rnd() * 12, light);
  }

  // 暖色側光與底部接觸陰影（source-atop 只影響建築像素）
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const lg = ctx.createLinearGradient(0, 0, S, 0);
  lg.addColorStop(0, 'rgba(255,214,150,0.30)');
  lg.addColorStop(0.45, 'rgba(255,236,200,0.04)');
  lg.addColorStop(1, 'rgba(20,30,44,0.26)');
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const sh = ctx.createLinearGradient(0, groundY - 14, 0, groundY + 8);
  sh.addColorStop(0, 'rgba(20,14,8,0)');
  sh.addColorStop(1, 'rgba(20,14,8,0.5)');
  ctx.fillStyle = sh;
  ctx.fillRect(0, groundY - 14, S, 24);
  ctx.restore();
  grainOverlay(ctx, S, S, 0.16, seed + 7);
  // ===== 地域風格與發展程度 =====
  // 城下街市：依發展程度增減
  const tierBuildings = [1, 3, 5][Math.max(0, Math.min(2, tier))];
  for (let i = 0; i < tierBuildings; i++) {
    const hw = 46 + rnd() * 26;
    const hh = 26 + rnd() * 18;
    const hx = 70 + i * (360 / Math.max(1, tierBuildings)) + rnd() * 12;
    const hy = groundY - hh;
    ctx.fillStyle = 'rgba(112,96,74,0.95)';
    ctx.fillRect(hx, hy, hw, hh);
    pagodaRoof(ctx, hx + hw / 2, hy + 3, hw * 1.35, 16, 'dark', light * 0.9);
  }
  // 地域色調與點景
  if (style === 'north') {
    // 幽燕：灰藍城色、屋脊積雪、風旗
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(150,175,200,0.35)'; ctx.fillRect(0, 0, S, S); ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(236,242,248,0.55)';
    for (let i = 0; i < 5; i++) { const rx = 120 + rnd() * 280; const ry2 = groundY - 120 - rnd() * 110; ctx.fillRect(rx, ry2, 26 + rnd() * 14, 3); }
    ctx.restore();
  } else if (style === 'south') {
    // 江南：粉牆黛瓦、臨水楊柳
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(210,230,220,0.4)'; ctx.fillRect(0, 0, S, S); ctx.restore();
    ctx.fillStyle = 'rgba(120,160,168,0.35)';
    ctx.fillRect(0, groundY - 8, S, 14);
    for (let i = 0; i < 4; i++) littleTree(ctx, 90 + rnd() * 330, groundY - 4, 14 + rnd() * 8, light);
  } else if (style === 'west') {
    // 巴蜀：木構山城、霧氣
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(190,210,170,0.35)'; ctx.fillRect(0, 0, S, S); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#e8e6da'; ctx.beginPath(); ctx.ellipse(S * 0.5, groundY - 90, 240, 60, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  } else if (style === 'northwest') {
    // 涼州：夯土城、風沙
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(214,186,140,0.45)'; ctx.fillRect(0, 0, S, S); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#d9c49a';
    for (let i = 0; i < 3; i++) ctx.fillRect(0, groundY - 40 - i * 26, S, 8);
    ctx.restore();
  } else {
    // 中原：金頂朱柱、旗幟鮮明
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(240,206,140,0.30)'; ctx.fillRect(0, 0, S, S); ctx.restore();
  }
  return c;
}

// ---------------------------------------------------------------- 部隊 token

/** 程序化部隊 token（160x160，透明背景，底部為地面） */
export function buildArmyToken(seed = 21): HTMLCanvasElement {
  const S = 160;
  const c = createCanvas(S, S);
  const ctx = ctx2d(c);
  const rnd = mulberry32(seed);
  const groundY = 138;
  const soldiers = 5;
  // 後排
  for (let i = 0; i < soldiers; i++) {
    const x = 32 + i * 24 + (rnd() - 0.5) * 4;
    const bob = rnd() * 4;
    const y = groundY - 12 - bob;
    // 長槍
    ctx.strokeStyle = 'rgba(44,34,24,0.9)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 52);
    ctx.lineTo(x + 2, y + 4);
    ctx.stroke();
    ctx.fillStyle = 'rgba(206,186,146,0.95)';
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 52);
    ctx.lineTo(x + 3.4, y - 44);
    ctx.lineTo(x + 8.6, y - 44);
    ctx.closePath(); ctx.fill();
    // 士兵剪影
    ctx.beginPath();
    ctx.arc(x, y - 22, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(54,48,40,0.95)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 5, y - 17);
    ctx.lineTo(x + 5, y - 17);
    ctx.lineTo(x + 6, y + 2);
    ctx.lineTo(x - 6, y + 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(74,62,48,0.92)';
    ctx.fill();
    // 盾
    ctx.beginPath();
    ctx.ellipse(x + (i % 2 === 0 ? -7 : 7), y - 8, 5, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(120,98,66,0.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(214,178,110,0.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  // 前將軍（騎馬剪影）
  const gx = 122, gy = groundY - 2;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.fillStyle = 'rgba(46,38,30,0.95)';
  // 馬身
  ctx.beginPath();
  ctx.ellipse(0, -22, 17, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // 馬腿
  ctx.strokeStyle = 'rgba(40,32,24,0.95)';
  ctx.lineWidth = 3;
  for (const dx of [-11, -4, 7, 13]) {
    ctx.beginPath(); ctx.moveTo(dx, -16); ctx.lineTo(dx - 2, 0); ctx.stroke();
  }
  // 馬頸/頭
  ctx.beginPath();
  ctx.moveTo(-14, -26);
  ctx.quadraticCurveTo(-24, -34, -22, -44);
  ctx.lineTo(-15, -42);
  ctx.quadraticCurveTo(-12, -34, -6, -28);
  ctx.closePath();
  ctx.fillStyle = 'rgba(46,38,30,0.95)';
  ctx.fill();
  // 騎手
  ctx.beginPath();
  ctx.arc(1, -40, 6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(58,48,38,1)';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-5, -36);
  ctx.lineTo(8, -36);
  ctx.lineTo(10, -22);
  ctx.lineTo(-6, -22);
  ctx.closePath();
  ctx.fillStyle = 'rgba(86,66,44,1)';
  ctx.fill();
  // 披風
  ctx.beginPath();
  ctx.moveTo(2, -36);
  ctx.quadraticCurveTo(16, -26, 12, -12);
  ctx.lineTo(4, -20);
  ctx.closePath();
  ctx.fillStyle = 'rgba(120,30,26,0.9)';
  ctx.fill();
  ctx.restore();
  // 受光邊（只作用在既有像素）
  ctx.save();
  ctx.globalCompositeOperation = 'source-atop';
  const lg = ctx.createLinearGradient(0, 0, S, 0);
  lg.addColorStop(0, 'rgba(255,214,150,0.28)');
  lg.addColorStop(1, 'rgba(20,30,44,0.18)');
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, S, S);
  ctx.restore();
  grainOverlay(ctx, S, S, 0.12, seed + 3);
  return c;
}

// ---------------------------------------------------------------- 戰場 / 決鬥背景

function skyGradient(ctx: Ctx, w: number, h: number, top: string, mid: string, low: string, horizon: number): void {
  const g = ctx.createLinearGradient(0, 0, 0, horizon);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, horizon + 2);
}

function softCloud(ctx: Ctx, x: number, y: number, rx: number, ry: number, color: string): void {
  ctx.save();
  ctx.filter = 'blur(' + Math.round(ry * 0.55) + 'px)';
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + rx * 0.55, y + ry * 0.25, rx * 0.6, ry * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - rx * 0.6, y + ry * 0.2, rx * 0.5, ry * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function ridgeLine(ctx: Ctx, w: number, horizon: number, amp: number, base: number, seed: number, color: string, blur: number): void {
  const n = new Noise2D(seed);
  ctx.save();
  if (blur > 0) ctx.filter = 'blur(' + blur + 'px)';
  ctx.beginPath();
  ctx.moveTo(-10, horizon + 10);
  for (let x = -10; x <= w + 10; x += 8) {
    const t = x / w;
    const y = horizon - base - (n.fbm(t * 3.4, 0.4, 4) - 0.35) * amp;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w + 10, horizon + 10);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function groundGradient(ctx: Ctx, w: number, h: number, horizon: number, top: string, bottom: string): void {
  const g = ctx.createLinearGradient(0, horizon, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, horizon, w, h - horizon);
}

function grassTufts(ctx: Ctx, w: number, h: number, horizon: number, n: number, seed: number, color: string): void {
  const rnd = mulberry32(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const t = rnd();
    const y = horizon + (h - horizon) * Math.pow(t, 0.55) * 1.05;
    const x = rnd() * w;
    const depth = (y - horizon) / (h - horizon);
    const s = 3 + depth * 26;
    const lean = (rnd() - 0.5) * s * 0.7;
    ctx.lineWidth = 0.7 + depth * 2.2;
    ctx.globalAlpha = 0.22 + depth * 0.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.3, y - s * 0.6, x + lean, y - s);
    ctx.stroke();
    if (rnd() > 0.55) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - lean * 0.4, y - s * 0.5, x - lean * 1.4, y - s * 0.8);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** 戰場背景（1600x900），依地形生成不同遠景 */
export function buildBattleBackground(terrain: string): HTMLCanvasElement {
  const W = 1600, H = 900;
  const c = createCanvas(W, H);
  const ctx = ctx2d(c);
  const horizon = 470;
  const dusk = terrain === 'river';
  const dawn = terrain === 'city' || terrain === 'mountain';
  if (dusk) {
    skyGradient(ctx, W, H, '#2a3d4c', '#7c6a5e', '#e0a86a', horizon);
  } else if (dawn) {
    skyGradient(ctx, W, H, '#3f4b56', '#9a8570', '#e8b478', horizon);
  } else {
    skyGradient(ctx, W, H, '#4a5a60', '#9fa387', '#ead090', horizon);
  }
  // 太陽
  const sunX = dusk ? W * 0.72 : W * 0.30;
  const sunY = horizon - 120;
  const sunG = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 330);
  sunG.addColorStop(0, dusk ? 'rgba(255,224,170,0.95)' : 'rgba(255,242,206,1)');
  sunG.addColorStop(0.16, dusk ? 'rgba(255,190,120,0.65)' : 'rgba(255,228,168,0.7)');
  sunG.addColorStop(1, 'rgba(255,200,130,0)');
  ctx.fillStyle = sunG;
  ctx.fillRect(0, 0, W, H);
  // 雲
  const rnd = mulberry32(4747);
  for (let i = 0; i < 9; i++) {
    const y = 40 + rnd() * 260;
    const x = -100 + rnd() * (W + 200);
    softCloud(ctx, x, y, 160 + rnd() * 220, 22 + rnd() * 30, 'rgba(255,236,206,' + (0.10 + rnd() * 0.13) + ')');
  }
  for (let i = 0; i < 5; i++) {
    softCloud(ctx, rnd() * W, 120 + rnd() * 200, 220 + rnd() * 260, 28 + rnd() * 34, 'rgba(96,86,84,0.14)');
  }
  // 遠山三層
  ridgeLine(ctx, W, horizon, 200, 150, 91, 'rgba(120,122,116,0.55)', 3);
  ridgeLine(ctx, W, horizon, 160, 100, 92, 'rgba(92,94,88,0.7)', 1.6);
  ridgeLine(ctx, W, horizon, 120, 55, 93, 'rgba(70,72,64,0.85)', 0.6);
  // 城塞地形：遠景城牆
  if (terrain === 'city') {
    ctx.save();
    const wx = W * 0.62, wy = horizon - 110, ww = W * 0.46, wh = 120;
    ctx.fillStyle = 'rgba(74,64,54,0.92)';
    ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = 'rgba(96,84,70,0.95)';
    for (let x = wx; x < wx + ww; x += 46) ctx.fillRect(x, wy - 20, 28, 22);
    for (let i = 0; i < 5; i++) {
      const tx = wx + 60 + i * (ww / 5);
      ctx.fillStyle = 'rgba(60,52,44,1)';
      ctx.fillRect(tx - 26, wy - 74, 52, 74);
      ctx.beginPath();
      ctx.moveTo(tx - 44, wy - 74);
      ctx.quadraticCurveTo(tx, wy - 126, tx + 44, wy - 74);
      ctx.closePath();
      ctx.fillStyle = 'rgba(38,42,48,1)';
      ctx.fill();
    }
    ctx.restore();
  }
  if (terrain === 'forest') {
    const r2 = mulberry32(818);
    ctx.save();
    for (let i = 0; i < 130; i++) {
      const x = r2() * W;
      const y = horizon - 30 - r2() * 130;
      const s = 22 + r2() * 46;
      ctx.beginPath();
      ctx.moveTo(x, y - s * 2);
      ctx.lineTo(x + s * 0.6, y);
      ctx.lineTo(x - s * 0.6, y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(46,58,44,' + (0.4 + r2() * 0.35) + ')';
      ctx.fill();
    }
    ctx.restore();
  }
  // 地面
  const groundTop = terrain === 'river' ? '#5b6a5a' : terrain === 'mountain' ? '#6d6550' : '#7d8253';
  const groundBot = terrain === 'river' ? '#2c3a34' : terrain === 'mountain' ? '#3d3628' : '#3a3f26';
  groundGradient(ctx, W, H, horizon, groundTop, groundBot);
  // 地面橫向層次
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const t = i / 26;
    const y = horizon + Math.pow(t, 1.6) * (H - horizon);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,232,180,0.035)' : 'rgba(20,24,14,0.05)';
    ctx.fillRect(0, y, W, 16 + t * 40);
  }
  ctx.restore();
  // 河川
  if (terrain === 'river') {
    ctx.save();
    const rg = ctx.createLinearGradient(0, horizon + 60, 0, H);
    rg.addColorStop(0, 'rgba(226,190,140,0.55)');
    rg.addColorStop(0.4, 'rgba(86,122,130,0.8)');
    rg.addColorStop(1, 'rgba(30,52,60,0.95)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(W * 0.08, horizon + 40);
    ctx.bezierCurveTo(W * 0.32, horizon + 160, W * 0.44, H * 0.82, W * 1.1, H);
    ctx.lineTo(W * 1.1, H);
    ctx.lineTo(W * 0.02, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // 草叢 / 前景
  grassTufts(ctx, W, H, horizon, terrain === 'mountain' ? 420 : 700, 5150, 'rgba(212,206,150,0.85)');
  grassTufts(ctx, W, H, horizon, 420, 6161, 'rgba(54,62,36,0.9)');
  // 石塊
  const r3 = mulberry32(333);
  for (let i = 0; i < 26; i++) {
    const x = r3() * W;
    const t = 0.15 + r3() * 0.85;
    const y = horizon + t * (H - horizon);
    const s = 2 + t * 16;
    ctx.beginPath();
    ctx.ellipse(x, y, s * 1.5, s, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(58,52,40,' + (0.4 + t * 0.4) + ')';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - s * 0.3, y - s * 0.35, s * 1.1, s * 0.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(150,142,114,' + (0.18 + t * 0.2) + ')';
    ctx.fill();
  }
  // 大氣透視：遠景偏亮偏冷
  const haze = ctx.createLinearGradient(0, horizon - 260, 0, horizon + 80);
  haze.addColorStop(0, 'rgba(240,220,180,0)');
  haze.addColorStop(0.7, 'rgba(240,214,168,0.22)');
  haze.addColorStop(1, 'rgba(240,214,168,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, horizon - 260, W, 340);
  // 暗角
  const vg = ctx.createRadialGradient(W * 0.5, H * 0.45, H * 0.3, W * 0.5, H * 0.52, H * 0.9);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(10,8,6,0.62)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
  grainOverlay(ctx, W, H, 0.12, 1234);
  return c;
}

/** 一騎討背景（1600x900） */
export function buildDuelBackground(): HTMLCanvasElement {
  const W = 1600, H = 900;
  const c = createCanvas(W, H);
  const ctx = ctx2d(c);
  const horizon = 520;
  skyGradient(ctx, W, H, '#38424e', '#8f7466', '#f0b06c', horizon);
  // 夕陽
  const sx = W * 0.5, sy = horizon - 70;
  const sunG = ctx.createRadialGradient(sx, sy, 0, sx, sy, 420);
  sunG.addColorStop(0, 'rgba(255,240,205,1)');
  sunG.addColorStop(0.18, 'rgba(255,205,140,0.8)');
  sunG.addColorStop(1, 'rgba(255,170,110,0)');
  ctx.fillStyle = sunG;
  ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(999);
  for (let i = 0; i < 8; i++) {
    softCloud(ctx, rnd() * W, 60 + rnd() * 300, 180 + rnd() * 240, 20 + rnd() * 26, 'rgba(255,224,190,' + (0.1 + rnd() * 0.12) + ')');
  }
  // 遠山
  ridgeLine(ctx, W, horizon, 190, 120, 31, 'rgba(112,100,96,0.55)', 3);
  ridgeLine(ctx, W, horizon, 150, 66, 32, 'rgba(80,70,64,0.72)', 1.4);
  ridgeLine(ctx, W, horizon, 100, 30, 33, 'rgba(58,50,44,0.85)', 0.4);
  // 平原
  groundGradient(ctx, W, H, horizon, '#7a6a4a', '#2e2618');
  // 地平線暖光
  const hg = ctx.createLinearGradient(0, horizon - 18, 0, horizon + 130);
  hg.addColorStop(0, 'rgba(255,214,150,0.55)');
  hg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, horizon - 18, W, 150);
  // 草
  grassTufts(ctx, W, H, horizon, 900, 771, 'rgba(222,196,138,0.9)');
  grassTufts(ctx, W, H, horizon, 500, 772, 'rgba(58,52,30,0.9)');
  // 遠處旌旗
  for (let i = 0; i < 14; i++) {
    const x = 60 + rnd() * (W - 120);
    const y = horizon - 10 + rnd() * 40;
    const s = 16 + rnd() * 16;
    ctx.strokeStyle = 'rgba(38,30,22,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s * 2.4); ctx.stroke();
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(126,34,30,0.75)' : 'rgba(44,52,72,0.75)';
    ctx.beginPath();
    ctx.moveTo(x, y - s * 2.4);
    ctx.lineTo(x + s * 1.3, y - s * 2.1);
    ctx.lineTo(x, y - s * 1.6);
    ctx.closePath();
    ctx.fill();
  }
  // 暗角
  const vg = ctx.createRadialGradient(W * 0.5, H * 0.46, H * 0.28, W * 0.5, H * 0.5, H * 0.92);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(12,8,6,0.68)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
  grainOverlay(ctx, W, H, 0.14, 4242);
  return c;
}

// ---------------------------------------------------------------- 渡河部隊 token

/** 程序化渡河部隊 token（筏／小船 + 兵士剪影，160x160） */
export function buildBoatToken(seed = 61): HTMLCanvasElement {
  const S = 160;
  const c = createCanvas(S, S);
  const ctx = ctx2d(c);
  const rnd = mulberry32(seed);
  const waterY = 120;
  // 水波
  ctx.save();
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = 0.35 - i * 0.08;
    ctx.strokeStyle = 'rgba(180,214,240,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(80, waterY + 16 + i * 7, 52 - i * 6, 8 - i * 1.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  // 船身
  ctx.fillStyle = 'rgba(92,66,40,0.98)';
  ctx.beginPath();
  ctx.moveTo(26, waterY);
  ctx.quadraticCurveTo(80, waterY + 22, 134, waterY);
  ctx.quadraticCurveTo(80, waterY + 10, 26, waterY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(196,158,96,0.75)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // 桅杆
  ctx.strokeStyle = 'rgba(60,44,28,0.95)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80, waterY - 4);
  ctx.lineTo(80, waterY - 68);
  ctx.stroke();
  // 帆
  ctx.fillStyle = 'rgba(226,208,168,0.92)';
  ctx.beginPath();
  ctx.moveTo(82, waterY - 64);
  ctx.quadraticCurveTo(118, waterY - 44, 96, waterY - 18);
  ctx.lineTo(82, waterY - 20);
  ctx.closePath();
  ctx.fill();
  // 兵士剪影（擠在船上）
  for (let i = 0; i < 4; i++) {
    const x = 44 + i * 20 + (rnd() - 0.5) * 3;
    const y = waterY - 6 - rnd() * 3;
    ctx.beginPath();
    ctx.arc(x, y - 14, 4.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,48,38,0.95)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 4.6, y - 10);
    ctx.lineTo(x + 4.6, y - 10);
    ctx.lineTo(x + 5.4, y + 2);
    ctx.lineTo(x - 5.4, y + 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(78,64,48,0.92)';
    ctx.fill();
  }
  grainOverlay(ctx, S, S, 0.10, seed + 3);
  return c;
}
