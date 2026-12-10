// ===== 系統面板：存檔／讀檔、設定、日誌、勢力、操作說明、關於、名冊 =====
import type { UiApp } from './core';
import { preloadCustomPortraits } from '../portraits';
import { esc, fmt, fmtWan, difficultyLabel, factionColor, flagHtml, monthLabel, portraitHtml, confirmDialog, infoDialog, clamp, speedLabel } from './core';
import { factionCities, factionOfficers, rulerOf, relations, controlledCities, officerData, cityOf, logToneLabel } from './state';
import { aiSummary } from './custom';

const SLOT_LABEL: Record<string, string> = { auto: '自動存檔', slot1: '進度一', slot2: '進度二', slot3: '進度三' };
const SLOTS = ['auto', 'slot1', 'slot2', 'slot3'];

export function applySettings(app: UiApp): void {
  const s = app.settings;
  const root = document.documentElement;
  const anim = s.animSpeed === 'slow' ? 1.45 : s.animSpeed === 'fast' ? 0.65 : 1;
  root.style.setProperty('--anim-scale', String(anim));
  root.style.setProperty('--fs-scale', String(s.fontScale));
  root.dataset.settingsSpeed = s.animSpeed;
  root.dataset.settingsFont = s.fontScale > 1 ? 'large' : s.fontScale < 1 ? 'small' : 'normal';
  app.root.classList.toggle('hide-map-pins', !s.mapPins);
}

function savedMeta(slot: string): { at: number; state: any } | null {
  try {
    const raw = localStorage.getItem('rotk3hd2d.save.' + slot);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return { at: obj.savedAt || 0, state: obj.state || null };
  } catch { return null; }
}

function savedTime(ts: number): string {
  if (!ts) return '';
  const d = new Date(ts);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export function openSaveLoadPanel(app: UiApp, opts: { mode?: 'save' | 'load'; onLoaded?: () => void } = {}): void {
  const mode = opts.mode || 'save';
  const handle = app.modal.open({
    title: mode === 'save' ? '存 檔' : '讀 取 進 度',
    subtitle: mode === 'save' ? '奇數月月末方可存檔（原版規則）· 本作隨時可存' : '選擇要載入的進度',
    width: 760,
    className: 'save-modal',
    body: '',
  });
  function paint(): void {
    const state = app.store.state;
    const current = state ? `${state.year}年 ${state.month}月 · ${state.playerFaction}軍 · 城池 ${factionCities(state, state.playerFaction).length}/${Object.keys(state.cities).length}` : '尚未開始遊戲';
    const cards = SLOTS.map(slot => {
      const meta = savedMeta(slot);
      const st = meta?.state;
      const summary = st ? `${st.year}年 ${st.month}月 · ${st.playerFaction}軍 · 城 ${Object.values(st.cities || {}).filter((c: any) => c.faction === st.playerFaction).length}` : '空';
      return `<div class="save-slot ${meta ? 'has-data' : 'empty'}">
        <div class="ss-head"><b class="serif">${SLOT_LABEL[slot]}</b><span>${meta ? savedTime(meta.at) : '—'}</span></div>
        <div class="ss-body">
          ${meta ? `<div class="ss-summary serif">${esc(summary)}</div>` : '<div class="ss-summary dim">尚未使用</div>'}
        </div>
        <div class="ss-actions">
          ${mode === 'save' ? `<button class="btn small primary" data-act="save" data-slot="${slot}" ${state ? '' : 'disabled'}>存檔</button>` : `<button class="btn small primary" data-act="load" data-slot="${slot}" ${meta ? '' : 'disabled'}>讀取</button>`}
          <button class="btn small ghost" data-act="del" data-slot="${slot}" ${meta ? '' : 'disabled'}>刪除</button>
        </div>
      </div>`;
    }).join('');
    handle.setBody(`
      <div class="save-current">當前：<span class="serif">${esc(current)}</span></div>
      <div class="save-grid">${cards}</div>
      <p class="save-tip">存檔保存在瀏覽器 localStorage；清除瀏覽器資料將一併清除存檔。</p>`);
    handle.body.querySelectorAll<HTMLButtonElement>('button[data-act]').forEach(b => {
      b.addEventListener('click', () => {
        const slot = b.dataset.slot!;
        const act = b.dataset.act;
        if (act === 'save') {
          app.store.save(slot);
          app.store.toast(`已存檔至「${SLOT_LABEL[slot]}」`, 'good');
          paint();
        } else if (act === 'load') {
          confirmDialog(app, {
            title: '讀取進度', text: `確定要讀取「${SLOT_LABEL[slot]}」嗎？<br/>當前未存的進度將會遺失。`,
            yes: '讀取', onYes: () => {
              const st = app.store.load(slot);
              if (!st) { app.store.toast('讀取失敗', 'bad'); return; }
              void preloadCustomPortraits(st).then(() => {
                app.store.setState(st);
                app.renderer.setState();
                app.modal.closeAll();
                opts.onLoaded ? opts.onLoaded() : app.go('main');
                app.store.toast(`已讀取「${SLOT_LABEL[slot]}」`, 'good');
              });
            },
          });
        } else {
          confirmDialog(app, {
            title: '刪除存檔', text: `確定刪除「${SLOT_LABEL[slot]}」？`, yes: '刪除', yesCls: 'danger',
            onYes: () => { app.store.clearSave(slot); app.store.toast('存檔已刪除'); paint(); },
          });
        }
      });
    });
  }
  paint();
}

export function openSettingsPanel(app: UiApp): void {
  const handle = app.modal.open({
    title: '設 定', subtitle: '系統設定 · 顯示與音效', width: 620, className: 'settings-modal', body: '',
  });
  function paint(): void {
    const s = app.settings;
    const seg = (key: string, value: string, options: { v: string; l: string }[]) => `
      <div class="seg-control">${options.map(o => `<button class="seg ${String(value) === o.v ? 'active' : ''}" data-set="${key}" data-val="${o.v}" type="button">${esc(o.l)}</button>`).join('')}</div>`;
    handle.setBody(`
      <div class="settings-list">
        ${(() => { const st = app.store.state; if (!st) return ''; const ai = (st.flags as any).aiConfig; const custom = !!(st.flags as any).customDifficulty; const label = custom ? '自訂' : difficultyLabel(st.difficulty); return `<div class="set-row"><div class="set-info"><b>目前難度</b><span>${label}${ai ? ' · ' + aiSummary(ai) : ' · 預設參數'}</span></div><span class="set-value-badge">${label}</span></div>`; })()}
        <div class="set-row"><div class="set-info"><b>語言</b><span>簡繁介面</span></div>
          <div class="seg-v2 set-lang">
            <button class="segv ${(window as any).__ROTK?.locale !== 'zh-Hant' ? 'active' : ''}" data-locale="zh-Hans" type="button"><b>简体中文</b></button>
            <button class="segv ${(window as any).__ROTK?.locale === 'zh-Hant' ? 'active' : ''}" data-locale="zh-Hant" type="button"><b>繁體中文</b></button>
            <button class="segv" disabled type="button" title="翻譯準備中"><b>English</b></button>
            <button class="segv" disabled type="button" title="翻譯準備中"><b>日本語</b></button>
            <button class="segv" disabled type="button" title="翻譯準備中"><b>한국어</b></button>
          </div></div>
        <div class="set-row"><div class="set-info"><b>動畫速度</b><span>面板展開、消息、演出速度</span></div>
          ${seg('animSpeed', s.animSpeed, [{ v: 'slow', l: '慢' }, { v: 'normal', l: '普通' }, { v: 'fast', l: '快' }])}</div>
        <div class="set-row"><div class="set-info"><b>字號縮放</b><span>整體字級與面板密度</span></div>
          ${seg('fontScale', String(s.fontScale), [{ v: '0.92', l: '小' }, { v: '1', l: '標準' }, { v: '1.08', l: '大' }])}</div>
        <div class="set-row"><div class="set-info"><b>地圖城池標記</b><span>在地圖上顯示可點擊的城池圖釘</span></div>
          ${seg('mapPins', String(s.mapPins), [{ v: 'true', l: '顯示' }, { v: 'false', l: '隱藏' }])}</div>
      </div>
`);
    handle.body.querySelectorAll<HTMLButtonElement>('button[data-locale]').forEach(b => {
      b.addEventListener('click', () => {
        const loc = b.dataset.locale as any;
        const R = (window as any).__ROTK;
        if (R?.setLocale && R.locale !== loc) { R.setLocale(loc); return; }
        app.store.toast(loc === 'zh-Hans' ? '已使用簡體中文' : '已使用繁體中文');
      });
    });
    handle.body.querySelectorAll<HTMLButtonElement>('button[data-set]').forEach(b => {
      b.addEventListener('click', () => {
        const key = b.dataset.set!;
        const val = b.dataset.val!;
        if (key === 'sound') { (s as any).sound = val === 'true'; if (s.sound) app.store.toast('音效尚未接入，僅為佔位設定'); }
        else if (key === 'animSpeed') s.animSpeed = val as typeof s.animSpeed;
        else if (key === 'fontScale') s.fontScale = Number(val);
        else if (key === 'mapPins') s.mapPins = val === 'true';
        else if (key === 'originalCompat') s.originalCompat = val === 'true';
        app.saveSettings(); applySettings(app); paint();
      });
    });
  }
  paint();
}

export function openLogPanel(app: UiApp): void {
  const state = app.store.state;
  if (!state) { infoDialog(app, '日誌', '尚未開始遊戲。'); return; }
  const handle = app.modal.open({ title: '軍 報 · 日 誌', subtitle: '征戰與內政記事', width: 760, className: 'log-modal', body: '' });
  let filter = 'all';
  function paint(): void {
    const entries = state!.log.filter((e: any) => filter === 'all' || (filter === 'battle' ? e.tone === 'battle' : filter === 'diplomacy' ? e.tone === 'diplomacy' : e.tone === 'good' || e.tone === 'bad' || e.tone === 'info'));
    handle.setBody(`
      <div class="log-tabs">${[['all', '全部'], ['battle', '戰報'], ['diplomacy', '外交'], ['domestic', '內政']].map(([k, l]) => `<button class="tab ${filter === k ? 'active' : ''}" data-filter="${k}" type="button">${l}</button>`).join('')}</div>
      <div class="log-list">
        ${entries.length ? entries.map((e: any, i: number) => `
          <div class="log-row tone-${e.tone || 'info'}">
            <span class="log-date serif">${e.year}年 ${e.month}月</span>
            <span class="log-tag">${logToneLabel(e.tone)}</span>
            <span class="log-text">${esc(e.text)}</span>
          </div>`).join('') : '<p class="empty-tip">暫無記事。</p>'}
      </div>`);
    handle.body.querySelectorAll<HTMLButtonElement>('.tab').forEach(b => b.addEventListener('click', () => { filter = b.dataset.filter!; paint(); }));
  }
  paint();
}

export function openFactionPanel(app: UiApp): void {
  const state = app.store.state;
  if (!state) { infoDialog(app, '勢力一覽', '尚未開始遊戲。'); return; }
  const player = state.playerFaction;
  const rows = Object.values(state.factions)
    .map(f => {
      const cities = factionCities(state, f.name);
      const officers = factionOfficers(state, f.name);
      const ruler = rulerOf(state, f.name);
      const rel = f.name === player ? '本軍' : relations(state, player, f.name);
      return { f, cities: cities.length, officers: officers.length, ruler, rel };
    })
    .filter(r => r.cities > 0 || r.officers > 0 || r.f.name === player)
    .sort((a, b) => b.cities - a.cities || b.officers - a.officers);
  app.modal.open({
    title: '勢 力 一 覽', subtitle: `天下 ${rows.length} 勢力 · ${app.store.data.cities.length} 城爭雄`, width: 820, className: 'faction-modal',
    body: `
      <div class="faction-table">
        <div class="ft-head"><span>勢力</span><span>君主</span><span>城池</span><span>武將</span><span>關係</span><span>人德</span></div>
        ${rows.map(({ f, cities, officers, ruler, rel }) => `
          <div class="ft-row ${f.name === player ? 'is-player' : ''}" style="--fc:${f.color}">
            <span class="ft-name">${flagHtml(app, f.name)}<b class="serif">${esc(f.name)}</b>${f.isAlive === false ? '<em>（滅亡）</em>' : ''}</span>
            <span>${esc(ruler?.name || '—')}</span>
            <span class="num">${cities}</span>
            <span class="num">${officers}</span>
            <span class="rel rel-${rel}">${rel}</span>
            <span class="num">${f.reputation ?? '—'}</span>
          </div>`).join('')}
      </div>
      <p class="faction-tip">關係為對玩家勢力（${esc(player)}）之外交狀態；同盟可借款，敵對則可能來犯。</p>`,
    actions: [{ label: '關閉', primary: true }],
  });
}

export function openHelpPanel(app: UiApp): void {
  const handle = app.modal.open({ title: '操 作 說 明', subtitle: '鍵鼠 · 觸屏 · 遊戲流程', width: 820, className: 'help-modal', body: '' });
  let tab = 'flow';
  function paint(): void {
    handle.setBody(`
      <div class="log-tabs">${[['flow', '遊戲流程'], ['keys', '鍵鼠'], ['pad', '手把'], ['touch', '觸屏'], ['faq', '要點']].map(([k, l]) => `<button class="tab ${tab === k ? 'active' : ''}" data-tab="${k}" type="button">${l}</button>`).join('')}</div>
      <div class="help-body">${content()}</div>`);
    handle.body.querySelectorAll<HTMLButtonElement>('.tab').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab!; paint(); }));
  }
  function content(): string {
    if (tab === 'keys') return `
      <ul class="help-list">
        <li><kbd>Esc</kbd> 返回上一層／關閉面板</li>
        <li><kbd>Enter</kbd> 確認／開啟命令</li>
        <li><kbd>方向鍵</kbd> 選單移動（標題、設定）</li>
        <li><kbd>滑鼠左鍵</kbd> 選擇城池、武將與命令按鈕</li>
        <li><kbd>雙擊城池</kbd> 進入城池詳情</li>
        <li><kbd>點擊行軍部隊</kbd> 查看部隊並下令：原地待命／繼續行軍／返回城池／更改目的地</li>
        <li><kbd>滾輪</kbd> 地圖縮放；拖曳地圖可平移</li>
        <li><kbd>右鍵</kbd> 返回上一層／關閉面板（與 Esc 相同）</li>
      </ul>`;
    if (tab === 'pad') return `
      <ul class="help-list">
        <li><kbd>十字鍵／左搖桿</kbd> 移動焦點（金框標示）</li>
        <li><kbd>A</kbd> 確認／點擊目前焦點</li>
        <li><kbd>B</kbd> 返回、關閉面板；戰鬥中撤退</li>
        <li><kbd>X</kbd> 開啟日誌／戰報　<kbd>Y</kbd> 武將名冊</li>
        <li><kbd>LB／RB</kbd> 切換分頁、名冊翻頁、城池分頁</li>
        <li><kbd>Start</kbd> 開啟系統選單（☰）　<kbd>Select</kbd> 操作說明</li>
        <li>支援藍牙／USB 標準手把（Xbox、PlayStation、Switch Pro 等）；連線後左下角顯示手把名稱。macOS App 使用 GameController 框架、Android App 使用 KeyEvent/MotionEvent 原生橋接，網頁版使用 Gamepad API。</li>
      </ul>`;
    if (tab === 'touch') return `
      <ul class="help-list">
        <li>所有按鈕均可直接點擊，主要操作按鈕高度 ≥ 44px。</li>
        <li>地圖可拖曳平移、雙指縮放（由渲染器處理）；城池圖釘可直接點選。</li>
        <li>面板可捲動區域以手指滑動瀏覽。</li>
        <li>手機橫屏 844×390 已特別調整版面：右側城池面板改為浮動抽屜。</li>
      </ul>`;
    if (tab === 'faq') return `
      <ul class="help-list">
        <li>本作採「兩月一回合」：奇數月為視察情況面（內政／外交／軍事擇一），偶數月為行軍面。</li>
        <li>每月每名武將僅能執行一條命令；情報不限次數且不消耗行動。</li>
        <li>每年四月收金、十月收米；稅率越高收入越多，但統治度會下降。</li>
        <li>佔領全部 ${app.store.data.cities.length} 城即可統一天下，結局依全國狀態分為三檔。</li>
      </ul>`;
    return `
      <div class="flow-steps">
        <div class="flow-step"><b>①</b><div><h4>視察情況面（奇數月）</h4><p>選擇內政／外交／軍事其中一類，再選子命令、執行武將與目標。每月全國僅能選一類。</p></div></div>
        <div class="flow-step"><b>②</b><div><h4>行軍面（偶數月）</h4><p>自城池出陣，編成軍資金與兵糧，於地圖指定行軍路線；遭遇敵軍進入部隊戰，抵達敵城進入攻城戰。</p></div></div>
        <div class="flow-step"><b>③</b><div><h4>月末結算</h4><p>四月收金、十月收米，其他君主行動，然後進入下一月。</p></div></div>
        <div class="flow-step"><b>④</b><div><h4>統一天下</h4><p>佔領 40 城後進入結局；若勢力滅亡則遊戲失敗。</p></div></div>
      </div>`;
  }
  paint();
}

export function openAboutPanel(app: UiApp): void {
  app.modal.open({
    title: '關 於', subtitle: '三國志列傳 · 亂世群英 HD-2D 重製', width: 660, className: 'about-modal',
    body: `
      <div class="about-body">
        <div class="about-seal serif">傳</div>
        <h3 class="serif">三國志列傳 <span>亂世群英</span></h3>
        <p class="about-sub">HD-2D 重製版 · 純前端 TypeScript + DOM</p>
        <p>本作為 1991 年 SEGA MEGA DRIVE《三國志列傳 亂世群英》（三國志列伝 乱世の英雄たち）之非商業同人重製，僅供個人學習、研究與懷舊之用，不提供任何商業用途。</p>
        <p>原作版權歸 SEGA 及相關權利人所有。遊戲規則、數值與文案考據參考日版說明書與 MDFan 攻略本，繁體中文文案以官方中文版為準。</p>
        <dl class="about-meta">
          <div><dt>原作</dt><dd>SEGA / TOSE · 1991-04-29</dd></div>
          <div><dt>重製</dt><dd>HD-2D 同人企劃 · 2026</dd></div>
          <div><dt>技術</dt><dd>TypeScript · DOM · Canvas 2D · esbuild</dd></div>
          <div><dt>字體</dt><dd>系統襯線（宋體）＋黑體字棧，無網路字型</dd></div>
        </dl>
        <p class="about-copy">© SEGA 1991 · 本重製作品非官方，與 SEGA 無任何關聯。</p>
      </div>`,
    actions: [{ label: '關閉', primary: true }],
  });
}

// ---------- 名冊 ----------
export function openOfficerRoster(app: UiApp, opts: { scope?: 'all' | 'own' | 'city'; cityId?: number; title?: string } = {}): void {
  const state = app.store.state;
  if (!state) { infoDialog(app, '武將一覽', '尚未開始遊戲。'); return; }
  const handle = app.modal.open({ title: opts.title || '武 將 一 覽', subtitle: '分頁瀏覽 · 姓名／勢力／城池搜尋', width: 920, className: 'roster-modal', body: '' });
  let scope = opts.scope || 'own';
  let page = 0;
  let query = '';
  const PAGE = 24;
  function pool() {
    let ids = Object.values(state!.officers).filter(o => o.status !== 'dead').map(o => o.id);
    if (scope === 'own') ids = ids.filter(id => state!.officers[id].faction === state!.playerFaction);
    if (scope === 'city') ids = ids.filter(id => state!.officers[id].city === opts.cityId);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      ids = ids.filter(id => {
        const o = state!.officers[id];
        const c = o.city != null ? state!.cities[o.city] : null;
        return o.name.toLowerCase().includes(q)
          || (o.faction || '').toLowerCase().includes(q)
          || (c ? c.name.toLowerCase().includes(q) : false);
      });
    }
    return ids.sort((a, b) => {
      const oa = state!.officers[a], ob = state!.officers[b];
      const fa = oa.faction === state!.playerFaction ? 0 : 1, fb = ob.faction === state!.playerFaction ? 0 : 1;
      return fa - fb || ob.level - oa.level || oa.id - ob.id;
    });
  }
  function paint(): void {
    const ids = pool();
    const maxPage = Math.max(1, Math.ceil(ids.length / PAGE));
    page = clamp(page, 0, maxPage - 1);
    const slice = ids.slice(page * PAGE, page * PAGE + PAGE);
    handle.setBody(`
      <div class="roster-toolbar">
        <div class="log-tabs">${[['own', '我軍'], ['all', '全部'], ['city', '本城']].map(([k, l]) => `<button class="tab ${scope === k ? 'active' : ''}" data-scope="${k}" type="button" ${k === 'city' && !opts.cityId ? 'disabled' : ''}>${l}</button>`).join('')}</div>
        <input class="roster-search" id="roster-search" placeholder="搜尋姓名／勢力／城池" value="${esc(query)}"/>
        <span class="roster-count">共 ${ids.length} 名 · 每頁 ${PAGE}</span>
      </div>
      <div class="roster-grid">
        ${slice.map(id => {
          const o = state!.officers[id];
          const od = officerData(app, id);
          const city = o.city ? state!.cities[o.city] : null;
          return `<button class="roster-card" data-officer-id="${id}" type="button">
            ${portraitHtml(app, o.name, 44)}
            <span class="rc-main">
              <b class="serif">${esc(o.name)}</b>
              <small>Lv${o.level}</small>
              <small class="rc-loc">${o.faction ? esc(o.faction + '軍') : '在野'}${city ? ' · ' + esc(city.name) : ''}</small>
            </span>
            <span class="rc-stats">
              <i>武 ${o.stats.might}</i><i>知 ${o.stats.intellect}</i><i>徳 ${o.stats.virtue}</i>
              <i class="rc-loyal">忠 ${o.faction ? o.loyalty : '—'}</i>
            </span>
          </button>`;
        }).join('')}
      </div>
      <div class="roster-pager">
        <button class="btn small ghost" data-page="prev" ${page === 0 ? 'disabled' : ''}>◀ 上一頁</button>
        <span class="serif">${page + 1} / ${maxPage}</span>
        <button class="btn small ghost" data-page="next" ${page >= maxPage - 1 ? 'disabled' : ''}>下一頁 ▶</button>
      </div>`);
    handle.body.querySelectorAll<HTMLButtonElement>('[data-scope]').forEach(b => b.addEventListener('click', () => { if (b.disabled) return; scope = b.dataset.scope as typeof scope; page = 0; paint(); }));
    handle.body.querySelectorAll<HTMLButtonElement>('[data-page]').forEach(b => b.addEventListener('click', () => { page += b.dataset.page === 'next' ? 1 : -1; paint(); }));
    const search = handle.body.querySelector<HTMLInputElement>('#roster-search');
    if (search) {
      search.addEventListener('input', () => {
        query = search.value;
        page = 0;
        paint();
        requestAnimationFrame(() => { const again = handle.body.querySelector<HTMLInputElement>('#roster-search'); if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); } });
      });
    }
    handle.body.querySelectorAll<HTMLButtonElement>('[data-officer-id]').forEach(b => b.addEventListener('click', () => {
      const id = Number(b.dataset.officerId);
      const allIds = pool();
      app.modal.closeAll();
      app.nav.officerIds = allIds;
      app.nav.officerIndex = Math.max(0, allIds.indexOf(id));
      app.nav.officerTitle = '武將名冊';
      app.nav.returnTo = app.store.screen;
      app.go('officer');
    }));
  }
  paint();
}

export function openCityRoster(app: UiApp): void {
  const state = app.store.state;
  if (!state) { infoDialog(app, '城池一覽', '尚未開始遊戲。'); return; }
  const handle = app.modal.open({ title: '城 池 一 覽', subtitle: `天下四十城 · 已探明 ${controlledCities(state)} 城有主`, width: 860, className: 'cities-modal', body: '' });
  let scope: 'all' | 'own' = 'all';
  function paint(): void {
    const cities = Object.values(state!.cities)
      .filter(c => scope === 'all' || c.faction === state!.playerFaction)
      .sort((a, b) => (a.faction === state!.playerFaction ? -1 : b.faction === state!.playerFaction ? 1 : 0) || a.id - b.id);
    handle.setBody(`
      <div class="roster-toolbar">
        <div class="log-tabs">${[['all', '全部城池'], ['own', '本軍城池']].map(([k, l]) => `<button class="tab ${scope === k ? 'active' : ''}" data-scope="${k}" type="button">${l}</button>`).join('')}</div>
        <span class="roster-count">共 ${cities.length} 城</span>
      </div>
      <div class="city-list-table">
        <div class="cl-head"><span>城池</span><span>地域</span><span>所屬</span><span>太守</span><span>兵力</span><span>金</span><span>米</span><span></span></div>
        ${cities.map(c => {
          const gov = c.governor != null ? state!.officers[c.governor] : null;
          return `<div class="cl-row ${c.faction === state!.playerFaction ? 'is-own' : ''}">
            <span class="cl-name">${flagHtml(app, c.faction)}<b class="serif">${c.id}. ${esc(c.name)}</b></span>
            <span>${esc(c.region)}</span>
            <span style="color:${factionColor(app, c.faction)}">${esc(c.faction || '空城')}</span>
            <span>${esc(gov?.name || '—')}</span>
            <span class="num">${fmt(c.troops)}</span>
            <span class="num">${fmt(c.gold)}</span>
            <span class="num">${fmt(c.rice)}</span>
            <span><button class="mini-btn" data-city-id="${c.id}" type="button">查看</button></span>
          </div>`;
        }).join('')}
      </div>`);
    handle.body.querySelectorAll<HTMLButtonElement>('[data-scope]').forEach(b => b.addEventListener('click', () => { scope = b.dataset.scope as typeof scope; paint(); }));
    handle.body.querySelectorAll<HTMLButtonElement>('[data-city-id]').forEach(b => b.addEventListener('click', () => {
      const id = Number(b.dataset.cityId);
      if (state) state.selectedCity = id;
      app.modal.closeAll();
      app.nav.returnTo = 'main';
      app.go('city', { cityId: id, returnTo: 'main' });
    }));
  }
  paint();
}

export function openSystemMenu(app: UiApp): void {
  app.modal.open({
    title: '系 統', width: 520,
    body: `
      <div class="sys-menu">
        <button class="sys-item" data-act="save" type="button"><b>存檔</b><span>保存目前進度</span></button>
        <button class="sys-item" data-act="load" type="button"><b>讀取進度</b><span>載入既有存檔</span></button>
        <button class="sys-item" data-act="settings" type="button"><b>設定</b><span>音效、速度、字級</span></button>
        <button class="sys-item" data-act="help" type="button"><b>操作說明</b><span>鍵鼠與觸屏操作</span></button>
        <button class="sys-item" data-act="about" type="button"><b>關於</b><span>版本與版權聲明</span></button>
        <button class="sys-item danger" data-act="title" type="button"><b>回到標題</b><span>返回標題畫面</span></button>
      </div>`,
  });
  const layer = app.modal.layer.lastElementChild as HTMLElement;
  layer.querySelectorAll<HTMLButtonElement>('.sys-item').forEach(b => b.addEventListener('click', () => {
    const act = b.dataset.act;
    if (act === 'save') { app.modal.closeAll(); openSaveLoadPanel(app, { mode: 'save' }); }
    else if (act === 'load') { app.modal.closeAll(); openSaveLoadPanel(app, { mode: 'load' }); }
    else if (act === 'settings') { app.modal.closeAll(); openSettingsPanel(app); }
    else if (act === 'help') { app.modal.closeAll(); openHelpPanel(app); }
    else if (act === 'about') { app.modal.closeAll(); openAboutPanel(app); }
    else if (act === 'title') {
      confirmDialog(app, { title: '回到標題', text: '確定回到標題畫面？未存的進度將遺失。', yes: '回標題', onYes: () => { app.modal.closeAll(); app.go('title'); } });
    }
  }));
}