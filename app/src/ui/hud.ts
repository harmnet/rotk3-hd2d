// ===== 主界面 HUD：頂欄、命令列、城池面板、系統列、地圖圖釘 =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, fmtWan, monthLabel, portraitHtml, flagHtml, factionColor, factionAccent, bar, clamp, statLine, bgStyle } from './core';
import { playerCities, factionCities, cityOfficers, cityOfficersAway, availableOfficers, rulerOf, officerData, logToneLabel, getState, cityBackgroundKey } from './state';
import { MapLayer } from './mapLayer';
import { playMarch } from './marchFx';
import { finishDomesticPhase, finishMarchPhase, availableArmies, mockBattle, mockDuel, engineReady, debtOf, gameOverInfo, handleGameEvents, battleApi, monthCategoryOf } from './engineBridge';
import { openOfficerRoster, openCityRoster, openFactionPanel, openLogPanel, openSaveLoadPanel, openSettingsPanel, openHelpPanel, openAboutPanel, openSystemMenu } from './system';
import { openCommandFlow, openCategoryChooser } from './command';
import { openArmyOrderPanel, armyPickTarget, handleArmyPick, cancelArmyPick } from './armyOrders';

const CATEGORY_NAMES: Record<string, string> = { domestic: '內政', diplomacy: '外交', military: '軍事' };

export function createMainScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen main-screen';
  el.innerHTML = `
    <div class="map-backdrop"></div>
    <div class="hud-top" id="hud-top"></div>
    <div class="hud-left" id="hud-left"></div>
    <div class="hud-prompt" id="hud-prompt"></div>
    <aside class="city-panel" id="city-panel"></aside>
    <button class="cp-expand" data-act="expandCityPanel" type="button" aria-label="展開城池面板"><span>城</span><i>池</i><em>◂</em></button>
    <button class="city-drawer-toggle" data-act="toggleDrawer" type="button"><span>城</span><i>池</i></button>
    <div class="hud-bottom" id="hud-bottom"></div>
    <div class="hud-corner tl"></div><div class="hud-corner tr"></div><div class="hud-corner bl"></div><div class="hud-corner br"></div>
  `;
  const topEl = el.querySelector('#hud-top') as HTMLElement;
  const leftEl = el.querySelector('#hud-left') as HTMLElement;
  const promptEl = el.querySelector('#hud-prompt') as HTMLElement;
  const panelEl = el.querySelector('#city-panel') as HTMLElement;
  const bottomEl = el.querySelector('#hud-bottom') as HTMLElement;
  const expandEl = el.querySelector('.cp-expand') as HTMLElement;
  const CP_KEY = 'rotk3hd2d.cityPanelCollapsed';
  let cityPanelCollapsed = false;
  try { cityPanelCollapsed = localStorage.getItem(CP_KEY) === '1'; } catch { /* ignore */ }
  function applyCityPanelState(): void {
    panelEl.classList.toggle('collapsed', cityPanelCollapsed);
    expandEl.classList.toggle('show', cityPanelCollapsed);
  }
  const state = () => getState(app);
  let mapLayer: MapLayer | null = null;
  let ended = false;

  // 渲染器互動事件（canvas 自訂事件）
  const canvasEl = document.getElementById('world-canvas') as HTMLCanvasElement | null;
  const onCityClick = (ev: Event) => {
    const id = (ev as CustomEvent).detail?.cityId;
    if (id == null) return;
    if (armyPickTarget() && handleArmyPick(app, Number(id))) return;
    selectCity(Number(id));
  };
  const onArmyClick = (ev: Event) => {
    const armyId = (ev as CustomEvent).detail?.armyId;
    if (!armyId) return;
    try { app.renderer.setSelectedArmy(armyId); } catch { /* ignore */ }
    app.store.toast('已選中部隊：金色虛線為其行軍路線', 'info', 2400);
    openArmyOrderPanel(app, String(armyId));
  };
  const onCityDbl = (ev: Event) => {
    const id = (ev as CustomEvent).detail?.cityId;
    if (id != null) openCity(Number(id));
  };
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && armyPickTarget()) {
      ev.preventDefault();
      ev.stopPropagation();
      cancelArmyPick();
      app.store.toast('已取消變更目的地', 'info');
    }
  }, true);

  if (canvasEl) {
    canvasEl.addEventListener('rotk:cityclick', onCityClick as EventListener);
    canvasEl.addEventListener('rotk:citydblclick', onCityDbl as EventListener);
    canvasEl.addEventListener('rotk:armyclick', onArmyClick as EventListener);
  }

  // 地圖疊加層
  setTimeout(() => {
    if (!state()) return;
    mapLayer = new MapLayer(app, selectCity, openCity);
    mapLayer.refresh();
  }, 0);

  function selectCity(id: number): void {
    const s = state();
    if (!s) return;
    if (cityPanelCollapsed) { cityPanelCollapsed = false; try { localStorage.setItem(CP_KEY, '0'); } catch { /* ignore */ } applyCityPanelState(); }
    try { app.renderer.setSelectedArmy(null); } catch { /* ignore */ }
    if (s.selectedCity === id) return;
    s.selectedCity = id;
    app.store.setState(s);
  }

  function openCity(id: number): void {
    const s = state();
    if (!s) return;
    s.selectedCity = id;
    app.store.setState(s);
    app.nav.returnTo = 'main';
    app.go('city', { cityId: id, returnTo: 'main' });
  }

  function currentCity() {
    const s = state();
    return s && s.selectedCity != null ? s.cities[s.selectedCity] : null;
  }

  function updateTop(): void {
    const s = state();
    if (!s) { topEl.innerHTML = ''; return; }
    const f = s.factions[s.playerFaction];
    const cities = factionCities(s, s.playerFaction);
    const gold = cities.reduce((a, c) => a + c.gold, 0);
    const rice = cities.reduce((a, c) => a + c.rice, 0);
    const troops = cities.reduce((a, c) => a + c.troops, 0);
    const total = Object.keys(s.cities).length || 40;
    const p = clamp(cities.length / total * 100, 0, 100);
    const ruler = rulerOf(s, s.playerFaction);
    topEl.innerHTML = `
      <div class="ht-left">
        <div class="ht-date"><b class="serif">${s.year}</b><span>年</span><b class="ht-month serif">${monthLabel(s.month)}</b></div>
        <div class="ht-vsep"></div>
        <div class="ht-faction" style="--fc:${f?.color || '#d8b36a'};--fa:${f?.accent || '#f0d79a'}">
          ${flagHtml(app, s.playerFaction, 'ht-flag')}
          <div class="ht-faction-txt"><b class="serif">${esc(s.playerFaction)}軍</b><small>君主 ${esc(ruler?.name || '—')}</small></div>
        </div>
      </div>
      <div class="ht-res">
        <div class="ht-res-item"><i>金</i><b>${fmtWan(gold)}</b></div>
        <div class="ht-res-item"><i>米</i><b>${fmtWan(rice)}</b></div>
        <div class="ht-res-item"><i>兵</i><b>${fmtWan(troops)}</b></div>
        <div class="ht-res-item"><i>城</i><b>${cities.length}<em>/${total}</em></b></div>
      </div>
      <div class="ht-right">
        <div class="ht-unify">
          <span class="hu-label">統一進度</span>
          <div class="hu-bar"><i style="width:${p}%"></i></div>
          <b class="serif">${Math.round(p)}%</b>
        </div>
        <span class="ht-phase-chip ${s.phase === 'domestic' ? 'domestic' : 'march'}"><i></i>${s.phase === 'domestic' ? '視察情況' : '行軍'}</span>
        <button class="ht-sys" data-act="system" type="button" aria-label="系統選單"><span>☰</span></button>
      </div>
    `;
  }

  function updateLeft(): void {
    const s = state();
    if (!s) { leftEl.innerHTML = ''; return; }
    const own = playerCities(app);
    const available = own.reduce((sum, c) => sum + availableOfficers(s, c.id).length, 0);
    const totalOfficers = own.reduce((sum, c) => sum + cityOfficers(s, c.id).length, 0);
    if (s.phase === 'domestic') {
      const lockedCat = monthCategoryOf(app);
      const cats = [
        { id: 'domestic', icon: '政', name: '內政', sub: '開發 · 福利 · 稅率' },
        { id: 'diplomacy', icon: '交', name: '外交', sub: '同盟 · 計策 · 借款' },
        { id: 'military', icon: '武', name: '軍事', sub: '徵兵 · 訓練 · 人材' },
      ];
      leftEl.innerHTML = `
        <div class="hl-head"><span class="serif">基本命令</span><em>每月擇一類</em></div>
        <div class="hl-cats">
          ${cats.map(c => `<button class="cmd-cat ${lockedCat ? (lockedCat === c.id ? 'active' : 'locked') : ''}" data-act="category" data-cat="${c.id}" type="button">
            <span class="cc-seal serif">${c.icon}</span>
            <span class="cc-body"><b class="serif">${c.name}</b><small>${c.sub}</small></span>
            <span class="cc-arrow">›</span>
          </button>`).join('')}
        </div>
        ${lockedCat ? `<div class="hl-lock">本月已定「${CATEGORY_NAMES[lockedCat] || lockedCat}」</div>` : ''}
        <button class="cmd-end" data-act="endPhase" type="button"><b class="serif">結束視察</b><span>進入行軍面</span><i>→</i></button>
        <div class="hl-caption"><span>可派武將</span><b>${available}</b><em>/ ${totalOfficers}</em></div>
      `;
    } else {
      leftEl.innerHTML = `
        <div class="hl-head"><span class="serif">行軍命令</span><em>偶數月</em></div>
        <div class="hl-cats">
          <button class="cmd-cat march" data-act="goArmy" type="button">
            <span class="cc-seal serif">陣</span>
            <span class="cc-body"><b class="serif">出陣</b><small>編成部隊 · 指定路線</small></span>
            <span class="cc-arrow">›</span>
          </button>
          <button class="cmd-cat march" data-act="armyList" type="button">
            <span class="cc-seal serif">軍</span>
            <span class="cc-body"><b class="serif">部隊</b><small>已出陣部隊一覽</small></span>
            <span class="cc-arrow">›</span>
          </button>
        </div>
        <button class="cmd-end" data-act="endPhase" type="button"><b class="serif">結束行軍</b><span>月末結算</span><i>→</i></button>
        <div class="hl-caption"><span>剩餘出陣</span><b>${availableArmies(app)}</b><em>/ 4 次</em></div>
      `;
    }
  }

  function updatePrompt(): void {
    const s = state();
    if (!s) { promptEl.innerHTML = ''; return; }
    const ruler = rulerOf(s, s.playerFaction);
    const city = currentCity();
    const line = s.phase === 'domestic'
      ? (city ? `${esc(city.name)}已選。本月要下何命令？` : '主公，本月要下何命令？')
      : '主公，要派誰出陣？';
    promptEl.innerHTML = `
      <div class="hp-avatar">${portraitHtml(app, ruler?.name || s.playerFaction, 40)}</div>
      <div class="hp-bubble">
        <div class="hp-name serif">${esc(ruler?.name || s.playerFaction)}<span>軍師進言</span></div>
        <p class="serif">${line}</p>
      </div>
    `;
  }

  function updatePanel(): void {
    const s = state();
    if (!s) { panelEl.innerHTML = ''; return; }
    const city = currentCity();
    if (!city) {
      panelEl.innerHTML = `
        <div class="cp-empty">
          <div class="cp-empty-mark serif">城</div>
          <h3 class="serif">未選擇城池</h3>
          <p>點擊地圖上的城池。</p>
          <button class="btn small" data-act="cityRoster" type="button">城池一覽</button>
        </div>`;
      return;
    }
    const isOwn = city.faction === s.playerFaction;
    const gov = city.governor != null ? s.officers[city.governor] : null;
    const officers = cityOfficers(s, city.id);
    const away = cityOfficersAway(s, city.id);
    const spent = officers.filter(o => s.spentOfficers.includes(o.id)).length;
    const accent = factionColor(app, city.faction);
    const banner = bgStyle(app, cityBackgroundKey(city.region));
    panelEl.innerHTML = `
      <button class="cp-close" data-act="toggleDrawer" type="button" aria-label="關閉">✕</button>
      <button class="cp-collapse" data-act="collapseCityPanel" type="button" aria-label="收合城池面板">›</button>
      <div class="cp-banner ${banner ? '' : 'cp-banner-fallback'}" ${banner}>
        <div class="cp-banner-shade"></div>
        <div class="cp-banner-txt">
          <span class="cp-crumb serif">${String(city.id).padStart(2, '0')} · ${esc(city.region)}</span>
          <h2 class="serif">${esc(city.name)}</h2>
          <em style="--fc:${accent}">${esc(city.faction || '空城')}${city.faction ? '軍' : ''} · 太守 ${esc(gov?.name || '—')}</em>
        </div>
      </div>
      <div class="cp-res">
        <div class="cp-res-item"><span>金</span><b class="serif">${fmtWan(city.gold)}</b></div>
        <div class="cp-res-item"><span>米</span><b class="serif">${fmtWan(city.rice)}</b></div>
        <div class="cp-res-item"><span>兵</span><b class="serif">${fmtWan(city.troops)}</b></div>
      </div>
      <div class="cp-bars-v2">
        ${bar('統治', city.publicOrder, 100, city.publicOrder < 50 ? 'danger' : 'good')}
        ${bar('士氣', city.morale, 100, 'gold')}
        ${bar('防禦', city.defense, 100, 'azure')}
      </div>
      <div class="cp-officers-h">
        <div class="cph-head"><b class="serif">武將</b><span>在城 ${officers.length}${away.length ? ` · 出陣 ${away.length}` : ''}${isOwn ? ` · 可派 ${Math.max(0, officers.length - spent)}` : ''}</span><button class="mini-btn" data-act="officerRoster" data-scope="city" type="button">全部</button></div>
        <div class="cph-scroll">
          ${officers.length ? officers.map(o => {
            const acted = s.spentOfficers.includes(o.id);
            return `<button class="cph-card ${acted ? 'acted' : ''}" data-act="officer" data-officer="${o.id}" data-city="${city.id}" type="button">
              ${portraitHtml(app, o.name, 52)}
              <b class="serif">${esc(o.name)}</b>
              <small>Lv${o.level}</small>
              <span class="cph-meta"><i>忠 ${o.faction ? o.loyalty : '—'}</i><i>體 ${Math.round(o.stamina)}</i></span>
              ${acted ? '<em class="cph-acted">已行動</em>' : ''}
            </button>`;
          }).join('') : ''}
          ${away.map(o => '<button class="cph-card away" data-act="officer" data-officer="' + o.id + '" data-city="' + city.id + '" type="button">' +
              portraitHtml(app, o.name, 52) +
              '<b class="serif">' + esc(o.name) + '</b><small>Lv' + o.level + '</small>' +
              '<span class="cph-meta"><i>忠 ' + (o.faction ? o.loyalty : '—') + '</i><i>體 ' + Math.round(o.stamina) + '</i></span>' +
              '<em class="cph-acted">出陣中</em></button>').join('')}
          ${officers.length || away.length ? '' : '<div class="cpo-empty">' + (city.faction ? '此城暫無武將駐守' : '空城 · 無守軍') + '</div>'}
        </div>
      </div>
      <footer class="cp-actions">
        <button class="btn small ghost" data-act="cityOpen" type="button">進城</button>
        ${isOwn ? `<button class="btn small primary" data-act="cityCommand" type="button" ${s.phase === 'domestic' ? '' : 'disabled'}>命令</button>` : '<button class="btn small" data-act="intelCity" type="button">情報</button>'}
        ${isOwn ? `<button class="btn small" data-act="cityArmy" type="button" ${s.phase === 'march' ? '' : 'disabled'}>出陣</button>` : ''}
      </footer>
    `;
  }

  function updateBottom(): void {
    bottomEl.innerHTML = `
      <div class="hb-group">
        <button class="hb-button" data-act="openListMenu" type="button"><b class="serif">一覽</b><span>▾</span></button>
      </div>
      <div class="hb-sep"></div>
      <div class="hb-group">
        <button class="hb-button" data-act="log" type="button"><b class="serif">日誌</b><span>軍報</span></button>
        <button class="hb-button" data-act="battle" type="button"><b class="serif">演武</b><span>預覽</span></button>
      </div>
      <div class="hb-sep"></div>
      <div class="hb-group">
        <button class="hb-button" data-act="save" type="button"><b class="serif">存檔</b></button>
        <button class="hb-button" data-act="settings" type="button"><b class="serif">設定</b></button>
        <button class="hb-button" data-act="help" type="button"><b class="serif">說明</b></button>
      </div>
      <div class="hb-hint-v2">Esc 返回 · Enter 確認</div>
    `;
  }

  function openListMenu(): void {
    app.modal.open({
      title: '一 覽', width: 440,
      body: `<div class="list-menu">
        <button data-list="officerRoster" type="button"><b class="serif">武將一覽</b><span>我軍武將 · 等級與五維</span></button>
        <button data-list="cityRoster" type="button"><b class="serif">城池一覽</b><span>天下四十城 · 所屬與兵力</span></button>
        <button data-list="factions" type="button"><b class="serif">勢力一覽</b><span>群雄關係 · 城池與武將數</span></button>
        <button data-list="battle" type="button"><b class="serif">演武場</b><span>戰鬥與一騎討預覽</span></button>
      </div>`,
    });
    app.modal.layer.querySelectorAll<HTMLButtonElement>('[data-list]').forEach(b => b.addEventListener('click', () => {
      const kind = b.dataset.list;
      app.modal.closeAll();
      if (kind === 'officerRoster') openOfficerRoster(app, { scope: 'own', title: '我軍武將一覽' });
      else if (kind === 'cityRoster') openCityRoster(app);
      else if (kind === 'factions') openFactionPanel(app);
      else if (kind === 'battle') openBattleMenu();
    }));
  }

  function refreshAll(): void {
    updateTop();
    updateLeft();
    updatePrompt();
    updatePanel();
    updateBottom();
    mapLayer?.refresh();
    checkEnding();
  }

  function checkEnding(): void {
    const s = state();
    if (!s || ended) return;
    const info = gameOverInfo(app);
    if (info.over) {
      ended = true;
      app.go('ending', { ending: info.kind, score: info.tier, returnTo: 'title' });
    }
  }

  function endPhase(): void {
    const s = state();
    if (!s) return;
    const isDomestic = s.phase === 'domestic';
    app.modal.open({
      title: isDomestic ? '結束視察' : '結束行軍',
      width: 480,
      body: `<div class="confirm-body"><div class="confirm-icon">◆</div><p class="serif confirm-text">${isDomestic ? '結束本月視察部署，進入行軍面？' : '結束行軍面，進行月末結算？'}</p></div>`,
      actions: [
        { label: '再想想', cls: 'ghost' },
        { label: '確定', primary: true, onClick: () => {
          const before = (s.armies || [])
            .filter(a => a.faction === s.playerFaction && a.state !== 'destroyed')
            .map(a => ({ id: a.id, x: a.x, y: a.y }));
          const events = isDomestic ? finishDomesticPhase(app) : finishMarchPhase(app);
          app.store.setState(s);
          const moved = (s.armies || [])
            .filter(a => a.faction === s.playerFaction && a.state !== 'destroyed')
            .map(a => { const b = before.find(x => x.id === a.id); return b && (Math.abs(a.x - b.x) > 0.5 || Math.abs(a.y - b.y) > 0.5) ? { a, b } : null; })
            .filter(Boolean) as { a: { id: string; x: number; y: number; path?: { x: number; y: number }[] }; b: { id: string; x: number; y: number } }[];
          const nav = handleGameEvents(app, events);
          app.store.toast(isDomestic ? '進入行軍面，請派兵出陣' : '月末結算完成，迎來新的一月', 'good');
          app.store.save('auto');
          if (nav.navigated) return;
          // 月末行軍演出：已出陣部隊推進
          refreshAll();
          if (moved.length) {
            let chained = Promise.resolve();
            for (const m of moved) {
              chained = chained.then(() => playMarch(app, [{ x: m.b.x, y: m.b.y }, { x: m.a.x, y: m.a.y }], { faction: s.playerFaction, duration: 1200 }).catch(() => undefined)) as Promise<unknown>;
            }
            void chained;
          }
        } },
      ],
    });
  }

  function openBattleMenu(): void {
    app.modal.open({
      title: '演 武 場', subtitle: '以目前武將與城池資料排演戰鬥（預覽）', width: 620,
      body: `<div class="demo-grid">
        <button class="demo-card" data-demo="field" type="button"><b class="serif">野 戰</b><span>部隊戰 · 五陣形 · 計略</span></button>
        <button class="demo-card" data-demo="siege" type="button"><b class="serif">攻 城 戰</b><span>攻城 · 日數 · 城防</span></button>
        <button class="demo-card" data-demo="duel" type="button"><b class="serif">一 騎 討</b><span>上中下段 · 自動/手動</span></button>
      </div>
      <p class="demo-tip">演武不影響正式進度，用於檢視戰鬥界面與演出。</p>`,
    });
    app.modal.layer.querySelectorAll<HTMLButtonElement>('[data-demo]').forEach(b => b.addEventListener('click', () => {
      const kind = b.dataset.demo;
      app.modal.closeAll();
      if (kind === 'duel') {
        app.nav.duel = mockDuel(app);
        app.go('duel', { returnTo: 'main', duel: app.nav.duel });
      } else {
        const s = state();
        const own = playerCities(app)[0];
        const target = s ? Object.values(s.cities).find(c => c.faction && c.faction !== s.playerFaction) : null;
        const battle = mockBattle(app, { terrain: kind === 'siege' ? 'city' : 'plain', attackerCity: own?.id, defenderCity: target?.id, siege: kind === 'siege' });
        app.nav.battle = battle;
        app.go('battle', { returnTo: 'main', battle });
      }
    }));
  }

  function openArmyScreen(): void {
    const s = state();
    if (!s) return;
    if (s.phase !== 'march') { app.store.toast('行軍面（偶數月）方可出陣', 'info'); return; }
    const city = currentCity();
    app.nav.returnTo = 'main';
    app.go('army', { cityId: city?.id, returnTo: 'main' });
  }

  function showArmyList(): void {
    const s = state();
    if (!s) return;
    if (!s.armies?.length) { app.store.toast('目前沒有出陣部隊', 'info'); return; }
    app.modal.open({
      title: '出 陣 部 隊', width: 720,
      body: `<div class="army-mini-list">${s.armies.map(a => {
        const names = a.officerIds.map(id => s.officers[id]?.name).filter(Boolean).join('、');
        return `<div class="army-mini"><b class="serif">${esc(names || '部隊')}</b><span>兵 ${fmt(a.troops)} · 金 ${fmt(a.gold)} · 米 ${fmt(a.rice)} · 狀態 ${a.state}</span><span>目標：${a.targetCity ? esc(s.cities[a.targetCity]?.name || '') : '行軍中'}</span></div>`;
      }).join('')}</div>`,
      actions: [{ label: '關閉', primary: true }],
    });
  }

  // 事件委派
  el.addEventListener('click', (ev) => {
    const target = ev.target as HTMLElement;
    const btn = target.closest<HTMLElement>('[data-act]');
    if (!btn) return;
    const act = btn.dataset.act;
    const s = state();
    if (!s) return;
    switch (act) {
      case 'category': {
        if (s.phase !== 'domestic') { app.store.toast('目前為行軍面', 'info'); return; }
        const lockedCat = monthCategoryOf(app);
        if (lockedCat && lockedCat !== btn.dataset.cat) { app.store.toast(`本月已定「${CATEGORY_NAMES[lockedCat] || lockedCat}」，情報除外`, 'bad'); return; }
        const city = currentCity();
        if (!city || city.faction !== s.playerFaction) { app.store.toast('請先選擇本軍城池', 'info'); return; }
        openCommandFlow(app, btn.dataset.cat as 'domestic' | 'diplomacy' | 'military', city.id);
        break;
      }
      case 'endPhase': endPhase(); break;
      case 'goArmy': openArmyScreen(); break;
      case 'armyList': showArmyList(); break;
      case 'toggleDrawer': panelEl.classList.toggle('open'); break;
      case 'collapseCityPanel':
        cityPanelCollapsed = true;
        try { localStorage.setItem(CP_KEY, '1'); } catch { /* ignore */ }
        applyCityPanelState();
        break;
      case 'expandCityPanel':
        cityPanelCollapsed = false;
        try { localStorage.setItem(CP_KEY, '0'); } catch { /* ignore */ }
        applyCityPanelState();
        break;
      case 'cityOpen': if (s.selectedCity != null) openCity(s.selectedCity); break;
      case 'cityCommand': {
        const city = currentCity();
        if (!city) return;
        if (city.faction !== s.playerFaction) { app.store.toast('只能對本軍城池下令', 'bad'); return; }
        openCategoryChooser(app, city.id);
        break;
      }
      case 'cityArmy': openArmyScreen(); break;
      case 'officer': {
        const ids = btn.dataset.city ? cityOfficers(s, Number(btn.dataset.city)).map(o => o.id) : [];
        const oid = Number(btn.dataset.officer);
        app.nav.officerIds = ids.length ? ids : [oid];
        app.nav.officerIndex = Math.max(0, app.nav.officerIds.indexOf(oid));
        app.nav.officerTitle = s.cities[Number(btn.dataset.city)]?.name + ' · 武將';
        app.nav.returnTo = 'main';
        app.go('officer');
        break;
      }
      case 'officerRoster': openOfficerRoster(app, { scope: (btn.dataset.scope as any) || 'own', cityId: s.selectedCity ?? undefined, title: btn.dataset.scope === 'city' ? (currentCity()?.name + ' 武將') : '我軍武將一覽' }); break;
      case 'cityRoster': openCityRoster(app); break;
      case 'factions': openFactionPanel(app); break;
      case 'log': openLogPanel(app); break;
      case 'save': openSaveLoadPanel(app, { mode: 'save' }); break;
      case 'settings': openSettingsPanel(app); break;
      case 'help': openHelpPanel(app); break;
      case 'system': openSystemMenu(app); break;
      case 'battle': openBattleMenu(); break;
      case 'openListMenu': openListMenu(); break;
      case 'intelCity': {
        const city = currentCity();
        if (!city) return;
        app.store.toast(`${city.name}：兵 ${fmt(city.troops)}・防禦 ${city.defense}%・太守 ${city.governor != null ? s.officers[city.governor]?.name : '—'}`, 'info', 3600);
        break;
      }
    }
  });

  return {
    el,
    show() {
      if (!state()) { app.go('title'); return; }
      if (mapLayer) mapLayer.setVisible(true);
      refreshAll();
      setTimeout(() => mapLayer?.setActive(true), 30);
    },
    hide() {
      app.modal.closeAll();
      mapLayer?.setActive(false);
      panelEl.classList.remove('open');
    },
    refresh() {
      if (!el.classList.contains('is-active')) return;
      refreshAll();
    },
  };
}