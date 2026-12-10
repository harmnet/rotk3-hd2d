// ===== 結局畫面：三檔統一 + 勢力滅亡 =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, portraitHtml, flagHtml, bgStyle, monthLabel, fmtWan } from './core';
import { getState, playerFaction, factionCities, factionOfficers, rulerOf } from './state';
import { setTheme, playSfx } from '../audio';

const VICTORY_TIERS: Record<number, { title: string; sub: string; lines: string[] }> = {
  1: {
    title: '太平盛世', sub: '仁德布於四海，萬民歸心',
    lines: ['主公以徳服人，所到之處百姓簞食壺漿。', '天下歸一，四海昇平，後世傳頌您的仁政。', '三國志列傳 · 最高評價'],
  },
  2: {
    title: '霸業初成', sub: '武功赫赫，四海震服',
    lines: ['主公以武力平定亂世，群雄俯首。', '雖已統一天下，仍需以徳治民，方能長久。', '三國志列傳 · 良評價'],
  },
  3: {
    title: '亂世終焉', sub: '天下雖定，瘡痍未復',
    lines: ['征戰經年，天下終於歸於一統。', '城池殘破、民力疲敝，復興之路仍長。', '三國志列傳 · 普通評價'],
  },
};

export function createEndingScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen ending-screen';
  let active = false;

  function render(): void {
    const s = getState(app);
    if (!s) { el.innerHTML = '<div class="battle-empty serif">尚未開始遊戲。</div>'; return; }
    const defeat = app.nav.ending === 'defeat';
    const tier = defeat ? 0 : Math.max(1, Math.min(3, Number((s.flags as any).endingTier ?? 2)));
    const info = VICTORY_TIERS[tier] || VICTORY_TIERS[3];
    const score = Number(app.nav.score ?? (app.store.state ? 0 : 0));
    const cities = Object.values(s.cities).filter(c => c.faction === s.playerFaction);
    const officers = factionOfficers(s, s.playerFaction);
    const ruler = rulerOf(s, s.playerFaction);
    const unifyScore = Math.round(cities.reduce((a, c) => a + c.publicOrder * 0.4 + c.production * 0.6, 0));
    const bg = bgStyle(app, defeat ? 'defeat_bg' : 'victory_bg');
    const totalPop = cities.reduce((a, c) => a + c.population, 0);
    const totalTroops = cities.reduce((a, c) => a + c.troops, 0);
    el.innerHTML = `
      <div class="ending-bg ${defeat ? 'defeat' : 'victory'}" ${bg}></div>
      <div class="ending-rays"></div>
      <div class="ending-vignette"></div>
      <div class="ending-particles">${Array.from({ length: 24 }).map((_, i) => `<i style="--i:${i};--x:${Math.random() * 100};--d:${3 + Math.random() * 6}s;--s:${1 + Math.random() * 2}"></i>`).join('')}</div>

      <div class="ending-wrap">
        <div class="ending-seal serif">${defeat ? '終' : '統一'}</div>
        <p class="ending-kicker serif">${defeat ? '勢力滅亡' : '天下統一'}</p>
        <h1 class="ending-title serif">${defeat ? '大 勢 已 去' : esc(info.title)}</h1>
        <p class="ending-sub serif">${defeat ? '群雄逐鹿，終究未能問鼎中原。' : esc(info.sub)}</p>
        <div class="ending-rule"><span></span><b>◆</b><span></span></div>

        ${defeat ? `
          <div class="ending-lines serif">
            <p>${esc(s.playerFaction)}軍的旗幟自城頭落下，將士星散。</p>
            <p>亂世仍未結束，天下等待下一位英雄。</p>
          </div>` : `
          <div class="ending-lines serif">
            ${info.lines.map(l => `<p>${esc(l)}</p>`).join('')}
          </div>
          <div class="ending-stats">
            <div><span>統一天下</span><b class="serif">${Object.keys(s.cities).length} 城</b></div>
            <div><span>統一度</span><b class="serif">${fmt(unifyScore)}</b></div>
            <div><span>麾下武將</span><b class="serif">${officers.length} 名</b></div>
            <div><span>全國人口</span><b class="serif">${fmtWan(totalPop)}</b></div>
            <div><span>總兵力</span><b class="serif">${fmtWan(totalTroops)}</b></div>
            <div><span>評價</span><b class="serif tier-${tier}">${['', 'S', 'A', 'B'][tier]}</b></div>
          </div>
          <div class="ending-ruler">${portraitHtml(app, ruler?.name || s.playerFaction, 64)}
            <div><span>君主</span><b class="serif">${esc(ruler?.name || s.playerFaction)}</b></div>
            <div><span>人德</span><b class="serif">${s.factions[s.playerFaction]?.reputation ?? '—'}</b></div>
            <div><span>在位</span><b class="serif">${Math.max(1, s.year - s.startYear + 1)} 年</b></div>
          </div>
        `}

        <div class="ending-actions">
          <button class="btn ghost" data-end="title" type="button">回到標題</button>
          ${defeat ? '<button class="btn primary" data-end="restart" type="button">重新開始</button>' : '<button class="btn primary" data-end="title" type="button">結束觀覽</button>'}
        </div>
        <p class="ending-copy">三國志列傳 · 亂世群英 HD-2D 重製 · 同人作品</p>
      </div>
    `;
    el.querySelectorAll<HTMLButtonElement>('[data-end]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.end === 'restart') { app.modal.closeAll(); app.go('scenario'); }
      else app.go('title');
    }));
    try { setTheme(defeat ? 'defeat' : 'victory'); } catch { /* ignore */ }
    try {
      if (active) setTimeout(() => playSfx(defeat ? 'defeat' : 'unified'), 300);
    } catch { /* ignore */ }
  }

  return {
    el,
    show() { active = true; render(); requestAnimationFrame(() => el.classList.add('is-active')); },
    hide() { active = false; },
  };
}