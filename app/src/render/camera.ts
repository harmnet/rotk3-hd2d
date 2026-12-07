// ===== 地圖相機：緩動、縮放錨點、邊界鉗制 =====

import { clamp } from './rand';

export class Camera {
  /** 當前（渲染用的平滑值） */
  x = 500; y = 500; zoom = 1;
  /** 目標值 */
  tx = 500; ty = 500; tzoom = 1;
  minZoom = 0.72;
  maxZoom = 3.2;
  worldW = 1000;
  worldH = 1000;
  vw = 1440;
  vh = 900;

  setViewport(w: number, h: number): void {
    this.vw = Math.max(1, w);
    this.vh = Math.max(1, h);
  }

  /** 讓世界在 900 個單位內剛好覆蓋螢幕長邊 */
  get baseScale(): number {
    return Math.max(this.vw, this.vh) / 900;
  }
  get scale(): number { return this.zoom * this.baseScale; }

  worldToScreen(x: number, y: number): { x: number; y: number } {
    const s = this.scale;
    return { x: (x - this.x) * s + this.vw / 2, y: (y - this.y) * s + this.vh / 2 };
  }

  screenToWorld(px: number, py: number): { x: number; y: number } {
    const s = this.scale;
    return { x: (px - this.vw / 2) / s + this.x, y: (py - this.vh / 2) / s + this.y };
  }

  /** 目前視窗覆蓋的世界矩形（可帶外擴） */
  viewRect(pad = 0): { x0: number; y0: number; x1: number; y1: number } {
    const s = this.scale;
    const hw = (this.vw / 2) / s + pad;
    const hh = (this.vh / 2) / s + pad;
    return { x0: this.x - hw, y0: this.y - hh, x1: this.x + hw, y1: this.y + hh };
  }

  focus(x: number, y: number, zoom?: number): void {
    this.tx = x;
    this.ty = y;
    if (zoom != null) this.tzoom = clamp(zoom, this.minZoom, this.maxZoom);
    this.clampTarget();
  }

  focusInstant(x: number, y: number, zoom?: number): void {
    this.focus(x, y, zoom);
    if (zoom != null) this.zoom = this.tzoom;
    this.x = this.tx; this.y = this.ty;
  }

  panByScreen(dx: number, dy: number): void {
    const s = this.scale;
    this.tx -= dx / s;
    this.ty -= dy / s;
    this.clampTarget();
  }

  /** 以螢幕點為錨點縮放（滾輪/雙指） */
  zoomAt(px: number, py: number, factor: number): void {
    const nx = clamp(this.tzoom * factor, this.minZoom, this.maxZoom);
    if (Math.abs(nx - this.tzoom) < 1e-5) return;
    const s0 = this.tzoom * this.baseScale;
    const wx = (px - this.vw / 2) / s0 + this.tx;
    const wy = (py - this.vh / 2) / s0 + this.ty;
    this.tzoom = nx;
    const s1 = this.tzoom * this.baseScale;
    this.tx = wx - (px - this.vw / 2) / s1;
    this.ty = wy - (py - this.vh / 2) / s1;
    this.clampTarget();
  }

  /** 雙指：mid 移動 + 縮放 */
  pinch(midX: number, midY: number, factor: number): void {
    this.zoomAt(midX, midY, factor);
  }

  private clampTarget(): void {
    const b = this.clampBounds(this.tzoom);
    this.tx = clamp(this.tx, b.minX, b.maxX);
    this.ty = clamp(this.ty, b.minY, b.maxY);
  }

  /** 邊界：視窗大於世界時居中，否則夾在世界內（不留空白，除非整個地圖都看不完） */
  clampBounds(zoom: number): { minX: number; maxX: number; minY: number; maxY: number } {
    const s = zoom * this.baseScale;
    const hw = (this.vw / 2) / s;
    const hh = (this.vh / 2) / s;
    const minX = hw <= this.worldW / 2 ? hw : this.worldW / 2;
    const maxX = hw <= this.worldW / 2 ? this.worldW - hw : this.worldW / 2;
    const minY = hh <= this.worldH / 2 ? hh : this.worldH / 2;
    const maxY = hh <= this.worldH / 2 ? this.worldH - hh : this.worldH / 2;
    return { minX, maxX, minY, maxY };
  }

  update(dt: number): void {
    const kPan = 1 - Math.exp(-dt * 9.5);
    const kZoom = 1 - Math.exp(-dt * 8.5);
    // 縮放較慢時同步收斂中心
    this.x += (this.tx - this.x) * kPan;
    this.y += (this.ty - this.y) * kPan;
    this.zoom += (this.tzoom - this.zoom) * kZoom;
    if (Math.abs(this.tzoom - this.zoom) < 1e-4) this.zoom = this.tzoom;
    if (Math.abs(this.tx - this.x) < 0.05) this.x = this.tx;
    if (Math.abs(this.ty - this.y) < 0.05) this.y = this.ty;
    this.clampTargetSilent();
  }

  private clampTargetSilent(): void {
    const b = this.clampBounds(this.zoom);
    if (this.x < b.minX || this.x > b.maxX || this.y < b.minY || this.y > b.maxY) {
      this.x = clamp(this.x, b.minX, b.maxX);
      this.y = clamp(this.y, b.minY, b.maxY);
    }
  }
}
