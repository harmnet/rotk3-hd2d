// ===== 程序化世界地圖（HD-2D 地圖底圖兜底）=====
// 目標：在 assets/hd2d/map_world.jpg 缺失時，也能得到一張有遠近層次、手繪感的東亞地形圖。
// 流程：低解析度地形場（高度/濕度/海岸距離/河流）→ 山體日照陰影 → 上色 → 高解析度疊加
// 山脈圖示、森林、農田、河流、海岸線、紙張做舊。

import { clamp, hash2i, lerp, mulberry32, Noise2D, smoothstep } from './rand';
import { createCanvas, ctx2d, smoothPolyline } from './procgen';

type Pt = [number, number];

export interface ProceduralWorld {
  base: HTMLCanvasElement;
  water: HTMLCanvasElement;
  size: number;
}

// 東側海岸線（歸一化 0..1，0,0 = 西北）
const COAST: Pt[] = [
  [1.0, 0.0], [0.955, 0.0], [0.918, 0.012], [0.888, 0.026], [0.862, 0.045], [0.836, 0.058],
  [0.806, 0.064], [0.782, 0.078], [0.758, 0.086], [0.736, 0.098], [0.728, 0.114],
  [0.742, 0.128], [0.768, 0.138], [0.796, 0.150], [0.818, 0.166], [0.832, 0.184],
  [0.816, 0.200], [0.786, 0.210], [0.754, 0.220], [0.724, 0.232], [0.702, 0.246],
  [0.696, 0.262], [0.712, 0.274], [0.742, 0.282], [0.776, 0.292], [0.806, 0.306],
  [0.822, 0.322], [0.816, 0.338], [0.792, 0.350], [0.762, 0.360], [0.734, 0.372],
  [0.716, 0.388], [0.716, 0.404], [0.734, 0.418], [0.762, 0.430], [0.792, 0.442],
  [0.818, 0.458], [0.834, 0.476], [0.842, 0.494], [0.830, 0.512], [0.806, 0.528],
  [0.776, 0.544], [0.746, 0.560], [0.718, 0.578], [0.694, 0.598], [0.672, 0.620],
  [0.652, 0.644], [0.634, 0.668], [0.616, 0.692], [0.598, 0.716], [0.580, 0.740],
  [0.560, 0.764], [0.538, 0.788], [0.514, 0.812], [0.488, 0.836], [0.462, 0.860],
  [0.436, 0.884], [0.412, 0.908], [0.390, 0.932], [0.372, 0.956], [0.360, 0.978],
  [0.352, 1.0], [1.0, 1.0],
];

const LAKES: { x: number; y: number; rx: number; ry: number }[] = [
  { x: 0.545, y: 0.705, rx: 0.030, ry: 0.018 }, // 洞庭
  { x: 0.640, y: 0.690, rx: 0.026, ry: 0.022 }, // 鄱陽
  { x: 0.560, y: 0.640, rx: 0.014, ry: 0.022 }, // 雲夢
];

const RIVERS: { pts: Pt[]; w: number }[] = [
  { // 黃河
    w: 0.0072,
    pts: [[0.128, 0.356], [0.158, 0.340], [0.192, 0.344], [0.222, 0.330], [0.252, 0.344],
      [0.282, 0.328], [0.316, 0.338], [0.348, 0.320], [0.380, 0.330], [0.412, 0.310],
      [0.444, 0.322], [0.476, 0.304], [0.508, 0.314], [0.538, 0.294], [0.570, 0.300],
      [0.600, 0.284], [0.630, 0.276], [0.656, 0.262], [0.682, 0.252], [0.704, 0.240],
      [0.718, 0.226]],
  },
  { // 長江
    w: 0.0092,
    pts: [[0.112, 0.706], [0.142, 0.684], [0.174, 0.694], [0.204, 0.676], [0.236, 0.686],
      [0.268, 0.670], [0.300, 0.680], [0.332, 0.664], [0.364, 0.672], [0.396, 0.658],
      [0.428, 0.666], [0.460, 0.650], [0.492, 0.658], [0.524, 0.644], [0.556, 0.650],
      [0.588, 0.636], [0.620, 0.624], [0.652, 0.610], [0.684, 0.598], [0.716, 0.586],
      [0.748, 0.574], [0.776, 0.560]],
  },
  { // 漢水
    w: 0.0048,
    pts: [[0.286, 0.572], [0.322, 0.560], [0.356, 0.566], [0.390, 0.554], [0.424, 0.560],
      [0.456, 0.550], [0.490, 0.558], [0.522, 0.568], [0.556, 0.580], [0.590, 0.592],
      [0.620, 0.604], [0.648, 0.614]],
  },
  { // 淮水
    w: 0.0044,
    pts: [[0.462, 0.466], [0.494, 0.470], [0.526, 0.468], [0.558, 0.474], [0.590, 0.466],
      [0.622, 0.462], [0.654, 0.452], [0.684, 0.442], [0.708, 0.430]],
  },
  { // 珠江
    w: 0.0042,
    pts: [[0.408, 0.900], [0.440, 0.912], [0.472, 0.920], [0.504, 0.934], [0.534, 0.948], [0.556, 0.962]],
  },
  { // 渭水
    w: 0.0035,
    pts: [[0.246, 0.446], [0.278, 0.438], [0.310, 0.446], [0.342, 0.438], [0.372, 0.446], [0.400, 0.450]],
  },
  { // 遼水
    w: 0.0032,
    pts: [[0.690, 0.098], [0.704, 0.148], [0.712, 0.196], [0.706, 0.236]],
  },
];

interface Range { pts: Pt[]; width: number; height: number; density: number; big: number; }
const RANGES: Range[] = [
  { pts: [[0.470, 0.040], [0.530, 0.052], [0.590, 0.060], [0.648, 0.070], [0.700, 0.080]], width: 0.075, height: 0.62, density: 0.75, big: 1.05 }, // 燕山
  { pts: [[0.462, 0.108], [0.472, 0.164], [0.466, 0.216], [0.458, 0.266], [0.450, 0.312], [0.440, 0.350]], width: 0.062, height: 0.78, density: 1.0, big: 1.2 }, // 太行
  { pts: [[0.272, 0.446], [0.320, 0.434], [0.368, 0.430], [0.416, 0.432], [0.464, 0.440], [0.512, 0.452], [0.556, 0.466]], width: 0.058, height: 0.72, density: 1.0, big: 1.1 }, // 秦嶺
  { pts: [[0.132, 0.212], [0.170, 0.196], [0.206, 0.204], [0.236, 0.230], [0.256, 0.268], [0.252, 0.310]], width: 0.07, height: 0.8, density: 0.85, big: 1.1 }, // 隴西
  { pts: [[0.196, 0.516], [0.240, 0.508], [0.282, 0.514], [0.322, 0.530], [0.356, 0.552]], width: 0.06, height: 0.68, density: 0.9, big: 1.05 }, // 大巴
  { pts: [[0.588, 0.650], [0.620, 0.680], [0.650, 0.714], [0.678, 0.748], [0.700, 0.782]], width: 0.045, height: 0.4, density: 0.65, big: 0.8 }, // 江南丘陵
  { pts: [[0.452, 0.812], [0.500, 0.838], [0.548, 0.856], [0.596, 0.862], [0.640, 0.850]], width: 0.045, height: 0.42, density: 0.7, big: 0.85 }, // 五嶺
  { pts: [[0.176, 0.752], [0.218, 0.788], [0.256, 0.828], [0.286, 0.874], [0.302, 0.920]], width: 0.07, height: 0.66, density: 0.8, big: 1.0 }, // 雲貴
  { pts: [[0.108, 0.420], [0.128, 0.470], [0.140, 0.524], [0.136, 0.580]], width: 0.05, height: 0.62, density: 0.6, big: 0.95 }, // 岷山
  { pts: [[0.734, 0.470], [0.760, 0.500], [0.784, 0.536], [0.800, 0.576]], width: 0.036, height: 0.34, density: 0.5, big: 0.7 }, // 武夷
];

interface Forest { x: number; y: number; rx: number; ry: number; density: number; conifer: number; }
const FORESTS: Forest[] = [
  { x: 0.560, y: 0.790, rx: 0.135, ry: 0.105, density: 0.95, conifer: 0.45 },
  { x: 0.660, y: 0.900, rx: 0.100, ry: 0.060, density: 0.85, conifer: 0.3 },
  { x: 0.244, y: 0.660, rx: 0.062, ry: 0.080, density: 0.8, conifer: 0.55 },
  { x: 0.286, y: 0.818, rx: 0.070, ry: 0.070, density: 0.7, conifer: 0.6 },
  { x: 0.600, y: 0.118, rx: 0.090, ry: 0.048, density: 0.6, conifer: 0.9 },
  { x: 0.360, y: 0.598, rx: 0.055, ry: 0.045, density: 0.5, conifer: 0.4 },
  { x: 0.782, y: 0.520, rx: 0.042, ry: 0.055, density: 0.45, conifer: 0.5 },
  { x: 0.400, y: 0.360, rx: 0.050, ry: 0.035, density: 0.35, conifer: 0.35 },
];

// ---------------------------------------------------------------- 場計算

function readMask(c: HTMLCanvasElement, low: number): Float32Array {
  const ctx = ctx2d(c);
  const data = ctx.getImageData(0, 0, low, low).data;
  const out = new Float32Array(low * low);
  for (let i = 0, j = 0; i < low * low; i++, j += 4) out[i] = data[j] / 255;
  return out;
}

function drawSeaShape(ctx: CanvasRenderingContext2D, size: number, blur: number, anchors?: { x: number; y: number }[]): void {
  ctx.filter = blur > 0 ? 'blur(' + blur + 'px)' : 'none';
  const p = new Path2D();
  const sm = smoothPolyline(COAST, 6);
  sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
  p.closePath();
  ctx.fillStyle = '#fff';
  ctx.fill(p);
  for (const l of LAKES) {
    ctx.beginPath();
    ctx.ellipse(l.x * size, l.y * size, l.rx * size, l.ry * size, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // 城池保證在陸地上：在海岸附近挖出小半島/岬角
  if (anchors && anchors.length) {
    ctx.filter = blur > 0 ? 'blur(' + Math.max(1, blur * 2) + 'px)' : 'none';
    for (const a of anchors) {
      const cx = a.x * size, cy = a.y * size;
      const r = size * 0.055;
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
      const rangeW = 1 - smoothstep(0.0, rg.w * 1.9, rg.d);
      // 河流靠近度
      let rp = 0;
      for (const rv of RIVERS) {
        const d = polylineDist(u, v, rv.pts);
        rp = Math.max(rp, 1 - smoothstep(0, 0.045, d));
      }
      riverProx[i] = rp;
      // 高原（西部）
      const plateau = smoothstep(0.10, 0.30, 0.34 - u) * 0.34;
      let h = base * 0.42 + ridge * 0.16 + rangeW * (0.42 + 0.3 * ridge) + plateau * (0.6 + 0.4 * nDetail.fbm(u * 5, v * 5, 3));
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
      const nx = -dx * 26, ny = -dy * 26;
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
  const deep = [10, 33, 43];
  const mid = [24, 60, 68];
  const shallow = [55, 106, 108];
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
      const grain = (hash2i(x, y, 71) - 0.5) * 7;
      let r: number, g: number, b: number;
      if (s > 0.55) {
        const depth = clamp(distLand[i] / 62 + (n.fbm(u * 7, v * 7, 3) - 0.5) * 0.28, 0, 1);
        const t = Math.pow(depth, 0.8);
        r = lerp(shallow[0], deep[0], t);
        g = lerp(shallow[1], deep[1], t);
        b = lerp(shallow[2], deep[2], t);
        // 近岸淺灘
        const shelf = 1 - smoothstep(0, 26, distLand[i]);
        r = lerp(r, 92, shelf * 0.35); g = lerp(g, 146, shelf * 0.3); b = lerp(b, 140, shelf * 0.3);
        // 細微波紋
        const wave = Math.sin(u * 150 + v * 70 + n.fbm(u * 5, v * 5, 2) * 9) * 0.5 + 0.5;
        r += wave * 3; g += wave * 4; b += wave * 4;
      } else {
        const e = smoothstep(0.20, 0.92, h);
        // 低地黃土 → 草原 → 丘陵 → 山地
        let lr = lerp(196, 108, e);
        let lg = lerp(170, 98, e);
        let lb = lerp(110, 70, e);
        // 濕潤偏綠
        lr = lerp(lr, 108, m * 0.42);
        lg = lerp(lg, 126, m * 0.40);
        lb = lerp(lb, 82, m * 0.30);
        // 北乾南濕
        const north = 1 - v;
        lr += north * 16; lg += north * 6; lb -= north * 10;
        // 山脈帶偏灰褐
        lr = lerp(lr, 122, mtn[i] * 0.28);
        lg = lerp(lg, 108, mtn[i] * 0.28);
        lb = lerp(lb, 92, mtn[i] * 0.28);
        // 海岸沙地
        const beach = 1 - smoothstep(0, 15, distSea[i]);
        lr = lerp(lr, sand[0], beach * 0.55);
        lg = lerp(lg, sand[1], beach * 0.55);
        lb = lerp(lb, sand[2], beach * 0.5);
        // 日照
        const ls = sh;
        r = lr * ls + grain;
        g = lg * ls + grain;
        b = lb * ls + grain;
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
  const dark = Math.round(lerp(52, 84, far));
  const mid = Math.round(lerp(96, 122, far));
  const lit = Math.round(lerp(158, 178, far));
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
  const rnd = mulberry32(seed + 321);
  for (const range of RANGES) {
    const sm = smoothPolyline(range.pts, 10);
    const steps = Math.max(10, Math.round(sm.length * range.density * 4));
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const idx = Math.min(sm.length - 1, Math.round(t * (sm.length - 1)));
      const p = sm[idx];
      const jitter = (rnd() - 0.5);
      const u = clamp(p[0] + jitter * range.width * 0.9, 0.01, 0.99);
      const v = clamp(p[1] + (rnd() - 0.5) * range.width * 0.9, 0.01, 0.99);
      const far = clamp(0.15 + rnd() * 0.75, 0, 1);
      const scale = (0.5 + rnd() * 0.95) * range.big * (0.65 + range.height * 0.5);
      const w = size * 0.020 * scale;
      const h = size * 0.022 * scale * (1.2 + rnd() * 0.55);
      mountainGlyph(ctx, u * size, v * size, w, h, 0.62 + rnd() * 0.33, far, rnd);
    }
  }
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
    ctx.strokeStyle = 'rgba(30,66,74,0.35)';
    ctx.lineWidth = w * 2.1;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(38,94,102,0.92)';
    ctx.lineWidth = w;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(164,214,210,0.45)';
    ctx.lineWidth = Math.max(0.8, w * 0.22);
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
  const sm = smoothPolyline(COAST, 8);
  const p = new Path2D();
  sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // 沙岸
  ctx.strokeStyle = 'rgba(222,206,158,0.35)';
  ctx.lineWidth = size * 0.008;
  ctx.stroke(p);
  // 浪花
  ctx.strokeStyle = 'rgba(232,242,230,0.42)';
  ctx.lineWidth = size * 0.0028;
  ctx.stroke(p);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = size * 0.0012;
  ctx.stroke(p);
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
  const low = 384;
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
