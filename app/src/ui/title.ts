// ===== 標題畫面 =====
import type { UiApp, ScreenView } from './core';
import { assetUrl, esc } from './core';
import { openSettingsPanel, openHelpPanel, openAboutPanel, openSaveLoadPanel } from './system';
import { openCustomOfficerManager } from './custom';

export function createTitleScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen title-screen';
  const { store } = app;
  let selected = 0;
  let menuEls: HTMLButtonElement[] = [];

  function render(): void {
    const titleBg = assetUrl(app, 'title_bg');
    const hasAuto = store.hasSave('auto');
    const items = [
      { id: 'new', label: '新遊戲', sub: '開始新的天下布武', enabled: true },
      { id: 'continue', label: '繼續遊戲', sub: 'Continue', enabled: hasAuto },
      { id: 'load', label: '讀取進度', sub: 'Load', enabled: store.hasSave('auto') || store.hasSave('slot1') || store.hasSave('slot2') || store.hasSave('slot3') },
      { id: 'custom', label: '自訂武將', sub: 'Custom Officers', enabled: true },
      { id: 'settings', label: '設定', sub: 'Settings', enabled: true },
      { id: 'help', label: '操作說明', sub: 'How to Play', enabled: true },
      { id: 'about', label: '關於', sub: 'About', enabled: true },
    ];
    if (selected >= items.length) selected = 0;
    el.innerHTML = `
      <div class="title-bg ${titleBg ? '' : 'title-bg-ref'}" ${titleBg ? `style="background-image:url('${titleBg}')"` : ''}></div>
      <div class="title-vignette"></div>
      <div class="title-clouds"><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="cloud c4"></i></div>
      <div class="title-grain"></div>

      <div class="title-topbar">
        <span class="title-top-left serif">三國志列傳 <em>HD-2D 重製</em></span>
        <span class="title-top-right">MEGA DRIVE 1991 · 同人重製</span>
      </div>

      <div class="title-main">
        <div class="title-seal serif" aria-hidden="true"><span>傳</span></div>
        <h1 class="game-title serif">
          <span class="gt-main">三國志列傳</span>
          <span class="gt-sub">亂世群英</span>
        </h1>
        <p class="title-sub serif">HD-2D 重製版 <i></i> 群雄割據，天下歸一</p>
        <div class="title-divider"><span></span><b>◆</b><span></span></div>
      </div>

      <nav class="title-menu" role="menu" aria-label="主選單">
        ${items.map((it, i) => `
          <button class="title-menu-btn ${i === selected ? 'active' : ''} ${it.enabled ? '' : 'disabled'}" data-idx="${i}" data-id="${it.id}" type="button" role="menuitem" ${it.enabled ? '' : 'aria-disabled="true"'}>
            <i class="tmb-mark">◆</i>
            <span class="tmb-label serif">${esc(it.label)}</span>
            <span class="tmb-sub">${esc(it.sub)}</span>
          </button>
        `).join('')}
      </nav>

      <div class="title-foot">
        <div class="title-foot-line"></div>
        <p>原作：SEGA MEGA DRIVE《三國志列傳 亂世群英》1991 年 · 本作為非商業同人 HD-2D 重製，僅供個人學習與研究使用</p>
        <p class="title-ver">v0.1.0 · 純前端 TypeScript + DOM · 無網路字型</p>
      </div>
    `;
    menuEls = Array.from(el.querySelectorAll<HTMLButtonElement>('.title-menu-btn'));
    menuEls.forEach(b => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        const item = items[idx];
        if (!item.enabled) { store.toast('尚無可用存檔', 'info'); return; }
        selected = idx; render(); act(item.id);
      });
      b.addEventListener('mouseenter', () => {
        if (Number(b.dataset.idx) !== selected) { selected = Number(b.dataset.idx); paintActive(); }
      });
    });
    paintActive();
  }

  function paintActive(): void {
    menuEls.forEach((b, i) => b.classList.toggle('active', i === selected));
  }

  function act(id: string): void {
    switch (id) {
      case 'new': app.go('scenario', { returnTo: 'title' }); break;
      case 'continue': {
        const st = store.load('auto');
        if (!st) { store.toast('尚無自動存檔', 'bad'); return; }
        void preloadCustomPortraits(st).then(() => {
          store.setState(st); app.renderer.setState(); app.go('main');
          store.toast('已載入自動存檔', 'good');
        });
        break;
      }
      case 'load': openSaveLoadPanel(app, { mode: 'load', onLoaded: () => app.go('main') }); break;
      case 'custom': openCustomOfficerManager(app, { onChange: () => { render(); } }); break;
      case 'settings': openSettingsPanel(app); break;
      case 'help': openHelpPanel(app); break;
      case 'about': openAboutPanel(app); break;
    }
  }

  el.addEventListener('keydown', ev => {
    if (!el.classList.contains('is-active')) return;
    if (ev.key === 'ArrowDown') { ev.preventDefault(); selected = (selected + 1) % menuEls.length; paintActive(); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); selected = (selected - 1 + menuEls.length) % menuEls.length; paintActive(); }
    else if (ev.key === 'Enter') { ev.preventDefault(); menuEls[selected]?.click(); }
  });

  let raf = 0;
  el.addEventListener('pointermove', ev => {
    const r = el.getBoundingClientRect();
    const px = (ev.clientX - r.left) / r.width - 0.5;
    const py = (ev.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--px', px.toFixed(3));
    el.style.setProperty('--py', py.toFixed(3));
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; });
  });

  return {
    el,
    show() { render(); el.classList.add('is-active'); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); },
    hide() { el.classList.remove('is-active'); },
    refresh() { if (el.classList.contains('is-active')) render(); },
  };
}