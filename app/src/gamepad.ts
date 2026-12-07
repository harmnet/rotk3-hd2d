// ===== 遊戲手柄支援：Web Gamepad API + 原生橋接（macOS/Android 由原生外殼呼叫 window.__gamepadAction） =====
import type { UiApp } from './ui/core';

type Dir = 'up' | 'down' | 'left' | 'right';
type Action = Dir | 'confirm' | 'back' | 'menu' | 'select' | 'log' | 'roster' | 'tabPrev' | 'tabNext';

const FOCUS_CLASS = 'gp-focus';
let appRef: UiApp | null = null;
let started = false;
let focusedEl: HTMLElement | null = null;
let padName = '';
let lastButtons: boolean[] = [];
let lastDir: Dir | null = null;
let repeatAt = 0;
let indicator: HTMLElement | null = null;
let lastActionName = '';
let lastActionAt = 0;

const BUTTON_ACTIONS: Record<number, Action> = {
  0: 'confirm', 1: 'back', 2: 'log', 3: 'roster',
  4: 'tabPrev', 5: 'tabNext', 8: 'select', 9: 'menu',
  12: 'up', 13: 'down', 14: 'left', 15: 'right',
};

/* ---------- 可聚焦元素與空間導航 ---------- */
function visibleFocusables(): HTMLElement[] {
  const selector = 'button, [role="button"], a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  const all = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const modal = document.querySelector<HTMLElement>('.modal-backdrop.open');
  const active = document.querySelector<HTMLElement>('.ui-screen.is-active');
  return all.filter(el => {
    if (el.disabled) return false;
    if (el.closest('[aria-hidden="true"]')) return false;
    if (modal) { if (!modal.contains(el)) return false; }
    else if (active) { if (!active.contains(el)) return false; }
    else return false;
    const r = el.getBoundingClientRect();
    if (r.width < 3 || r.height < 3) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    if (r.bottom < 0 || r.top > innerHeight + 4 || r.right < 0 || r.left > innerWidth + 4) return false;
    return true;
  });
}

function setFocus(el: HTMLElement | null): void {
  if (focusedEl === el) return;
  if (focusedEl) focusedEl.classList.remove(FOCUS_CLASS);
  focusedEl = el;
  if (el) {
    el.classList.add(FOCUS_CLASS);
    try { el.focus({ preventScroll: true }); } catch { /* ignore */ }
    try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch { /* ignore */ }
  }
}

function preferredFocus(list: HTMLElement[]): HTMLElement | null {
  const preferred = list.find(el => el.matches('.btn.primary, .primary, .sv-lord, .pg-card, .roster-card, .cf-cmd'));
  if (preferred) return preferred;
  const big = list.find(el => {
    if (el.matches('.city-tab, .officer-tab, .cf-step, [data-page], [role="tab"]')) return false;
    const r = el.getBoundingClientRect();
    return r.width >= 64 && r.height >= 30;
  });
  return big || list[0] || null;
}

function ensureFocus(): HTMLElement | null {
  const list = visibleFocusables();
  if (!list.length) { setFocus(null); return null; }
  if (focusedEl && list.includes(focusedEl)) return focusedEl;
  const auto = preferredFocus(list);
  setFocus(auto);
  return auto;
}

function moveFocus(dir: Dir): void {
  const list = visibleFocusables();
  if (!list.length) return;
  const cur = ensureFocus();
  if (!cur) return;
  const cr = cur.getBoundingClientRect();
  const cx = cr.left + cr.width / 2;
  const cy = cr.top + cr.height / 2;
  let best: HTMLElement | null = null;
  let bestScore = Infinity;
  for (const el of list) {
    if (el === cur) continue;
    const r = el.getBoundingClientRect();
    const ex = r.left + r.width / 2;
    const ey = r.top + r.height / 2;
    const dx = ex - cx;
    const dy = ey - cy;
    let primary = 0, perp = 0;
    if (dir === 'left') { if (dx >= -3) continue; primary = -dx; perp = Math.abs(dy); }
    else if (dir === 'right') { if (dx <= 3) continue; primary = dx; perp = Math.abs(dy); }
    else if (dir === 'up') { if (dy >= -3) continue; primary = -dy; perp = Math.abs(dx); }
    else { if (dy <= 3) continue; primary = dy; perp = Math.abs(dx); }
    if (perp > primary * 3.2) continue;
    const score = primary + perp * 1.35;
    if (score < bestScore) { bestScore = score; best = el; }
  }
  if (best) setFocus(best);
}

function clickFocused(): void {
  const el = ensureFocus();
  if (!el) return;
  if (el instanceof HTMLInputElement && el.type === 'range') {
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }
  try { (el as HTMLElement).click(); } catch { /* ignore */ }
}

function findButton(pattern: RegExp): HTMLElement | null {
  const modal = document.querySelector<HTMLElement>('.modal-backdrop.open');
  const scope: ParentNode = modal || document.body;
  const buttons = Array.from(scope.querySelectorAll<HTMLElement>('button, [role="button"], .list-menu button, [data-act]'));
  return buttons.find(b => pattern.test((b.textContent || '').replace(/\s+/g, '')) && b.getBoundingClientRect().width > 2) || null;
}

function pressLog(): void {
  const b = findButton(/日誌|軍報/) || findButton(/戰報/);
  if (b) b.click();
}

function pressRoster(): void {
  const b = findButton(/武將名冊/) || findButton(/武將一覽/);
  if (b) { b.click(); return; }
  const overview = findButton(/^一覽/);
  if (overview) {
    overview.click();
    setTimeout(() => {
      const b = findButton(/武將一覽/);
      if (b) { b.click(); setTimeout(autoFocus, 250); }
      else autoFocus();
    }, 250);
  }
}

function pressMenu(): void {
  const b = findButton(/^☰$/) || findButton(/系統/) || findButton(/^選單/);
  if (b) { b.click(); return; }
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
}

function cycleTab(step: number): void {
  const next = document.querySelector<HTMLElement>('[data-page="next"]');
  const prev = document.querySelector<HTMLElement>('[data-page="prev"]');
  if (next && prev && step > 0) { next.click(); return; }
  if (next && prev && step < 0) { prev.click(); return; }
  const tabs = Array.from(document.querySelectorAll<HTMLElement>('.city-tab, .officer-tab, .cf-step, .tab, [role="tab"]'))
    .filter(t => t.getBoundingClientRect().width > 2);
  if (!tabs.length) {
    moveFocus(step > 0 ? 'right' : 'left');
    return;
  }
  const idx = tabs.findIndex(t => t.classList.contains('active') || t.getAttribute('aria-selected') === 'true');
  const n = tabs.length;
  const target = (idx < 0 ? 0 : (idx + step + n) % n);
  tabs[target]?.click();
}

function autoFocus(): void {
  if (!padName) return;
  // 不要搶走正在輸入的欄位焦點
  const ae = document.activeElement as HTMLElement | null;
  if (ae && ae !== document.body && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) {
    const r = ae.getBoundingClientRect();
    if (r.width > 2 && r.height > 2) return;
  }
  const list = visibleFocusables();
  if (!list.length) return;
  if (focusedEl && list.includes(focusedEl)) return;
  const p = preferredFocus(list);
  if (p) setFocus(p);
}

export function gamepadAction(action: Action): void {
  if (!appRef) return;
  // 原生橋接與 Web Gamepad API 可能同時觸發：40ms 內同動作去重
  const nowMs = performance.now();
  if (action === lastActionName && nowMs - lastActionAt < 45) return;
  lastActionName = action;
  lastActionAt = nowMs;
  if (action === 'up' || action === 'down' || action === 'left' || action === 'right') { moveFocus(action); return; }
  if (action === 'confirm') { clickFocused(); return; }
  if (action === 'back') {
    const modal = document.querySelector('.modal-backdrop.open');
    if (modal) { appRef.modal.closeTop(); return; }
    const screen = appRef.store.screen;
    if (screen === 'title' || screen === 'ending') return;
    if (screen === 'setup') { appRef.go('title'); return; }
    if (screen === 'battle' || screen === 'duel') {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      return;
    }
    appRef.back();
    return;
  }
  if (action === 'menu') { pressMenu(); return; }
  if (action === 'log') { pressLog(); return; }
  if (action === 'roster') { pressRoster(); return; }
  if (action === 'select') { findButton(/操作說明|說明/)?.click(); return; }
  if (action === 'tabPrev') { cycleTab(-1); return; }
  if (action === 'tabNext') { cycleTab(1); return; }
}

/* ---------- 瀏覽器 Gamepad API ---------- */
function poll(now: number): void {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const pad = Array.from(pads).find(p => p && p.connected) || null;
  if (!pad) {
    if (padName) {
      padName = '';
      setIndicator('');
      try { window.dispatchEvent(new CustomEvent('rotk:gamepad', { detail: { connected: false } })); } catch { /* ignore */ }
    }
    lastButtons = [];
    lastDir = null;
    return;
  }
  if (pad.id !== padName) {
    padName = pad.id;
    setIndicator(pad.id);
    appRef?.store.toast('遊戲手柄已連接：' + shortName(pad.id), 'good', 3200);
    setTimeout(autoFocus, 350);
    try { window.dispatchEvent(new CustomEvent('rotk:gamepad', { detail: { connected: true, name: pad.id } })); } catch { /* ignore */ }
  }
  const buttons = pad.buttons.map(b => !!b && (typeof b === 'object' ? b.pressed || b.value > 0.5 : b > 0.5));
  // 邊緣觸發
  buttons.forEach((pressed, idx) => {
    const was = lastButtons[idx];
    if (pressed && !was) {
      const act = BUTTON_ACTIONS[idx];
      if (act) gamepadAction(act);
    }
  });
  // 左搖桿/十字鍵方向（含長按連發）
  const ax = pad.axes || [];
  const x = ax[0] || 0, y = ax[1] || 0;
  const dz = 0.5;
  let dir: Dir | null = null;
  if (Math.abs(x) > dz || Math.abs(y) > dz) {
    if (Math.abs(x) > Math.abs(y)) dir = x > 0 ? 'right' : 'left';
    else dir = y > 0 ? 'down' : 'up';
  }
  if (!dir) {
    if (buttons[14]) dir = 'left';
    else if (buttons[15]) dir = 'right';
    else if (buttons[12]) dir = 'up';
    else if (buttons[13]) dir = 'down';
  }
  if (dir !== lastDir) {
    lastDir = dir;
    if (dir) { gamepadAction(dir); repeatAt = now + 280; }
  } else if (dir && now >= repeatAt) {
    gamepadAction(dir);
    repeatAt = now + 90;
  }
  lastButtons = buttons;
}

function shortName(id: string): string {
  const m = id.match(/\(([^)]+)\)/);
  return (m ? m[1] : id).slice(0, 28);
}

function setIndicator(name: string): void {
  if (!name) { indicator?.classList.remove('on'); return; }
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.className = 'gp-indicator';
    document.getElementById('ui-root')?.appendChild(indicator);
  }
  indicator.textContent = '🎮 ' + shortName(name);
  indicator.classList.add('on');
}

export function initGamepad(app: UiApp): void {
  if (started) return;
  started = true;
  appRef = app;
  (window as any).__gamepadAction = (a: string) => gamepadAction(a as Action);
  (window as any).__gamepadConnected = (name?: string) => {
    padName = name || 'native';
    setIndicator(padName);
    app.store.toast('遊戲手柄已連接', 'good', 3000);
    setTimeout(autoFocus, 350);
  };
  (window as any).__gamepadDisconnected = () => { padName = ''; setIndicator(''); };
  window.addEventListener('gamepadconnected', (ev: Event) => {
    const id = (ev as any).gamepad?.id || 'gamepad';
    padName = id; setIndicator(id);
    app.store.toast('遊戲手柄已連接：' + shortName(id), 'good', 3200);
  });
  window.addEventListener('gamepaddisconnected', () => { padName = ''; setIndicator(''); });
  // 畫面/彈窗變化時自動把焦點放到第一個主要操作
  let focusTimer: number | null = null;
  const obs = new MutationObserver(() => {
    if (!padName) return;
    if (focusTimer) window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(() => { focusTimer = null; autoFocus(); }, 120);
  });
  const target = document.getElementById('ui-root');
  if (target) obs.observe(target, { childList: true, subtree: true });

  const tick = (now: number) => {
    try { poll(now); } catch { /* ignore */ }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  // 定期清除不存在的聚焦元素
  setInterval(() => {
    if (focusedEl && !document.contains(focusedEl)) setFocus(null);
    if (padName && !indicator?.classList.contains('on')) setIndicator(padName);
  }, 1500);
}
