// ===== 渲染器獨立測試頁（不影響主 app）=====
// 用 mock 狀態驗證：世界地圖 / 戰鬥 / 一騎討，含 FPS、後期開關、缺圖兜底。
// 建置：tools/node_modules/.bin/esbuild app/src/render/dev.ts --bundle --format=iife --target=es2020 --outfile=app/render-test.js
// 開啟：http://127.0.0.1:8099/app/render-test.html

import { loadAssets } from '../assets';
import { GAME_DATA } from '../data';
import { Store } from '../store';
import { mockState } from '../engine/mock';
import { createWorldRenderer } from './world';
import { createBattleView } from './battleview';
import { createDuelView } from './duelview';
import type { WorldRenderer, BattleView, DuelView } from './types';

type Mode = 'world' | 'battle' | 'duel';

const params = new URLSearchParams(location.search);
const force2D = params.get('nogl') === '1';
if (force2D) (window as any).__ROTK_FORCE_2D = true;
const startMode = (params.get('mode') as Mode) || 'world';

const canvas = document.getElementById('stage') as HTMLCanvasElement;
const hud = document.getElementById('hud') as HTMLElement;
const fpsEl = document.getElementById('fps') as HTMLElement;
const hintEl = document.getElementById('hint') as HTMLElement;

function byName(name: string) { return GAME_DATA.officers.find(o => o.name === name); }


// ---- 測試台用：合成兵種精靈（?units=demo，驗證精靈排版/鏡像/快取；不影響正式資產）----
async function injectDemoUnits(assets: any): Promise<void> {
  const mk = async (kind: 'infantry' | 'archer' | 'cavalry' | 'general' | 'banner' | 'rider'): Promise<HTMLImageElement> => {
    const S = 1024;
    const c = document.createElement('canvas');
    c.width = S; c.height = S;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, S, S);
    const dark = 'rgba(40,34,28,1)';
    const mid = 'rgba(150,140,120,1)';
    const steel = 'rgba(170,180,190,1)';
    const frame = (fn: () => void) => { fn(); };
    if (kind === 'cavalry' || kind === 'general' || kind === 'rider') {
      // 馬 + 騎手（朝右）
      const gy = 980, h = kind === 'general' || kind === 'rider' ? 760 : 620;
      ctx.strokeStyle = dark; ctx.lineCap = 'round';
      // 四腿
      ctx.lineWidth = 34;
      for (const lx of [-190, -120, 120, 190]) {
        ctx.beginPath(); ctx.moveTo(512 + lx, gy - h * 0.42);
        ctx.quadraticCurveTo(512 + lx + (lx > 0 ? 40 : -40), gy - h * 0.2, 512 + lx + (lx > 0 ? 70 : -70), gy); ctx.stroke();
      }
      // 馬身
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.ellipse(512, gy - h * 0.55, 260, 110, 0, 0, Math.PI * 2); ctx.fill();
      // 頸
      ctx.beginPath(); ctx.moveTo(700, gy - h * 0.6); ctx.quadraticCurveTo(830, gy - h * 0.85, 860, gy - h * 0.95);
      ctx.lineTo(930, gy - h * 0.9); ctx.quadraticCurveTo(880, gy - h * 0.68, 760, gy - h * 0.45); ctx.closePath(); ctx.fill();
      // 頭
      ctx.beginPath(); ctx.moveTo(860, gy - h * 0.96); ctx.quadraticCurveTo(960, gy - h * 0.98, 985, gy - h * 0.86);
      ctx.lineTo(950, gy - h * 0.78); ctx.quadraticCurveTo(900, gy - h * 0.82, 860, gy - h * 0.86); ctx.closePath(); ctx.fill();
      // 尾巴
      ctx.strokeStyle = dark; ctx.lineWidth = 26;
      ctx.beginPath(); ctx.moveTo(260, gy - h * 0.62); ctx.quadraticCurveTo(160, gy - h * 0.55, 120, gy - h * 0.28); ctx.stroke();
      // 騎手
      ctx.fillStyle = mid;
      ctx.beginPath(); ctx.moveTo(470, gy - h * 0.64); ctx.lineTo(610, gy - h * 0.64); ctx.lineTo(628, gy - h * 0.92); ctx.lineTo(470, gy - h * 0.96); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(556, gy - h * 1.02, 48, 0, Math.PI * 2); ctx.fillStyle = dark; ctx.fill();
      ctx.beginPath(); ctx.ellipse(556, gy - h * 1.06, 68, 38, 0, Math.PI, Math.PI * 2); ctx.fillStyle = steel; ctx.fill();
      // 披風
      ctx.fillStyle = 'rgba(120,120,120,0.9)';
      ctx.beginPath(); ctx.moveTo(470, gy - h * 0.92); ctx.quadraticCurveTo(370, gy - h * 0.85, 330, gy - h * 0.55);
      ctx.lineTo(455, gy - h * 0.62); ctx.closePath(); ctx.fill();
      // 長矛
      ctx.strokeStyle = dark; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.moveTo(640, gy - h * 1.25); ctx.lineTo(480, gy - h * 0.6); ctx.stroke();
      ctx.fillStyle = steel;
      ctx.beginPath(); ctx.moveTo(645, gy - h * 1.28); ctx.lineTo(690, gy - h * 1.16); ctx.lineTo(620, gy - h * 1.14); ctx.closePath(); ctx.fill();
    } else if (kind === 'banner') {
      const gy = 990;
      ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(500, gy); ctx.lineTo(500, 120); ctx.stroke();
      ctx.fillStyle = mid;
      ctx.beginPath(); ctx.moveTo(500, 150); ctx.quadraticCurveTo(720, 140, 830, 240);
      ctx.quadraticCurveTo(700, 360, 500, 430); ctx.closePath(); ctx.fill();
      ctx.fillStyle = steel;
      ctx.beginPath(); ctx.arc(660, 290, 52, 0, Math.PI * 2); ctx.fill();
    } else {
      // 步兵/弓兵（人形，朝右）
      const gy = 985;
      const hh = 700;
      const cx = 500;
      // 腿
      ctx.strokeStyle = dark; ctx.lineCap = 'round'; ctx.lineWidth = 56;
      ctx.beginPath(); ctx.moveTo(cx - 10, gy - hh * 0.36); ctx.lineTo(cx - 46, gy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 20, gy - hh * 0.36); ctx.lineTo(cx + 60, gy); ctx.stroke();
      // 靴
      ctx.fillStyle = dark;
      ctx.beginPath(); ctx.ellipse(cx - 46, gy - 14, 58, 26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 60, gy - 14, 58, 26, 0, 0, Math.PI * 2); ctx.fill();
      // 軀幹
      ctx.beginPath(); ctx.moveTo(cx - 120, gy - hh * 0.36); ctx.lineTo(cx + 120, gy - hh * 0.36);
      ctx.lineTo(cx + 92, gy - hh * 0.72); ctx.lineTo(cx - 92, gy - hh * 0.74); ctx.closePath();
      ctx.fillStyle = mid; ctx.fill();
      // 甲片
      ctx.strokeStyle = 'rgba(70,60,48,0.65)'; ctx.lineWidth = 10;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(cx - 105, gy - hh * (0.44 + i * 0.09)); ctx.lineTo(cx + 105, gy - hh * (0.44 + i * 0.09)); ctx.stroke(); }
      // 披膊
      ctx.fillStyle = steel;
      ctx.beginPath(); ctx.ellipse(cx - 112, gy - hh * 0.68, 54, 38, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 112, gy - hh * 0.68, 54, 38, 0.5, 0, Math.PI * 2); ctx.fill();
      // 手臂
      ctx.strokeStyle = mid; ctx.lineWidth = 46;
      ctx.beginPath(); ctx.moveTo(cx + 100, gy - hh * 0.64); ctx.lineTo(cx + 170, gy - hh * 0.42); ctx.stroke();
      // 頭 + 盔
      ctx.beginPath(); ctx.arc(cx, gy - hh * 0.80, 62, 0, Math.PI * 2); ctx.fillStyle = dark; ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, gy - hh * 0.84, 88, 52, 0, Math.PI, Math.PI * 2); ctx.fillStyle = steel; ctx.fill();
      ctx.fillStyle = 'rgba(50,40,30,1)';
      ctx.beginPath(); ctx.ellipse(cx, gy - hh * 0.82, 100, 22, 0, Math.PI, Math.PI * 2); ctx.fill();
      // 盔纓
      ctx.strokeStyle = steel; ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(cx, gy - hh * 0.90); ctx.quadraticCurveTo(cx - 70, gy - hh * 0.98, cx - 140, gy - hh * 1.0); ctx.stroke();
      if (kind === 'archer') {
        ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 22;
        ctx.beginPath(); ctx.moveTo(cx + 30, gy - hh * 1.0); ctx.quadraticCurveTo(cx + 250, gy - hh * 0.72, cx + 30, gy - hh * 0.36); ctx.stroke();
        ctx.strokeStyle = steel; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx + 30, gy - hh * 1.0); ctx.lineTo(cx + 30, gy - hh * 0.36); ctx.stroke();
      } else {
        ctx.strokeStyle = dark; ctx.lineWidth = 20;
        ctx.beginPath(); ctx.moveTo(cx + 190, gy - hh * 1.28); ctx.lineTo(cx - 60, gy - hh * 0.08); ctx.stroke();
        ctx.fillStyle = steel;
        ctx.beginPath(); ctx.moveTo(cx + 195, gy - hh * 1.31); ctx.lineTo(cx + 250, gy - hh * 1.14); ctx.lineTo(cx + 150, gy - hh * 1.13); ctx.closePath(); ctx.fill();
      }
    }
    const img = new Image();
    img.src = c.toDataURL('image/png');
    await img.decode();
    return img;
  };
  const kinds: [string, 'infantry' | 'archer' | 'cavalry' | 'general' | 'banner' | 'rider'][] = [
    ['unit_infantry_a', 'infantry'], ['unit_infantry_b', 'infantry'], ['unit_archer_a', 'archer'],
    ['unit_cavalry_a', 'cavalry'], ['unit_general_a', 'general'], ['duel_rider_a', 'rider'],
  ];
  for (const [key, kind] of kinds) {
    assets.images[key] = await mk(kind);
  }
  console.warn('[dev] 已注入合成兵種精靈（?units=demo）');
}

async function main(): Promise<void> {
  const assets = await loadAssets();
  if (params.get('units') === 'demo') await injectDemoUnits(assets);
  const store = new Store(GAME_DATA, assets);
  const state = mockState(GAME_DATA, 1, '劉備');
  // 示範部隊
  const c = (id: number) => state.cities[id];
  const p = (id: number) => ({ x: c(id).x, y: c(id).y });
  const march = (from: number, to: number, t = 0.45) => {
    const a = p(from), b = p(to);
    return [a, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, b];
  };
  state.armies = [
    {
      id: 'a-caocao', faction: '曹操', officerIds: [], troops: 8200, gold: 0, rice: 0,
      x: c(7).x + (c(6).x - c(7).x) * 0.45, y: c(7).y + (c(6).y - c(7).y) * 0.45,
      fromCity: 7, targetCity: 6, path: march(7, 6), pathIndex: 1,
      movement: 0, state: 'marching', supplyDays: 30,
    },
    {
      id: 'a-sunjian', faction: '孫堅', officerIds: [], troops: 6400, gold: 0, rice: 0,
      x: c(11).x + (c(9).x - c(11).x) * 0.55, y: c(11).y + (c(9).y - c(11).y) * 0.55,
      fromCity: 11, targetCity: 9, path: march(11, 9), pathIndex: 1,
      movement: 0, state: 'marching', supplyDays: 24,
    },
    {
      id: 'a-yuanshao', faction: '袁紹', officerIds: [], troops: 11000, gold: 0, rice: 0,
      x: c(4).x + (c(5).x - c(4).x) * 0.35, y: c(4).y + (c(5).y - c(4).y) * 0.35,
      fromCity: 4, targetCity: 5, path: march(4, 5), pathIndex: 1,
      movement: 0, state: 'marching', supplyDays: 40,
    },
  ];
  state.selectedCity = Object.keys(state.cities).map(Number).find(id => state.cities[id].faction === '劉備') ?? null;
  store.setState(state);

  // ---------------------------------------------------------------- 視圖管理
  let mode: Mode = 'world';
  let world: WorldRenderer | null = null;
  let battle: BattleView | null = null;
  let duel: DuelView | null = null;
  let timer: number | null = null;
  let timerIdx = 0;

  const clearTimer = () => { if (timer != null) { window.clearInterval(timer); timer = null; } };

  const battleState = {
    id: 'demo-battle', round: 1, maxRounds: 30, terrain: 'plain',
    attacker: { faction: '劉備', officers: [], troops: 12000, morale: 74, formation: 'fishscale', isAttacker: true, cityId: 6 },
    defender: { faction: '曹操', officers: [], troops: 9800, morale: 62, formation: 'square', isAttacker: false, cityId: 6 },
    log: [], finished: false,
  };
  const duelState = {
    attackerOfficer: byName('關羽')?.id ?? 1,
    defenderOfficer: byName('呂布')?.id ?? 2,
    attackerHp: 100, defenderHp: 100, round: 1, log: [], finished: false, manual: false,
  };

  const battleEvents: { type: string; data?: Record<string, unknown> }[] = [
    { type: 'tactic', data: { tactic: 'fire', name: '火計', side: 'defender' } },
    { type: 'clash' },
    { type: 'damage', data: { amount: 640, side: 'defender' } },
    { type: 'tactic', data: { tactic: 'arrow', name: '箭雨', side: 'defender' } },
    { type: 'damage', data: { amount: 380, side: 'attacker' } },
    { type: 'tactic', data: { tactic: 'rockslide', name: '落石', side: 'attacker' } },
    { type: 'clash' },
  ];

  function setMode(next: Mode): void {
    if (next === mode && (world || battle || duel)) return;
    clearTimer();
    world?.destroy(); battle?.destroy(); duel?.destroy();
    world = null; battle = null; duel = null;
    mode = next;
    document.body.dataset.mode = mode;
    const btn = (id: string) => document.getElementById(id);
    btn('btn-world')?.classList.toggle('on', mode === 'world');
    btn('btn-battle')?.classList.toggle('on', mode === 'battle');
    btn('btn-duel')?.classList.toggle('on', mode === 'duel');
    if (mode === 'world') {
      world = createWorldRenderer(canvas, store);
      world.setState();
      hintEl.textContent = '拖拽平移 · 滾輪/雙指縮放 · 點城選中 · 「畫行軍路線」後點擊加路徑，Enter 完成 / Esc 取消';
    } else if (mode === 'battle') {
      battle = createBattleView(canvas, store);
      battle.setBattle(battleState);
      hintEl.textContent = '戰鬥演示：火計 / 箭雨 / 交戰 / 傷害飄字 / 震屏（每 2.2s 觸發一個事件）';
      timerIdx = 0;
      battleEvents.slice(0, 1).forEach(e => battle!.playEvent(e));
      timer = window.setInterval(() => {
        timerIdx = (timerIdx + 1) % battleEvents.length;
        battle?.playEvent(battleEvents[timerIdx]);
      }, 2200);
    } else {
      duel = createDuelView(canvas, store);
      duel.setDuel(duelState);
      hintEl.textContent = '一騎討演示：入場 → 對衝 → 交鋒火花 → 回到原位（每 3.5s 自動衝鋒）';
      timer = window.setInterval(() => {
        duel?.playEvent?.({ type: 'clash' });
      }, 3500);
    }
  }

  document.getElementById('btn-world')!.addEventListener('click', () => setMode('world'));
  document.getElementById('btn-battle')!.addEventListener('click', () => setMode('battle'));
  document.getElementById('btn-duel')!.addEventListener('click', () => setMode('duel'));
  document.getElementById('btn-path')!.addEventListener('click', () => {
    if (mode !== 'world' || !world) return;
    world.beginPath();
    hintEl.textContent = '行軍路線繪製中：點擊添加航點，Enter 完成，Esc 取消（完成後路線會回傳到 window.__DEV.lastPath）';
  });
  document.getElementById('btn-focus')!.addEventListener('click', () => {
    if (!world) return;
    const st = store.state!;
    const ids = Object.keys(st.cities).map(Number).filter(id => st.cities[id].faction === st.playerFaction);
    if (ids.length) world.focusCity(ids[Math.floor(Math.random() * ids.length)]);
  });
  document.getElementById('btn-zoom')!.addEventListener('click', () => { world?.zoomBy(1.25); });

  canvas.addEventListener('rotk:pathend', (e: Event) => {
    const pts = (e as CustomEvent).detail?.points ?? [];
    (window as any).__DEV.lastPath = pts;
    hintEl.textContent = '行軍路線完成：' + pts.length + ' 個航點（window.__DEV.lastPath 可取得）';
    console.log('[dev] path', JSON.stringify(pts));
  });
  canvas.addEventListener('rotk:cityclick', (e: Event) => {
    const id = (e as CustomEvent).detail?.cityId;
    if (id != null) {
      const c = store.state!.cities[id];
      if (c) { hintEl.textContent = '點擊城池：' + c.name + '（' + (c.faction ?? '空城') + '）· 兵力 ' + c.troops; }
    }
  });

  (window as any).__DEV = {
    store, get renderer() { return world; }, get battle() { return battle; }, get duel() { return duel; },
    setMode, lastPath: [] as { x: number; y: number }[],
    dumpMap: (n?: number) => ((world as any)?.debugMapURL ? (world as any).debugMapURL(n) : ''),
    info: () => ({
      mode, assets: Object.keys(assets.images).length, forced2D: force2D,
      debug: (world as any)?.debug ?? null,
    }),
  };

  // FPS 顯示
  let frames = 0, last = performance.now();
  const tick = (now: number) => {
    frames++;
    if (now - last > 500) {
      const fps = Math.round(frames * 1000 / (now - last));
      frames = 0; last = now;
      const dbg = (world as any)?.debug;
      fpsEl.textContent = fps + ' fps' + (dbg ? ' · post ' + (dbg.post ? 'WebGL2' : '2D') + ' · dpr ' + (dbg.dpr ?? 1).toFixed(2) : '');
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  setMode(startMode);
}

main().catch(err => {
  console.error(err);
  document.body.innerHTML = '<pre style="color:#f99;padding:24px;white-space:pre-wrap">' + String(err && (err as Error).stack || err) + '</pre>';
});
