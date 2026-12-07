// ===== UI 核心工具：DOM、彈窗、頭像、資產兜底、格式化 =====
import type { Store, ScreenId } from '../store';
import type { WorldRenderer } from '../render';
import type { AssetKey } from '../assets';
import type { GameData, GameState, OfficerState, CityState, FactionState } from '../types';

export interface UiSettings {
  sound: boolean;
  animSpeed: 'slow' | 'normal' | 'fast';
  fontScale: number;      // 0.9 / 1 / 1.1
  mapPins: boolean;
  originalCompat: boolean;
}

export interface UiNav {
  cityId?: number;
  returnTo?: ScreenId;
  officerIds?: number[];
  officerIndex?: number;
  officerTitle?: string;
  battle?: unknown;
  duel?: unknown;
  ending?: 'victory' | 'defeat';
  score?: number;
  category?: string;
}

export interface UiApp {
  store: Store;
  renderer: WorldRenderer;
  data: GameData;
  root: HTMLElement;
  nav: UiNav;
  modal: ModalLayer;
  settings: UiSettings;
  go(id: ScreenId, nav?: UiNav): void;
  back(): void;
  refresh(): void;
  saveSettings(): void;
}

export interface ScreenView {
  el: HTMLElement;
  show(): void;
  hide(): void;
  refresh?(): void;
}

// ---------- 基礎 ----------
export function esc(s: unknown): string {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, html?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (html != null) node.innerHTML = html;
  return node;
}

export function fmt(n: number | null | undefined): string {
  if (n == null || !isFinite(n)) return '—';
  return Math.round(n).toLocaleString('zh-Hant');
}

/** 1.2萬 / 3,400 */
export function fmtWan(n: number | null | undefined): string {
  if (n == null || !isFinite(n)) return '—';
  if (Math.abs(n) >= 10000) return (n / 10000).toFixed(n % 10000 === 0 ? 0 : 1) + '萬';
  return fmt(n);
}

export function clamp(n: number, min: number, max: number): number { return Math.max(min, Math.min(max, n)); }

export function monthLabel(m: number): string {
  return ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'][m] || (m + '月');
}

export function pct(n: number): string { return Math.round(n) + '%'; }

export function signed(n: number): string { return (n > 0 ? '+' : '') + n; }

export function seasonClass(m: number): string {
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
}

export function difficultyLabel(d: number): string { return ['', '初級', '中級', '高級'][d] || '初級'; }
export const ANIM_OPTIONS = [
  { value: 'on', label: '要看' },
  { value: 'off', label: '不要看' },
] as const;
export const SPEED_OPTIONS = [
  { value: 'slow', label: '慢' },
  { value: 'normal', label: '普通' },
  { value: 'fast', label: '快' },
] as const;

export function speedLabel(v: string): string { return v === 'slow' ? '慢' : v === 'fast' ? '快' : '普通'; }

// ---------- 資產 ----------
export function assetUrl(app: UiApp, key: AssetKey): string | null {
  const img = app.store.assets.get(key);
  return img && img.src ? img.src : null;
}

/** 有圖則回傳 style，缺圖回傳空字串（由 CSS 漸變兜底） */
export function bgStyle(app: UiApp, key: AssetKey): string {
  const url = assetUrl(app, key);
  return url ? `style="background-image:url('${url}')"` : '';
}

const canvasUrlCache = new Map<string, string>();
export function portraitUrl(app: UiApp, name: string): string | null {
  const src = app.store.assets.portrait(name);
  if (!src) return null;
  if (src instanceof HTMLCanvasElement) {
    let url = canvasUrlCache.get(name);
    if (!url) { url = src.toDataURL('image/png'); canvasUrlCache.set(name, url); }
    return url;
  }
  return (src as HTMLImageElement).src || null;
}

/** 頭像：有圖用圖，缺圖用姓氏印章 */
export function portraitHtml(app: UiApp, name: string, size = 40, cls = ''): string {
  const url = portraitUrl(app, name);
  const dim = `--ps:${size}px`;
  if (url) {
    return `<span class="pt-frame ${cls}" style="${dim}"><img class="pt-img" src="${url}" alt="${esc(name)}" draggable="false"/></span>`;
  }
  const ch = (name || '？').slice(0, 1);
  return `<span class="pt-frame pt-seal ${cls}" style="${dim}" aria-label="${esc(name)}"><b>${esc(ch)}</b></span>`;
}

// ---------- 勢力 / 官職 ----------
export function factionColor(app: UiApp, name: string | null | undefined): string {
  if (!name) return '#8a8170';
  const st = app.store.state;
  const fromState = st?.factions?.[name]?.color;
  if (fromState) return fromState;
  return app.data.factions.find(f => f.name === name)?.color || '#8a8170';
}

export function factionAccent(app: UiApp, name: string | null | undefined): string {
  if (!name) return '#c9bd9a';
  const st = app.store.state;
  const fromState = st?.factions?.[name]?.accent;
  if (fromState) return fromState;
  return app.data.factions.find(f => f.name === name)?.accent || '#c9bd9a';
}

export function flagHtml(app: UiApp, name: string | null | undefined, cls = ''): string {
  const color = factionColor(app, name);
  return `<i class="flag ${cls}" style="--fc:${color}" title="${esc(name || '空城')}"></i>`;
}

export const OFFICE_CIVIL = ['', '丞相', '尚書令', '司徒', '侍中', '文官'];
export const OFFICE_MILITARY = ['', '大將軍', '車騎將軍', '驃騎將軍', '偏將軍', '武官'];

export function officeName(o: OfficerState | null | undefined): string {
  if (!o) return '—';
  const lvl = Math.max(1, Math.min(5, Math.round((o.civilRank || 100) / 100) + 1));
  if ((o.militaryRank || 0) > (o.civilRank || 0)) return OFFICE_MILITARY[Math.min(5, lvl)];
  return OFFICE_CIVIL[Math.min(5, lvl)];
}

// ---------- 彈窗 ----------
interface ModalAction { label: string; cls?: string; onClick?: (e: Event) => void; primary?: boolean; close?: boolean; disabled?: boolean; }
export interface ModalOptions {
  title?: string;
  subtitle?: string;
  body: string | HTMLElement;
  footer?: string | HTMLElement;
  actions?: ModalAction[];
  width?: number | string;
  className?: string;
  dismissible?: boolean;
  onClose?: () => void;
  headExtra?: string;
}

export interface ModalHandle {
  el: HTMLElement;
  body: HTMLElement;
  footer: HTMLElement;
  close(): void;
  setBody(v: string | HTMLElement): void;
  setFooter(v: string | HTMLElement): void;
  setTitle(t: string): void;
}

export class ModalLayer {
  readonly layer: HTMLElement;
  private stack: { backdrop: HTMLElement; handle: ModalHandle; onClose?: () => void }[] = [];
  constructor(root: HTMLElement) {
    this.layer = el('div', 'modal-layer');
    root.appendChild(this.layer);
  }
  get depth(): number { return this.stack.length; }

  open(opts: ModalOptions): ModalHandle {
    const backdrop = el('div', 'modal-backdrop');
    const panel = el('div', 'modal-panel gold-frame ' + (opts.className || ''));
    const w = typeof opts.width === 'number' ? opts.width + 'px' : (opts.width || '720px');
    panel.style.setProperty('--mw', w);
    const head = el('div', 'modal-head');
    head.innerHTML = `
      <div class="modal-head-txt">
        <h3 class="serif">${esc(opts.title || '')}</h3>
        ${opts.subtitle ? `<p>${opts.subtitle}</p>` : ''}
      </div>
      ${opts.headExtra || ''}
      <button class="modal-x" type="button" aria-label="關閉">✕</button>`;
    const body = el('div', 'modal-body');
    const footer = el('div', 'modal-foot');
    panel.append(head, body, footer);
    backdrop.appendChild(panel);
    this.layer.appendChild(backdrop);

    const handle: ModalHandle = {
      el: panel, body, footer,
      close: () => this.close(handle),
      setBody(v) { if (typeof v === 'string') body.innerHTML = v; else { body.innerHTML = ''; body.appendChild(v); } },
      setFooter(v) { if (typeof v === 'string') footer.innerHTML = v; else { footer.innerHTML = ''; footer.appendChild(v); } },
      setTitle(t) { const h = head.querySelector('h3'); if (h) h.textContent = t; },
    };
    handle.setBody(opts.body);
    if (opts.footer) handle.setFooter(opts.footer);
    if (opts.actions && opts.actions.length) {
      for (const a of opts.actions) {
        const b = el('button', 'btn modal-btn ' + (a.cls || '') + (a.primary ? ' primary' : ''), esc(a.label));
        if (a.disabled) b.classList.add('disabled');
        b.type = 'button';
        b.addEventListener('click', ev => {
          a.onClick?.(ev);
          if (a.close !== false) this.close(handle);
        });
        footer.appendChild(b);
      }
    }
    if (footer.childElementCount === 0) footer.style.display = 'none';

    const x = head.querySelector('.modal-x') as HTMLElement;
    x.addEventListener('click', () => this.close(handle));
    if (opts.dismissible !== false) {
      backdrop.addEventListener('click', ev => { if (ev.target === backdrop) this.close(handle); });
    }

    this.stack.push({ backdrop, handle, onClose: opts.onClose });
    requestAnimationFrame(() => backdrop.classList.add('open'));
    // 自動聚焦主要按鈕
    setTimeout(() => (panel.querySelector('.modal-btn.primary') as HTMLElement | null)?.focus(), 60);
    return handle;
  }

  close(handle: ModalHandle): void {
    const idx = this.stack.findIndex(s => s.handle === handle);
    if (idx < 0) return;
    const [entry] = this.stack.splice(idx, 1);
    entry.backdrop.classList.remove('open');
    entry.backdrop.classList.add('closing');
    entry.onClose?.();
    setTimeout(() => entry.backdrop.remove(), 260);
  }

  closeTop(): boolean {
    const top = this.stack[this.stack.length - 1];
    if (!top) return false;
    this.close(top.handle);
    return true;
  }

  closeAll(): void {
    while (this.stack.length) this.closeTop();
  }
}

export function confirmDialog(app: UiApp, opts: { title?: string; text: string; yes?: string; no?: string; onYes: () => void; onNo?: () => void; icon?: string; yesCls?: string }): ModalHandle {
  return app.modal.open({
    title: opts.title || '確認',
    body: `<div class="confirm-body">${opts.icon ? `<div class="confirm-icon">${opts.icon}</div>` : '<div class="confirm-icon">◆</div>'}<p class="serif confirm-text">${opts.text}</p></div>`,
    actions: [
      { label: opts.no || '取消', cls: 'ghost' },
      { label: opts.yes || '確定', primary: true, cls: opts.yesCls, onClick: () => opts.onYes() },
    ],
  });
}

export function infoDialog(app: UiApp, title: string, text: string, subtitle?: string): ModalHandle {
  return app.modal.open({ title, subtitle, body: `<div class="info-body serif">${text}</div>`, actions: [{ label: '知道了', primary: true }] });
}

// ---------- 片段 ----------
export function statLine(label: string, value: string, cls = ''): string {
  return `<div class="stat-line ${cls}"><span class="sl-label">${esc(label)}</span><span class="sl-val">${value}</span></div>`;
}

export function bar(label: string, value: number, max: number, cls = '', suffix = ''): string {
  const p = clamp(value / max * 100, 0, 100);
  return `<div class="stat-bar ${cls}"><div class="sb-head"><span>${esc(label)}</span><b>${fmt(value)}${suffix}</b></div><div class="sb-track"><i style="width:${p}%"></i></div></div>`;
}

export function officerChip(app: UiApp, o: OfficerState | null, opts: { small?: boolean; onClick?: string } = {}): string {
  if (!o) return '';
  return `<button class="officer-chip ${opts.small ? 'sm' : ''}" data-officer="${o.id}" type="button">
    ${portraitHtml(app, o.name, opts.small ? 28 : 34)}
    <span class="oc-txt"><b>${esc(o.name)}</b><small>Lv${o.level} · 忠${o.loyalty}</small></span>
  </button>`;
}

export function loadingDots(): string {
  return '<span class="dots"><i></i><i></i><i></i></span>';
}

export function backgroundFallbackClass(kind: 'title' | 'battle' | 'duel' | 'victory' | 'defeat' | 'city'): string {
  return 'bg-' + kind;
}