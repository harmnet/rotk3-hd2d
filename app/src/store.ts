import type { GameData, GameState, GameEvent } from './types';
import type { AssetBank } from './assets';
import { registerCustomOfficer } from './portraits';
import { sanitizeState, syncMapCoords } from './engine/state';

export type ScreenId = 'title' | 'scenario' | 'main' | 'city' | 'army' | 'battle' | 'duel' | 'officer' | 'ending' | 'help';

export interface Toast { text: string; tone?: 'info'|'good'|'bad'; ttl?: number; }
export interface StoreEventMap {
  state: GameState;
  toast: Toast;
  screen: ScreenId;
  event: GameEvent;
  battle: unknown;
  duel: unknown;
  save: void;
}

type Listener<T> = (payload: T) => void;

export class Store {
  data: GameData;
  assets: AssetBank;
  state: GameState | null = null;
  screen: ScreenId = 'title';
  private listeners: { [K in keyof StoreEventMap]?: Set<Listener<StoreEventMap[K]>> } = {};

  constructor(data: GameData, assets: AssetBank) {
    this.data = data;
    this.assets = assets;
  }

  on<K extends keyof StoreEventMap>(type: K, fn: Listener<StoreEventMap[K]>): () => void {
    (this.listeners[type] ??= new Set()).add(fn);
    return () => this.listeners[type]?.delete(fn);
  }
  emit<K extends keyof StoreEventMap>(type: K, payload: StoreEventMap[K]): void {
    this.listeners[type]?.forEach(fn => fn(payload));
  }
  setState(s: GameState): void {
    this.state = s;
    // 自訂武將：註冊外觀，讓頭像生成器可即時繪製
    try {
      for (const o of Object.values(s.officers)) {
        if (o.appearance) registerCustomOfficer(o.name, o.stats, o.appearance, o.portraitPath);
      }
    } catch { /* ignore */ }
    this.emit('state', s);
  }
  setScreen(screen: ScreenId): void {
    this.screen = screen;
    this.emit('screen', screen);
  }
  toast(text: string, tone: Toast['tone'] = 'info', ttl = 2600): void {
    this.emit('toast', { text, tone, ttl });
  }

  // ===== 存档 =====
  save(slot = 'auto'): void {
    if (!this.state) return;
    try { sanitizeState(this.state); } catch { /* ignore */ }
    try {
      localStorage.setItem('rotk3hd2d.save.' + slot, JSON.stringify({ v: 1, savedAt: Date.now(), state: this.state }));
      this.emit('save', undefined as void);
    } catch (e) { console.warn('save failed', e); }
  }
  load(slot = 'auto'): GameState | null {
    try {
      const raw = localStorage.getItem('rotk3hd2d.save.' + slot);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      const state = obj.state as GameState;
      try { sanitizeState(state); } catch (e) { console.warn('sanitize failed', e); }
      // 城池座標對齊最新地理資料（統一 0..1000），並修復部隊座標／路線
      try { syncMapCoords(state, this.data.cities); } catch (e) { console.warn('map sync failed', e); }
      try { sanitizeState(state); } catch (e) { console.warn('sanitize failed', e); }
      return state;
    } catch { return null; }
  }
  hasSave(slot = 'auto'): boolean { return !!localStorage.getItem('rotk3hd2d.save.' + slot); }
  clearSave(slot = 'auto'): void { localStorage.removeItem('rotk3hd2d.save.' + slot); }
}

export function formatDate(s: GameState): string { return `${s.year}年 ${s.month}月`; }