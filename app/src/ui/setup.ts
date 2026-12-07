// ===== 新遊戲設定：方案／難度（含自訂）／動畫／速度／君主（含自訂） =====
import type { UiApp, ScreenView } from './core';
import { esc, difficultyLabel, portraitHtml, portraitUrl, flagHtml, factionColor, clamp } from './core';
import { lordChoices, type LordChoice } from './state';
import { createNewGame } from './engineBridge';
import type { AiConfig, CustomOfficerDef } from '../types';
import {
  loadCustomRecords, openCustomOfficerManager, openAiConfigEditor, aiSummary, loadAiConfig, customPortraitDataURL,
  HUE_PALETTE, type CustomOfficerRecord,
} from './custom';
import { preloadCustomPortraits } from '../portraits';

const ANIM = [{ v: 'on', label: '要看' }, { v: 'off', label: '不要看' }];
const SPEED = [{ v: 'slow', label: '慢' }, { v: 'normal', label: '普通' }, { v: 'fast', label: '快' }];

const LORD_LORE: Record<string, string[]> = {
  '劉備': ['漢室宗親，仁德布於四海。', '桃園結義，關張生死相隨。', '以復興漢室為畢生之志。'],
  '曹操': ['治世之能臣，亂世之梟雄。', '據兗州而窺天下，文武兼備。', '唯才是舉，野心深不可測。'],
  '董卓': ['西涼豪強，挾天子以令諸侯。', '兵鋒極盛，然殘暴失盡人心。', '四城之地，群雄側目而視。'],
  '袁紹': ['四世三公，門生故吏遍天下。', '河北名門，兵多糧足。', '好謀無斷，成敗在於一念。'],
  '孫堅': ['江東之虎，勇冠三軍。', '孫氏基業由此而始。', '以長沙之眾，圖江東之地。'],
  '劉表': ['荊州之主，坐擁沃土。', '守成有餘，進取不足。', '中原避亂之士多歸於麾下。'],
  '馬騰': ['西涼豪傑，鐵騎精銳。', '據涼州而望關中。', '忠烈之後，威震西陲。'],
  '孫權': ['承父兄之業，據江東六郡。', '用人不疑，賢才輩出。', '坐斷東南，靜觀天下之變。'],
  '劉璋': ['益州之主，地險民豐。', '守土之君，無爭雄之志。', '天府之國，沃野千里。'],
};

function customLore(rec: CustomOfficerRecord): string[] {
  if (rec.desc) return [rec.desc, '起於微末，胸懷天下。', '亂世之中，自有一番作為。'];
  const lines: string[] = [];
  if (rec.stats.might >= 100) lines.push('勇冠三軍，武藝超群。');
  else if (rec.stats.might >= 70) lines.push('弓馬嫻熟，可堪一戰。');
  else lines.push('不以武藝見長，而重謀略。');
  if (rec.stats.intellect >= 100) lines.push('智計過人，運籌帷幄。');
  else if (rec.stats.intellect >= 70) lines.push('通曉經史，長於政務。');
  else lines.push('性情質樸，待人以誠。');
  lines.push('自訂武將 · 將於亂世寫下自己的列傳。');
  return lines;
}

function stripRecord(rec: CustomOfficerRecord): CustomOfficerDef {
  return { key: rec.key, name: rec.name, stats: { ...rec.stats }, appearance: { ...rec.appearance }, desc: rec.desc, portraitPath: rec.portraitPath };
}

export function createSetupScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen setup-screen setup-v2-screen';
  const { store } = app;
  let scenarioId = 1;
  let difficulty: 1 | 2 | 3 | 4 = 1;
  let animation = true;
  let speed: 'slow' | 'normal' | 'fast' = 'normal';
  let startGold = 8000;
  let startRice = 3000;
  let faction = '劉備';
  let customRecords: CustomOfficerRecord[] = loadCustomRecords();
  let customRulerKey: string | null = null;
  let customCityId: number | null = null;
  let aiCfg: AiConfig = loadAiConfig();

  function scenarios() { return app.data.scenarios; }
  function lords(): LordChoice[] { return lordChoices(app.data, scenarioId); }
  function customRulers(): CustomOfficerRecord[] { return customRecords.filter(r => r.asRuler); }
  function currentRuler(): CustomOfficerRecord | null {
    if (!customRulerKey) return null;
    return customRecords.find(r => r.key === customRulerKey) || null;
  }
  function joinedSubs(): CustomOfficerRecord[] {
    return customRecords.filter(r => r.joinGame !== false && r.key !== customRulerKey).slice(0, 9);
  }
  function owners(): Record<number, string> {
    const sc = scenarios().find(s => s.id === scenarioId);
    return (sc?.owners || {}) as Record<number, string>;
  }
  function emptyCities(): number[] {
    const own = owners();
    return app.data.cities.filter(c => !own[c.id] && !(own as any)[String(c.id)]).map(c => c.id);
  }
  function ensureFaction(): void {
    const ls = lords();
    if (!currentRuler() && !ls.some(l => l.name === faction)) faction = ls[0]?.name || '';
  }
  function ensureCustomCity(): void {
    if (!currentRuler()) { customCityId = null; return; }
    const empty = emptyCities();
    const pool = empty.length ? empty : app.data.cities.map(c => c.id);
    if (customCityId == null || !pool.includes(customCityId)) customCityId = pool[0] ?? null;
  }
  function refreshRecords(): void {
    customRecords = loadCustomRecords();
    if (customRulerKey && !customRecords.some(r => r.key === customRulerKey && r.asRuler)) customRulerKey = null;
    ensureFaction();
    ensureCustomCity();
  }
  function cityName(id: number | null): string {
    return id != null ? (app.data.cities.find(c => c.id === id)?.name || '—') : '—';
  }
  function aiLabel(): string {
    return difficulty === 4 ? `自訂難度（${aiSummary(aiCfg)}）` : difficultyLabel(difficulty);
  }

  function render(): void {
    refreshRecords();
    const sc = scenarios().find(s => s.id === scenarioId)!;
    const ls = lords();
    const cr = currentRuler();
    const cur = ls.find(l => l.name === faction);
    const curColor = cr ? HUE_PALETTE[cr.appearance.robeHue % 12] : (cur ? factionColor(app, cur.name) : '#d8b36a');
    const previewUrl = cr ? customPortraitImage(cr) : portraitUrl(app, faction);
    const lore = cr ? customLore(cr) : (LORD_LORE[faction] || (cur?.note ? [cur.note] : ['亂世群雄之一。']));
    const empty = emptyCities();
    const cityPool = empty.length ? empty : app.data.cities.map(c => c.id);
    const subs = joinedSubs();
    const lordCount = ls.length + customRulers().length;

    el.innerHTML = `
      <div class="setup-bg"></div>
      <div class="setup-vignette"></div>
      <header class="setup-head">
        <p class="setup-kicker serif">三國志列傳 · 新遊戲</p>
        <h2 class="serif">請設定遊戲如何開始</h2>
        <div class="setup-rule"><span></span><b>◆</b><span></span></div>
      </header>

      <div class="setup-layout">
        <div class="setup-main-v2">
          <section class="sv-controls">
            <div class="sv-row">
              <span class="sv-label serif">方案</span>
              <div class="seg-v2">${scenarios().map(s => `<button class="segv ${s.id === scenarioId ? 'active' : ''}" data-kind="scenario" data-value="${s.id}" type="button"><b>${s.year}<em>年</em></b><span>${esc(s.title)}</span></button>`).join('')}</div>
            </div>
            <div class="sv-row">
              <span class="sv-label serif">難度</span>
              <div class="seg-v2">
                ${[1, 2, 3].map(d => `<button class="segv ${difficulty === d ? 'active' : ''}" data-kind="difficulty" data-value="${d}" type="button"><b>${difficultyLabel(d)}</b><span>${d === 1 ? '從容' : d === 2 ? '均衡' : '嚴峻'}</span></button>`).join('')}
                <button class="segv segv-custom ${difficulty === 4 ? 'active' : ''}" data-kind="difficulty" data-value="4" type="button"><b>自訂</b><span>細部參數</span></button>
              </div>
            </div>
            ${difficulty === 4 ? `<div class="sv-ai-row"><span class="serif">${esc(aiSummary(aiCfg))}</span><button class="mini-btn" data-act="ai-edit" type="button">調整難度</button></div>` : ''}
            <div class="sv-row">
              <span class="sv-label serif">動畫片</span>
              <div class="seg-v2">${ANIM.map(a => `<button class="segv ${(a.v === 'on') === animation ? 'active' : ''}" data-kind="animation" data-value="${a.v}" type="button"><b>${a.label}</b></button>`).join('')}</div>
            </div>
            <div class="sv-row">
              <span class="sv-label serif">表示速度</span>
              <div class="seg-v2">${SPEED.map(sp => `<button class="segv ${sp.v === speed ? 'active' : ''}" data-kind="speed" data-value="${sp.v}" type="button"><b>${sp.label}</b></button>`).join('')}</div>
            </div>
            <div class="sv-row">
              <span class="sv-label serif">初始資源</span>
              <div class="sv-res-inputs">
                <label>金 <input id="sv-start-gold" type="number" min="0" max="999999" step="500" value="${startGold}"/></label>
                <label>米 <input id="sv-start-rice" type="number" min="0" max="999999" step="500" value="${startRice}"/></label>
              </div>
            </div>
          </section>

          <section class="sv-lords">
            <div class="sv-lords-head">
              <span class="serif">選擇君主</span>
              <em>該劇本可選 ${lordCount} 勢力</em>
              <button class="mini-btn sv-custom-btn" data-act="custom-manage" type="button">＋ 自訂武將</button>
            </div>
            <div class="sv-lord-grid">
              ${ls.map(l => `<button class="sv-lord ${!cr && l.name === faction ? 'active' : ''}" data-kind="faction" data-value="${esc(l.name)}" type="button" style="--fc:${l.color}">
                ${portraitHtml(app, l.name, 54, 'sv-lord-pt')}
                <span class="sv-lord-txt"><b class="serif">${esc(l.name)}</b><small>${l.cityCount} 城 · ${l.officerCount} 將</small></span>
                ${!cr && l.name === faction ? '<i class="sv-lord-mark">◆</i>' : ''}
              </button>`).join('')}
              ${customRulers().map(rec => `<button class="sv-lord sv-lord-custom ${cr?.key === rec.key ? 'active' : ''}" data-custom-ruler="${esc(rec.key)}" type="button" style="--fc:${HUE_PALETTE[rec.appearance.robeHue % 12]}">
                <span class="sv-lord-custom-pt"><img src="${customPortraitImage(rec)}" alt="${esc(rec.name)}"/></span>
                <span class="sv-lord-txt"><b class="serif">${esc(rec.name)}</b><small>自訂君主 · ${empty.length ? '空城起家' : '奪城起家'}</small></span>
                ${cr?.key === rec.key ? '<i class="sv-lord-mark">◆</i>' : ''}
              </button>`).join('')}
            </div>
            ${cr ? `<div class="sv-custom-city">
              <div class="sv-custom-city-head"><span class="serif">起家城池</span><em>${empty.length ? `本劇本空城 ${empty.length} 座` : '本劇本已無空城 · 將以奪城起家'}</em></div>
              <select id="sv-city-select">
                ${cityPool.map(id => `<option value="${id}" ${id === customCityId ? 'selected' : ''}>${esc(cityName(id))}（${empty.includes(id) ? '空城' : '有主'}）</option>`).join('')}
              </select>
              ${empty.length ? '' : '<p class="sv-warn serif">⚠ 無空城可起家，將由此城奪取基業。</p>'}
            </div>` : ''}
            ${subs.length ? `<div class="sv-subs"><span class="sv-subs-label serif">自訂部下</span>${subs.map(r => `<span class="sv-sub-chip">${esc(r.name)}</span>`).join('')}<em>共 ${subs.length} / 9 名</em><button class="mini-btn" data-act="custom-manage" type="button">管理</button></div>` : '<div class="sv-subs sv-subs-empty"><span class="sv-subs-label serif">自訂部下</span><em>可於「＋ 自訂武將」中勾選「加入本局」</em></div>'}
          </section>
        </div>

        <aside class="sv-preview" style="--fc:${curColor}">
          <div class="sv-preview-img ${previewUrl ? '' : 'fallback'}" ${previewUrl ? `style="background-image:url('${previewUrl}')"` : ''}>
            ${previewUrl ? '' : `<div class="sv-preview-seal serif">${esc((cr?.name || faction || '？').slice(0, 1))}</div>`}
            <div class="sv-preview-shade"></div>
            <span class="sv-preview-flag">${cr ? '<i class="sv-custom-badge">自訂</i>' : flagHtml(app, faction)}</span>
            <div class="sv-preview-name"><b class="serif">${esc(cr?.name || faction)}</b><span>${esc(cr ? '自訂君主' : (cur?.note || ''))}</span></div>
          </div>
          <div class="sv-preview-body">
            <p class="sv-preview-line serif">${esc(lore[0] || '')}</p>
            <p class="sv-preview-line serif">${esc(lore[1] || '')}</p>
            <p class="sv-preview-line serif">${esc(lore[2] || '')}</p>
            <div class="sv-preview-stats">
              <div><span>領地</span><b class="serif">${cr ? '1 城' : (cur?.cityCount ?? 0) + ' 城'}</b></div>
              <div><span>初期武將</span><b class="serif">${cr ? (1 + subs.length) + ' 名' : (cur?.officerCount ?? 0) + ' 名'}</b></div>
              <div><span>根據地</span><b class="serif">${esc(cr ? cityName(customCityId) : (cur?.cityIds || []).slice(0, 3).map(id => app.data.cities.find(c => c.id === id)?.name).filter(Boolean).join('、') || '流浪')}</b></div>
              ${cr ? `<div><span>能力</span><b class="serif">體${cr.stats.stamina} 武${cr.stats.might} 知${cr.stats.intellect} 徳${cr.stats.virtue}</b></div>` : ''}
            </div>
          </div>
        </aside>
      </div>

      <footer class="setup-foot-v2">
        <button class="btn ghost" data-setup="back" type="button">返 回</button>
        <div class="setup-summary serif">
          <span>${sc.year}年 · ${esc(sc.title)}</span><i></i>
          <span>${difficulty === 4 ? '自訂難度' : difficultyLabel(difficulty)}</span><i></i>
          <span>動畫${animation ? '要看' : '不要看'}</span><i></i>
          <span>${SPEED.find(sp => sp.v === speed)?.label}</span><i></i>
          <span>金 ${startGold} / 米 ${startRice}</span><i></i>
          <span style="color:${curColor}">${esc(cr?.name || faction || '—')}軍${cr ? '（' + cityName(customCityId) + '）' : ''}</span>
        </div>
        <button class="btn primary setup-start" data-setup="start" type="button">開 始</button>
      </footer>
      <div class="setup-hint">方向鍵切換 · Enter 確認 · Esc 返回</div>
    `;

    el.querySelectorAll<HTMLButtonElement>('.segv').forEach(b => {
      b.addEventListener('click', () => {
        const kind = b.dataset.kind;
        const v = b.dataset.value!;
        if (kind === 'scenario') scenarioId = Number(v);
        else if (kind === 'difficulty') {
          const d = Number(v);
          if (d === 4) {
            difficulty = 4;
            openAiConfigEditor(app, aiCfg, (cfg) => { aiCfg = cfg; render(); });
            render();
            return;
          }
          difficulty = d as 1 | 2 | 3;
        }
        else if (kind === 'animation') animation = v === 'on';
        else if (kind === 'speed') speed = v as typeof speed;
        render();
      });
    });
    el.querySelectorAll<HTMLButtonElement>('.sv-lord[data-kind="faction"]').forEach(b => {
      b.addEventListener('click', () => { customRulerKey = null; faction = b.dataset.value!; ensureCustomCity(); render(); });
    });
    el.querySelectorAll<HTMLButtonElement>('[data-custom-ruler]').forEach(b => {
      b.addEventListener('click', () => { customRulerKey = b.dataset.customRuler!; ensureCustomCity(); render(); });
    });
    el.querySelector<HTMLSelectElement>('#sv-city-select')?.addEventListener('change', (ev) => { customCityId = Number((ev.target as HTMLSelectElement).value); render(); });
    const goldInput = el.querySelector<HTMLInputElement>('#sv-start-gold');
    if (goldInput) goldInput.addEventListener('change', () => { startGold = Math.max(0, Math.min(999999, Math.round(Number(goldInput.value) || 0))); goldInput.value = String(startGold); });
    const riceInput = el.querySelector<HTMLInputElement>('#sv-start-rice');
    if (riceInput) riceInput.addEventListener('change', () => { startRice = Math.max(0, Math.min(999999, Math.round(Number(riceInput.value) || 0))); riceInput.value = String(startRice); });
    el.querySelectorAll<HTMLButtonElement>('[data-act="custom-manage"]').forEach(b => b.addEventListener('click', () => {
      openCustomOfficerManager(app, { onChange: () => { refreshRecords(); render(); } });
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-act="ai-edit"]').forEach(b => b.addEventListener('click', () => {
      openAiConfigEditor(app, aiCfg, (cfg) => { aiCfg = cfg; render(); });
    }));
    el.querySelector<HTMLButtonElement>('[data-setup="back"]')!.addEventListener('click', () => app.go('title'));
    el.querySelector<HTMLButtonElement>('[data-setup="start"]')!.addEventListener('click', confirmStart);
  }

  function customPortraitImage(rec: CustomOfficerRecord): string {
    return rec.portraitPath || customPortraitDataURL(rec);
  }

  function confirmStart(): void {
    const sc = scenarios().find(s => s.id === scenarioId)!;
    const cr = currentRuler();
    const subs = joinedSubs();
    app.modal.open({
      title: '這樣行嗎？',
      subtitle: '初期設定確認',
      width: 540,
      body: `
        <div class="confirm-settings">
          <div class="cs-row"><span>方案</span><b>${sc.year}年 · ${esc(sc.title)}</b></div>
          <div class="cs-row"><span>難度</span><b>${difficulty === 4 ? '自訂' : difficultyLabel(difficulty)}</b></div>
          ${difficulty === 4 ? `<div class="cs-row cs-row-wrap"><span>難度參數</span><b>${esc(aiSummary(aiCfg))}</b></div>` : ''}
          <div class="cs-row"><span>動畫片</span><b>${animation ? '要看' : '不要看'}</b></div>
          <div class="cs-row"><span>表示速度</span><b>${SPEED.find(sp => sp.v === speed)?.label}</b></div>
          <div class="cs-row"><span>初始資源</span><b>金 ${startGold} / 米 ${startRice}</b></div>
          <div class="cs-row"><span>君主</span><b style="color:${cr ? HUE_PALETTE[cr.appearance.robeHue % 12] : factionColor(app, faction)}">${esc(cr?.name || faction)}軍${cr ? '（自訂）' : ''}</b></div>
          ${cr ? `<div class="cs-row"><span>起家城池</span><b>${esc(cityName(customCityId))}（${emptyCities().includes(customCityId!) ? '空城' : '奪城'}）</b></div>` : ''}
          ${subs.length ? `<div class="cs-row cs-row-wrap"><span>自訂部下</span><b>${subs.map(r => esc(r.name)).join('、')}</b></div>` : ''}
        </div>
        <p class="confirm-hint serif">亂世將起，主公可要三思。</p>`,
      actions: [
        { label: '重選', cls: 'ghost' },
        { label: '開始遊戲', primary: true, onClick: startGame },
      ],
    });
  }

  async function startGame(): Promise<void> {
    const cr = currentRuler();
    const subs = joinedSubs();
    const result = createNewGame(app, {
      scenarioId,
      faction: cr ? cr.name : faction,
      difficulty: (difficulty === 4 ? 2 : difficulty) as 1 | 2 | 3,
      animation,
      speed,
      customRuler: cr ? stripRecord(cr) : undefined,
      customCity: cr && customCityId != null ? customCityId : undefined,
      customOfficers: subs.map(stripRecord),
      aiConfig: difficulty === 4 ? aiCfg : undefined,
      startGold,
      startRice,
    });
    await preloadCustomPortraits(result.state);
    store.setState(result.state);
    app.renderer.setState();
    app.settings.animSpeed = speed === 'fast' ? 'fast' : speed === 'slow' ? 'slow' : 'normal';
    app.saveSettings();
    app.go('main', { cityId: result.state.selectedCity ?? undefined });
    if (result.source === 'fallback') store.toast(result.note || '引擎尚未完成，使用 UI 示範資料', 'info', 4200);
    else store.toast(`${result.state.year}年 ${result.state.month}月 · ${cr ? cr.name : faction}軍 開始`, 'good');
  }

  return {
    el,
    show() { refreshRecords(); render(); el.classList.add('is-active'); },
    hide() { el.classList.remove('is-active'); },
    refresh() { if (el.classList.contains('is-active')) render(); },
  };
}
