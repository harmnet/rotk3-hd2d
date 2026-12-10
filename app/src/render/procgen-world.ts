// ===== 程序化世界地圖（HD-2D 地圖底圖兜底）=====
// 目標：在 assets/hd2d/map_world.jpg 缺失時，也能得到一張有遠近層次、手繪感的東亞地形圖。
// 流程：低解析度地形場（高度/濕度/海岸距離/河流）→ 山體日照陰影 → 上色 → 高解析度疊加
// 山脈圖示、森林、農田、河流、海岸線、紙張做舊。

import { clamp, hash2i, lerp, mulberry32, Noise2D, smoothstep } from './rand';
import CHINA_GEO from './china-geo.json';
import { createCanvas, ctx2d, smoothPolyline } from './procgen';

type Pt = [number, number];

export interface ProceduralWorld {
  base: HTMLCanvasElement;
  water: HTMLCanvasElement;
  size: number;
}

// ===== 中國大地圖（經緯度投影，與城池座標同一組參數）=====
// china-geo.json：由國家邊界 GeoJSON 簡化後投影（lon 73..135E, lat 17..54N）
const GEO = CHINA_GEO as unknown as {
  land: number[][][];
  rivers: { name: string; pts: number[][]; w: number }[];
  ranges: { name: string; pts: number[][]; width: number; height: number; density: number; big: number }[];
  cities: Record<string, { x: number; y: number; lon: number; lat: number }>;
};
const LAND_RINGS = GEO.land;
export const CHINA_CITY_XY = GEO.cities;
const LAKES: { x: number; y: number; rx: number; ry: number }[] = [
  { x: 0.528, y: 0.604, rx: 0.016, ry: 0.010 }, // 洞庭
  { x: 0.634, y: 0.612, rx: 0.013, ry: 0.012 }, // 鄱陽
  { x: 0.756, y: 0.531, rx: 0.011, ry: 0.008 }, // 太湖
];

const RIVERS: { pts: Pt[]; w: number }[] = GEO.rivers.map(r => ({ pts: r.pts as unknown as Pt[], w: r.w }));

interface Range { pts: Pt[]; width: number; height: number; density: number; big: number; }
const RANGES: Range[] = GEO.ranges as unknown as Range[];

interface Forest { x: number; y: number; rx: number; ry: number; density: number; conifer: number; }
const FORESTS: Forest[] = [
  { x: 0.965, y: 0.100, rx: 0.030, ry: 0.060, density: 0.9, conifer: 0.85 }, // 長白山
  { x: 0.391, y: 0.431, rx: 0.062, ry: 0.024, density: 0.7, conifer: 0.5 },  // 秦嶺
  { x: 0.625, y: 0.673, rx: 0.060, ry: 0.050, density: 0.8, conifer: 0.35 }, // 江南丘陵
  { x: 0.500, y: 0.827, rx: 0.065, ry: 0.042, density: 0.85, conifer: 0.3 }, // 嶺南
  { x: 0.141, y: 0.673, rx: 0.055, ry: 0.065, density: 0.75, conifer: 0.55 },// 橫斷山南
  { x: 0.428, y: 0.972, rx: 0.024, ry: 0.014, density: 0.7, conifer: 0.2 },  // 海南
];

// ---------------------------------------------------------------- 場計算

function readMask(c: HTMLCanvasElement, low: number): Float32Array {
  const ctx = ctx2d(c);
  const data = ctx.getImageData(0, 0, low, low).data;
  const out = new Float32Array(low * low);
  for (let i = 0, j = 0; i < low * low; i++, j += 4) out[i] = data[j] / 255;
  return out;
}

function fillLandPath(ctx: CanvasRenderingContext2D, size: number): void {
  for (const ring of LAND_RINGS) {
    const p = new Path2D();
    const sm = smoothPolyline(ring, 4);
    sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
    p.closePath();
    ctx.fill(p);
  }
}

function drawSeaShape(ctx: CanvasRenderingContext2D, size: number, blur: number, anchors?: { x: number; y: number }[]): void {
  ctx.filter = blur > 0 ? 'blur(' + blur + 'px)' : 'none';
  // 先鋪滿海，再把中國陸地（含海南、台灣）填成陸地
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#000';
  fillLandPath(ctx, size);
  for (const l of LAKES) {
    ctx.beginPath();
    ctx.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
  }
  // 城池保證在陸地上：必要時在海岸補出小岬角
  if (anchors && anchors.length) {
    ctx.filter = blur > 0 ? 'blur(' + Math.max(1, blur * 2) + 'px)' : 'none';
    for (const a of anchors) {
      const cx = a.x * size, cy = a.y * size;
      const r = size * 0.042;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(0.55, 'rgba(0,0,0,0.95)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.filter = 'none';
}

/** 兩遍 chamfer 距離變換（以像素為單位） */
function chamferDistance(passable: Uint8Array, low: number): Float32Array {
  const INF = 1e6;
  const d = new Float32Array(low * low);
  for (let i = 0; i < d.length; i++) d[i] = passable[i] ? 0 : INF;
  const diag = Math.SQRT2;
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const i = y * low + x;
      let v = d[i];
      if (v === 0) continue;
      if (x > 0) v = Math.min(v, d[i - 1] + 1);
      if (y > 0) v = Math.min(v, d[i - low] + 1);
      if (x > 0 && y > 0) v = Math.min(v, d[i - low - 1] + diag);
      if (x < low - 1 && y > 0) v = Math.min(v, d[i - low + 1] + diag);
      d[i] = v;
    }
  }
  for (let y = low - 1; y >= 0; y--) {
    for (let x = low - 1; x >= 0; x--) {
      const i = y * low + x;
      let v = d[i];
      if (v === 0) continue;
      if (x < low - 1) v = Math.min(v, d[i + 1] + 1);
      if (y < low - 1) v = Math.min(v, d[i + low] + 1);
      if (x < low - 1 && y < low - 1) v = Math.min(v, d[i + low + 1] + diag);
      if (x > 0 && y < low - 1) v = Math.min(v, d[i + low - 1] + diag);
      d[i] = v;
    }
  }
  return d;
}

function polylineDist(u: number, v: number, pts: Pt[]): number {
  let best = 9;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0], by = pts[i + 1][1];
    const dx = bx - ax, dy = by - ay;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((u - ax) * dx + (v - ay) * dy) / len2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = ax + dx * t, py = ay + dy * t;
    const d = Math.hypot(u - px, v - py);
    if (d < best) best = d;
  }
  return best;
}

function rangeDistance(u: number, v: number): { d: number; w: number } {
  let best = 9, width = 0.06;
  for (const r of RANGES) {
    const d = polylineDist(u, v, r.pts);
    if (d < best) { best = d; width = r.width; }
  }
  return { d: best, w: width };
}

function buildHeightFields(low: number, seed: number) {
  const nBase = new Noise2D(seed);
  const nRidge = new Noise2D(seed + 101);
  const nDetail = new Noise2D(seed + 202);
  const nMoist = new Noise2D(seed + 303);
  const nMask = new Noise2D(seed + 404);
  const nColor = new Noise2D(seed + 505);
  const height = new Float32Array(low * low);
  const moist = new Float32Array(low * low);
  const shade = new Float32Array(low * low);
  const mtn = new Float32Array(low * low);
  const riverProx = new Float32Array(low * low);
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const u = x / low, v = y / low;
      const i = y * low + x;
      const base = nBase.fbm(u * 2.4, v * 2.4, 5);
      const ridge = nRidge.ridged(u * 3.6 + 4, v * 3.6 - 2, 4);
      const rg = rangeDistance(u, v);
      const ridgeN = nRidge.ridged(u * 16.0 + 11, v * 16.0 - 7, 4);
      const ridgeN2 = nRidge.ridged(u * 34.0 - 3, v * 34.0 + 5, 3);
      const band = Math.pow(1 - smoothstep(0.0, rg.w * 0.85, rg.d), 1.15);
      const rangeW = band * (0.18 + 0.95 * ridgeN + 0.35 * ridgeN2);
      // 河流靠近度
      let rp = 0;
      for (const rv of RIVERS) {
        const d = polylineDist(u, v, rv.pts);
        rp = Math.max(rp, 1 - smoothstep(0, 0.045, d));
      }
      riverProx[i] = rp;
      // 高原（西部）
      const plateau = smoothstep(0.26, 0.02, u) * 0.62;
      let h = base * 0.22 + ridge * 0.16 + rangeW * 0.95 + plateau * (0.55 + 0.45 * nDetail.fbm(u * 5, v * 5, 3)) + nDetail.fbm(u * 42, v * 42, 3) * 0.05;
      h -= rp * 0.10;
      height[i] = clamp(h, 0, 1);
      mtn[i] = clamp(rangeW * (0.55 + 0.45 * ridge), 0, 1);
      moist[i] = clamp(nMoist.fbm(u * 4.2 + 7, v * 4.2 - 3, 4) * 0.9 + rp * 0.28 + smoothstep(0.35, 0.85, v) * 0.15 - smoothstep(0.25, 0.0, u) * 0.05, 0, 1);
    }
  }
  // 山體日照：西北偏光
  const strength = 1.35;
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const i = y * low + x;
      const xl = x > 0 ? i - 1 : i;
      const xr = x < low - 1 ? i + 1 : i;
      const yu = y > 0 ? i - low : i;
      const yd = y < low - 1 ? i + low : i;
      const dx = (height[xr] - height[xl]) * 0.5;
      const dy = (height[yd] - height[yu]) * 0.5;
      // 光從左上：法線 dot 光源
      const nx = -dx * 60, ny = -dy * 60;
      const len = Math.sqrt(nx * nx + ny * ny + 1);
      const lambert = (nx * -0.55 + ny * -0.72 + 1 * 0.68) / len;
      shade[i] = clamp(0.52 + lambert * strength * 0.52, 0.12, 1.5);
    }
  }
  return { height, moist, shade, mtn, riverProx, nColor };
}

function paintLow(low: number, sea: Float32Array, height: Float32Array, moist: Float32Array, shade: Float32Array, mtn: Float32Array, n: Noise2D): HTMLCanvasElement {
  // 距離變換：海→陸距離（深海深度）、陸→海距離（海岸沙地）
  const seaMask = new Uint8Array(low * low);
  for (let i = 0; i < sea.length; i++) seaMask[i] = sea[i] > 0.5 ? 1 : 0;
  const seaInv = new Uint8Array(low * low);
  for (let i = 0; i < sea.length; i++) seaInv[i] = seaMask[i] ? 0 : 1;
  const distLand = chamferDistance(seaInv, low); // 每像素到陸地距離
  const distSea = chamferDistance(seaMask, low); // 每像素到海距離
  const c = createCanvas(low, low);
  const ctx = ctx2d(c);
  const img = ctx.createImageData(low, low);
  const d = img.data;
  const deep = [8, 26, 54];
  const mid = [20, 56, 92];
  const shallow = [46, 104, 132];
  const sand = [206, 188, 140];
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const i = y * low + x;
      const u = x / low, v = y / low;
      const s = sea[i];
      const h = height[i];
      const m = moist[i];
      const sh = shade[i];
      const i4 = i * 4;
      const grain = (hash2i(x, y, 71) - 0.5) * 11 + (n.fbm(u * 24, v * 24, 2) - 0.5) * 10;
      let r: number, g: number, b: number;
      if (s > 0.55) {
        const depth = clamp(distLand[i] / 62 + (n.fbm(u * 7, v * 7, 3) - 0.5) * 0.28, 0, 1);
        const t = Math.pow(depth, 0.8);
        r = lerp(shallow[0], deep[0], t);
        g = lerp(shallow[1], deep[1], t);
        b = lerp(shallow[2], deep[2], t);
        // 近岸淺灘
        const shelf = 1 - smoothstep(0, 26, distLand[i]);
        r = lerp(r, 104, shelf * 0.45); g = lerp(g, 176, shelf * 0.45); b = lerp(b, 178, shelf * 0.4);
        // 細微波紋
        const wave = Math.sin(u * 150 + v * 70 + n.fbm(u * 5, v * 5, 2) * 9) * 0.5 + 0.5;
        r += wave * 3; g += wave * 4; b += wave * 4;
      } else {
        // ===== 地貌分層：積雪／裸岩／森林／丘陵／平原／荒漠 =====
        const latN = 1 - v;
        const elev = h;
        const snowLine = 0.90 - latN * 0.05;
        const snow = smoothstep(snowLine, snowLine + 0.08, elev) * 0.92;
        const rock = smoothstep(0.34, 0.70, elev) * (1 - snow);
        const forest = smoothstep(0.10, 0.34, elev) * (1 - rock) * (1 - snow);
        const inBox = (u0: number, u1: number, v0: number, v1: number) =>
          smoothstep(u0 - 0.02, u0 + 0.03, u) * (1 - smoothstep(u1 - 0.03, u1 + 0.02, u)) *
          smoothstep(v0 - 0.02, v0 + 0.03, v) * (1 - smoothstep(v1 - 0.03, v1 + 0.02, v));
        const desertMask = Math.max(
          inBox(0.04, 0.30, 0.22, 0.40),   // 塔克拉瑪干
          inBox(0.34, 0.62, 0.04, 0.16),   // 戈壁
          inBox(0.28, 0.42, 0.14, 0.27),   // 鄂爾多斯
          inBox(0.16, 0.30, 0.10, 0.20),   // 河西
        );
        const desert = Math.max(desertMask, clamp((1 - m) * 1.15 - 0.35, 0, 1) * 0.55) * (1 - smoothstep(0.40, 0.55, elev));
        // 平原（黃綠）
        let lr = 158, lg = 170, lb = 106;
        // 濕潤 → 翠綠
        lr = lerp(lr, 104, m * 0.55); lg = lerp(lg, 146, m * 0.55); lb = lerp(lb, 84, m * 0.45);
        // 南方更綠
        const southness = clamp((v - 0.42) / 0.30, 0, 1);
        lr = lerp(lr, 96, southness * 0.35); lg = lerp(lg, 142, southness * 0.40); lb = lerp(lb, 78, southness * 0.30);
        // 西北荒漠
        lr = lerp(lr, 200, desert * 0.85); lg = lerp(lg, 174, desert * 0.85); lb = lerp(lb, 124, desert * 0.85);
        // 森林
        lr = lerp(lr, 70, forest * 0.78); lg = lerp(lg, 104, forest * 0.80); lb = lerp(lb, 60, forest * 0.72);
        // 裸岩
        lr = lerp(lr, 134, rock * 0.88); lg = lerp(lg, 124, rock * 0.88); lb = lerp(lb, 110, rock * 0.88);
        // 積雪
        lr = lerp(lr, 238, snow); lg = lerp(lg, 242, snow); lb = lerp(lb, 246, snow);
        // 山脈帶偏灰
        lr = lerp(lr, 120, mtn[i] * 0.16); lg = lerp(lg, 114, mtn[i] * 0.16); lb = lerp(lb, 98, mtn[i] * 0.16);
        // 海岸沙地
        const beach = 1 - smoothstep(0, 12, distSea[i]);
        lr = lerp(lr, sand[0], beach * 0.35); lg = lerp(lg, sand[1], beach * 0.35); lb = lerp(lb, sand[2], beach * 0.30);
        // 日照（山體陰影）
        const ls = clamp(sh, 0.45, 1.55);
        r = lr * ls + grain;
        g = lg * ls + grain;
        b = lb * ls + grain;
        // 暖色調（HD-2D 手繪感）
        r = r * 1.03 + 4; g = g * 0.995 + 2; b = b * 0.94;
      }
      d[i4] = clamp(r, 0, 255);
      d[i4 + 1] = clamp(g, 0, 255);
      d[i4 + 2] = clamp(b, 0, 255);
      d[i4 + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ---------------------------------------------------------------- 高解析度細節

const TREE_COLORS = [
  [54, 74, 46], [64, 84, 50], [46, 66, 42], [72, 92, 56],
];

function drawTree(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, rnd: () => number, conifer: number): void {
  const col = TREE_COLORS[Math.floor(rnd() * TREE_COLORS.length)];
  // 陰影
  ctx.beginPath();
  ctx.ellipse(x + s * 0.55, y + s * 0.12, s * 1.0, s * 0.34, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(14,18,10,0.20)';
  ctx.fill();
  if (rnd() < conifer) {
    // 針葉
    ctx.beginPath();
    ctx.moveTo(x, y - s * 2.5);
    ctx.lineTo(x + s * 0.95, y + s * 0.2);
    ctx.lineTo(x - s * 0.95, y + s * 0.2);
    ctx.closePath();
    ctx.fillStyle = 'rgb(' + col[0] + ',' + col[1] + ',' + col[2] + ')';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - s * 0.05, y - s * 2.2);
    ctx.lineTo(x + s * 0.42, y - s * 0.1);
    ctx.lineTo(x - s * 0.05, y - s * 0.1);
    ctx.closePath();
    ctx.fillStyle = 'rgba(' + (col[0] + 22) + ',' + (col[1] + 24) + ',' + (col[2] + 14) + ',0.75)';
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(x, y - s * 0.95, s * 0.95, s * 1.05, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgb(' + col[0] + ',' + col[1] + ',' + col[2] + ')';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - s * 0.3, y - s * 1.3, s * 0.5, s * 0.55, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + (col[0] + 30) + ',' + (col[1] + 32) + ',' + (col[2] + 18) + ',0.8)';
    ctx.fill();
  }
  // 樹幹
  ctx.fillStyle = 'rgba(60,42,26,0.85)';
  ctx.fillRect(x - s * 0.14, y - s * 0.2, s * 0.28, s * 0.42);
}

/** 手繪風山脈圖示：三峰、受光面、陰影面、山腳霧化 */
function mountainGlyph(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, alpha: number, far: number, rnd: () => number): void {
  const peaks = [
    { dx: 0, dy: 0, s: 1 },
    { dx: -w * 0.46, dy: h * 0.20, s: 0.6 + rnd() * 0.12 },
    { dx: w * 0.44, dy: h * 0.24, s: 0.64 + rnd() * 0.12 },
  ];
  const dark = Math.round(lerp(46, 62, far));
  const mid = Math.round(lerp(78, 96, far));
  const lit = Math.round(lerp(116, 136, far));
  for (const p of peaks) {
    const px = x + p.dx, py = y + p.dy;
    const pw = w * p.s, ph = h * p.s;
    // 陰影面（右）
    ctx.beginPath();
    ctx.moveTo(px, py - ph);
    ctx.lineTo(px + pw * 0.5, py + pw * 0.06);
    ctx.lineTo(px - pw * 0.02, py + pw * 0.12);
    ctx.closePath();
    const gs = ctx.createLinearGradient(px, py - ph, px + pw * 0.4, py);
    gs.addColorStop(0, 'rgba(' + (lit - 34) + ',' + (lit - 44) + ',' + (lit - 56) + ',' + (alpha * 0.85) + ')');
    gs.addColorStop(1, 'rgba(' + dark + ',' + (dark - 6) + ',' + (dark - 14) + ',' + (alpha * 0.8) + ')');
    ctx.fillStyle = gs;
    ctx.fill();
    // 受光面（左）
    ctx.beginPath();
    ctx.moveTo(px, py - ph);
    ctx.lineTo(px - pw * 0.5, py + pw * 0.06);
    ctx.lineTo(px - pw * 0.02, py + pw * 0.12);
    ctx.closePath();
    const gl = ctx.createLinearGradient(px, py - ph, px - pw * 0.4, py);
    gl.addColorStop(0, 'rgba(' + lit + ',' + (lit - 8) + ',' + (lit - 22) + ',' + (alpha * 0.95) + ')');
    gl.addColorStop(1, 'rgba(' + mid + ',' + (mid - 10) + ',' + (mid - 20) + ',' + (alpha * 0.9) + ')');
    ctx.fillStyle = gl;
    ctx.fill();
    // 山脊線
    ctx.beginPath();
    ctx.moveTo(px, py - ph);
    ctx.lineTo(px - pw * 0.02, py + pw * 0.1);
    ctx.strokeStyle = 'rgba(' + (dark - 10) + ',' + (dark - 14) + ',' + (dark - 20) + ',' + (alpha * 0.55) + ')';
    ctx.lineWidth = Math.max(0.6, w * 0.012);
    ctx.stroke();
    // 山腳霧化（與地面融合）
    const fog = ctx.createLinearGradient(px, py + pw * 0.02, px, py + pw * 0.34);
    fog.addColorStop(0, 'rgba(196,178,132,0)');
    fog.addColorStop(1, 'rgba(210,192,148,' + (alpha * 0.5) + ')');
    ctx.fillStyle = fog;
    ctx.beginPath();
    ctx.ellipse(px, py + pw * 0.22, pw * 0.42, pw * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMountainRanges(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  // 由高程陰影（hillshade）表現山脈，不再疊加圖示，避免尖銳白點
  void ctx; void size; void seed;
}
function drawForestsFull(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  const rnd = mulberry32(seed + 8181);
  for (const f of FORESTS) {
    const count = Math.round(f.rx * f.ry * 9200 * f.density);
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
      const u = clamp(f.x + Math.cos(a) * f.rx * rr, 0.01, 0.99);
      const v = clamp(f.y + Math.sin(a) * f.ry * rr, 0.01, 0.99);
      const s = size * (0.0018 + rnd() * 0.0022);
      drawTree(ctx, u * size, v * size, s, rnd, f.conifer);
    }
  }
}

function drawFarmlands(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  const rnd = mulberry32(seed + 6547);
  // 沿河平原的田地拼布
  const centers: { x: number; y: number; r: number; n: number }[] = [
    { x: 0.50, y: 0.430, r: 0.075, n: 22 },
    { x: 0.60, y: 0.400, r: 0.060, n: 16 },
    { x: 0.66, y: 0.505, r: 0.075, n: 20 },
    { x: 0.40, y: 0.640, r: 0.070, n: 18 },
    { x: 0.50, y: 0.700, r: 0.060, n: 16 },
    { x: 0.34, y: 0.500, r: 0.050, n: 12 },
    { x: 0.24, y: 0.600, r: 0.045, n: 10 },
    { x: 0.72, y: 0.580, r: 0.045, n: 10 },
  ];
  for (const c of centers) {
    for (let i = 0; i < c.n; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
      const u = c.x + Math.cos(a) * c.r * rr;
      const v = c.y + Math.sin(a) * c.r * rr;
      const w = size * (0.008 + rnd() * 0.011);
      const h = w * (0.5 + rnd() * 0.5);
      const rot = rnd() * 0.5 - 0.25;
      ctx.save();
      ctx.translate(u * size, v * size);
      ctx.rotate(rot);
      const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
      g.addColorStop(0, 'rgba(150,150,86,0.30)');
      g.addColorStop(1, 'rgba(108,116,64,0.26)');
      ctx.fillStyle = g;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeStyle = 'rgba(84,76,44,0.22)';
      ctx.lineWidth = 0.7;
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }
}

function drawRiversFull(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  const rnd = mulberry32(seed + 2222);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const rv of RIVERS) {
    // 用噪聲擾動河道，更自然
    const sm = smoothPolyline(rv.pts, 12).map(([x, y], i) => {
      const wob = (Math.sin(i * 1.7 + rv.w * 900) * 0.0016) + (rnd() - 0.5) * 0.0012;
      return [x + wob, y + (rnd() - 0.5) * 0.0018] as Pt;
    });
    const w = size * rv.w * 1.25;
    const p = new Path2D();
    sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
    // 河面：外緣深藍、河身藍綠、中心反光
    ctx.strokeStyle = 'rgba(18,44,58,0.30)';
    ctx.lineWidth = w * 2.6;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(26,72,96,0.96)';
    ctx.lineWidth = w * 1.35;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(58,124,158,0.95)';
    ctx.lineWidth = w * 0.85;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(176,224,232,0.42)';
    ctx.lineWidth = Math.max(0.9, w * 0.22);
    ctx.stroke(p);
  }
  // 湖
  for (const l of LAKES) {
    ctx.beginPath();
    ctx.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(38,94,102,0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(164,214,210,0.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.restore();
}

function drawCoastFull(ctx: CanvasRenderingContext2D, size: number, anchors?: { x: number; y: number }[]): void {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const layers = [
    { color: 'rgba(222,206,158,0.40)', width: size * 0.007 },
    { color: 'rgba(232,242,230,0.42)', width: size * 0.0026 },
    { color: 'rgba(255,255,255,0.30)', width: size * 0.0011 },
  ];
  for (const ring of LAND_RINGS) {
    const sm = smoothPolyline(ring, 5);
    const p = new Path2D();
    sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
    p.closePath();
    for (const l of layers) { ctx.strokeStyle = l.color; ctx.lineWidth = l.width; ctx.stroke(p); }
  }
  ctx.restore();
}

function drawParchment(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  // 暖色調和
  ctx.save();
  const warm = ctx.createLinearGradient(0, 0, size * 0.8, size);
  warm.addColorStop(0, 'rgba(255,214,150,0.22)');
  warm.addColorStop(0.4, 'rgba(255,232,186,0.05)');
  warm.addColorStop(0.75, 'rgba(120,140,140,0.10)');
  warm.addColorStop(1, 'rgba(30,54,62,0.20)');
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
  // 紙紋
  const grain = (() => {
    const c = createCanvas(256, 256);
    const gctx = ctx2d(c);
    const img = gctx.createImageData(256, 256);
    const d = img.data;
    const rnd = mulberry32(seed + 5);
    for (let i = 0; i < 256 * 256; i++) {
      const v = Math.floor(128 + (rnd() - 0.5) * 90);
      d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    gctx.putImageData(img, 0, 0);
    return c;
  })();
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.globalCompositeOperation = 'overlay';
  const pat = ctx.createPattern(grain, 'repeat');
  if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, size, size); }
  ctx.restore();
  // 四角暗角
  ctx.save();
  const rad = ctx.createRadialGradient(size * 0.5, size * 0.48, size * 0.34, size * 0.5, size * 0.5, size * 0.8);
  rad.addColorStop(0, 'rgba(0,0,0,0)');
  rad.addColorStop(1, 'rgba(30,20,10,0.38)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
}

// ---------------------------------------------------------------- 入口

export function buildProceduralWorld(seed = 1337, size = 1536, landAnchors?: { x: number; y: number }[]): ProceduralWorld {
  const t0 = Date.now();
  const low = 576;
  // 海陸遮罩
  const maskCanvas = createCanvas(low, low);
  const mctx = ctx2d(maskCanvas);
  mctx.fillStyle = '#000';
  mctx.fillRect(0, 0, low, low);
  drawSeaShape(mctx, low, 1.2, landAnchors);
  const sea = readMask(maskCanvas, low);

  const fields = buildHeightFields(low, seed);
  const lowCanvas = paintLow(low, sea, fields.height, fields.moist, fields.shade, fields.mtn, fields.nColor);

  // 放大 + 疊細節
  const base = createCanvas(size, size);
  const ctx = ctx2d(base);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(lowCanvas, 0, 0, size, size);

  drawFarmlands(ctx, size, seed);
  drawForestsFull(ctx, size, seed);
  drawRiversFull(ctx, size, seed);
  drawMountainRanges(ctx, size, seed);
  drawCoastFull(ctx, size, landAnchors);
  drawParchment(ctx, size, seed);

  const water = buildWaterMask(size, landAnchors);

  console.log('[render] procedural world generated in ' + (Date.now() - t0) + 'ms');
  return { base, water, size };
}

function buildWaterMask(size: number, landAnchors?: { x: number; y: number }[]): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  drawSeaShape(ctx, size, 0, landAnchors);
  // 河流
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#fff';
  for (const rv of RIVERS) {
    const sm = smoothPolyline(rv.pts, 12);
    const p = new Path2D();
    sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
    ctx.lineWidth = Math.max(3, size * rv.w * 1.3);
    ctx.stroke(p);
  }
  ctx.restore();
  return c;
}

// ===== 行軍導航用：低解析度地形採樣（海／山／河）=====
export interface TerrainNav {
  size: number;
  sea: Float32Array;
  mtn: Float32Array;
  river: Float32Array;
}

export function buildTerrainNav(low = 128, seed = 1337, landAnchors?: { x: number; y: number }[]): TerrainNav {
  const maskCanvas = createCanvas(low, low);
  const mctx = ctx2d(maskCanvas);
  mctx.fillStyle = '#000';
  mctx.fillRect(0, 0, low, low);
  drawSeaShape(mctx, low, 1.2, landAnchors);
  const sea = readMask(maskCanvas, low);
  const fields = buildHeightFields(low, seed);
  const river = new Float32Array(low * low);
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const u = x / low, v = y / low;
      let rp = 0;
      for (const rv of RIVERS) {
        const d = polylineDist(u, v, rv.pts);
        rp = Math.max(rp, 1 - smoothstep(0, 0.05, d));
      }
      river[y * low + x] = rp;
    }
  }
  return { size: low, sea, mtn: fields.mtn, river };
}
