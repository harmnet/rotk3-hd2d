// ===== 武將詳情畫面（可翻頁） =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, portraitHtml, flagHtml, factionColor, clamp, monthLabel, OFFICE_CIVIL, OFFICE_MILITARY } from './core';
import { getState, officerData, derivedCommand, derivedMobility, officerBattleAttack, rulerOf, cityOf, WEAPONS } from './state';

function office(o: any): string {
  const lvl = Math.max(1, Math.min(5, Math.round((o.civilRank || 100) / 100) + 1));
  if ((o.militaryRank || 0) > (o.civilRank || 0)) return OFFICE_MILITARY[lvl];
  return OFFICE_CIVIL[lvl];
}

export function createOfficerScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen officer-screen officer-v2-screen';
  let ids: number[] = [];
  let index = 0;

  function current(): { s: any; o: any; id: number } | null {
    const s = getState(app);
    if (!s) return null;
    if (!ids.length) {
      ids = Object.values(s.officers).filter((o: any) => o.status !== 'dead').map((o: any) => o.id);
      const want = app.nav.officerIndex ?? 0;
      if (app.nav.officerIds?.length) { ids = app.nav.officerIds; }
      index = clamp(want, 0, ids.length - 1);
    }
    const id = ids[index];
    const o = s.officers[id];
    if (!o) return null;
    return { s, o, id };
  }

  function render(): void {
    const cur = current();
    if (!cur) { el.innerHTML = '<div class="city-empty-msg">武將資料不存在。</div>'; return; }
    const { s, o, id } = cur;
    const od = officerData(app, id);
    const city = o.city != null ? s.cities[o.city] : null;
    const faction = o.faction ? s.factions[o.faction] : null;
    const ruler = o.faction ? rulerOf(s, o.faction) : null;
    const color = factionColor(app, o.faction);
    const isLord = faction?.rulerId === o.id || (ruler?.id === o.id);
    const stamina = clamp(o.stamina / Math.max(1, o.maxStamina) * 100, 0, 100);
    const scenarioInfo = od?.scenarios?.[String(s.scenarioId) as '1' | '2' | '3'];
    const title = app.nav.officerTitle || '武將名冊';
    el.innerHTML = `
      <div class="officer-bg" style="--oc:${color}"></div>
      <div class="officer-vignette"></div>
      <header class="of-top">
        <button class="top-back" data-act="back" type="button">← 返回</button>
        <div class="of-breadcrumb serif">${esc(title)} <i>·</i> 第 ${index + 1} / ${ids.length} 人</div>
        <div class="of-date serif">${s.year}年 ${monthLabel(s.month)}</div>
      </header>

      <div class="of-panel">
        <aside class="of-left">
          <div class="of-portrait-wrap">
            <div class="of-portrait-ring"></div>
            ${portraitHtml(app, o.name, 236, 'of-portrait pt-xl')}
            <span class="of-level serif">Lv <b>${o.level}</b></span>
            <span class="of-seal serif" style="--fc:${color}">${esc((o.name || '？').slice(0, 1))}</span>
          </div>
          <div class="of-identity">
            <h1 class="serif">${esc(o.name)}</h1>
            <span class="of-kana">${esc(od?.kana || '')}</span>
            <div class="of-affil">
              ${flagHtml(app, o.faction)}<em style="color:${color}">${esc(o.faction ? o.faction + '軍' : '在野')}</em>
              ${city ? `<i>·</i><span>${esc(city.name)}</span>` : ''}
            </div>
          </div>
          <div class="of-ranks">
            <div class="of-rank"><span>官位</span><b class="serif">${esc(isLord ? '君主' : office(o))}</b></div>
            <div class="of-rank"><span>等級</span><b class="serif">${o.level}</b></div>
            <div class="of-rank"><span>文官級</span><b class="serif">${fmt(o.civilRank)}</b></div>
            <div class="of-rank"><span>武官級</span><b class="serif">${fmt(o.militaryRank)}</b></div>
          </div>
          <div class="of-equipped">
            <span>武器</span><b class="serif">${esc(o.weapon)}</b>
            <span>狀態</span><b class="serif ${o.status === 'spent' ? 'warn' : ''}">${({ active: '待命', spent: '已行動', dead: '陣亡', captured: '俘虜', wounded: '負傷' } as any)[o.status] || '待命'}</b>
          </div>
        </aside>

        <div class="of-right">
          <div class="of-section-head"><h3 class="serif">五 維</h3><span>能力值</span><div class="of-sec-line"></div></div>
          <div class="of-abilities">
            <div class="of-ability of-stamina">
              <div class="oa-head"><span>體力</span><b class="serif">${Math.round(o.stamina)} <em>/ ${o.maxStamina}</em></b></div>
              <div class="oa-track"><i style="width:${stamina}%" class="${stamina < 40 ? 'danger' : ''}"></i></div>
            </div>
            ${abilityRow('武力', o.stats.might, 120, 'crimson')}
            ${abilityRow('知力', o.stats.intellect, 120, 'azure')}
            ${abilityRow('徳', o.stats.virtue, 120, 'jade')}
            ${isLord ? `<div class="of-ability"><div class="oa-head"><span>忠誠</span><b class="serif">—<em>（君主）</em></b></div></div>` : abilityRow('忠誠', o.loyalty, 100, 'gold')}
          </div>

          <div class="of-section-head"><h3 class="serif">軍 略</h3><span>統率與兵裝</span><div class="of-sec-line"></div></div>
          <div class="of-combat">
            <div class="oc-cell"><span>統率力</span><b class="serif">${derivedCommand(o)}</b></div>
            <div class="oc-cell"><span>機動力</span><b class="serif">${derivedMobility(o)}</b></div>
            <div class="oc-cell"><span>攻擊力</span><b class="serif">${officerBattleAttack(o)}</b></div>
            <div class="oc-cell"><span>兵力</span><b class="serif">${fmt(o.troops)}</b></div>
            <div class="oc-cell"><span>士氣</span><b class="serif">${fmt(o.morale)}</b></div>
            <div class="oc-cell"><span>武器</span><b class="serif small">${esc(o.weapon)}</b></div>
          </div>

          <div class="of-section-head"><h3 class="serif">技 能</h3><span>可學習／已習得</span><div class="of-sec-line"></div></div>
          <div class="of-skills">
            ${(o.skills && o.skills.length) ? o.skills.map((k: string) => `<span class="skill-chip">${esc(k)}</span>`).join('') : '<span class="skill-chip dim">尚未習得</span>'}
            ${o.stats.intellect >= 80 && !o.skills?.includes('火計') ? '<span class="skill-chip dim">火計（可習得）</span>' : ''}
            ${o.stats.might >= 90 ? '<span class="skill-chip">一騎討強化</span>' : ''}
          </div>

          <div class="of-section-head"><h3 class="serif">列 傳</h3><span>本劇本紀錄</span><div class="of-sec-line"></div></div>
          <div class="of-bio serif">
            <p>${esc(od?.kana || o.name)}。${faction ? `效力於${esc(faction.name)}軍${city ? `，現駐${esc(city.name)}` : ''}。` : '目前為在野之身，等待明主。'}</p>
            <p>${scenarioInfo && (scenarioInfo as any).kind === 'lord' ? '本劇本中為一方君主，胸懷天下。' : scenarioInfo && (scenarioInfo as any).kind === 'wild' ? '本劇本中蟄伏於野，可經「人材」探索登用。' : '追隨主君征戰，靜待建功立業之機。'}</p>
            <div class="of-bio-tags">
              <span>登場劇本 ${s.scenarioId}</span>
              <span>文官級 ${fmt(o.civilRank)}</span>
              <span>武官級 ${fmt(o.militaryRank)}</span>
              ${city ? `<span>所在 ${esc(city.name)}</span>` : ''}
            </div>
          </div>
        </div>
      </div>

      <footer class="of-bottom">
        <button class="btn ghost" data-act="prev" type="button" ${index <= 0 ? 'disabled' : ''}>◀ 上一人</button>
        <div class="of-page serif"><b>${index + 1}</b><i>/</i>${ids.length}</div>
        <button class="btn ghost" data-act="next" type="button" ${index >= ids.length - 1 ? 'disabled' : ''}>下一人 ▶</button>
        <span class="of-hint">← → 切換武將 · Esc 返回</span>
      </footer>
    `;
  }

  function abilityRow(label: string, value: number, max: number, tone: string): string {
    const p = clamp(value / max * 100, 0, 100);
    return `<div class="of-ability">
      <div class="oa-head"><span>${label}</span><b class="serif">${value}</b></div>
      <div class="oa-track"><i style="width:${p}%" class="tone-${tone}"></i></div>
    </div>`;
  }

  function back(): void {
    const to = app.nav.returnTo || 'main';
    app.nav.returnTo = undefined;
    app.go(to);
  }

  function step(delta: number): void {
    const next = index + delta;
    if (next < 0 || next >= ids.length) return;
    index = next;
    app.nav.officerIndex = index;
    render();
  }

  el.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!btn) return;
    if (btn.dataset.act === 'back') back();
    else if (btn.dataset.act === 'prev') step(-1);
    else if (btn.dataset.act === 'next') step(1);
  });

  const keyHandler = (ev: KeyboardEvent) => {
    if (!el.classList.contains('is-active') || app.modal.depth > 0) return;
    if (ev.key === 'Escape') { ev.preventDefault(); back(); }
    else if (ev.key === 'ArrowLeft') { ev.preventDefault(); step(-1); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); step(1); }
  };
  window.addEventListener('keydown', keyHandler);

  return {
    el,
    show() {
      ids = app.nav.officerIds?.slice() || [];
      index = app.nav.officerIndex ?? 0;
      render();
      el.focus({ preventScroll: true });
    },
    hide() { el.classList.remove('is-active'); },
    refresh() { if (el.classList.contains('is-active')) render(); },
  };
}
