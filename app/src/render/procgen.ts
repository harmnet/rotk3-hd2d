// ===== 程序化畫布/貼圖生成 =====
// HD-2D 資產缺失時的全部兜底：世界地圖、雲、霧、水面閃光、城池、部隊、戰場、決鬥背景。
// 全部使用 Canvas2D 一次性生成並緩存，運行時只做 drawImage。

import { clamp, hash2i, lerp, mulberry32, Noise2D, smoothstep, tileFbm, type Rng } from './rand';

export function createCanvas(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

export function ctx2d(c: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return ctx;
}

export function canvasFromImage(img: CanvasImageSource, w: number, h: number): HTMLCanvasElement {
  const c = createCanvas(w, h);
  ctx2d(c).drawImage(img, 0, 0, w, h);
  return c;
}

// ---------------------------------------------------------------- 雲層 / 霧 / 閃光 / 顆粒

/** 可平鋪的雲層：灰色半透明雲團（用於地圖陰影，multiply 混合） */
export function buildCloudTexture(size = 1024, seed = 71): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const n = new Noise2D(seed);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const a = tileFbm(u, v, 4, 5, seed);
      const b = tileFbm(u, v, 12, 4, seed + 991);
      const cloud = smoothstep(0.46, 0.78, a * 0.72 + b * 0.4);
      const i = (y * size + x) * 4;
      const shade = 150 + 70 * b;
      d[i] = shade; d[i + 1] = shade; d[i + 2] = Math.min(255, shade + 10);
      d[i + 3] = Math.round(255 * cloud * 0.85);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/** 可平鋪的霧層：白色雲絮（screen 混合） */
export function buildFogTexture(size = 512, seed = 313): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const a = tileFbm(u, v, 6, 5, seed);
      const b = tileFbm(u, v, 20, 3, seed + 77);
      const f = smoothstep(0.5, 0.86, a * 0.8 + b * 0.45);
      const i = (y * size + x) * 4;
      d[i] = 255; d[i + 1] = 252; d[i + 2] = 244;
      d[i + 3] = Math.round(230 * f);
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/** 水面閃光貼圖（白色光點/光絲，可平鋪） */
export function buildSparkleTexture(size = 256, seed = 5): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  ctx.clearRect(0, 0, size, size);
  const rnd = mulberry32(seed);
  ctx.globalCompositeOperation = 'lighter';
  const wrapDraw = (fn: (dx: number, dy: number) => void) => {
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) fn(dx, dy);
  };
  for (let i = 0; i < 110; i++) {
    const x = rnd() * size, y = rnd() * size;
    const len = 1.5 + rnd() * 7, a = (rnd() - 0.5) * 0.6;
    const w = 0.5 + rnd() * 1.0;
    const alpha = 0.2 + rnd() * 0.5;
    wrapDraw((dx, dy) => {
      ctx.save();
      ctx.translate(x + dx, y + dy);
      ctx.rotate(a);
      const g = ctx.createLinearGradient(-len, 0, len, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, 'rgba(235,250,255,' + alpha.toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(len, 0); ctx.stroke();
      ctx.restore();
    });
  }
  for (let i = 0; i < 46; i++) {
    const x = rnd() * size, y = rnd() * size, r = 0.5 + rnd() * 1.6;
    wrapDraw((dx, dy) => {
      const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      g.addColorStop(0, 'rgba(255,255,255,0.8)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2); ctx.fill();
    });
  }
  return c;
}

/** 膠片顆粒（可平鋪，灰度 alpha） */
export function buildGrainTexture(size = 256, seed = 99): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const rnd = mulberry32(seed);
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(128 + (rnd() - 0.5) * 210);
    d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v;
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

// ---------------------------------------------------------------- 世界地圖

export interface ProceduralWorld {
  base: HTMLCanvasElement;   // 底圖（含地形、山脈、河流、海岸）
  water: HTMLCanvasElement;  // 水面遮罩（白色=水）
  size: number;
}

type Pt = [number, number];

/** 東側海岸線（歸一化座標，0,0 = 西北） */
const COAST: Pt[] = [
  [1.0, 0.0], [0.93, 0.0], [0.885, 0.02], [0.855, 0.045], [0.815, 0.055], [0.785, 0.075],
  [0.748, 0.085], [0.722, 0.108], [0.735, 0.132], [0.772, 0.145], [0.805, 0.166],
  [0.826, 0.192], [0.800, 0.213], [0.756, 0.222], [0.716, 0.236], [0.688, 0.256],
  [0.706, 0.276], [0.748, 0.286], [0.788, 0.300], [0.822, 0.318], [0.806, 0.340],
  [0.762, 0.353], [0.722, 0.371], [0.702, 0.394], [0.726, 0.418], [0.768, 0.432],
  [0.808, 0.449], [0.838, 0.472], [0.852, 0.498], [0.832, 0.522], [0.792, 0.544],
  [0.748, 0.566], [0.706, 0.590], [0.672, 0.620], [0.644, 0.652], [0.618, 0.686],
  [0.596, 0.722], [0.572, 0.758], [0.544, 0.794], [0.512, 0.828], [0.474, 0.862],
  [0.436, 0.898], [0.404, 0.930], [0.378, 0.962], [0.360, 1.0], [1.0, 1.0],
];

const RIVERS: { pts: Pt[]; w: number }[] = [
  { // 黃河
    w: 0.0085,
    pts: [[0.135, 0.352], [0.196, 0.330], [0.244, 0.348], [0.286, 0.322], [0.330, 0.336],
      [0.372, 0.310], [0.412, 0.322], [0.454, 0.300], [0.498, 0.312], [0.540, 0.288],
      [0.582, 0.298], [0.620, 0.276], [0.658, 0.268], [0.690, 0.250], [0.712, 0.232]],
  },
  { // 長江
    w: 0.0105,
    pts: [[0.118, 0.700], [0.164, 0.676], [0.208, 0.694], [0.252, 0.672], [0.298, 0.690],
      [0.344, 0.668], [0.390, 0.680], [0.436, 0.658], [0.482, 0.666], [0.528, 0.644],
      [0.574, 0.652], [0.620, 0.632], [0.666, 0.616], [0.710, 0.600], [0.754, 0.586],
      [0.790, 0.566]],
  },
  { // 漢水
    w: 0.0055,
    pts: [[0.300, 0.560], [0.352, 0.548], [0.402, 0.560], [0.452, 0.548], [0.500, 0.562],
      [0.548, 0.576], [0.596, 0.592], [0.640, 0.606]],
  },
  { // 淮水
    w: 0.005,
    pts: [[0.470, 0.470], [0.520, 0.470], [0.566, 0.478], [0.612, 0.470], [0.658, 0.462], [0.700, 0.452]],
  },
  { // 珠江
    w: 0.0045,
    pts: [[0.430, 0.900], [0.470, 0.918], [0.510, 0.930], [0.548, 0.952]],
  },
];

interface Range { pts: Pt[]; density: number; big: number; }
const RANGES: Range[] = [
  { pts: [[0.500, 0.045], [0.570, 0.058], [0.640, 0.070], [0.700, 0.082]], density: 0.9, big: 1.15 }, // 燕山
  { pts: [[0.470, 0.112], [0.478, 0.170], [0.470, 0.232], [0.462, 0.290], [0.452, 0.336]], density: 1.0, big: 1.2 }, // 太行
  { pts: [[0.290, 0.452], [0.352, 0.438], [0.412, 0.430], [0.470, 0.432], [0.528, 0.446], [0.576, 0.462]], density: 1.0, big: 1.05 }, // 秦嶺
  { pts: [[0.152, 0.212], [0.204, 0.196], [0.246, 0.226], [0.268, 0.276], [0.252, 0.320]], density: 0.85, big: 1.0 }, // 隴西
  { pts: [[0.212, 0.520], [0.268, 0.510], [0.318, 0.526], [0.360, 0.552]], density: 0.9, big: 1.1 }, // 大巴
  { pts: [[0.600, 0.664], [0.640, 0.700], [0.676, 0.742], [0.706, 0.780]], density: 0.7, big: 0.85 }, // 江南丘陵
  { pts: [[0.468, 0.816], [0.524, 0.842], [0.580, 0.860], [0.632, 0.846]], density: 0.75, big: 0.9 }, // 五嶺
  { pts: [[0.196, 0.760], [0.246, 0.798], [0.292, 0.842], [0.310, 0.900]], density: 0.8, big: 0.95 }, // 雲貴
  { pts: [[0.120, 0.430], [0.146, 0.480], [0.158, 0.540], [0.148, 0.600]], density: 0.6, big: 0.8 }, // 岷山
];

interface Forest { x: number; y: number; rx: number; ry: number; density: number; }
const FORESTS: Forest[] = [
  { x: 0.60, y: 0.80, rx: 0.15, ry: 0.13, density: 0.9 },
  { x: 0.70, y: 0.92, rx: 0.11, ry: 0.06, density: 0.8 },
  { x: 0.26, y: 0.66, rx: 0.07, ry: 0.09, density: 0.75 },
  { x: 0.30, y: 0.82, rx: 0.08, ry: 0.08, density: 0.65 },
  { x: 0.61, y: 0.115, rx: 0.10, ry: 0.05, density: 0.55 },
  { x: 0.38, y: 0.60, rx: 0.06, ry: 0.05, density: 0.45 },
  { x: 0.80, y: 0.52, rx: 0.05, ry: 0.06, density: 0.4 },
];

function seaMask(size: number): ImageData {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  const path = new Path2D();
  COAST.forEach(([x, y], i) => {
    if (i === 0) path.moveTo(x * size, y * size);
    else path.lineTo(x * size, y * size);
  });
  path.closePath();
  ctx.filter = 'blur(' + Math.max(1, size / 220) + 'px)';
  ctx.fillStyle = '#fff';
  ctx.fill(path);
  ctx.filter = 'none';
  // 內陸湖
  return ctx.getImageData(0, 0, size, size);
}

/** 生成一張「手繪風」的東亞地形底圖（程序化，無外部依賴） */
export function buildProceduralWorld(seed = 1337, size = 1280): ProceduralWorld {
  const t0 = Date.now();
  const low = Math.round(size / 2);
  const nh = new Noise2D(seed);
  const nm = new Noise2D(seed + 4517);
  const nd = new Noise2D(seed + 923);
  const mask = seaMask(low);
  const lowCanvas = createCanvas(low, low);
  const lctx = ctx2d(lowCanvas);
  const lowImg = lctx.createImageData(low, low);
  const ld = lowImg.data;

  // 海岸粗略距離感：用遮罩自身的平滑值
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const u = x / low, v = y / low;
      const mi = (y * low + x) * 4;
      const sea = mask.data[mi] / 255;
      const i = (y * low + x) * 4;

      // 地形高度（内陆）
      const base = nh.fbm(u * 3.1, v * 3.1, 5);
      const ridge = nh.ridged(u * 4.2 + 11, v * 4.2 - 7, 4);
      const detail = nm.fbm(u * 13, v * 13, 3);
      const mount = smoothstep(0.46, 0.72, base * 0.72 + ridge * 0.44);
      const moist = nm.fbm(u * 6 + 30, v * 6 - 12, 4);
      let h = clamp(base * 0.68 + mount * 0.5, 0, 1);

      // 山脈帶加權
      let rangeW = 0;
      for (const r of RANGES) {
        const d = distToPolyline(u, v, r.pts);
        rangeW = Math.max(rangeW, (1 - smoothstep(0.0, 0.11, d)) * r.density);
      }
      h = clamp(h + rangeW * 0.34 * (0.55 + 0.45 * ridge), 0, 1);

      // 森林/濕潤度
      let forest = 0;
      for (const f of FORESTS) {
        const dx = (u - f.x) / f.rx, dy = (v - f.y) / f.ry;
        forest = Math.max(forest, (1 - clamp(Math.sqrt(dx * dx + dy * dy), 0, 1)) * f.density);
      }
      forest = clamp(forest * (0.55 + detail * 0.7) + moist * 0.18, 0, 1);

      // 色板
      let r: number, g: number, b: number;
      if (sea > 0.5) {
        const depth = clamp(0.35 + (v - 0.25) * 0.35 + nh.fbm(u * 9, v * 9, 3) * 0.3, 0, 1);
        r = lerp(34, 13, depth); g = lerp(84, 38, depth); b = lerp(94, 52, depth);
      } else {
        // 低地黃土 → 丘陵橄欖 → 山地褐
        const e = smoothstep(0.18, 0.82, h);
        const warm = clamp(1 - v * 0.55, 0.4, 1);
        let lr = lerp(191, 116, e) * (0.86 + warm * 0.2);
        let lg = lerp(163, 98, e) * (0.9 + warm * 0.12);
        let lb = lerp(102, 62, e) * (1.0 + warm * 0.06);
        // 濕潤偏綠
        lr = lerp(lr, 96, forest * 0.45);
        lg = lerp(lg, 118, forest * 0.45);
        lb = lerp(lb, 72, forest * 0.45);
        // 北冷南暖
        const cool = 1 - v;
        lr -= cool * 10; lg -= cool * 3; lb += cool * 8;
        // 明暗噪點
        const shade = (detail - 0.5) * 26 + (ridge - 0.5) * 20;
        r = lr + shade; g = lg + shade; b = lb + shade * 0.7;
        // 貼近海岸的低地變亮
        r = lerp(r, 210, sea * 0.25); g = lerp(g, 190, sea * 0.25); b = lerp(b, 140, sea * 0.25);
      }
      const grain = (hash2i(x, y, seed) - 0.5) * 9;
      ld[i] = clamp(r + grain, 0, 255);
      ld[i + 1] = clamp(g + grain, 0, 255);
      ld[i + 2] = clamp(b + grain, 0, 255);
      ld[i + 3] = 255;
    }
  }
  lctx.putImageData(lowImg, 0, 0);

  // 放大 + 紙張/墨色質感
  const base = createCanvas(size, size);
  const bctx = ctx2d(base);
  bctx.imageSmoothingEnabled = true;
  bctx.imageSmoothingQuality = 'high';
  bctx.drawImage(lowCanvas, 0, 0, size, size);

  // 山體陰影（用低分辨率高度噪聲再畫一層柔和明暗）
  drawRelief(bctx, size, seed);
  // 山脈圖示
  drawMountainGlyphs(bctx, size, seed);
  // 樹林
  drawForests(bctx, size, seed);
  // 河流
  for (const rv of RIVERS) drawRiver(bctx, size, rv.pts, rv.w);
  // 海岸線泡沫
  drawCoastline(bctx, size);
  // 古地圖做舊：暖色漸變 + 邊緣暗角 + 紙紋
  drawMapFinish(bctx, size, seed);
  // 水面遮罩（全分辨率）
  const water = buildWaterMask(size);

  console.log('[render] procedural world generated in ' + (Date.now() - t0) + 'ms');
  return { base, water, size };
}

function distToPolyline(u: number, v: number, pts: Pt[]): number {
  let best = 9;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0], by = pts[i + 1][1];
    const dx = bx - ax, dy = by - ay;
    const len2 = dx * dx + dy * dy || 1;
    let t = ((u - ax) * dx + (v - ay) * dy) / len2;
    t = clamp(t, 0, 1);
    const px = ax + dx * t, py = ay + dy * t;
    const d = Math.hypot(u - px, v - py);
    if (d < best) best = d;
  }
  return best;
}

function drawRelief(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  const n = new Noise2D(seed + 777);
  const low = 320;
  const c = createCanvas(low, low);
  const lctx = ctx2d(c);
  const img = lctx.createImageData(low, low);
  const d = img.data;
  for (let y = 0; y < low; y++) {
    for (let x = 0; x < low; x++) {
      const u = x / low, v = y / low;
      const e = n.fbm(u * 5, v * 5, 5) * 0.6 + n.ridged(u * 6, v * 6, 4) * 0.4;
      // 方向光：西北偏亮
      const dx = (n.value(u * 5 + 0.01, v * 5) - n.value(u * 5 - 0.01, v * 5)) * 40;
      const dy = (n.value(u * 5, v * 5 + 0.01) - n.value(u * 5, v * 5 - 0.01)) * 40;
      const shade = clamp(0.5 + (dx + dy) * 0.9 + (e - 0.5) * 0.5, 0, 1);
      const i = (y * low + x) * 4;
      const v2 = Math.round(255 * shade);
      d[i] = v2; d[i + 1] = v2; d[i + 2] = v2; d[i + 3] = 130;
    }
  }
  lctx.putImageData(img, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.5;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c, 0, 0, size, size);
  ctx.restore();
}

function mountainGlyph(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, alpha: number, far: number): void {
  // 主峰 + 側峰：三塊多邊形，左亮右暗，底部融進地面
  const peaks = [
    { dx: 0, dy: 0, s: 1 },
    { dx: -w * 0.42, dy: h * 0.22, s: 0.62 },
    { dx: w * 0.46, dy: h * 0.26, s: 0.7 },
  ];
  const deep = Math.round(lerp(58, 96, far));
  const mid = Math.round(lerp(108, 138, far));
  const light = Math.round(lerp(168, 186, far));
  for (const p of peaks) {
    const px = x + p.dx, py = y + p.dy;
    const pw = w * p.s, ph = h * p.s;
    ctx.beginPath();
    ctx.moveTo(px - pw * 0.5, py);
    ctx.lineTo(px, py - ph);
    ctx.lineTo(px + pw * 0.5, py);
    ctx.closePath();
    const g = ctx.createLinearGradient(px - pw * 0.5, py - ph, px + pw * 0.5, py);
    g.addColorStop(0, 'rgba(' + light + ',' + Math.round(light * 0.9) + ',' + Math.round(light * 0.66) + ',' + alpha + ')');
    g.addColorStop(0.5, 'rgba(' + mid + ',' + Math.round(mid * 0.86) + ',' + Math.round(mid * 0.62) + ',' + alpha + ')');
    g.addColorStop(1, 'rgba(' + deep + ',' + Math.round(deep * 0.82) + ',' + Math.round(deep * 0.6) + ',' + alpha + ')');
    ctx.fillStyle = g;
    ctx.fill();
    // 山脊線
    ctx.beginPath();
    ctx.moveTo(px, py - ph * 1.02);
    ctx.lineTo(px + pw * 0.36, py - ph * 0.18);
    ctx.strokeStyle = 'rgba(' + (deep - 16) + ',' + Math.round(deep * 0.8) + ',' + Math.round(deep * 0.55) + ',' + (alpha * 0.7) + ')';
    ctx.lineWidth = Math.max(0.7, w * 0.018);
    ctx.stroke();
  }
}

function drawMountainGlyphs(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  const rnd = mulberry32(seed + 4242);
  ctx.save();
  for (const range of RANGES) {
    const steps = Math.round(polylineLength(range.pts) * 46 * range.density);
    for (let i = 0; i < steps; i++) {
      const t = rnd();
      const pos = pointOnPolyline(range.pts, t);
      if (!pos) continue;
      const perpX = -pos.ty, perpY = pos.tx;
      const spread = (rnd() - 0.5) * 0.075;
      const u = pos.x + perpX * spread + (rnd() - 0.5) * 0.012;
      const v = pos.y + perpY * spread + (rnd() - 0.5) * 0.012;
      if (u < 0.02 || u > 0.98 || v < 0.02 || v > 0.98) continue;
      const scale = (0.55 + rnd() * 0.9) * range.big;
      const w = size * 0.030 * scale;
      const h = size * 0.030 * scale * (1.05 + rnd() * 0.5);
      const far = clamp(0.25 + rnd() * 0.5, 0, 1);
      const alpha = 0.5 + rnd() * 0.45;
      mountainGlyph(ctx, u * size, v * size, w, h, alpha, far);
    }
  }
  ctx.restore();
}

function drawForests(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  const rnd = mulberry32(seed + 8181);
  ctx.save();
  for (const f of FORESTS) {
    const count = Math.round(f.rx * f.ry * 5200 * f.density);
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd());
      const u = f.x + Math.cos(a) * f.rx * rr;
      const v = f.y + Math.sin(a) * f.ry * rr;
      if (u < 0.02 || u > 0.97 || v < 0.02 || v > 0.97) continue;
      const x = u * size, y = v * size;
      const s = size * (0.0035 + rnd() * 0.0042);
      const dark = rnd() > 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y - s * 2.4);
      ctx.lineTo(x + s, y + s * 0.9);
      ctx.lineTo(x - s, y + s * 0.9);
      ctx.closePath();
      ctx.fillStyle = dark ? 'rgba(52,78,46,0.85)' : 'rgba(66,96,54,0.8)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, y - s * 1.6);
      ctx.lineTo(x + s * 0.55, y + s * 0.35);
      ctx.lineTo(x - s * 0.2, y + s * 0.35);
      ctx.closePath();
      ctx.fillStyle = 'rgba(96,124,66,0.55)';
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawRiver(ctx: CanvasRenderingContext2D, size: number, pts: Pt[], wNorm: number): void {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const w = size * wNorm;
  const p = new Path2D();
  // 平滑
  const sm = smoothPolyline(pts, 8);
  sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
  ctx.strokeStyle = 'rgba(30,72,84,0.55)';
  ctx.lineWidth = w * 1.7;
  ctx.stroke(p);
  ctx.strokeStyle = 'rgba(27,86,98,0.9)';
  ctx.lineWidth = w;
  ctx.stroke(p);
  ctx.strokeStyle = 'rgba(150,208,210,0.35)';
  ctx.lineWidth = Math.max(0.8, w * 0.22);
  ctx.stroke(p);
  ctx.restore();
}

function drawCoastline(ctx: CanvasRenderingContext2D, size: number): void {
  const p = new Path2D();
  const sm = smoothPolyline(COAST, 6);
  sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(214,226,203,0.30)';
  ctx.lineWidth = size * 0.006;
  ctx.stroke(p);
  ctx.strokeStyle = 'rgba(238,244,224,0.26)';
  ctx.lineWidth = size * 0.0022;
  ctx.stroke(p);
  ctx.restore();
}

function drawMapFinish(ctx: CanvasRenderingContext2D, size: number, seed: number): void {
  // 暖色調和
  ctx.save();
  const warm = ctx.createLinearGradient(0, 0, size, size);
  warm.addColorStop(0, 'rgba(255,206,138,0.22)');
  warm.addColorStop(0.45, 'rgba(255,228,180,0.05)');
  warm.addColorStop(1, 'rgba(30,44,52,0.16)');
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  // 邊緣暗角
  ctx.save();
  const rad = ctx.createRadialGradient(size * 0.5, size * 0.46, size * 0.30, size * 0.5, size * 0.5, size * 0.78);
  rad.addColorStop(0, 'rgba(0,0,0,0)');
  rad.addColorStop(1, 'rgba(18,12,6,0.5)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();

  // 細紙紋
  const grain = buildGrainTexture(256, seed + 5);
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.globalCompositeOperation = 'overlay';
  const pat = ctx.createPattern(grain, 'repeat');
  if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, size, size); }
  ctx.restore();
}

function buildWaterMask(size: number): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, size, size);
  const p = new Path2D();
  const sm = smoothPolyline(COAST, 5);
  sm.forEach(([x, y], i) => { if (i === 0) p.moveTo(x * size, y * size); else p.lineTo(x * size, y * size); });
  p.closePath();
  ctx.fillStyle = '#fff';
  ctx.fill(p);
  ctx.strokeStyle = '#fff';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const rv of RIVERS) {
    const rp = new Path2D();
    const rs = smoothPolyline(rv.pts, 8);
    rs.forEach(([x, y], i) => { if (i === 0) rp.moveTo(x * size, y * size); else rp.lineTo(x * size, y * size); });
    ctx.lineWidth = Math.max(4, size * rv.w * 1.4);
    ctx.stroke(rp);
    ctx.lineWidth = 2;
  }
  return c;
}

// ---------------------------------------------------------------- 幾何工具

export function smoothPolyline(pts: Pt[], samples = 6): Pt[] {
  if (pts.length < 3) return pts.slice();
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < samples; s++) {
      const t = s / samples;
      const t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function polylineLength(pts: Pt[]): number {
  let len = 0;
  for (let i = 0; i < pts.length - 1; i++) len += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  return len;
}

export function pointOnPolyline(pts: Pt[], t: number): { x: number; y: number; tx: number; ty: number } | null {
  const total = polylineLength(pts);
  if (total <= 0) return null;
  let want = t * total, acc = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], ay = pts[i][1], bx = pts[i + 1][0], by = pts[i + 1][1];
    const seg = Math.hypot(bx - ax, by - ay);
    if (acc + seg >= want || i === pts.length - 2) {
      const k = seg <= 0 ? 0 : (want - acc) / seg;
      return { x: lerp(ax, bx, k), y: lerp(ay, by, k), tx: (bx - ax) / (seg || 1), ty: (by - ay) / (seg || 1) };
    }
    acc += seg;
  }
  const n = pts.length;
  return { x: pts[n - 1][0], y: pts[n - 1][1], tx: 1, ty: 0 };
}

// 讓 mulberry32/Rng 被視為已使用（類型導出）
export type { Rng };
export { mulberry32, hash2i, Noise2D, clamp, lerp, smoothstep };
