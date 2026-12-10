// ===== 行軍尋路：避開海洋、繞開城池、山脈與河流加權 =====
import type { GameState } from '../types';

interface Pt { x: number; y: number }

const GRID = 72;          // 72x72 網格覆蓋 0..1000 世界座標
const CITY_R = 17;        // 城池迴避半徑（世界座標）
const DIAG = Math.SQRT2;

function idx(gx: number, gy: number): number { return gy * GRID + gx; }

export interface PlanOptions {
  fromCityId?: number | null;
  toCityId?: number | null;
}

/**
 * 以 A* 規劃行軍路線：
 * - 海洋不可通行
 * - 山脈、河流提高成本（會繞開或走較平緩處）
 * - 其他城池周圍有迴避懲罰，避免直接橫穿城池
 */
export function planRoute(
  renderer: { routeCost?: (x: number, y: number) => number } | null | undefined,
  state: GameState | null | undefined,
  from: Pt,
  to: Pt,
  opts: PlanOptions = {},
): Pt[] {
  const straight = [from, to];
  if (!renderer || typeof renderer.routeCost !== 'function' || !state) return straight;

  const costAt = (x: number, y: number): number => {
    const c = renderer.routeCost!(x, y);
    return c;
  };

  // 城池迴避懲罰表（依網格預先計算）
  const cityPenalty = new Float32Array(GRID * GRID);
  const cities = Object.values(state.cities);
  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      const wx = ((gx + 0.5) / GRID) * 1000;
      const wy = ((gy + 0.5) / GRID) * 1000;
      let pen = 0;
      for (const c of cities) {
        if (opts.fromCityId != null && c.id === opts.fromCityId) continue;
        if (opts.toCityId != null && c.id === opts.toCityId) continue;
        const d = Math.hypot(c.x - wx, c.y - wy);
        if (d < CITY_R) pen += 6 * (1 - d / CITY_R) + 0.5;
      }
      cityPenalty[idx(gx, gy)] = pen;
    }
  }

  const cellCost = (gx: number, gy: number): number => {
    const wx = ((gx + 0.5) / GRID) * 1000;
    const wy = ((gy + 0.5) / GRID) * 1000;
    const base = costAt(wx, wy);
    if (!isFinite(base)) return Infinity;
    return base + cityPenalty[idx(gx, gy)];
  };

  const gx0 = Math.max(0, Math.min(GRID - 1, Math.floor((from.x / 1000) * GRID)));
  const gy0 = Math.max(0, Math.min(GRID - 1, Math.floor((from.y / 1000) * GRID)));
  const gx1 = Math.max(0, Math.min(GRID - 1, Math.floor((to.x / 1000) * GRID)));
  const gy1 = Math.max(0, Math.min(GRID - 1, Math.floor((to.y / 1000) * GRID)));

  const gScore = new Float32Array(GRID * GRID).fill(Infinity);
  const fScore = new Float32Array(GRID * GRID).fill(Infinity);
  const came = new Int32Array(GRID * GRID).fill(-1);
  const closed = new Uint8Array(GRID * GRID);
  const start = idx(gx0, gy0), goal = idx(gx1, gy1);
  gScore[start] = 0;
  const h = (gx: number, gy: number) => Math.hypot(gx - gx1, gy - gy1);
  fScore[start] = h(gx0, gy0);
  const open: number[] = [start];

  const neighbors = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [1, -1], [-1, 1], [-1, -1],
  ];

  let found = false;
  let guard = 0;
  while (open.length && guard++ < 20000) {
    // 取 f 最小
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (fScore[open[i]] < fScore[open[bi]]) bi = i;
    const cur = open[bi];
    open.splice(bi, 1);
    if (cur === goal) { found = true; break; }
    closed[cur] = 1;
    const cx = cur % GRID, cy = (cur - cx) / GRID;
    for (const [dx, dy] of neighbors) {
      const nx = cx + dx, ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= GRID || ny >= GRID) continue;
      const ni = idx(nx, ny);
      if (closed[ni]) continue;
      const base = cellCost(nx, ny);
      if (!isFinite(base)) continue;
      const step = base * (dx && dy ? DIAG : 1);
      const tentative = gScore[cur] + step;
      if (tentative < gScore[ni]) {
        came[ni] = cur;
        gScore[ni] = tentative;
        fScore[ni] = tentative + h(nx, ny) * 1.05;
        if (!open.includes(ni)) open.push(ni);
      }
    }
  }

  if (!found) return straight;

  // 回溯
  const cells: number[] = [];
  let cur = goal;
  let safety = 0;
  while (cur !== -1 && safety++ < 5000) { cells.push(cur); cur = came[cur]; }
  cells.reverse();
  const raw: Pt[] = cells.map(i => {
    const gx = i % GRID, gy = (i - gx) / GRID;
    return { x: ((gx + 0.5) / GRID) * 1000, y: ((gy + 0.5) / GRID) * 1000 };
  });
  raw[0] = { x: from.x, y: from.y };
  raw[raw.length - 1] = { x: to.x, y: to.y };

  // 直線可視化簡（拉直不必要的折線）
  const clear = (a: Pt, b: Pt): boolean => {
    const steps = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 10));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      const gx = Math.max(0, Math.min(GRID - 1, Math.floor((x / 1000) * GRID)));
      const gy = Math.max(0, Math.min(GRID - 1, Math.floor((y / 1000) * GRID)));
      if (!isFinite(costAt(x, y))) return false;
      if (cityPenalty[idx(gx, gy)] > 2.5) return false;
    }
    return true;
  };
  const out: Pt[] = [raw[0]];
  let i = 0;
  while (i < raw.length - 1) {
    let j = raw.length - 1;
    for (; j > i + 1; j--) {
      if (clear(raw[i], raw[j])) break;
    }
    out.push(raw[j]);
    i = j;
  }
  return out;
}
