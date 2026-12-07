// ===== UI 總入口：螢幕路由、全域鍵盤、toast =====
import type { Store, ScreenId } from '../store';
import type { WorldRenderer } from '../render';
import type { UiApp, UiNav, UiSettings, ScreenView } from './core';
import { ModalLayer, esc } from './core';
import { initGamepad } from '../gamepad';
import { createTitleScreen } from './title';
import { createSetupScreen } from './setup';
import { applySettings } from './system';
import { createMainScreen } from './hud';
import { createCityScreen } from './city';
import { createOfficerScreen } from './officer';
import { createArmyScreen } from './army';
import { createBattleScreen } from './battle';
import { createDuelScreen } from './duel';
import { createEndingScreen } from './ending';
import { playSfx } from '../audio';

const SETTINGS_KEY = 'rotk3hd2d.ui.settings.v1';

function loadSettings(): UiSettings {
  const defaults: UiSettings = { sound: false, animSpeed: 'normal', fontScale: 1, mapPins: true, originalCompat: false };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch { return defaults; }
}

function createStubScreen(label: string, app: () => UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen stub-screen';
  el.innerHTML = `<div class="stub-inner gold-frame"><h2 class="serif">${esc(label)}</h2><p>此界面正在施工中……</p><button class="btn" type="button">返回</button></div>`;
  el.querySelector('button')!.addEventListener('click', () => app().back());
  return { el, show() { el.classList.add('is-active'); }, hide() { el.classList.remove('is-active'); } };
}

export function mountUi(store: Store, renderer: WorldRenderer): void {
  let portraitRefreshQueued = false;
  window.addEventListener('rotk:portraits', () => {
    if (portraitRefreshQueued) return;
    portraitRefreshQueued = true;
    requestAnimationFrame(() => {
      portraitRefreshQueued = false;
      try { refresh(); } catch { /* ignore */ }
    });
  });
  const root = document.getElementById('ui-root');
  if (!root) return;
  root.innerHTML = '';

  const settings = loadSettings();
  const screens: Partial<Record<ScreenId, ScreenView>> = {};
  let current: ScreenId | null = null;
  let initializedOnce = false;

  const app: UiApp = {
    store,
    renderer,
    data: store.data,
    root,
    nav: {},
    modal: new ModalLayer(root),
    settings,
    go(id: ScreenId, nav?: UiNav) {
      if (nav) app.nav = { ...app.nav, ...nav };
      store.setScreen(id);
    },
    back() {
      const to = app.nav.returnTo || 'main';
      app.nav.returnTo = undefined;
      store.setScreen(to);
    },
    refresh() {
      if (store.state) store.setState(store.state);
    },
    saveSettings() {
      try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(app.settings)); } catch { /* ignore */ }
    },
  };

  // ---- 遊戲手柄（Web Gamepad API／原生橋接共用） ----
  initGamepad(app);

  // ---- 滑鼠：右鍵＝返回／關閉面板（左鍵點擊、滾輪縮放、拖曳地圖原本已支援） ----
  window.addEventListener('contextmenu', (ev) => {
    ev.preventDefault();
    try {
      if (app.modal.depth > 0) { app.modal.closeTop(); return; }
      const screen = store.screen;
      if (screen === 'title' || screen === 'ending') return;
      if (screen === 'setup') { app.go('title'); return; }
      if (screen === 'battle' || screen === 'duel') {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        return;
      }
      app.back();
    } catch { /* ignore */ }
  });

  // ---- 建立畫面 ----
  screens.title = createTitleScreen(app);
  screens.scenario = createSetupScreen(app);
  screens.main = createMainScreen(app);
  screens.city = createCityScreen(app);
  screens.officer = createOfficerScreen(app);
  screens.army = createArmyScreen(app);
  screens.battle = createBattleScreen(app);
  screens.duel = createDuelScreen(app);
  screens.ending = createEndingScreen(app);
  screens.help = createStubScreen('操作說明', () => app);

  for (const key of Object.keys(screens) as ScreenId[]) {
    const view = screens[key]!;
    view.el.dataset.screen = key;
    root.appendChild(view.el);
  }

  // modal layer 需位於所有畫面之上
  root.appendChild(app.modal.layer);

  // ---- toast ----
  // 墨暈轉場
  const ink = document.createElement('div');
  ink.className = 'ink-transition';
  root.appendChild(ink);
  function inkFlash(): void {
    const img = store.assets.get('ink_splash' as any);
    if (img && img.src) ink.style.backgroundImage = "url('" + img.src + "')";
    ink.classList.remove('flash');
    void (ink as HTMLElement).offsetWidth;
    ink.classList.add('flash');
  }

  const toastLayer = document.createElement('div');
  toastLayer.className = 'toast-layer';
  root.appendChild(toastLayer);
  store.on('toast', (t) => {
    const node = document.createElement('div');
    node.className = 'toast tone-' + (t.tone || 'info');
    node.innerHTML = `<i class="toast-mark"></i><span>${esc(t.text)}</span>`;
    toastLayer.appendChild(node);
    requestAnimationFrame(() => node.classList.add('in'));
    const ttl = t.ttl || 2600;
    setTimeout(() => {
      node.classList.remove('in');
      node.classList.add('out');
      setTimeout(() => node.remove(), 320);
    }, ttl);
  });

  // ---- 畫面切換 ----
  function activate(id: ScreenId): void {
    if (current === id) {
      screens[id]?.refresh?.();
      return;
    }
    if (initializedOnce) inkFlash();
    if (current && screens[current]) {
      screens[current]!.el.classList.remove('is-active');
      screens[current]!.hide();
    }
    current = id;
    initializedOnce = true;
    const view = screens[id];
    if (view) {
      view.el.classList.add('is-active');
      view.show();
      view.el.setAttribute('tabindex', '-1');
    }
    root.dataset.activeScreen = id;
  }

  store.on('screen', (id) => activate(id));
  store.on('state', () => {
    if (current) screens[current]?.refresh?.();
  });

  // ---- 全域鍵盤 ----
  window.addEventListener('keydown', (ev) => {
    const modalOpen = app.modal.depth > 0;
    if (ev.key === 'Escape') {
      if (modalOpen) { ev.preventDefault(); app.modal.closeTop(); return; }
      if (current === 'title') return;
      if (current === 'setup') { ev.preventDefault(); app.go('title'); return; }
      if (current === 'city' || current === 'officer' || current === 'army') { ev.preventDefault(); app.back(); return; }
      if (current === 'main') { ev.preventDefault(); app.modal.closeAll(); app.store.toast('按下方「系統」可存檔或回標題'); return; }
      return;
    }
    if (ev.key === 'Enter' && modalOpen) {
      const btn = app.modal.layer.querySelector('.modal-backdrop.open .modal-panel .modal-btn.primary') as HTMLButtonElement | null;
      const activeEl = document.activeElement as HTMLElement | null;
      if (btn && activeEl && activeEl.tagName !== 'BUTTON') { ev.preventDefault(); btn.click(); }
    }
  });

  // ---- 全域按鈕音效（觸屏亦可觸發） ----
  document.addEventListener('pointerup', (ev) => {
    const t = ev.target as HTMLElement | null;
    if (!t) return;
    const btn = t.closest('button, [data-act], [data-cmd], [data-opt]') as HTMLElement | null;
    if (!btn) return;
    try {
      if (btn.classList.contains('primary') || btn.classList.contains('modal-btn')) playSfx('confirm');
      else playSfx('click');
    } catch { /* ignore */ }
  }, { passive: true });

  // ---- 初始畫面 ----
  applySettings(app);
  const initial = store.screen || 'title';
  activate(initial);
  (window as any).__ROTK_UI = app;
  (window as any).__ROTK_SCREENS = screens;
}