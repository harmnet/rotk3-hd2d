// ===== Canvas2D 繪製小工具（木牌、旗幟、流光路徑、光暈精靈） =====

import { createCanvas, ctx2d } from './procgen';
import { clamp, mulberry32 } from './rand';

type Ctx = CanvasRenderingContext2D;

// 缺圖警告（每個 key 只警告一次）
const warned = new Set<string>();
export function warnMissing(key: string): void {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn('[render] 缺少 HD-2D 資產：' + key + '，已使用程序化兜底畫面');
}

export function roundRectPath(ctx: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

/** 徑向光暈精靈（用 drawImage 大量繪製，免每幀建 gradient） */
export function makeGlowSprite(size = 128, inner = 'rgba(255,236,186,0.95)', outer = 'rgba(255,170,80,0)'): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.45)'));
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

/** 柔和陰影精靈 */
export function makeShadowSprite(size = 128): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(8,6,4,0.62)');
  g.addColorStop(0.55, 'rgba(8,6,4,0.34)');
  g.addColorStop(1, 'rgba(8,6,4,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

/** 金色光環（橢圓環） */
export function drawRing(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, color: string, width: number, alpha: number): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** 解析 hex 顏色（容忍 #rgb / #rrggbb） */
function hexRgb(hex: string): [number, number, number] {
  let h = (hex || '').replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  if (isNaN(n)) return [120, 100, 70];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** 城名木牌（Canvas2D 文字）；opts.bg 指定勢力色時，牌面底色即為勢力色 */
export function drawNamePlaque(
  ctx: Ctx, cx: number, cy: number, text: string,
  opts: { scale?: number; color?: string; dim?: boolean; sub?: string; align?: 'center'; bg?: string; highlight?: boolean; },
): { w: number; h: number } {
  const scale = opts.scale ?? 1;
  const fontPx = Math.round(13 * scale);
  const padX = Math.round(9 * scale);
  const padY = Math.round(4 * scale);
  const subPx = Math.round(9 * scale);
  ctx.save();
  ctx.font = '600 ' + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
  const tw = ctx.measureText(text).width;
  let subW = 0;
  if (opts.sub) {
    ctx.font = '500 ' + subPx + 'px "PingFang TC","PingFang SC",sans-serif';
    subW = ctx.measureText(opts.sub).width;
  }
  const w = Math.max(Math.round(40 * scale), tw + subW + padX * 2 + (opts.sub ? 6 * scale : 0));
  const h = Math.round(21 * scale);
  const x = Math.round(cx - w / 2), y = Math.round(cy - h / 2);
  const rr = 3 * scale;
  const bgHex = opts.dim ? '' : (opts.bg || '');
  let bg: string | CanvasGradient;
  if (bgHex) {
    // 勢力色牌面：保留勢力色相，但壓暗以確保淺色文字清晰
    const [r, g, b] = hexRgb(bgHex);
    const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
    const topAmt = lum > 0.42 ? -0.34 : -0.14;
    const botAmt = lum > 0.42 ? -0.58 : -0.42;
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, shade(bgHex, topAmt * 0.55));
    grad.addColorStop(0.45, shade(bgHex, topAmt));
    grad.addColorStop(1, shade(bgHex, botAmt));
    bg = grad;
  } else {
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, opts.dim ? 'rgba(44,42,38,0.92)' : 'rgba(58,40,22,0.94)');
    grad.addColorStop(0.5, opts.dim ? 'rgba(32,31,28,0.93)' : 'rgba(42,28,15,0.95)');
    grad.addColorStop(1, opts.dim ? 'rgba(22,22,20,0.94)' : 'rgba(28,18,10,0.96)');
    bg = grad;
  }
  // 底色
  roundRectPath(ctx, x, y, w, h, rr);
  if (opts.highlight) { ctx.shadowColor = 'rgba(255,214,130,0.85)'; ctx.shadowBlur = 9 * scale; }
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.shadowBlur = 0; ctx.shadowColor = 'transparent';
  // 邊框
  ctx.strokeStyle = opts.dim ? 'rgba(150,146,132,0.55)' : (opts.color ?? (bgHex ? 'rgba(250,236,206,0.65)' : 'rgba(216,179,106,0.85)'));
  ctx.lineWidth = Math.max(1, (opts.highlight ? 1.8 : 1.1) * scale);
  roundRectPath(ctx, x + 0.5, y + 0.5, w - 1, h - 1, rr);
  ctx.stroke();
  // 內線
  ctx.strokeStyle = opts.dim ? 'rgba(120,116,104,0.22)' : (bgHex ? 'rgba(255,246,224,0.22)' : 'rgba(240,215,154,0.25)');
  ctx.lineWidth = 1;
  roundRectPath(ctx, x + 2.5 * scale, y + 2.5 * scale, w - 5 * scale, h - 5 * scale, rr * 0.6);
  ctx.stroke();
  // 文字
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 ' + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = 3 * scale;
  ctx.shadowOffsetY = 1;
  ctx.fillStyle = opts.dim ? 'rgba(178,172,158,0.95)' : (bgHex ? '#fff7e6' : '#f4e3bc');
  const textX = opts.sub ? cx - subW / 2 - 2 * scale : cx;
  ctx.fillText(text, textX, cy + 0.5);
  if (opts.sub) {
    ctx.font = '500 ' + subPx + 'px "PingFang TC","PingFang SC",sans-serif';
    ctx.fillStyle = opts.dim ? 'rgba(170,164,150,0.9)' : (bgHex ? 'rgba(255,247,230,0.88)' : 'rgba(216,196,150,0.9)');
    ctx.fillText(opts.sub, cx + tw / 2 + 5 * scale, cy + 1.5);
  }
  ctx.restore();
  return { w, h };
}

/** 隨風飄動的三角旗（用勢力色） */
export function drawFlag(ctx: Ctx, x: number, y: number, size: number, color: string, accent: string, t: number, phase: number): void {
  const sway = Math.sin(t * 3.4 + phase) * 0.22;
  const poleH = size * 1.9;
  ctx.save();
  ctx.translate(x, y);
  // 旗桿
  ctx.strokeStyle = 'rgba(40,28,16,0.9)';
  ctx.lineWidth = Math.max(1.1, size * 0.055);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -poleH);
  ctx.stroke();
  ctx.fillStyle = 'rgba(226,196,138,0.9)';
  ctx.beginPath();
  ctx.arc(0, -poleH - size * 0.06, size * 0.09, 0, Math.PI * 2);
  ctx.fill();
  // 旗面
  const w = size * 1.15, h = size * 0.72;
  const top = -poleH + size * 0.18;
  ctx.beginPath();
  ctx.moveTo(0, top);
  ctx.quadraticCurveTo(w * 0.55, top - h * 0.10 + sway * size, w, top + h * 0.12 + sway * size * 0.6);
  ctx.quadraticCurveTo(w * 0.62, top + h * 0.5 + sway * size * 0.9, w * 0.12, top + h * 0.96);
  ctx.lineTo(0, top + h);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, top, w, top + h);
  g.addColorStop(0, color);
  g.addColorStop(1, shade(color, -0.28));
  ctx.fillStyle = g;
  ctx.globalAlpha = 0.95;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = accent;
  ctx.lineWidth = Math.max(1, size * 0.05);
  ctx.stroke();
  // 旗上小紋
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.75;
  ctx.beginPath();
  ctx.arc(w * 0.42, top + h * 0.46, size * 0.10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** 顏色調亮/調暗（hex） */
export function shade(hex: string, amt: number): string {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  if (isNaN(n)) return hex;
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (amt >= 0) {
    r = Math.round(r + (255 - r) * amt);
    g = Math.round(g + (255 - g) * amt);
    b = Math.round(b + (255 - b) * amt);
  } else {
    r = Math.round(r * (1 + amt));
    g = Math.round(g * (1 + amt));
    b = Math.round(b * (1 + amt));
  }
  return '#' + ((1 << 24) | (clamp(r, 0, 255) << 16) | (clamp(g, 0, 255) << 8) | clamp(b, 0, 255)).toString(16).slice(1);
}

export function rgba(hex: string, a: number): string {
  if (typeof hex !== 'string' || !hex) return 'rgba(200,170,110,' + a + ')';
  let h = hex.replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  if (isNaN(n)) return 'rgba(200,170,110,' + a + ')';
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}

/** Catmull-Rom 平滑折線（世界座標） */
export function smoothPathPts(pts: { x: number; y: number }[], samples = 14): { x: number; y: number }[] {
  if (pts.length < 2) return pts.slice();
  if (pts.length === 2) {
    const out: { x: number; y: number }[] = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      out.push({ x: pts[0].x + (pts[1].x - pts[0].x) * t, y: pts[0].y + (pts[1].y - pts[0].y) * t });
    }
    return out;
  }
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const n = i === pts.length - 2 ? samples + 1 : samples;
    for (let s = 0; s < n; s++) {
      const t = s / samples, t2 = t * t, t3 = t2 * t;
      out.push({
        x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      });
    }
  }
  return out;
}

/** 金色虛線 + 流光點的行軍路線（螢幕座標） */
export function drawFlowingPath(
  ctx: Ctx, screenPts: { x: number; y: number }[], time: number,
  opts: { color?: string; width?: number; dash?: number; flow?: boolean; alpha?: number; dots?: number },
): void {
  if (screenPts.length < 2) return;
  const color = opts.color ?? '#f0cf86';
  const width = opts.width ?? 2.4;
  const alpha = opts.alpha ?? 0.95;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const path = new Path2D();
  path.moveTo(screenPts[0].x, screenPts[0].y);
  for (let i = 1; i < screenPts.length; i++) path.lineTo(screenPts[i].x, screenPts[i].y);
  // 外發光
  ctx.globalAlpha = alpha * 0.32;
  ctx.strokeStyle = color;
  ctx.lineWidth = width * 3.4;
  ctx.filter = 'blur(2px)';
  ctx.stroke(path);
  ctx.filter = 'none';
  // 底線
  ctx.globalAlpha = alpha * 0.5;
  ctx.lineWidth = width * 1.5;
  ctx.strokeStyle = 'rgba(90,60,24,0.75)';
  ctx.stroke(path);
  // 虛線
  ctx.globalAlpha = alpha;
  ctx.setLineDash([opts.dash ?? 9, (opts.dash ?? 9) * 1.15]);
  ctx.lineDashOffset = -time * 34;
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 6;
  ctx.stroke(path);
  ctx.setLineDash([]);
  ctx.shadowBlur = 0;
  // 流光點
  if (opts.flow !== false) {
    const total = pathLen(screenPts);
    const n = opts.dots ?? 5;
    for (let i = 0; i < n; i++) {
      const u = ((time * 0.16 + i / n) % 1);
      const p = pointAtLen(screenPts, total * u);
      if (!p) continue;
      ctx.beginPath();
      ctx.globalAlpha = alpha * (0.55 + 0.45 * Math.sin(u * Math.PI));
      ctx.fillStyle = '#fff6dc';
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.arc(p.x, p.y, width * 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function pathLen(pts: { x: number; y: number }[]): number {
  let n = 0;
  for (let i = 1; i < pts.length; i++) n += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return n;
}

export function pointAtLen(pts: { x: number; y: number }[], len: number): { x: number; y: number } | null {
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (acc + seg >= len) {
      const t = seg <= 0 ? 0 : (len - acc) / seg;
      return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t };
    }
    acc += seg;
  }
  return pts[pts.length - 1] ?? null;
}

/** 文字描邊繪製 */
export function drawOutlinedText(
  ctx: Ctx, text: string, x: number, y: number,
  font: string, fill: string, outline = 'rgba(0,0,0,0.8)', outlineW = 2.5,
  align: CanvasTextAlign = 'center', baseline: CanvasTextBaseline = 'middle',
): void {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;
  ctx.lineJoin = 'round';
  if (outlineW > 0) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = outlineW;
    ctx.strokeText(text, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

/** 簡單確定性粒子貼圖（塵埃/落葉） */
export function makeDustSprite(size = 32): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,246,220,0.95)');
  g.addColorStop(0.35, 'rgba(244,222,170,0.45)');
  g.addColorStop(1, 'rgba(244,222,170,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export function makeLeafSprite(seed = 3): HTMLCanvasElement {
  const c = createCanvas(32, 32);
  const ctx = ctx2d(c);
  const rnd = mulberry32(seed);
  ctx.translate(16, 16);
  ctx.rotate(rnd() * Math.PI);
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 3.4, 0, 0, Math.PI * 2);
  const g = ctx.createLinearGradient(-8, 0, 8, 0);
  g.addColorStop(0, 'rgba(196,142,60,0.95)');
  g.addColorStop(1, 'rgba(132,74,32,0.9)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,52,22,0.8)';
  ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.stroke();
  return c;
}
