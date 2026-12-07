// ===== 城池詳情：頭圖 + 分頁（概況／武將／軍報） =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, fmtWan, portraitHtml, flagHtml, factionColor, bar, clamp, bgStyle, monthLabel } from './core';
import { getState, cityOfficers, officerData, cityBackgroundKey, rulerOf } from './state';
import { openCategoryChooser } from './command';

export function createCityScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen city-screen city-v2-screen';
  let cityId: number | null = null;
  let tab: 'overview' | 'officers' | 'log' = 'overview';

  function office(o: any): string {
    const lvl = Math.max(1, Math.min(5, Math.round((o.civilRank || 100) / 100) + 1));
    if ((o.militaryRank || 0) > (o.civilRank || 0)) return ['', '大將軍', '車騎將軍', '驃騎將軍', '偏將軍', '武官'][lvl];
    return ['', '丞相', '尚書令', '司徒', '侍中', '文官'][lvl];
  }

  function render(): void {
    const s = getState(app);
    const id = app.nav.cityId ?? s?.selectedCity ?? null;
    const city = s && id != null ? s.cities[id] : null;
    if (!s || !city) { el.innerHTML = '<div class="city-empty-msg serif">城池資料不存在。</div>'; return; }
    cityId = city.id;
    const isOwn = city.faction === s.playerFaction;
    const gov = city.governor != null ? s.officers[city.governor] : null;
    const strategistId = s.flags['strategist_' + city.id] as number | undefined;
    const strategist = strategistId != null ? s.officers[strategistId] : null;
    const officers = cityOfficers(s, city.id);
    const spent = officers.filter(o => s.spentOfficers.includes(o.id)).length;
    const accent = factionColor(app, city.faction);
    const banner = bgStyle(app, cityBackgroundKey(city.region));

    el.innerHTML = `
      <div class="city-v2-bg"></div>
      <div class="city-hero ${banner ? '' : 'hero-fallback'}" ${banner}>
        <div class="city-hero-shade"></div>
        <div class="city-hero-top">
          <button class="hero-back" data-act="back" type="button">← 返回</button>
          <span class="hero-date serif">${s.year}年 ${monthLabel(s.month)} · ${s.phase === 'domestic' ? '視察情況' : '行軍'}</span>
        </div>
        <div class="city-hero-title">
          <span class="cht-no serif">${String(city.id).padStart(2, '0')}</span>
          <div>
            <h1 class="serif">${esc(city.name)}</h1>
            <p><span style="color:${accent}">${esc(city.faction || '空城')}${city.faction ? '軍' : ''}</span><i></i>${esc(city.region)}<i></i>太守 ${esc(gov?.name || '—')}</p>
          </div>
        </div>
        <div class="city-hero-actions">
          ${isOwn ? `<button class="btn small primary" data-act="command" type="button" ${s.phase === 'domestic' ? '' : 'disabled'}>下命令</button>` : `<button class="btn small" data-act="intel" type="button">情報</button>`}
          ${isOwn && s.phase === 'march' ? '<button class="btn small" data-act="army" type="button">出陣</button>' : ''}
        </div>
      </div>

      <nav class="city-tabs">
        <button class="city-tab ${tab === 'overview' ? 'active' : ''}" data-tab="overview" type="button">概況</button>
        <button class="city-tab ${tab === 'officers' ? 'active' : ''}" data-tab="officers" type="button">武將 <em>${officers.length}</em></button>
        <button class="city-tab ${tab === 'log' ? 'active' : ''}" data-tab="log" type="button">軍報</button>
        <span class="city-tabs-line"></span>
      </nav>

      <div class="city-v2-body">
        ${tab === 'overview' ? renderOverview(s, city, gov, strategist, officers, spent) : tab === 'officers' ? renderOfficers(s, city, officers) : renderLog(s)}
      </div>

      <footer class="city-v2-foot">
        <button class="btn ghost" data-act="back" type="button">返回地圖</button>
        <span class="cv-foot-info serif">${esc(city.region)} · 兵 ${fmt(city.troops)} · 防禦 ${city.defense}%</span>
        <button class="btn" data-act="roster" type="button">武將名冊</button>
      </footer>
    `;
    bind();
  }


  function cityNote(city: any): string {
    const lines: string[] = [];
    if (city.publicOrder >= 70) lines.push('民心安定，市井繁榮。');
    else if (city.publicOrder >= 50) lines.push('民心尚可，宜勤加撫恤。');
    else lines.push('民怨漸生，當速施仁政。');
    if (city.troops >= 8000) lines.push('兵甲充足，可堪一戰。');
    else if (city.troops >= 3000) lines.push('兵力尚可，宜增防務。');
    else lines.push('城防空虛，需速徵兵。');
    if (city.gold >= 6000 && city.rice >= 2000) lines.push('府庫充盈，糧草無虞。');
    else if (city.gold < 1500 || city.rice < 600) lines.push('府庫見底，恐有斷炊之憂。');
    else lines.push('錢糧尚足，宜積蓄以備戰。');
    return lines.join('　');
  }

  function renderOverview(s: any, city: any, gov: any, strategist: any, officers: any[], spent: number): string {
    return `
      <div class="cv2-overview">
        <section class="cv2-card cv2-numbers">
          <div class="cv2-card-head"><h3 class="serif">府庫</h3><span>金米與人口</span></div>
          <div class="cv2-num-grid">
            <div><span>金</span><b class="serif">${fmt(city.gold)}</b></div>
            <div><span>米</span><b class="serif">${fmt(city.rice)}</b></div>
            <div><span>民</span><b class="serif">${fmtWan(city.population)}</b></div>
            <div><span>產業值</span><b class="serif">${fmt(city.production)}</b></div>
            <div><span>兵力</span><b class="serif">${fmt(city.troops)}</b></div>
            <div><span>武器</span><b class="serif">${fmt(city.weapons)}</b></div>
          </div>
        </section>
        <section class="cv2-card cv2-govern">
          <div class="cv2-card-head"><h3 class="serif">治理</h3><span>民心與城防</span></div>
          <div class="cv2-bars">
            ${bar('統治度', city.publicOrder, 100, city.publicOrder < 50 ? 'danger' : 'good')}
            ${bar('士氣', city.morale, 100, 'gold')}
            ${bar('防禦率', city.defense, 100, 'azure')}
          </div>
          <div class="cv2-people">
            <div><span>太守</span><b class="serif">${esc(gov?.name || '—')}</b></div>
            <div><span>軍師</span><b class="serif">${esc(strategist?.name || '—')}</b></div>
            <div><span>稅率</span><b class="serif">${city.taxRate}%</b></div>
            <div><span>本月行動</span><b class="serif">${spent} / ${officers.length}</b></div>
          </div>
        </section>
        <section class="cv2-card cv2-note-card">
          <div class="cv2-card-head"><h3 class="serif">軍師評語</h3><span>依城中情勢</span></div>
          <p class="serif">${esc(cityNote(city))}</p>
        </section>
      </div>`;
  }

  function renderOfficers(s: any, city: any, officers: any[]): string {
    return `<div class="cv2-officers">
      ${officers.length ? officers.map(o => `
        <button class="cv2-officer" data-officer="${o.id}" type="button">
          ${portraitHtml(app, o.name, 64)}
          <div class="cv2-o-main"><b class="serif">${esc(o.name)}</b><small>${esc(officerData(app, o.id)?.kana || '')} · Lv${o.level} · ${esc(office(o))}</small>
            <div class="cv2-o-abilities">
              <span>武 <b>${o.stats.might}</b></span><span>知 <b>${o.stats.intellect}</b></span><span>徳 <b>${o.stats.virtue}</b></span><span>忠 <b>${o.faction ? o.loyalty : '—'}</b></span>
            </div>
          </div>
          <div class="cv2-o-army"><span>兵 ${fmt(o.troops)}</span><span>士氣 ${fmt(o.morale)}</span><span>體力 ${Math.round(o.stamina)}/${o.maxStamina}</span></div>
        </button>`).join('') : '<p class="empty-tip">此城暫無武將駐守。</p>'}
    </div>`;
  }

  function renderLog(s: any): string {
    return `<div class="cv2-log">
      ${s.log.slice(0, 30).map((l: any) => `<div class="cv2-log-row tone-${l.tone || 'info'}"><span class="serif">${l.year}/${l.month}</span><p>${esc(l.text)}</p></div>`).join('') || '<p class="empty-tip">暫無軍報。</p>'}
    </div>`;
  }

  function bind(): void {
    el.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab as typeof tab; render(); }));
    el.querySelectorAll<HTMLElement>('[data-act]').forEach(b => b.addEventListener('click', () => act((b as HTMLElement).dataset.act!)));
    el.querySelectorAll<HTMLButtonElement>('[data-officer]').forEach(b => b.addEventListener('click', () => {
      const s = getState(app);
      if (!s || cityId == null) return;
      const ids = cityOfficers(s, cityId).map(o => o.id);
      const oid = Number(b.dataset.officer);
      app.nav.officerIds = ids;
      app.nav.officerIndex = Math.max(0, ids.indexOf(oid));
      app.nav.officerTitle = s.cities[cityId]?.name + ' · 武將';
      app.nav.returnTo = 'city';
      app.go('officer', { officerIds: ids, officerIndex: app.nav.officerIndex, returnTo: 'city' });
    }));
  }

  function act(a: string): void {
    const s = getState(app);
    const city = s && cityId != null ? s.cities[cityId] : null;
    if (!s || !city) return;
    switch (a) {
      case 'back': {
        if (app.store.screen === 'city' && tabsFromHome) { app.nav.returnTo = app.nav.returnTo || 'main'; }
        const to = app.nav.returnTo || 'main';
        app.nav.returnTo = undefined;
        app.go(to, { cityId: city.id });
        break;
      }
      case 'roster': {
        app.nav.officerIds = cityOfficers(s, city.id).map(o => o.id);
        app.nav.officerIndex = 0;
        app.nav.officerTitle = city.name + ' · 武將';
        app.nav.returnTo = 'city';
        app.go('officer', { officerIds: app.nav.officerIds, officerIndex: 0, returnTo: 'city' });
        break;
      }
      case 'command': {
        if (s.phase !== 'domestic') { app.store.toast('行軍面無法下內政命令', 'info'); return; }
        openCategoryChooser(app, city.id);
        break;
      }
      case 'army': app.nav.returnTo = 'main'; app.go('army', { cityId: city.id, returnTo: 'main' }); break;
      case 'intel': app.store.toast(`${city.name}：兵 ${fmt(city.troops)} · 防禦 ${city.defense}% · 太守 ${city.governor != null ? s.officers[city.governor]?.name : '—'}`, 'info', 3200); break;
    }
  }

  let tabsFromHome = false;

  window.addEventListener('keydown', (ev) => {
    if (!el.classList.contains('is-active') || app.modal.depth > 0) return;
    if (ev.key === 'Escape') { ev.preventDefault(); act('back'); }
  });

  return {
    el,
    show() { tab = 'overview'; render(); },
    hide() { el.classList.remove('is-active'); },
    refresh() { if (el.classList.contains('is-active')) render(); },
  };
}
