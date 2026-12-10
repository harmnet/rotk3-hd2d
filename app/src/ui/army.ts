// ===== 行軍面：出陣編成、路線規劃、部隊一覽 =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, fmtWan, portraitHtml, flagHtml, factionColor, clamp, monthLabel, confirmDialog } from './core';
import { getState, playerCities, cityOfficers, officerData, availableOfficers } from './state';
import { dispatchArmy, availableArmies, handleGameEvents } from './engineBridge';
import { troopCapacity, armyMovementBudget } from '../engine';
import { playMarch } from './marchFx';
import { openArmyOrderPanel } from './armyOrders';
import { planRoute } from './route';

interface PathPoint { x: number; y: number; sx: number; sy: number; }

const MAP_PAD = { left: 5, right: 5, top: 8, bottom: 9 };

export function createArmyScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen army-screen';
  let cityId: number | null = null;
  let selectedOfficerIds: number[] = [];
  let troops = 0;
  let gold = 0;
  let rice = 0;
  let targetCity: number | null = null;
  let path: PathPoint[] = [];
  let routeMode = false;
  let active = false;
  let rendererMode = false;
  let previewLine: SVGSVGElement | null = null;

  function state() { return getState(app); }

  function city() {
    const s = state();
    return s && cityId != null ? s.cities[cityId] : null;
  }

  function init(): void {
    const s = state();
    if (!s) return;
    const own = playerCities(app);
    const preferred = app.nav.cityId ?? s.selectedCity ?? own[0]?.id ?? null;
    cityId = preferred != null && s.cities[preferred]?.faction === s.playerFaction ? preferred : (own[0]?.id ?? null);
    selectedOfficerIds = [];
    targetCity = null;
    path = [];
    try {
      const probe = app.renderer.worldToScreen(500, 500);
      rendererMode = !!probe && isFinite(probe.x) && (Math.abs(probe.x - 500) > 1 || Math.abs(probe.y - 500) > 1);
    } catch { rendererMode = false; }
    const c = city();
    troops = c ? Math.min(c.troops, 6000) : 0;
    gold = c ? Math.min(c.gold, 1000) : 0;
    rice = c ? Math.min(c.rice, 2000) : 0;
  }

  function totalOfficerTroops(): number {
    const s = state();
    if (!s) return 0;
    return selectedOfficerIds.reduce((a, id) => a + (s.officers[id]?.troops || 0), 0);
  }

  function selectedCapacity(): number {
    const s = state();
    if (!s) return 0;
    return selectedOfficerIds.reduce((acc, id) => acc + (s.officers[id] ? troopCapacity(s.officers[id]) : 0), 0);
  }

  function maxTroops(): number {
    const c = city();
    if (!c) return 0;
    const cap = selectedCapacity();
    return Math.max(0, Math.min(c.troops, cap || c.troops));
  }

  /** 行軍預算（每回合可推進距離），由出陣武將等級決定。 */
  function marchBudget(): number {
    const s = state();
    if (!s || !selectedOfficerIds.length) return 0;
    return armyMovementBudget(s, { officerIds: selectedOfficerIds } as any);
  }

  function armyStateLabel(st: string): string {
    switch (st) {
      case 'marching': return '行軍中';
      case 'idle': return '原地待命';
      case 'battle': return '交戰中';
      case 'destroyed': return '潰散';
      default: return st;
    }
  }

  function distanceTo(c: { x: number; y: number }): number {
    const from = city();
    if (!from) return 0;
    return Math.round(Math.hypot(c.x - from.x, c.y - from.y));
  }

  function monthsTo(c: { x: number; y: number }): number {
    const d = distanceTo(c);
    const b = marchBudget();
    if (!b || !d) return 1;
    return Math.max(1, Math.ceil(d / b));
  }

  function supplyDays(): number {
    const soldierCost = Math.max(1, Math.round(troops / 100 + Math.max(1, selectedOfficerIds.length)));
    return Math.floor(rice / soldierCost);
  }

  function render(): void {
    const s = state();
    const c = city();
    const own = playerCities(app);
    if (!s) return;
    const officers = cityId != null ? availableOfficers(s, cityId) : [];
    const max = maxTroops();
    troops = clamp(troops, 100, Math.max(100, max));
    gold = clamp(gold, 0, c?.gold ?? 0);
    rice = clamp(rice, 0, c?.rice ?? 0);
    const armies = s.armies || [];
    const target = targetCity != null ? s.cities[targetCity] : null;
    const ownArmies = armies.filter(a => a.faction === s.playerFaction);

    el.innerHTML = `
      <div class="army-bg"></div>
      <header class="army-top">
        <button class="top-back" data-act="back" type="button">← 返回</button>
        <div class="army-title"><b class="serif">行 軍 面</b><span>${s.year}年 ${monthLabel(s.month)} · 出陣編成</span></div>
        <div class="army-sortie serif">可出陣 <b>${availableArmies(app)}</b> 支<em>/ 4</em></div>
      </header>

      <aside class="army-panel gold-frame">
        <div class="ap-section">
          <div class="ap-head"><span class="serif">出陣城池</span><small>自本軍城池派兵</small></div>
          <div class="ap-cities">
            ${own.map(cc => `<button class="ap-city ${cc.id === cityId ? 'active' : ''}" data-city="${cc.id}" type="button">
              ${flagHtml(app, cc.faction)}<b class="serif">${esc(cc.name)}</b><em>兵 ${fmt(cc.troops)}</em>
            </button>`).join('') || '<p class="ap-empty">目前沒有可出陣的城池</p>'}
          </div>
        </div>

        <div class="ap-section ap-officers-sec">
          <div class="ap-head"><span class="serif">出陣武將</span><small>可複選 · 本月未行動者</small></div>
          <div class="ap-officers">
            ${officers.length ? officers.map(o => {
              const sel = selectedOfficerIds.includes(o.id);
              return `<button class="ap-off ${sel ? 'active' : ''}" data-officer="${o.id}" type="button">
                <span class="ap-check">${sel ? '✓' : ''}</span>
                ${portraitHtml(app, o.name, 34)}
                <span class="ap-off-id"><b class="serif">${esc(o.name)}</b><small>Lv${o.level} · 統率 ${fmt(troopCapacity(o))}</small></span>
                <span class="ap-off-moral">武 ${o.stats.might} 知 ${o.stats.intellect}</span>
              </button>`;
            }).join('') : '<p class="ap-empty">此城沒有可出陣的武將</p>'}
          </div>
        </div>

        <div class="ap-section">
          <div class="ap-head"><span class="serif">兵力</span><small>城中 ${fmt(c?.troops || 0)} · 統率上限 ${fmt(selectedCapacity() || (c?.troops || 0))}</small></div>
          <div class="ap-slider-row">
            <input class="ap-range" type="range" min="0" max="${Math.max(100, max)}" step="100" value="${troops}" data-range="troops" />
            <b class="ap-value serif">${fmt(troops)}</b>
          </div>
          <div class="ap-quick">
            ${[.25, .5, .75, 1].map(f => `<button class="quick" data-quick="troops" data-f="${f}" type="button">${Math.round(f * 100)}%</button>`).join('')}
          </div>
        </div>

        <div class="ap-section ap-three">
          <div class="ap-money">
            <div class="ap-head"><span class="serif">軍資金</span></div>
            <div class="ap-slider-row"><input class="ap-range" type="range" min="0" max="${c?.gold || 0}" step="100" value="${gold}" data-range="gold" /><b class="ap-value serif">${fmt(gold)}</b></div>
            <div class="ap-quick">${[0, 1000, 3000, 5000].filter(v => v <= (c?.gold || 0)).map(v => `<button class="quick" data-set="gold" data-v="${v}" type="button">${v ? fmt(v) : '0'}</button>`).join('')}</div>
          </div>
          <div class="ap-money">
            <div class="ap-head"><span class="serif">兵糧</span></div>
            <div class="ap-slider-row"><input class="ap-range" type="range" min="0" max="${c?.rice || 0}" step="50" value="${rice}" data-range="rice" /><b class="ap-value serif">${fmt(rice)}</b></div>
            <div class="ap-quick">${[0, 500, 1000, 2000].filter(v => v <= (c?.rice || 0)).map(v => `<button class="quick" data-set="rice" data-v="${v}" type="button">${v ? fmt(v) : '0'}</button>`).join('')}</div>
            <p class="ap-note">可支撐約 <b>${supplyDays()}</b> 日</p>
          </div>
        </div>

        <div class="ap-section ap-target-sec">
          <div class="ap-head"><span class="serif">目標城池</span><small>依距離排序 · 按名稱下方可看情報</small></div>
          <div class="ap-targets">
            <button class="ap-target ${targetCity == null ? 'active' : ''}" data-target="none" type="button"><b class="apt-name">自由行軍</b><span class="apt-meta">不指定目標</span></button>
            ${Object.values(s.cities).filter(cc => cc.faction !== s.playerFaction)
              .sort((a2, b2) => distanceTo(a2) - distanceTo(b2))
              .map(cc => {
                const cnt = (cc.officers || []).filter(id => s.officers[id]).length;
                const awayCnt = (s.armies || []).filter(ar => ar.state !== 'destroyed' && ar.fromCity === cc.id).reduce((n, ar) => n + ar.officerIds.length, 0);
                return `<button class="ap-target ${targetCity === cc.id ? 'active' : ''}" data-target="${cc.id}" type="button">
                  <b class="apt-name">${flagHtml(app, cc.faction)}${esc(cc.name)}</b>
                  <span class="apt-meta">${cc.faction ? '兵 ' + fmt(cc.troops) : '空城'} · 將 ${cnt}${awayCnt ? `(出陣${awayCnt})` : ''} · ${distanceTo(cc)}里</span>
                </button>`;
              }).join('')}
          </div>
          ${target ? `<div class="ap-target-info">
            <div class="ati-row"><span>目標</span><b>${esc(target.name)}</b></div>
            <div class="ati-row"><span>勢力</span><b>${esc(target.faction || '空城')}${target.faction ? '軍' : ''}</b></div>
            <div class="ati-row"><span>守軍</span><b>${target.faction ? fmt(target.troops) + ' 兵' : '無'}</b></div>
            <div class="ati-row"><span>守將</span><b>${(target.officers || []).filter(id => s.officers[id]).length} 名</b></div>
            <div class="ati-row"><span>防禦</span><b>${target.defense} · 士氣 ${target.morale}</b></div>
            <div class="ati-row"><span>距離</span><b>${distanceTo(target)} 里 · 約 ${monthsTo(target)} 個月</b></div>
          </div>` : ''}
        </div>

        <div class="ap-foot">
          <div class="ap-route-info">
            <span class="serif">行軍路線</span>
            <b>${path.length ? path.length + ' 個路點' : (target ? '直取 ' + target.name : '自由行軍')}</b>
            <em>${marchBudget() ? `本月可推進 ${marchBudget()} 里` : '選擇武將後計算行軍力'}</em>
          </div>
          <div class="ap-actions">
            <button class="btn ghost small" data-act="clearPath" type="button">清除路線</button>
            <button class="btn small ${routeMode ? 'primary' : ''}" data-act="routeMode" type="button">${routeMode ? '結束選點' : '地圖選點'}</button>
            <button class="btn primary" data-act="dispatch" type="button">出 陣</button>
          </div>
        </div>
      </aside>

      <div class="army-side">
        <div class="army-summary gold-frame">
          <div class="as-head"><b class="serif">出陣概況</b></div>
          <div class="as-rows">
            <div><span>出陣城池</span><b>${esc(c?.name || '—')}</b></div>
            <div><span>武將</span><b>${selectedOfficerIds.length ? selectedOfficerIds.map(id => s.officers[id]?.name).filter(Boolean).join('、') : '尚未選擇'}</b></div>
            <div><span>兵力</span><b>${fmt(troops)}</b></div>
            <div><span>軍資金</span><b>${fmt(gold)}</b></div>
            <div><span>兵糧</span><b>${fmt(rice)}（${supplyDays()} 日）</b></div>
            <div><span>目標</span><b>${esc(target?.name || '自由行軍')}${target ? `（${distanceTo(target)} 里 · 約 ${monthsTo(target)} 個月）` : ''}</b></div>
            <div><span>行軍力</span><b>${marchBudget() ? marchBudget() + ' 里／月' : '—'}</b></div>
          </div>
          <div class="as-hint">${routeMode ? '在地圖空白處點擊加入路點，雙擊或按「結束選點」完成。' : ''}</div>
        </div>
        <div class="army-list gold-frame">
          <div class="as-head"><b class="serif">已出陣部隊</b><span>${ownArmies.length} 支</span></div>
          <div class="al-rows">
            ${ownArmies.length ? ownArmies.map(a => `<div class="al-row" data-army="${a.id}" role="button" tabindex="0"><b class="serif">${a.officerIds.map(id => s.officers[id]?.name).filter(Boolean).join('、') || '部隊'}</b><span>兵 ${fmt(a.troops)} · ${armyStateLabel(a.state)}${a.targetCity != null && s.cities[a.targetCity] ? ' · 目標 ' + esc(s.cities[a.targetCity].name) : ''}</span></div>`).join('') : '<p class="al-empty">尚未派出部隊。</p>'}
          </div>
        </div>
      </div>

      <div class="army-route-layer" id="army-route-layer"></div>
      <div class="army-tip">${routeMode ? '【路線規劃中】點擊地圖加點 · 雙擊結束 · Esc 取消' : '出陣後部隊立刻沿路線推進；抵達城池或遭遇敵軍立即結算，其餘路程於下月續行。'}</div>
    `;
    bind();
    drawPath();
  }

  function bind(): void {
    const s = state();
    if (!s) return;
    el.querySelectorAll<HTMLButtonElement>('[data-city]').forEach(b => b.addEventListener('click', () => {
      cityId = Number(b.dataset.city);
      const c = city();
      troops = Math.min(c?.troops || 0, 6000);
      gold = Math.min(c?.gold || 0, 1000);
      rice = Math.min(c?.rice || 0, 2000);
      selectedOfficerIds = [];
      path = [];
      render();
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-officer]').forEach(b => b.addEventListener('click', () => {
      const id = Number(b.dataset.officer);
      if (selectedOfficerIds.includes(id)) selectedOfficerIds = selectedOfficerIds.filter(x => x !== id);
      else {
        if (selectedOfficerIds.length >= 5) { app.store.toast('一次最多 5 名武將出陣', 'info'); return; }
        selectedOfficerIds.push(id);
      }
      troops = Math.min(troops || maxTroops(), maxTroops());
      render();
    }));
    el.querySelectorAll<HTMLInputElement>('[data-range]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = inp.dataset.range;
        const v = Number(inp.value);
        if (k === 'troops') troops = v;
        else if (k === 'gold') gold = v;
        else if (k === 'rice') rice = v;
        render();
      });
    });
    el.querySelectorAll<HTMLButtonElement>('[data-quick]').forEach(b => b.addEventListener('click', () => {
      const f = Number(b.dataset.f);
      troops = Math.max(100, Math.round(maxTroops() * f / 100) * 100);
      render();
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-set]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.set!;
      const v = Number(b.dataset.v);
      if (k === 'gold') gold = v; else if (k === 'rice') rice = v;
      render();
    }));
    el.querySelectorAll<HTMLElement>('[data-army]').forEach(row => row.addEventListener('click', () => {
      openArmyOrderPanel(app, row.dataset.army!);
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-target]').forEach(b => b.addEventListener('click', () => {
      targetCity = b.dataset.target === 'none' ? null : Number(b.dataset.target);
      render();
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-act]').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.act;
      if (act === 'back') leave();
      else if (act === 'clearPath') { path = []; try { app.renderer.cancelPath(); } catch { /* ignore */ } render(); }
      else if (act === 'routeMode') {
        routeMode = !routeMode;
        if (routeMode) { app.renderer.beginPath(); app.store.toast('在地圖上點擊加入路線 · Enter 完成 · Esc 取消', 'info', 3200); }
        else { try { const pts = app.renderer.endPath(); if (Array.isArray(pts)) mergeRendererPath(pts); } catch { /* ignore */ } }
        render();
      }
      else if (act === 'dispatch') doDispatch();
    }));
  }

  function drawPath(): void {
    const layer = el.querySelector('#army-route-layer') as HTMLElement;
    if (!layer) return;
    layer.style.display = rendererMode ? 'none' : '';
    if (!path.length) { layer.innerHTML = ''; return; }
    const pts = path.map(p => `${p.sx},${p.sy}`).join(' ');
    const cityPoint = cityScreenPoint();
    const start = cityPoint ? `${cityPoint.x},${cityPoint.y}` : '';
    layer.innerHTML = `<svg class="army-route-svg" width="100%" height="100%">
      <polyline points="${cityPoint ? start + ' ' : ''}${pts}" class="route-line-shadow"/>
      <polyline points="${cityPoint ? start + ' ' : ''}${pts}" class="route-line"/>
      ${path.map((p, i) => `<g class="route-node" transform="translate(${p.sx} ${p.sy})"><circle r="10"/><text y="4">${i + 1}</text></g>`).join('')}
    </svg>`;
  }

  function cityScreenPoint(): { x: number; y: number } | null {
    const c = city();
    if (!c) return null;
    if (app.renderer) {
      const sp = app.renderer.worldToScreen(c.x, c.y);
      if (sp && isFinite(sp.x)) {
        const identity = Math.abs(sp.x - c.x) < 0.01 && Math.abs(sp.y - c.y) < 0.01;
        if (!identity) return sp;
      }
    }
    const W = window.innerWidth, H = window.innerHeight;
    return { x: (MAP_PAD.left / 100 + c.x * (1 - (MAP_PAD.left + MAP_PAD.right) / 100)) * W, y: (MAP_PAD.top / 100 + c.y * (1 - (MAP_PAD.top + MAP_PAD.bottom) / 100)) * H };
  }

  function onCanvasClick(ev: MouseEvent): void {
    if (!active || !routeMode || rendererMode) return;
    const targetEl = ev.target as HTMLElement;
    if (targetEl.tagName !== 'CANVAS') return;
    const W = window.innerWidth, H = window.innerHeight;
    const sx = ev.clientX, sy = ev.clientY;
    let wx = 0, wy = 0;
    try {
      const w = app.renderer.screenToWorld(sx, sy);
      if (w && isFinite(w.x)) { wx = w.x; wy = w.y; }
    } catch { /* ignore */ }
    const identity = Math.abs(wx - sx) < 1 && Math.abs(wy - sy) < 1;
    if (identity || (!wx && !wy)) {
      wx = (sx / W - MAP_PAD.left / 100) / (1 - (MAP_PAD.left + MAP_PAD.right) / 100);
      wy = (sy / H - MAP_PAD.top / 100) / (1 - (MAP_PAD.top + MAP_PAD.bottom) / 100);
    }
    path.push({ x: wx, y: wy, sx, sy });
    try { app.renderer.addPathPoint(wx, wy); } catch { /* ignore */ }
    drawPath();
    updateRouteInfo();
  }

  function updateRouteInfo(): void {
    const info = el.querySelector('.ap-route-info b');
    if (info) info.textContent = path.length ? path.length + ' 個路點' : '直線行軍';
    const summary = el.querySelector('.army-summary .as-rows div:last-child b');
    if (summary) summary.textContent = path.length ? path.length + ' 點' : '直線';
  }

  let dispatching = false;
  async function doDispatch(): Promise<void> {
    const s = state();
    const c = city();
    if (!s || !c || dispatching) return;
    if (!selectedOfficerIds.length) { app.store.toast('請選擇出陣武將', 'bad'); return; }
    if (!troops || troops < 100) { app.store.toast('請分配兵力', 'bad'); return; }
    if (troops > c.troops) { app.store.toast('兵力超過城中可派之兵', 'bad'); return; }
    if (textOverflow(rice, c.rice)) { app.store.toast('兵糧不足', 'bad'); return; }
    const toWorld = (p: { x: number; y: number }) => ({ x: Math.abs(p.x) <= 1.5001 ? p.x * 1000 : p.x, y: Math.abs(p.y) <= 1.5001 ? p.y * 1000 : p.y });
    let finalPath = path.map(toWorld);
    if (routeMode) {
      try {
        const ended = app.renderer.endPath();
        if (Array.isArray(ended) && ended.length) finalPath = ended.map(toWorld);
      } catch { /* ignore */ }
      routeMode = false;
    }
    if (!finalPath.length) {
      const t = targetCity != null ? s.cities[targetCity] : null;
      if (t) {
        const planned = planRoute(app.renderer as any, s, { x: c.x, y: c.y }, { x: t.x, y: t.y }, { toCityId: t.id, fromCityId: c.id });
        finalPath = planned.slice(1);
      }
    }
    const req = { cityId: c.id, officerIds: selectedOfficerIds, troops, gold, rice, path: finalPath, targetCity: targetCity ?? undefined };
    const originX = c.x, originY = c.y;
    const faction = s.playerFaction;
    dispatching = true;
    const { result, fallback } = dispatchArmy(app, req);
    app.store.setState(s);
    if (!result.ok) { dispatching = false; app.store.toast(result.message, 'bad', 3600); return; }
    routeMode = false;
    selectedOfficerIds = [];
    const army = (result as any).army as { id?: string; x?: number; y?: number } | undefined;
    path = [];
    dispatching = false;
    app.store.toast(result.message || '部隊已出陣', 'good', 3600);
    app.store.save('auto');
    // 先回到地圖，再播放行軍演出，讓玩家看到部隊自出發城推進
    app.nav.returnTo = 'main';
    app.go('main');
    if (!fallback) {
      const pts = [{ x: originX, y: originY }, ...finalPath];
      if (army && typeof army.x === 'number' && typeof army.y === 'number') pts.push({ x: army.x, y: army.y });
      try { await playMarch(app, pts, { faction }); } catch { /* 演出失敗不影響出陣 */ }
    }
    handleGameEvents(app, (result as any).events);
  }

  function textOverflow(a: number, b: number): boolean { return a > b; }

  function leave(): void {
    try { app.renderer.cancelPath(); } catch { /* ignore */ }
    app.nav.returnTo = 'main';
    app.go('main');
  }

  function mergeRendererPath(pts: { x: number; y: number }[]): void {
    const st = state();
    path = pts.map(p => {
      let sx = p.x, sy = p.y;
      try { const s = app.renderer.worldToScreen(p.x, p.y); if (s && isFinite(s.x)) { sx = s.x; sy = s.y; } } catch { /* ignore */ }
      return { x: p.x, y: p.y, sx, sy };
    });
    drawPath();
    updateRouteInfo();
  }

  const canvasEl = document.getElementById('world-canvas') as HTMLCanvasElement | null;
  const onPathPoint = (ev: Event) => {
    if (!active) return;
    const pt = (ev as CustomEvent).detail?.point;
    if (!pt) return;
    let sx = pt.x, sy = pt.y;
    try { const s = app.renderer.worldToScreen(pt.x, pt.y); if (s && isFinite(s.x)) { sx = s.x; sy = s.y; } } catch { /* ignore */ }
    path.push({ x: pt.x, y: pt.y, sx, sy });
    drawPath();
    updateRouteInfo();
  };
  const onPathEnd = (ev: Event) => {
    if (!active) return;
    const pts = (ev as CustomEvent).detail?.points;
    if (Array.isArray(pts) && pts.length) mergeRendererPath(pts);
    routeMode = false;
  };
  const onPathCancel = () => { path = []; routeMode = false; drawPath(); updateRouteInfo(); };
  if (canvasEl) {
    canvasEl.addEventListener('rotk:pathpoint', onPathPoint as EventListener);
    canvasEl.addEventListener('rotk:pathend', onPathEnd as EventListener);
    canvasEl.addEventListener('rotk:pathcancel', onPathCancel);
  }

  window.addEventListener('keydown', (ev) => {
    if (!active || app.modal.depth > 0) return;
    if (ev.key === 'Escape') {
      if (routeMode) { routeMode = false; render(); }
      else leave();
    }
  });

  return {
    el,
    show() {
      init();
      active = true;
      render();
      el.classList.add('route-ready');
      if (!rendererMode) window.addEventListener('click', onCanvasClick);
    },
    hide() {
      active = false;
      routeMode = false;
      window.removeEventListener('click', onCanvasClick);
      try { app.renderer.cancelPath(); } catch { /* ignore */ }
    },
    refresh() { if (active && !routeMode) render(); },
  };
}