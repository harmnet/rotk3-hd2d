// ===== 确定性隨機 / 噪聲工具 =====
// 供程序化貼圖與粒子使用；不依賴任何外部資產。

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function smoothstep(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number { return a + (b - a) * t; }
export function clamp(v: number, a: number, b: number): number { return v < a ? a : v > b ? b : v; }
export function smooth(t: number): number { return t * t * (3 - 2 * t); }

/** 32-bit integer hash -> [0,1) */
export function hash2i(x: number, y: number, seed: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** 平滑 value noise（非週期） */
export class Noise2D {
  constructor(public seed = 1) {}
  value(x: number, y: number): number {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = smooth(x - xi), yf = smooth(y - yi);
    const a = hash2i(xi, yi, this.seed);
    const b = hash2i(xi + 1, yi, this.seed);
    const c = hash2i(xi, yi + 1, this.seed);
    const d = hash2i(xi + 1, yi + 1, this.seed);
    return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
  }
  fbm(x: number, y: number, octaves = 4, lac = 2.02, gain = 0.5): number {
    let sum = 0, amp = 1, norm = 0, fx = x, fy = y;
    for (let i = 0; i < octaves; i++) {
      sum += amp * this.value(fx, fy);
      norm += amp;
      amp *= gain;
      fx *= lac; fy *= lac;
      // 每層給一點旋轉，避免軸向感
      const t = fx * 0.8 - fy * 0.6;
      fy = fx * 0.6 + fy * 0.8;
      fx = t;
    }
    return sum / norm;
  }
  /** 脊線噪聲：山脈用 */
  ridged(x: number, y: number, octaves = 4): number {
    let sum = 0, amp = 1, norm = 0, fx = x, fy = y;
    for (let i = 0; i < octaves; i++) {
      const n = 1 - Math.abs(this.value(fx, fy) * 2 - 1);
      sum += amp * n * n;
      norm += amp;
      amp *= 0.5;
      fx *= 2.03; fy *= 2.03;
      const t = fx * 0.8 - fy * 0.6;
      fy = fx * 0.6 + fy * 0.8;
      fx = t;
    }
    return sum / norm;
  }
}

/** 可平鋪的 value noise（週期 P），用於雲層與水面 */
export function tileValue(x: number, y: number, period: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = smooth(x - xi), yf = smooth(y - yi);
  const wrap = (v: number) => ((v % period) + period) % period;
  const x0 = wrap(xi), x1 = wrap(xi + 1), y0 = wrap(yi), y1 = wrap(yi + 1);
  const a = hash2i(x0, y0, seed), b = hash2i(x1, y0, seed);
  const c = hash2i(x0, y1, seed), d = hash2i(x1, y1, seed);
  return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
}

/** 可平鋪 fbm — uv 為 0..1，period 為整數格點週期 */
export function tileFbm(u: number, v: number, period: number, octaves: number, seed: number): number {
  let sum = 0, amp = 1, norm = 0, p = period;
  for (let i = 0; i < octaves; i++) {
    sum += amp * tileValue(u * p, v * p, p, seed + i * 131);
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}
