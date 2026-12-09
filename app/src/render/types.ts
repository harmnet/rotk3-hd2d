import type { Store } from '../store';

export interface WorldRenderer {
  setState(): void;
  render(dt: number): void;
  focusCity(cityId: number, instant?: boolean): void;
  screenToWorld(px: number, py: number): { x: number; y: number };
  worldToScreen(x: number, y: number): { x: number; y: number };
  hitTestCity(px: number, py: number): number | null;
  zoomBy(factor: number): void;
  beginPath(): void;
  addPathPoint(x: number, y: number): void;
  endPath(): { x: number; y: number }[];
  cancelPath(): void;
  setInteractive(v: boolean): void;
  /** 播放部隊沿路線推進的演出（點為 0..1 歸一化座標）；回傳演出結束的 Promise */
  playMarch(points: { x: number; y: number }[], opts?: { duration?: number; faction?: string | null; label?: string; armyId?: string | null }): Promise<void>;
  destroy(): void;
}

export interface BattleView {
  setBattle(battle: unknown): void;
  render(dt: number): void;
  playEvent(evt: { type: string; data?: Record<string, unknown> }): void;
  destroy(): void;
}

export interface DuelView {
  setDuel(duel: unknown): void;
  render(dt: number): void;
  /** 可選：UI 在交鋒/受擊/勝負時觸發演出（向後兼容） */
  playEvent?(evt: { type: string; data?: Record<string, unknown> }): void;
  destroy(): void;
}