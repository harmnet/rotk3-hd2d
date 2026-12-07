// ===== 指針/滾輪/雙指輸入 → 相機與互動回調 =====

export interface InputHandlers {
  onDrag(dx: number, dy: number): void;
  onDragStart?(): void;
  onDragEnd?(): void;
  onClick(x: number, y: number): void;
  onDoubleClick?(x: number, y: number): void;
  onHover?(x: number, y: number): void;
  onLeave?(): void;
  onWheel(x: number, y: number, deltaY: number): void;
  onPinch(cx: number, cy: number, factor: number): void;
  isEnabled(): boolean;
}

interface Ptr { x: number; y: number; }

export class PointerInput {
  private el: HTMLCanvasElement;
  private h: InputHandlers;
  private pointers = new Map<number, Ptr>();
  private startX = 0; private startY = 0;
  private lastX = 0; private lastY = 0;
  private moved = false;
  private downAt = 0;
  private pinchDist = 0;
  private lastTap = 0; private lastTapX = 0; private lastTapY = 0;
  private hadMulti = false;
  private disposed = false;

  constructor(el: HTMLCanvasElement, handlers: InputHandlers) {
    this.el = el;
    this.h = handlers;
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', this.onDown);
    el.addEventListener('pointermove', this.onMove);
    el.addEventListener('pointerup', this.onUp);
    el.addEventListener('pointercancel', this.onCancel);
    el.addEventListener('pointerleave', this.onLeave);
    el.addEventListener('wheel', this.onWheel, { passive: false });
    el.addEventListener('contextmenu', this.onContext);
  }

  destroy(): void {
    if (this.disposed) return;
    this.disposed = true;
    const el = this.el;
    el.removeEventListener('pointerdown', this.onDown);
    el.removeEventListener('pointermove', this.onMove);
    el.removeEventListener('pointerup', this.onUp);
    el.removeEventListener('pointercancel', this.onCancel);
    el.removeEventListener('pointerleave', this.onLeave);
    el.removeEventListener('wheel', this.onWheel);
    el.removeEventListener('contextmenu', this.onContext);
  }

  private local(e: PointerEvent | WheelEvent | MouseEvent): { x: number; y: number } {
    const r = this.el.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  private onContext = (e: Event) => { e.preventDefault(); };

  private onDown = (e: PointerEvent) => {
    if (!this.h.isEnabled()) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    const p = this.local(e);
    this.pointers.set(e.pointerId, p);
    try { this.el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    if (this.pointers.size === 1) {
      this.startX = this.lastX = p.x;
      this.startY = this.lastY = p.y;
      this.moved = false;
      this.downAt = performance.now();
      this.h.onDragStart?.();
    } else if (this.pointers.size === 2) {
      this.hadMulti = true;
      const pts = [...this.pointers.values()];
      this.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
  };

  private onMove = (e: PointerEvent) => {
    if (!this.h.isEnabled()) return;
    const p = this.local(e);
    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, p);
    this.h.onHover?.(p.x, p.y);
    if (this.pointers.size === 1) {
      const dx = p.x - this.lastX;
      const dy = p.y - this.lastY;
      if (!this.moved && Math.hypot(p.x - this.startX, p.y - this.startY) > 5) this.moved = true;
      if (this.moved) this.h.onDrag(dx, dy);
      this.lastX = p.x; this.lastY = p.y;
    } else if (this.pointers.size >= 2) {
      const pts = [...this.pointers.values()];
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const cx = (pts[0].x + pts[1].x) / 2;
      const cy = (pts[0].y + pts[1].y) / 2;
      const ref = this.pinchDist || d;
      const factor = ref > 4 ? Math.max(0.5, Math.min(2, d / ref)) : 1;
      this.h.onPinch(cx, cy, factor);
      this.pinchDist = d;
      this.lastX = cx; this.lastY = cy;
    }
  };

  private onUp = (e: PointerEvent) => {
    const p = this.local(e);
    const wasMulti = this.pointers.size > 1 || this.hadMulti;
    this.pointers.delete(e.pointerId);
    try { this.el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    if (this.pointers.size === 0) {
      const dur = performance.now() - this.downAt;
      if (!this.moved && !wasMulti && dur < 600) {
        const now = performance.now();
        const isDouble = now - this.lastTap < 340 && Math.hypot(p.x - this.lastTapX, p.y - this.lastTapY) < 26;
        if (isDouble) {
          this.lastTap = 0;
          this.h.onDoubleClick?.(p.x, p.y);
        } else {
          this.lastTap = now; this.lastTapX = p.x; this.lastTapY = p.y;
          this.h.onClick(p.x, p.y);
        }
      }
      this.h.onDragEnd?.();
      this.hadMulti = false;
      this.moved = false;
    } else if (this.pointers.size === 1) {
      const pts = [...this.pointers.values()];
      this.lastX = pts[0].x; this.lastY = pts[0].y;
    }
  };

  private onCancel = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    if (this.pointers.size === 0) { this.hadMulti = false; this.h.onDragEnd?.(); }
  };

  private onLeave = () => { this.h.onLeave?.(); };

  private onWheel = (e: WheelEvent) => {
    if (!this.h.isEnabled()) return;
    e.preventDefault();
    const p = this.local(e);
    this.h.onWheel(p.x, p.y, e.deltaY);
  };
}
