// ===== 兵種/主將精靈庫（預處理去黑底 + 內容裁切 + 離屏染色/縮放快取） =====
// 精靈規格：1024² 透明 PNG、主體朝右。載入時：
//   1) 縮到 512² 並把「純黑不透光」像素轉為透明（去掉 AI 生成時的黑色楔形底）
//   2) 計算 alpha 邊界框與腳底重心（自動對齊地面）
//   3) 依「兵種 + 勢力色 + 目標高度」離屏裁切/縮放/染色，執行時只 drawImage
// 缺圖時 has() 為 false，battleview / duelview 走程序化人形兜底。

import type { Store } from '../store';
import type { AssetKey } from '../assets';
import { createCanvas, ctx2d } from './procgen';

export type UnitKind =
  | 'unit_infantry_a' | 'unit_infantry_b' | 'unit_archer_a'
  | 'unit_cavalry_a' | 'unit_general_a' | 'duel_rider_a';

const KEYS: Record<UnitKind, AssetKey> = {
  unit_infantry_a: 'unit_infantry_a',
  unit_infantry_b: 'unit_infantry_b',
  unit_archer_a: 'unit_archer_a',
  unit_cavalry_a: 'unit_cavalry_a',
  unit_general_a: 'unit_general_a',
  duel_rider_a: 'duel_rider_a',
};

const PREP = 512; // 預處理解析度（繪製最大約 320px，足夠）

interface Meta {
  tex: HTMLCanvasElement;   // 去黑底後的 512² 畫布
  bx: number; by: number; bw: number; bh: number; // 內容框（PREP 像素）
  footX: number;            // 腳底重心（PREP 像素）
}

export interface UnitTex { c: HTMLCanvasElement; w: number; h: number; foot: number; }

const warned = new Set<string>();

export class UnitBank {
  private metas: Partial<Record<UnitKind, Meta>> = {};
  private cache = new Map<string, UnitTex>();

  constructor(store: Store) {
    for (const kind of Object.keys(KEYS) as UnitKind[]) {
      const img = store.assets?.get?.(KEYS[kind]);
      if (img) {
        const meta = prepare(img as HTMLImageElement);
        if (meta) this.metas[kind] = meta;
      } else if (!warned.has(kind)) {
        warned.add(kind);
        console.warn('[render] 缺少兵種精靈：' + KEYS[kind] + '，使用程序化兜底');
      }
    }
  }

  has(kind: UnitKind): boolean { return !!this.metas[kind]; }
  hasAny(): boolean { return Object.keys(this.metas).length > 0; }

  /** 取得指定內容高度（px，量化到 4px）的染色精靈；回傳腳底錨點 */
  get(kind: UnitKind, color: string, height: number, tintAlpha = 0.16): UnitTex | null {
    const m = this.metas[kind];
    if (!m) return null;
    const h = Math.max(12, Math.round(height / 4) * 4);
    const key = kind + '|' + color + '|' + h + '|' + tintAlpha.toFixed(2);
    const hit = this.cache.get(key);
    if (hit) return hit;
    const aspect = m.bw / Math.max(1, m.bh);
    const w = Math.max(1, Math.round(h * aspect));
    const c = createCanvas(w, h);
    const ctx = ctx2d(c);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
    if (tintAlpha > 0.01 && /^#[0-9a-fA-F]{6}$/.test(color)) {
      ctx.globalCompositeOperation = 'source-atop';
      ctx.globalAlpha = tintAlpha;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, w, h);
    }
    const foot = ((m.footX - m.bx) / Math.max(1, m.bw)) * w;
    const tex: UnitTex = { c, w, h, foot };
    this.cache.set(key, tex);
    return tex;
  }

  /**
   * 軍旗染色：素白旗面染勢力色，保留暗紅旗邊與布料褶皺。
   *  1) 鋪滿勢力色 → 2) multiply 疊精靈（保留明暗）→ 3) destination-in 取精靈 alpha
   *  → 4) 再以 35% source-atop 疊回原圖（救回旗邊紅色與高光）
   */
  getBanner(kind: UnitKind, color: string, height: number, dye = 0.65): UnitTex | null {
    const m = this.metas[kind];
    if (!m) return null;
    const h = Math.max(12, Math.round(height / 4) * 4);
    const key = 'dye|' + kind + '|' + color + '|' + h + '|' + dye.toFixed(2);
    const hit = this.cache.get(key);
    if (hit) return hit;
    const aspect = m.bw / Math.max(1, m.bh);
    const w = Math.max(1, Math.round(h * aspect));
    const c = createCanvas(w, h);
    const ctx = ctx2d(c);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // 1) 底色
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    // 2) multiply 精靈
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
    // 3) 取 alpha
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
    // 4) 疊回部分原圖（旗邊/褶皺）
    ctx.globalCompositeOperation = 'source-atop';
    ctx.globalAlpha = Math.max(0.06, 0.30 - dye * 0.22);
    ctx.drawImage(m.tex, m.bx, m.by, m.bw, m.bh, 0, 0, w, h);
    ctx.globalAlpha = 1;
    const foot = ((m.footX - m.bx) / Math.max(1, m.bw)) * w;
    const tex: UnitTex = { c, w, h, foot };
    this.cache.set(key, tex);
    return tex;
  }

  image(kind: UnitKind): HTMLCanvasElement | null { return this.metas[kind]?.tex ?? null; }

  forget(kind: UnitKind): void {
    delete this.metas[kind];
    for (const key of [...this.cache.keys()]) if (key.startsWith(kind + '|')) this.cache.delete(key);
  }

  destroy(): void { this.cache.clear(); }
}

/** 去黑底 + 內容框 + 腳底重心 */
function prepare(img: HTMLImageElement): Meta | null {
  const tex = createCanvas(PREP, PREP);
  const ctx = ctx2d(tex);
  try {
    ctx.drawImage(img, 0, 0, PREP, PREP);
    const data = ctx.getImageData(0, 0, PREP, PREP);
    const d = data.data;
    // 1) 純黑不透光 → 透明（AI 生成時的包圍黑塊）
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 0 && d[i] + d[i + 1] + d[i + 2] <= 18) d[i + 3] = 0;
    }
    let minX = PREP, minY = PREP, maxX = -1, maxY = -1;
    for (let y = 0; y < PREP; y++) {
      for (let x = 0; x < PREP; x++) {
        if (d[(y * PREP + x) * 4 + 3] > 16) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0 || maxY < 0) return null;
    // 2) 腳底重心：取內容框最下方 8% 的 alpha 加權平均 x
    const footBandTop = Math.max(minY, maxY - Math.round((maxY - minY) * 0.08));
    let sum = 0, wsum = 0;
    for (let y = footBandTop; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const a = d[(y * PREP + x) * 4 + 3];
        if (a > 40) { sum += x * a; wsum += a; }
      }
    }
    const footX = wsum > 0 ? sum / wsum : (minX + maxX) / 2;
    ctx.putImageData(data, 0, 0);
    return { tex, bx: minX, by: minY, bw: maxX - minX + 1, bh: maxY - minY + 1, footX };
  } catch (e) {
    console.warn('[render] 兵種精靈預處理失敗：', e);
    return null;
  }
}
