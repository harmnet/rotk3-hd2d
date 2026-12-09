// ===== 行軍演出：DOM/SVG 疊層（畫在 canvas 之上，座標由 renderer.worldToScreen 即時投影） =====
import type { UiApp } from './core';

interface Pt { x: number; y: number; }

let layer: HTMLDivElement | null = null;
let busy = false;

function ensureLayer(): HTMLDivElement {
  if (layer && document.body.contains(layer)) return layer;
  layer = document.createElement('div');
  layer.className = 'march-fx-layer';
  layer.innerHTML = `<svg class="mfx-svg" width="100%" height="100%"><polyline class="mfx-shadow" points=""></polyline><polyline class="mfx-line" points=""></polyline><polygon class="mfx-arrow" points=""></polygon></svg>
    <div class="mfx-token"><i class="mfx-banner"></i><i class="mfx-pole"></i></div>`;
  document.body.appendChild(layer);
  return layer;
}

function project(app: UiApp, p: Pt): Pt {
  try {
    const s = app.renderer.worldToScreen(p.x, p.y);
    if (s && isFinite(s.x) && isFinite(s.y)) return s;
  } catch { /* ignore */ }
  return { x: p.x * window.innerWidth, y: p.y * window.innerHeight };
}

/**
 * 播放行軍演出：部隊由 paths[0] 沿折線推進到最後一點。
 * @param points 0..1 的世界座標（與 engine 的 city.x / path 相同）
 */
export function playMarch(app: UiApp, points: Pt[], opts: { faction?: string | null; duration?: number } = {}): Promise<void> {
  if (!points || points.length < 2) return Promise.resolve();
  if (busy) return Promise.resolve();
  const el = ensureLayer();
  const svg = el.querySelector('svg') as SVGSVGElement;
  const shadow = el.querySelector('.mfx-shadow') as SVGPolylineElement;
  const line = el.querySelector('.mfx-line') as SVGPolylineElement;
  const arrow = el.querySelector('.mfx-arrow') as SVGPolygonElement;
  const token = el.querySelector('.mfx-token') as HTMLElement;
  const banner = el.querySelector('.mfx-banner') as HTMLElement;
  const fac = opts.faction && app.store.state?.factions?.[opts.faction];
  const color = fac?.color || '#c8a05a';
  const accent = fac?.accent || '#ffe6ae';
  token.style.setProperty('--mfx-color', color);
  token.style.setProperty('--mfx-accent', accent);

  // 預先計算長度，動畫期間每幀依目前鏡頭重新投影
  let total = 0;
  const segs: number[] = [];
  for (let i = 1; i < points.length; i++) {
    const d = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    segs.push(d); total += d;
  }
  const duration = Math.max(700, Math.min(5000, opts.duration ?? Math.round(total * 5200 + 700)));
  const projected = points.map(p => project(app, p));
  const toPts = (pts: Pt[]) => pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  shadow.setAttribute('points', toPts(projected));
  line.setAttribute('points', toPts(projected));
  arrow.setAttribute('points', '0,0 0,0 0,0');
  el.classList.add('show');
  busy = true;

  return new Promise<void>(resolve => {
    const t0 = performance.now();
    const step = (now: number) => {
      const raw = Math.min(1, (now - t0) / duration);
      const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      // 重新投影（鏡頭可能移動）
      const proj = points.map(pt => project(app, pt));
      const travelled: Pt[] = [proj[0]];
      const dist = total * p;
      let acc = 0;
      let cur = proj[0];
      let dir = { x: 1, y: 0 };
      for (let i = 1; i < points.length; i++) {
        const seg = segs[i - 1];
        if (seg <= 0) continue;
        if (dist <= acc + seg) {
          const k = (dist - acc) / seg;
          const a = proj[i - 1], b = proj[i];
          cur = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
          travelled.push(cur);
          const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          dir = { x: (b.x - a.x) / len, y: (b.y - a.y) / len };
          break;
        }
        acc += seg;
        travelled.push(proj[i]);
        cur = proj[i];
        const len = Math.hypot(proj[i].x - proj[i - 1].x, proj[i].y - proj[i - 1].y) || 1;
        dir = { x: (proj[i].x - proj[i - 1].x) / len, y: (proj[i].y - proj[i - 1].y) / len };
      }
      shadow.setAttribute('points', toPts(travelled));
      line.setAttribute('points', toPts(travelled));
      // 箭頭
      const ax = cur.x, ay = cur.y;
      const nx = -dir.y, ny = dir.x;
      const tip = { x: ax + dir.x * 22, y: ay + dir.y * 22 };
      const b1 = { x: ax + nx * 9, y: ay + ny * 9 };
      const b2 = { x: ax - nx * 9, y: ay - ny * 9 };
      arrow.setAttribute('points', `${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${b1.x.toFixed(1)},${b1.y.toFixed(1)} ${b2.x.toFixed(1)},${b2.y.toFixed(1)}`);
      token.style.transform = `translate(${(cur.x - 16).toFixed(1)}px, ${(cur.y - 46).toFixed(1)}px)`;
      if (raw < 1) requestAnimationFrame(step);
      else {
        el.classList.remove('show');
        busy = false;
        resolve();
      }
    };
    requestAnimationFrame(step);
  });
}

export function isMarchPlaying(): boolean { return busy; }
