// ===== HD-2D 戰鬥場景 =====
// 背景 Ken Burns 緩動縮放 + 大氣層 + 雙方軍陣剪影/旗陣 + 箭雨/火計/煙塵 + 傷害飄字 + 震屏。
// 由 UI 在戰鬥推進時調用 playEvent()。Canvas2D 直接輸出，畫面自帶後期感（暖光/暗角/顆粒）。

import type { Store } from '../store';
import type { BattleView } from './types';
import { createCanvas, ctx2d } from './procgen';
import { buildBattleBackground } from './sprites';
import { clamp, lerp, mulberry32 } from './rand';
import { drawNamePlaque, drawOutlinedText, makeDustSprite, makeShadowSprite, rgba, shade } from './gfx';
import { drawHorseman, mixHex } from './horseman';
import { UnitBank, type UnitKind } from './units';
import type { AssetKey } from '../assets';

type Ctx = CanvasRenderingContext2D;
type Tex = HTMLCanvasElement | HTMLImageElement;

interface SideInfo {
  faction: string;
  color: string;
  accent: string;
  troops: number;
  morale: number;
  isAttacker: boolean;
  formation: string;
  officers: number[];
}

interface DustMote { x: number; y: number; vx: number; vy: number; r: number; a: number; ph: number; }
interface Smoke { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; a: number; tone: number; }
interface Ember { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; }
interface Arrow { x0: number; y0: number; x1: number; y1: number; t: number; dur: number; h: number; }
interface FloatText { x: number; y: number; text: string; t: number; max: number; color: string; size: number; }
interface Flame { x: number; y: number; life: number; max: number; r: number; seed: number; }

const EPS = 1e-6;

export class BattleViewImpl implements BattleView {
  private canvas: HTMLCanvasElement;
  private store: Store;
  private ctx: Ctx;
  private cssW = 1; private cssH = 1; private dpr = 1;
  private raf = 0;
  private lastT = 0;
  private time = 0;
  private destroyed = false;
  private lastExternalAt = -1e9;
  private ro: ResizeObserver | null = null;

  private battle: any = null;
  private battleId = '';
  private terrain = 'plain';
  private atk: SideInfo = { faction: '我軍', color: '#8f2f2a', accent: '#e8b47a', troops: 10000, morale: 70, isAttacker: true, formation: 'fishscale', officers: [] };
  private def: SideInfo = { faction: '敵軍', color: '#2f4a7a', accent: '#a8c4e8', troops: 10000, morale: 70, isAttacker: false, formation: 'square', officers: [] };

  private bgs = new Map<string, Tex>();
  private citySieges = new Map<number, Tex>();
  private citySiegeLoading = new Set<number>();
  private battleCityId: number | null = null;
  private grainTex: HTMLCanvasElement;
  private dustTex: HTMLCanvasElement;
  private smokeTex: HTMLCanvasElement;
  private shadowTex: HTMLCanvasElement;
  private units: UnitBank;
  private glowTex: HTMLCanvasElement;

  private dust: DustMote[] = [];
  private smoke: Smoke[] = [];
  private embers: Ember[] = [];
  private arrows: Arrow[] = [];
  private texts: FloatText[] = [];
  private flames: Flame[] = [];
  private shake = 0;
  private flash = 0;
  private flashColor = 'rgba(255,236,200,';
  private zoomPunch = 0;
  private result: { text: string; tone: 'win' | 'lose'; t: number } | null = null;
  private ambientTimer = 3;
  private rnd = mulberry32(4711);

  constructor(canvas: HTMLCanvasElement, store: Store) {
    this.canvas = canvas;
    this.store = store;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Canvas2D unavailable');
    this.ctx = ctx;
    this.units = new UnitBank(store);
    this.grainTex = buildGrain(256);
    this.dustTex = makeDustSprite(32);
    this.shadowTex = makeShadowSprite(96);
    this.smokeTex = makeSmokeSprite(128);
    this.glowTex = makeGlowSprite(128);
    this.resize();
    window.addEventListener('resize', this.onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(canvas);
    }
    this.initAmbient();
    this.lastT = performance.now();
    const loop = (now: number) => {
      if (this.destroyed) return;
      this.raf = requestAnimationFrame(loop);
      if (now - this.lastExternalAt < 120) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastT) / 1000));
      this.lastT = now;
      this.frame(dt);
    };
    this.raf = requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------------- 尺寸/素材

  private resize(): void {
    if (this.destroyed) return;
    const rect = this.canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
    const ch = Math.max(1, Math.round(rect.height || this.canvas.clientHeight || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (cw === this.cssW && ch === this.cssH && this.canvas.width === Math.round(cw * dpr)) return;
    this.cssW = cw; this.cssH = ch; this.dpr = dpr;
    this.canvas.width = Math.max(2, Math.round(cw * dpr));
    this.canvas.height = Math.max(2, Math.round(ch * dpr));
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
    this.initAmbient();
  }
  private onResize = () => this.resize();

  /** 每城專屬攻城背景（assets/hd2d/sieges/siege_<id>.webp），載入中先用通用圖 */
  private citySiegeTex(id: number): Tex | null {
    const hit = this.citySieges.get(id);
    if (hit) return hit;
    if (!this.citySiegeLoading.has(id)) {
      this.citySiegeLoading.add(id);
      const img = new Image();
      img.onload = () => { this.citySieges.set(id, img); this.citySiegeLoading.delete(id); console.log('[siege] onload ok', id, img.naturalWidth); };
      img.onerror = () => { this.citySiegeLoading.delete(id); console.log('[siege] onerror', id, img.src); };
      img.src = 'assets/hd2d/sieges/siege_' + id + '.webp';
    }
    return null;
  }

  private bgFor(terrain: string): Tex {
    if (terrain === 'city' && this.battleCityId != null) {
      const specific = this.citySiegeTex(this.battleCityId);
      if (specific) return specific;
    }
    const key = 'battle_' + (terrain === 'city' ? 'siege' : 'field');
    if (this.bgs.has(key)) return this.bgs.get(key)!;
    const assetKey: AssetKey = terrain === 'city' ? 'battle_siege' : 'battle_field';
    const img = this.store.assets?.get?.(assetKey);
    const tex: Tex = img ?? buildBattleBackground(terrain);
    if (!img) console.warn('[render] 缺少 HD-2D 資產：' + assetKey + '，戰鬥背景使用程序化兜底');
    this.bgs.set(key, tex);
    return tex;
  }

  // ---------------------------------------------------------------- 事件

  setBattle(battle: unknown): void {
    const b = (battle ?? {}) as any;
    this.battle = b;
    this.battleCityId = b && b.cityId != null ? Number(b.cityId) : null;
    const id = String(b.id ?? 'battle');
    const terrain = (b.terrain as string) || 'plain';
    if (id !== this.battleId) {
      this.battleId = id;
      this.result = null;
      this.arrows.length = 0;
      this.flames.length = 0;
      this.texts.length = 0;
      this.smoke.length = 0;
    }
    this.terrain = terrain;
    this.atk = this.sideInfo(b.attacker, true);
    this.def = this.sideInfo(b.defender, false);
    // 戰鬥開始時雙方入場塵土
    this.burstDust(this.cssW * 0.3, this.cssH * 0.80, 10);
    this.burstDust(this.cssW * 0.7, this.cssH * 0.80, 10);
    this.paintNow();
  }

  /** 立即出一幀，讓 UI 切到戰鬥畫面時不會空白 */
  private paintNow(): void {
    if (this.cssW < 2 || this.cssH < 2) return;
    this.frame(1 / 60);
  }

  private sideInfo(side: any, fallbackAttacker: boolean): SideInfo {
    const faction = side?.faction ?? (fallbackAttacker ? '我軍' : '敵軍');
    const st = this.store.state;
    const f = st?.factions?.[faction] ?? this.store.data.factions.find(x => x.name === faction);
    const color = f?.color ?? (fallbackAttacker ? '#8f2f2a' : '#2f4a7a');
    const accent = f?.accent ?? shade(color, 0.45);
    return {
      faction,
      color,
      accent,
      troops: Number(side?.troops ?? 10000),
      morale: Number(side?.morale ?? 70),
      isAttacker: side?.isAttacker ?? fallbackAttacker,
      formation: String(side?.formation ?? 'fishscale'),
      officers: Array.isArray(side?.officers) ? side.officers.map((x: unknown) => Number(x)).filter((x: number) => isFinite(x)) : [],
    };
  }

  playEvent(evt: { type: string; data?: Record<string, unknown> }): void {
    const type = evt?.type ?? 'clash';
    const data = evt?.data ?? {};
    const w = this.cssW, h = this.cssH;
    // 目標側：由 data.side 決定，預設攻擊方施加於守方
    const targetSide = String(data.side ?? '') === 'attacker' ? 'attacker' : 'defender';
    const tx = targetSide === 'attacker' ? w * 0.245 : w * 0.755;
    const ty = h * 0.78;
    if (type === 'tactic') {
      const tactic = String(data.tactic ?? data.Tactic ?? data.name ?? '');
      if (/fire|火/i.test(tactic)) {
        this.fireBurst(tx, ty);
        this.flash = 0.55; this.flashColor = 'rgba(255,168,70,';
        this.shake = Math.max(this.shake, 12);
      } else if (/arrow|箭|rain/i.test(tactic)) {
        this.arrowVolley(tx, ty, 22);
      } else if (/rock|石|siege/i.test(tactic)) {
        this.shake = Math.max(this.shake, 16);
        this.flash = 0.25; this.flashColor = 'rgba(220,190,150,';
        this.burstDust(tx, ty, 26);
      } else {
        this.flash = 0.35; this.flashColor = 'rgba(255,225,170,';
        this.shake = Math.max(this.shake, 8);
        this.burstDust(tx, ty, 14);
      }
      this.spawnText(tx, ty - h * 0.04, String(data.name ?? '計略'), '#f6d98a', 26);
    } else if (type === 'clash') {
      this.shake = Math.max(this.shake, 10);
      this.zoomPunch = 1;
      this.burstDust(w * 0.5, h * 0.76, 22);
      this.spawnText(w * 0.5, h * 0.62, '交戰', '#ffe8b0', 22);
      for (let i = 0; i < 10; i++) this.spawnSmoke(w * (0.42 + this.rnd() * 0.16), h * (0.7 + this.rnd() * 0.1), 0.5);
    } else if (type === 'damage') {
      const amount = Number(data.amount ?? data.damage ?? 0);
      const side = String(data.side ?? 'defender');
      const sx = side === 'attacker' ? w * 0.24 : w * 0.74;
      const sy = h * 0.60;
      const color = side === 'attacker' ? '#ff9a86' : '#ffd98a';
      this.spawnText(sx + (this.rnd() - 0.5) * 60, sy, amount > 0 ? '-' + Math.round(amount) : String(data.text ?? '傷害'), color, 30);
      this.shake = Math.max(this.shake, 7);
      this.burstDust(sx, h * 0.74, 6);
    } else if (type === 'duel') {
      this.flash = 0.8; this.flashColor = 'rgba(255,250,235,';
      this.shake = Math.max(this.shake, 6);
    } else if (type === 'result') {
      const winner = String(data.winner ?? '');
      const playerFaction = this.store.state?.playerFaction ?? '';
      const win = winner !== '' && winner === playerFaction;
      this.result = { text: win ? '勝　利' : winner && winner !== (this.atk.faction) ? '敗　北' : '決　着', tone: win ? 'win' : 'lose', t: 0 };
      this.flash = 0.6; this.flashColor = win ? 'rgba(255,226,160,' : 'rgba(90,120,150,';
    } else if (type === 'arrow') {
      this.arrowVolley(w * 0.7, h * 0.72, 14);
    } else {
      this.flash = 0.2; this.flashColor = 'rgba(255,240,210,';
    }
  }

  // ---------------------------------------------------------------- 粒子生成

  private initAmbient(): void {
    this.dust = [];
    for (let i = 0; i < 70; i++) {
      this.dust.push({ x: this.rnd(), y: this.rnd(), vx: 2 + this.rnd() * 8, vy: -3 - this.rnd() * 8, r: 0.5 + this.rnd() * 1.8, a: 0.12 + this.rnd() * 0.3, ph: this.rnd() * 6.28 });
    }
    this.smoke = [];
    for (let i = 0; i < 10; i++) {
      this.smoke.push({ x: this.rnd() * this.cssW, y: this.cssH * (0.62 + this.rnd() * 0.3), vx: 8 + this.rnd() * 14, vy: -1.5 - this.rnd() * 2, r: 40 + this.rnd() * 90, life: this.rnd() * 3, max: 5 + this.rnd() * 4, a: 0.04 + this.rnd() * 0.05, tone: this.rnd() });
    }
  }

  private burstDust(x: number, y: number, n: number): void {
    for (let i = 0; i < n; i++) {
      this.dust.push({
        x: (x + (this.rnd() - 0.5) * 60) / this.cssW,
        y: (y + (this.rnd() - 0.3) * 20) / this.cssH,
        vx: (this.rnd() - 0.5) * 26, vy: -6 - this.rnd() * 18,
        r: 1 + this.rnd() * 3, a: 0.25 + this.rnd() * 0.4, ph: this.rnd() * 6.28,
      });
    }
  }

  private spawnSmoke(x: number, y: number, scale = 1): void {
    this.smoke.push({
      x, y: y - this.cssH * 0.02 * this.rnd(),
      vx: 6 + this.rnd() * 18, vy: -4 - this.rnd() * 8,
      r: (24 + this.rnd() * 46) * scale, life: 0, max: 2.4 + this.rnd() * 2.6,
      a: 0.05 + this.rnd() * 0.09, tone: this.rnd(),
    });
  }

  private fireBurst(x: number, y: number): void {
    for (let i = 0; i < 6; i++) {
      this.flames.push({ x: x + (this.rnd() - 0.5) * 130, y: y + (this.rnd() - 0.5) * 40, life: 0, max: 1.2 + this.rnd() * 1.2, r: 26 + this.rnd() * 40, seed: this.rnd() * 1000 });
    }
    for (let i = 0; i < 36; i++) {
      this.embers.push({ x: x + (this.rnd() - 0.5) * 150, y: y + (this.rnd() - 0.5) * 30, vx: (this.rnd() - 0.5) * 40, vy: -20 - this.rnd() * 60, life: 0, max: 0.8 + this.rnd() * 1.4, r: 1 + this.rnd() * 2.4 });
    }
    for (let i = 0; i < 8; i++) this.spawnSmoke(x + (this.rnd() - 0.5) * 120, y, 1.3);
  }

  private arrowVolley(x: number, y: number, n: number): void {
    for (let i = 0; i < n; i++) {
      const fromLeft = this.rnd() > 0.5;
      const x0 = fromLeft ? -20 : this.cssW + 20;
      const y0 = this.cssH * (0.18 + this.rnd() * 0.22);
      const tx = x + (this.rnd() - 0.5) * 220;
      const ty = y + (this.rnd() - 0.5) * 60;
      this.arrows.push({ x0, y0, x1: tx, y1: ty, t: -this.rnd() * 0.5, dur: 1.0 + this.rnd() * 0.5, h: 40 + this.rnd() * 90 });
    }
  }

  private spawnText(x: number, y: number, text: string, color: string, size: number): void {
    this.texts.push({ x, y, text, t: 0, max: 1.3, color, size });
  }

  // ---------------------------------------------------------------- 主循環

  render(dt: number): void {
    this.lastExternalAt = performance.now();
    if (this.destroyed) return;
    this.frame(dt);
  }

  private frame(dt: number): void {
    this.time += dt;
    this.step(dt);
    this.draw();
  }

  private step(dt: number): void {
    const w = this.cssW, h = this.cssH;
    for (const d of this.dust) {
      d.x += d.vx * dt / Math.max(1, w);
      d.y += d.vy * dt / Math.max(1, h);
      if (d.y < -0.05) { d.y = 1.02; d.x = this.rnd(); }
      if (d.x > 1.05) d.x = -0.05;
      if (d.x < -0.05) d.x = 1.05;
    }
    for (const s of this.smoke) {
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.r += dt * 9;
      if (s.life > s.max) {
        s.life = 0;
        s.x = this.rnd() * w;
        s.y = h * (0.66 + this.rnd() * 0.28);
        s.r = 30 + this.rnd() * 70;
        s.a = 0.03 + this.rnd() * 0.05;
        s.max = 4 + this.rnd() * 4;
      }
    }
    for (let i = this.smoke.length - 1; i >= 0; i--) {
      if (this.smoke.length > 30 && this.smoke[i].life > this.smoke[i].max * 0.6) this.smoke.splice(i, 1);
    }
    for (const e of this.embers) {
      e.life += dt;
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vy += 18 * dt;
      e.vx *= 1 - dt * 0.8;
    }
    this.embers = this.embers.filter(e => e.life < e.max);
    for (const a of this.arrows) {
      a.t += dt;
    }
    this.arrows = this.arrows.filter(a => a.t < a.dur);
    for (const f of this.flames) { f.life += dt; }
    this.flames = this.flames.filter(f => f.life < f.max);
    for (const t of this.texts) { t.t += dt; t.y -= dt * 26; }
    this.texts = this.texts.filter(t => t.t < t.max);
    if (this.result) this.result.t += dt;
    this.shake = Math.max(0, this.shake - dt * 42);
    this.flash = Math.max(0, this.flash - dt * 2.2);
    this.zoomPunch = Math.max(0, this.zoomPunch - dt * 3.2);
    // 環境箭雨（讓畫面不靜止）
    this.ambientTimer -= dt;
    if (this.ambientTimer <= 0 && this.battle && !this.battle.finished) {
      this.ambientTimer = 6 + this.rnd() * 6;
      if (this.rnd() > 0.45) this.arrowVolley(this.rnd() > 0.5 ? w * 0.26 : w * 0.74, h * 0.72, 7 + Math.floor(this.rnd() * 6));
    }
  }

  private draw(): void {
    const ctx = this.ctx;
    const w = this.cssW, h = this.cssH, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0b0a08';
    ctx.fillRect(0, 0, w, h);

    const shakeX = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
    const shakeY = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
    const punch = 1 + this.zoomPunch * 0.025;
    ctx.save();
    ctx.translate(w / 2 + shakeX, h / 2 + shakeY);
    ctx.scale(punch, punch);
    ctx.translate(-w / 2, -h / 2);

    this.drawBackground(ctx, w, h);
    this.drawArmies(ctx, w, h);
    if (this.terrain === 'city') this.drawSiegeOverlay(ctx, w, h);
    this.drawSmokeAndDust(ctx, w, h);
    this.drawArrows(ctx);
    this.drawFire(ctx);
    this.drawForeground(ctx, w, h);
    this.drawTexts(ctx);
    ctx.restore();

    this.drawOverlays(ctx, w, h);
    if (this.result) this.drawResult(ctx, w, h);
  }

  private drawBackground(ctx: Ctx, w: number, h: number): void {
    const tex = this.bgFor(this.terrain);
    const iw = (tex as HTMLImageElement).naturalWidth || tex.width || 1600;
    const ih = (tex as HTMLImageElement).naturalHeight || tex.height || 900;
    // Ken Burns：非常緩慢的推近與平移
    const zoom = 1.055 + 0.035 * Math.sin(this.time * 0.055);
    const panX = Math.sin(this.time * 0.032) * w * 0.012;
    const panY = Math.cos(this.time * 0.041) * h * 0.008;
    const scale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * scale, dh = ih * scale;
    const dx = (w - dw) / 2 + panX;
    const dy = (h - dh) / 2 + panY;
    ctx.drawImage(tex, dx, dy, dw, dh);
    // ===== 各城專屬攻城背景：地域色調 + 由城池 id 生成的城牆天際線 =====
    const battle: any = this.battle as any;
    const cid = battle && battle.cityId != null ? Number(battle.cityId) : null;
    if (this.terrain === 'city' && cid != null && !this.citySieges.has(cid)) {
      const st = this.store.state;
      const city = st?.cities?.[cid] ?? this.store.data.cities.find(c => c.id === cid);
      const region = (city as any)?.region ?? '';
      const palette = /幽|冀|并|青/.test(region) ? [150, 172, 196]
        : /涼/.test(region) ? [206, 176, 126]
        : /益/.test(region) ? [158, 178, 138]
        : /揚|荊|交/.test(region) ? [150, 186, 178]
        : [212, 176, 116];
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = 'rgba(' + palette[0] + ',' + palette[1] + ',' + palette[2] + ',0.35)';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      // 城牆天際線（依城池 id 變化）
      const rnd = mulberry32(cid * 7919 + 13);
      const baseY = h * 0.62;
      ctx.save();
      ctx.fillStyle = 'rgba(24,20,16,0.55)';
      ctx.beginPath();
      ctx.moveTo(0, baseY + 40);
      let x = 0;
      while (x < w) {
        const segW = w * (0.05 + rnd() * 0.06);
        const wallH = 20 + rnd() * 26;
        ctx.lineTo(x, baseY - wallH);
        ctx.lineTo(x + segW, baseY - wallH);
        // 城垛
        const merlons = Math.max(2, Math.round(segW / 18));
        for (let m = 0; m < merlons; m++) {
          const mx = x + (segW / merlons) * m;
          ctx.lineTo(mx, baseY - wallH - 7);
          ctx.lineTo(mx + segW / merlons * 0.55, baseY - wallH - 7);
          ctx.lineTo(mx + segW / merlons * 0.55, baseY - wallH);
        }
        ctx.lineTo(x + segW, baseY - wallH);
        // 角樓
        if (rnd() < 0.45) {
          const tw = 12 + rnd() * 10, th = 18 + rnd() * 16;
          ctx.lineTo(x + segW * 0.45, baseY - wallH);
          ctx.lineTo(x + segW * 0.45, baseY - wallH - th);
          ctx.lineTo(x + segW * 0.45 + tw, baseY - wallH - th);
          ctx.lineTo(x + segW * 0.45 + tw, baseY - wallH);
        }
        x += segW;
      }
      ctx.lineTo(w, baseY + 40);
      ctx.closePath();
      ctx.fill();
      // 城門
      const gateX = w * (0.42 + rnd() * 0.16);
      ctx.fillStyle = 'rgba(12,10,8,0.75)';
      ctx.fillRect(gateX - 26, baseY - 8, 52, 44);
      ctx.restore();
    }
    // 大氣暖光
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(w * 0.68, h * 0.1, 0, w * 0.68, h * 0.1, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(255,222,166,0.18)');
    g.addColorStop(0.4, 'rgba(255,190,120,0.06)');
    g.addColorStop(1, 'rgba(255,170,100,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    // 底部漸暗，讓軍陣有重量
    const bg = ctx.createLinearGradient(0, h * 0.55, 0, h);
    bg.addColorStop(0, 'rgba(6,6,5,0)');
    bg.addColorStop(1, 'rgba(6,6,5,0.55)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);
  }

  /** 攻城小地圖：城防條與各兵種推進位置 */
  private drawSiegeOverlay(ctx: Ctx, w: number, h: number): void {
    const b: any = this.battle as any;
    if (!b) return;
    const wallMax = Math.max(1, Number(b.wallMax ?? 1));
    const wallHp = Math.max(0, Number(b.wallHp ?? 0));
    const phase = String(b.phase ?? 'field');
    const dist = Math.max(0, Number(b.distance ?? 0));
    // 城防條
    const barW = Math.min(360, w * 0.34), barH = 10;
    const bx = w / 2 - barW / 2, by = h * 0.055;
    ctx.save();
    ctx.fillStyle = 'rgba(12,10,8,0.7)';
    ctx.fillRect(bx - 3, by - 3, barW + 6, barH + 6);
    const ratio = wallHp / wallMax;
    ctx.fillStyle = ratio > 0.5 ? 'rgba(214,178,106,0.95)' : ratio > 0.2 ? 'rgba(216,140,72,0.95)' : 'rgba(190,70,58,0.95)';
    ctx.fillRect(bx, by, barW * ratio, barH);
    ctx.strokeStyle = 'rgba(240,220,180,0.8)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, barW, barH);
    ctx.fillStyle = 'rgba(250,240,215,0.95)';
    ctx.font = '600 ' + Math.round(Math.max(11, w * 0.0095)) + 'px "Songti TC","Songti SC",serif';
    ctx.textAlign = 'center';
    ctx.fillText('城防 ' + Math.round(wallHp) + ' / ' + Math.round(wallMax) + (phase === 'approach' ? ' · 行軍中（距城 ' + Math.round(dist) + '）' : phase === 'wall' ? ' · 攻城' : ' · 野戰'), w / 2, by + barH + 18);
    // 兵種推進位置（攻方）
    const atk = b.attacker;
    const units: any[] = atk.units || [];
    const total = units.reduce((a: number, u: any) => a + u.troops, 0) || 1;
    const yFar = h * 0.84, yWall = h * 0.66;
    const t = phase === 'approach' ? 1 - dist / 100 : 1;
    const y0 = yFar + (yWall - yFar) * t;
    const colors: Record<string, string> = { spear: '#7f9fc8', cavalry: '#c8734e', archer: '#82ae6c', shield: '#b39a72' };
    const labels: Record<string, string> = { spear: '槍', cavalry: '騎', archer: '弓', shield: '盾' };
    units.forEach((u, i) => {
      const share = u.troops / total;
      const x = w * (0.30 + i * 0.10) + (phase === 'approach' ? Math.sin(this.time * 0.6 + i) * 6 : 0);
      const y = y0 - share * 10;
      const r = 15;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16,12,9,0.72)';
      ctx.fill();
      ctx.strokeStyle = colors[u.type] || '#c8b48a';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#f4e8cc';
      ctx.font = '600 14px "Songti TC","Songti SC",serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[u.type] || '兵', x, y + 1);
      ctx.font = '500 10px sans-serif';
      ctx.fillStyle = 'rgba(236,224,196,0.85)';
      ctx.fillText(String(Math.round(u.troops)), x, y + r + 9);
    });
    // 守方旗（城牆上）
    const def = b.defender;
    ctx.font = '600 12px "Songti TC","Songti SC",serif';
    ctx.fillStyle = 'rgba(240,220,180,0.9)';
    ctx.fillText('守軍 ' + Math.round(def.troops), w * 0.72, h * 0.63 );
    ctx.restore();
  }

  private drawArmies(ctx: Ctx, w: number, h: number): void {
    const groundY = h * 0.805;
    const siege = this.terrain === 'city';
    const rows = siege ? 2 : 3;
    // 攻城戰：攻方靠左（雲梯/撞車側），守方靠右牆下
    const atkX = siege ? w * 0.285 : w * 0.245;
    const defX = siege ? w * 0.715 : w * 0.755;
    this.drawFormation(ctx, atkX, groundY, 1, this.atk, rows, w, h);
    this.drawFormation(ctx, defX, groundY, -1, this.def, rows, w, h);
  }

  private drawFormation(ctx: Ctx, cx: number, groundY: number, facing: number, side: SideInfo, rows: number, w: number, h: number): void {
    const unitH = Math.max(36, Math.min(h * 0.092, w * 0.064));
    const colGap = unitH * 0.56;
    const rowGap = unitH * 0.72;
    const formation = String(side.formation || 'fishscale');
    let frontCols = this.terrain === 'city' ? 13 : 15;
    if (formation === 'square') frontCols += 1;
    else if (formation === 'longsnake') frontCols -= 3;
    else if (formation === 'crane') frontCols += 0;
    const formationW = (frontCols - 1) * colGap;
    const rnd = mulberry32(facing > 0 ? 61 : 137);
    const list: { x: number; y: number; h: number; kind: UnitKind; phase: number; row: number; tint: number }[] = [];

    // 逐排（row 0 = 後排）建立站位；後排弓箭手、前排步卒混編
    for (let row = 0; row < rows; row++) {
      const depth = rows === 1 ? 1 : row / (rows - 1);
      const rowScale = 0.86 + depth * 0.26;
      const cols = Math.max(6, frontCols - (rows - 1 - row) * 2);
      const y = groundY - (rows - 1 - row) * rowGap;
      for (let i = 0; i < cols; i++) {
        const x = cx + facing * (i - (cols - 1) / 2) * colGap + facing * (row % 2) * colGap * 0.32;
        // 陣形：鶴翼兩翼前伸、偃月中央前突、長蛇斜列
        const edge = Math.abs(i - (cols - 1) / 2) / Math.max(1, (cols - 1) / 2);
        let shapeY = 0;
        if (formation === 'crane') shapeY = edge * unitH * 0.20;
        else if (formation === 'crescent') shapeY = -edge * unitH * 0.20;
        else if (formation === 'longsnake') shapeY = ((i / Math.max(1, cols - 1)) - 0.5) * unitH * 0.35;
        const rv = rnd();
        let kind: UnitKind;
        if (row === rows - 1 && rows >= 2) {
          kind = rv < 0.62 ? 'unit_archer_a' : rv < 0.86 ? 'unit_infantry_a' : 'unit_infantry_b';
        } else {
          kind = rv < 0.44 ? 'unit_infantry_a' : rv < 0.84 ? 'unit_infantry_b' : 'unit_archer_a';
        }
        list.push({
          x: x + (rnd() - 0.5) * unitH * 0.06,
          y: y + shapeY + (rnd() - 0.5) * unitH * 0.05,
          h: unitH * rowScale * (0.94 + rnd() * 0.10),
          kind, phase: rnd() * 6.283, row,
          tint: 0.10 + rnd() * 0.04,
        });
      }
    }
    // 騎兵置於外側兩翼（野戰）：避免兩軍騎兵在中央重疊
    if (this.terrain !== 'city') {
      for (let k = 0; k < 2; k++) {
        list.push({
          x: cx - facing * (formationW * 0.5 + colGap * (0.9 + k * 1.2)),
          y: groundY + unitH * (0.02 + k * 0.055),
          h: unitH * (1.40 - k * 0.07),
          kind: 'unit_cavalry_a', phase: rnd() * 6.283, row: rows, tint: 0.14,
        });
      }
    }
    // 主將：陣後偏中央（攻方 x≈0.30W、守方 x≈0.70W），尺寸為士兵 2.6 倍
    const gx = cx + facing * unitH * 0.95;
    const gy = groundY - (rows - 0.35) * rowGap - unitH * 0.55;
    list.push({ x: gx, y: gy, h: unitH * 2.6, kind: 'unit_general_a', phase: 1.7, row: rows + 1, tint: 0.10 });

    // 陣列腳下的極淡塵土帶（避免「漂浮感」）
    ctx.save();
    const bandW = Math.max(formationW * 1.1, unitH * 6);
    const dust = ctx.createRadialGradient(cx, groundY + unitH * 0.02, 0, cx, groundY + unitH * 0.02, bandW * 0.52);
    dust.addColorStop(0, 'rgba(214,196,156,0.16)');
    dust.addColorStop(0.55, 'rgba(206,186,146,0.09)');
    dust.addColorStop(1, 'rgba(200,180,140,0)');
    ctx.fillStyle = dust;
    ctx.beginPath();
    ctx.ellipse(cx, groundY + unitH * 0.03, bandW * 0.52, unitH * 0.20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 地面軟陰影（先畫全部；寬 0.7×高 0.22×）
    for (const p of list) {
      const shW = p.h * 0.70;
      const shH = p.h * 0.22;
      ctx.globalAlpha = 0.35;
      ctx.drawImage(this.shadowTex, p.x - shW / 2, p.y - shH * 0.48, shW, shH);
    }
    ctx.globalAlpha = 1;

    // 陣列兩端的小型三角牙旗（程序繪製，勢力色）
    this.drawPennant(ctx, cx - facing * formationW * 0.50, groundY - rowGap * 0.15, unitH * 1.0, side, facing, 0);
    this.drawPennant(ctx, cx + facing * formationW * 0.50, groundY - rowGap * 0.15, unitH * 1.0, side, facing, 1);

    // 由遠到近繪製
    list.sort((a, b) => a.y - b.y);
    for (const p of list) {
      if (p.kind === 'unit_general_a') continue;
      // 後排略淡、略小，做出縱深
      const depth = rows > 1 ? p.row / (rows - 1) : 1;
      ctx.globalAlpha = 0.86 + depth * 0.14;
      if (p.kind === 'unit_cavalry_a' && !this.units.has('unit_cavalry_a')) {
        drawHorseman(ctx, p.x, p.y, {
          facing: facing as 1 | -1, s: p.h * 0.78, t: this.time + p.phase, gallop: 0,
          color: side.color, accent: side.accent, rim: 0.9,
        });
        ctx.globalAlpha = 1;
        continue;
      }
      this.drawUnitSprite(ctx, p.x, p.y, p.h, p.kind, side, facing, p.phase, p.tint);
      ctx.globalAlpha = 1;
    }
    // 主將（最後畫，壓在最上層）
    this.drawGeneral(ctx, gx, gy, unitH, side, facing);
  }

  /** 程序繪製軍旗：深棕旗杆 + 勢力色飄動旗面 + 8% 暗金斜紋 + 1px 暗紅邊 + 主將姓氏 */
  private drawWarBanner(ctx: Ctx, x: number, y: number, hgt: number, side: SideInfo, facing: number, label: string, seed: number): void {
    const w = hgt * 0.55;
    const top = y - hgt + hgt * 0.05;
    const clothH = hgt * 0.64;
    const sway = Math.sin(this.time * 1.9 + seed * 2.4) * hgt * 0.020;
    ctx.save();
    // 旗杆
    ctx.strokeStyle = 'rgba(46,31,19,0.96)';
    ctx.lineWidth = Math.max(2, hgt * 0.012);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - hgt);
    ctx.stroke();
    // 杆頂金尖
    ctx.fillStyle = 'rgba(226,196,128,0.95)';
    ctx.beginPath();
    ctx.moveTo(x, y - hgt - hgt * 0.07);
    ctx.lineTo(x + hgt * 0.018, y - hgt + hgt * 0.005);
    ctx.lineTo(x - hgt * 0.018, y - hgt + hgt * 0.005);
    ctx.closePath();
    ctx.fill();
    // 旗面
    const cloth = new Path2D();
    cloth.moveTo(x, top);
    cloth.quadraticCurveTo(x + facing * w * 0.55, top + hgt * 0.015 + sway, x + facing * w, top + hgt * 0.075 + sway * 1.2);
    cloth.lineTo(x + facing * w, top + clothH - hgt * 0.045 + sway * 0.8);
    cloth.quadraticCurveTo(x + facing * w * 0.55, top + clothH - hgt * 0.01 + sway * 0.4, x, top + clothH + sway * 0.2);
    cloth.closePath();
    const g = ctx.createLinearGradient(x, top, x + facing * w, top + clothH);
    g.addColorStop(0, shade(side.color, 0.16));
    g.addColorStop(0.55, side.color);
    g.addColorStop(1, shade(side.color, -0.28));
    ctx.fillStyle = g;
    ctx.fill(cloth);
    // 暗金斜紋（8%）
    ctx.save();
    ctx.clip(cloth);
    ctx.globalAlpha = 0.08;
    ctx.strokeStyle = '#3a2a0c';
    ctx.lineWidth = Math.max(1, hgt * 0.012);
    for (let i = -6; i < 12; i++) {
      const sx = x - w * 0.2 + i * (w * 0.16);
      ctx.beginPath();
      ctx.moveTo(sx, top + clothH);
      ctx.lineTo(sx + clothH * 0.5, top);
      ctx.stroke();
    }
    ctx.restore();
    // 暗紅旗邊
    ctx.strokeStyle = 'rgba(128,36,28,0.88)';
    ctx.lineWidth = 1.2;
    ctx.stroke(cloth);
    // 主將姓氏
    const fontPx = Math.min(44, Math.max(30, Math.round(hgt * 0.30)));
    ctx.font = '700 ' + fontPx + 'px "Songti TC","Songti SC","Noto Serif TC","STSong",serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 3;
    ctx.fillStyle = 'rgba(252,244,220,0.94)';
    ctx.fillText(label, x + facing * w * 0.5, top + clothH * 0.44);
    ctx.restore();
  }

  /** 程序繪製三角牙旗（陣列兩端的小旗） */
  private drawPennant(ctx: Ctx, x: number, y: number, hgt: number, side: SideInfo, facing: number, seed: number): void {
    const sway = Math.sin(this.time * 2.2 + seed * 1.7) * hgt * 0.05;
    ctx.save();
    ctx.strokeStyle = 'rgba(46,31,19,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - hgt);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y - hgt);
    ctx.quadraticCurveTo(x + facing * hgt * 0.36, y - hgt * 0.94 + sway, x + facing * hgt * 0.62, y - hgt * 0.72 + sway);
    ctx.lineTo(x, y - hgt * 0.42);
    ctx.closePath();
    const g = ctx.createLinearGradient(x, y - hgt, x + facing * hgt * 0.6, y - hgt * 0.45);
    g.addColorStop(0, shade(side.color, 0.12));
    g.addColorStop(1, shade(side.color, -0.25));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(128,36,28,0.7)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  private drawUnitSprite(ctx: Ctx, x: number, y: number, hgt: number, kind: UnitKind, side: SideInfo, facing: number, phase: number, tint: number): void {
    const tex = this.units.get(kind, side.color, hgt, tint);
    const bob = Math.sin(this.time * 2.2 + phase) * 1.7;
    const sway = Math.sin(this.time * 1.55 + phase * 1.3) * 1.1;
    if (tex) {
      ctx.save();
      ctx.translate(x + sway, y + bob);
      if (facing < 0) ctx.scale(-1, 1);
      ctx.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
      ctx.restore();
      return;
    }
    // ---- 程序化兜底：人形士兵（頭盔/軀幹/四肢/長槍/小盾） ----
    this.drawSoldierFallback(ctx, x + sway, y + bob, hgt, side, facing, kind === 'unit_archer_a');
  }

  private drawSoldierFallback(ctx: Ctx, x: number, y: number, s: number, side: SideInfo, facing: number, archer: boolean): void {
    const dark = mixHex('#18130f', side.color, 0.12);
    const mid = mixHex('#241b13', side.color, 0.26);
    const rim = rgba('#ffd9a2', 0.38);
    ctx.save();
    // 長槍 / 弓
    if (archer) {
      ctx.strokeStyle = 'rgba(78,52,30,0.95)';
      ctx.lineWidth = Math.max(1, s * 0.045);
      ctx.beginPath();
      ctx.moveTo(x - facing * s * 0.02, y - s * 1.02);
      ctx.quadraticCurveTo(x + facing * s * 0.26, y - s * 0.72, x - facing * s * 0.02, y - s * 0.34);
      ctx.stroke();
      ctx.strokeStyle = rgba(side.accent, 0.55);
      ctx.lineWidth = Math.max(0.7, s * 0.016);
      ctx.beginPath();
      ctx.moveTo(x - facing * s * 0.02, y - s * 1.02);
      ctx.lineTo(x - facing * s * 0.02, y - s * 0.34);
      ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(46,34,22,0.95)';
      ctx.lineWidth = Math.max(1.1, s * 0.038);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + facing * s * 0.20, y - s * 1.30);
      ctx.lineTo(x - facing * s * 0.10, y - s * 0.02);
      ctx.stroke();
      ctx.fillStyle = 'rgba(214,210,192,0.92)';
      ctx.beginPath();
      ctx.moveTo(x + facing * s * 0.20, y - s * 1.33);
      ctx.lineTo(x + facing * s * 0.27, y - s * 1.19);
      ctx.lineTo(x + facing * s * 0.15, y - s * 1.18);
      ctx.closePath();
      ctx.fill();
      // 紅纓
      ctx.strokeStyle = rgba(side.accent, 0.85);
      ctx.lineWidth = Math.max(0.8, s * 0.024);
      ctx.beginPath();
      ctx.moveTo(x + facing * s * 0.19, y - s * 1.30);
      ctx.quadraticCurveTo(x + facing * s * 0.10, y - s * 1.24, x + facing * s * 0.02, y - s * 1.18);
      ctx.stroke();
    }
    // 腿
    ctx.strokeStyle = dark;
    ctx.lineWidth = Math.max(1.2, s * 0.075);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s * 0.06, y - s * 0.34);
    ctx.lineTo(x - s * 0.10, y - s * 0.02);
    ctx.moveTo(x + s * 0.06, y - s * 0.34);
    ctx.lineTo(x + s * 0.11, y - s * 0.02);
    ctx.stroke();
    // 靴
    ctx.fillStyle = 'rgba(30,22,14,0.95)';
    ctx.beginPath();
    ctx.ellipse(x - s * 0.10, y - s * 0.015, s * 0.06, s * 0.028, 0, 0, Math.PI * 2);
    ctx.ellipse(x + s * 0.11, y - s * 0.015, s * 0.06, s * 0.028, 0, 0, Math.PI * 2);
    ctx.fill();
    // 軀幹 + 甲片
    ctx.beginPath();
    ctx.moveTo(x - s * 0.155, y - s * 0.32);
    ctx.lineTo(x + s * 0.155, y - s * 0.32);
    ctx.lineTo(x + s * 0.115, y - s * 0.74);
    ctx.lineTo(x - s * 0.115, y - s * 0.76);
    ctx.closePath();
    ctx.fillStyle = mid;
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,14,9,0.55)';
    ctx.lineWidth = Math.max(0.6, s * 0.012);
    for (let i = 0; i < 3; i++) {
      const yy = y - s * (0.40 + i * 0.11);
      ctx.beginPath();
      ctx.moveTo(x - s * 0.14, yy);
      ctx.lineTo(x + s * 0.14, yy);
      ctx.stroke();
    }
    // 披膊
    ctx.beginPath();
    ctx.ellipse(x - s * 0.15, y - s * 0.70, s * 0.06, s * 0.045, -0.5, 0, Math.PI * 2);
    ctx.ellipse(x + s * 0.15, y - s * 0.70, s * 0.06, s * 0.045, 0.5, 0, Math.PI * 2);
    ctx.fillStyle = rgba(side.color, 0.72);
    ctx.fill();
    // 手臂（持槍側）
    ctx.strokeStyle = dark;
    ctx.lineWidth = Math.max(1, s * 0.05);
    ctx.beginPath();
    ctx.moveTo(x + facing * s * 0.13, y - s * 0.66);
    ctx.lineTo(x + facing * s * 0.20, y - s * 0.46);
    ctx.stroke();
    // 頭 + 頭盔
    ctx.beginPath();
    ctx.arc(x, y - s * 0.83, s * 0.085, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(36,26,18,0.98)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y - s * 0.875, s * 0.105, s * 0.06, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = mixHex(dark, side.color, 0.42);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y - s * 0.86, s * 0.118, s * 0.03, 0, Math.PI, Math.PI * 2);
    ctx.fillStyle = 'rgba(24,18,12,0.9)';
    ctx.fill();
    // 盔纓
    ctx.strokeStyle = rgba(side.accent, 0.9);
    ctx.lineWidth = Math.max(1, s * 0.022);
    ctx.beginPath();
    ctx.moveTo(x, y - s * 0.94);
    ctx.quadraticCurveTo(x - facing * s * 0.06, y - s * 1.02, x - facing * s * 0.14, y - s * 1.05);
    ctx.stroke();
    // 小盾（背在側後，不擋身體）
    ctx.beginPath();
    ctx.ellipse(x - facing * s * 0.15, y - s * 0.55, s * 0.055, s * 0.12, facing * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = mixHex(dark, side.color, 0.35);
    ctx.fill();
    ctx.strokeStyle = rgba(side.accent, 0.5);
    ctx.lineWidth = Math.max(0.6, s * 0.014);
    ctx.stroke();
    // 受光邊
    ctx.strokeStyle = rim;
    ctx.lineWidth = Math.max(0.7, s * 0.018);
    ctx.beginPath();
    ctx.moveTo(x - facing * s * 0.115, y - s * 0.76);
    ctx.lineTo(x - facing * s * 0.15, y - s * 0.34);
    ctx.stroke();
    ctx.restore();
  }

  private drawGeneral(ctx: Ctx, x: number, y: number, unitH: number, side: SideInfo, facing: number): void {
    const hgt = unitH * 2.6;
    // 主將光環
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.55 + 0.45 * Math.sin(this.time * 2.1);
    // 勢力色光暈，讓主將與軍旗同色
    const aura = ctx.createRadialGradient(x, y - hgt * 0.34, 0, x, y - hgt * 0.34, hgt * 0.62);
    aura.addColorStop(0, rgba(side.color, 0.20 + pulse * 0.10));
    aura.addColorStop(0.55, rgba(side.color, 0.08 + pulse * 0.04));
    aura.addColorStop(1, rgba(side.color, 0));
    ctx.globalAlpha = 1;
    ctx.fillStyle = aura;
    ctx.fillRect(x - hgt * 0.7, y - hgt * 1.1, hgt * 1.4, hgt * 1.4);
    // 暖色核心
    ctx.globalAlpha = 0.10 + pulse * 0.06;
    ctx.drawImage(this.glowTex, x - hgt * 0.45, y - hgt * 0.55, hgt * 0.9, hgt * 0.8);
    ctx.restore();
    // 每方一面程序軍旗：固定在畫面外側（攻 0.18W / 守 0.82W），高度上限 150px
    const label = this.generalSurname(side);
    const flagH = Math.min(150, Math.max(110, unitH * 1.75));
    const flagX = this.cssW * (facing > 0 ? 0.18 : 0.82);
    const flagY = y - unitH * 0.18;
    this.drawWarBanner(ctx, flagX, flagY, flagH, side, -facing, label, 0);
    // 主將本體
    const tex = this.units.get('unit_general_a', side.color, hgt, 0.22);
    const bob = Math.sin(this.time * 1.7) * 1.8;
    if (tex) {
      ctx.save();
      ctx.translate(x, y + bob);
      if (facing < 0) ctx.scale(-1, 1);
      ctx.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
      ctx.restore();
    } else {
      drawHorseman(ctx, x, y + bob, {
        facing: facing as 1 | -1, s: hgt * 0.62, t: this.time, gallop: 0,
        color: side.color, accent: side.accent, rim: 1.0,
      });
    }
    // 姓名木牌
    const name = this.sideGeneralName(side);
    drawNamePlaque(ctx, x, y - hgt * 0.98 - 10, name, {
      scale: clamp(unitH / 76, 0.9, 1.3),
      color: rgba(side.accent, 0.95),
      sub: name === side.faction ? '主將' : side.faction,
    });
  }

  private generalSurname(side: SideInfo): string {
    const name = this.sideGeneralName(side);
    if (name && name.length) return name[0];
    return side.faction ? side.faction[0] : '將';
  }

  private sideGeneralName(side: SideInfo): string {
    const st = this.store.state;
    for (const id of side.officers ?? []) {
      const o = st?.officers?.[id];
      if (o?.name) return o.name;
    }
    return side.faction || (side.isAttacker ? '主將' : '敵將');
  }

  private drawSmokeAndDust(ctx: Ctx, w: number, h: number): void {
    ctx.save();
    // 背景煙塵
    for (const s of this.smoke) {
      const lf = s.life / s.max;
      const a = s.a * (1 - Math.abs(lf - 0.35) * 1.2);
      if (a <= 0) continue;
      ctx.globalAlpha = clamp(a, 0, 1);
      const tone = s.tone > 0.5 ? '120,104,86' : '150,132,106';
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
      g.addColorStop(0, 'rgba(' + tone + ',0.55)');
      g.addColorStop(0.6, 'rgba(' + tone + ',0.22)');
      g.addColorStop(1, 'rgba(' + tone + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.r, s.r * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // 塵埃
    ctx.globalCompositeOperation = 'lighter';
    for (const d of this.dust) {
      const tw = 0.55 + 0.45 * Math.sin(this.time * 2.1 + d.ph);
      ctx.globalAlpha = d.a * tw * 0.55;
      const r = d.r * 8;
      ctx.drawImage(this.dustTex, d.x * w - r, d.y * h - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
    // 火星
    for (const e of this.embers) {
      const lf = 1 - e.life / e.max;
      ctx.globalAlpha = lf * 0.9;
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255,' + Math.round(120 + 100 * lf) + ',60,' + (0.8 * lf) + ')';
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * (0.6 + lf * 0.9), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }

  private drawArrows(ctx: Ctx): void {
    ctx.save();
    for (const a of this.arrows) {
      if (a.t < 0) continue;
      const t = clamp(a.t / a.dur, 0, 1);
      const x = lerp(a.x0, a.x1, t);
      const y = lerp(a.y0, a.y1, t) - Math.sin(t * Math.PI) * a.h;
      const dx = (a.x1 - a.x0) * 0.012;
      const dy = (a.y1 - a.y0) * 0.012 - Math.cos(t * Math.PI) * a.h * 0.03;
      const ang = Math.atan2(dy, dx);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = 'rgba(44,34,22,0.9)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.fillStyle = 'rgba(214,208,184,0.9)';
      ctx.beginPath();
      ctx.moveTo(8, 0); ctx.lineTo(2, -2.4); ctx.lineTo(2, 2.4);
      ctx.closePath(); ctx.fill();
      // 尾羽
      ctx.strokeStyle = 'rgba(220,200,160,0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-19, -2); ctx.moveTo(-14, 0); ctx.lineTo(-19, 2); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  private drawFire(ctx: Ctx): void {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const f of this.flames) {
      const lf = 1 - f.life / f.max;
      const flick = 0.72 + 0.28 * Math.sin(this.time * 22 + f.seed);
      const r = f.r * (1.1 - lf * 0.3) * flick;
      const g = ctx.createRadialGradient(f.x, f.y - r * 0.3, 0, f.x, f.y - r * 0.3, r);
      g.addColorStop(0, 'rgba(255,238,180,' + (0.55 * lf) + ')');
      g.addColorStop(0.35, 'rgba(255,160,64,' + (0.42 * lf) + ')');
      g.addColorStop(0.7, 'rgba(200,64,24,' + (0.2 * lf) + ')');
      g.addColorStop(1, 'rgba(120,20,8,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(f.x, f.y - r * 0.2, r * 0.7, r, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    // 火光映照（全屏暖色）
    if (this.flames.length > 0) {
      const maxA = Math.min(0.22, this.flames.length * 0.03);
      const g2 = this.ctx.createRadialGradient(this.cssW * 0.55, this.cssH * 0.7, 0, this.cssW * 0.55, this.cssH * 0.7, Math.max(this.cssW, this.cssH) * 0.6);
      g2.addColorStop(0, 'rgba(255,140,60,' + maxA + ')');
      g2.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, this.cssW, this.cssH);
      ctx.restore();
    }
  }

  private drawForeground(ctx: Ctx, w: number, h: number): void {
    // 近景草葉與暗角（增加景深）
    ctx.save();
    ctx.globalAlpha = 0.55;
    const rnd = mulberry32(9182);
    for (let i = 0; i < 60; i++) {
      const x = rnd() * w;
      const y = h * (0.86 + rnd() * 0.16);
      const s = 8 + rnd() * 26;
      ctx.strokeStyle = 'rgba(18,16,10,0.9)';
      ctx.lineWidth = 1 + rnd() * 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (rnd() - 0.5) * s * 0.4, y - s * 0.5, x + (rnd() - 0.5) * s, y - s * 1.3);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawTexts(ctx: Ctx): void {
    for (const t of this.texts) {
      const lf = t.t / t.max;
      const a = lf < 0.15 ? lf / 0.15 : 1 - (lf - 0.15) / 0.85;
      const scale = 1 + Math.sin(Math.min(1, lf * 2.2) * Math.PI) * 0.22;
      ctx.save();
      ctx.globalAlpha = clamp(a, 0, 1);
      const font = '700 ' + Math.round(t.size * scale * this.dpr) / this.dpr + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
      drawOutlinedText(ctx, t.text, t.x, t.y, font, t.color, 'rgba(24,10,4,0.92)', 5);
      ctx.restore();
    }
  }

  private drawOverlays(ctx: Ctx, w: number, h: number): void {
    const dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // 閃光
    if (this.flash > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = this.flashColor + (this.flash * 0.55).toFixed(3) + ')';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
    // 暖色調分色（模擬後期）
    ctx.save();
    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = 0.55;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(255,196,120,0.38)');
    g.addColorStop(0.5, 'rgba(255,226,180,0.06)');
    g.addColorStop(1, 'rgba(18,50,60,0.30)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    // 暗角
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    const v = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.26, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(4,5,5,0.66)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    // 顆粒
    ctx.save();
    ctx.globalAlpha = 0.045;
    ctx.globalCompositeOperation = 'overlay';
    const pat = ctx.createPattern(this.grainTex, 'repeat');
    if (pat) {
      const ox = (this.time * 41) % 256, oy = (this.time * 67) % 256;
      ctx.translate(ox, oy);
      ctx.fillStyle = pat;
      ctx.fillRect(-256, -256, w + 512, h + 512);
    }
    ctx.restore();
  }

  private drawResult(ctx: Ctx, w: number, h: number): void {
    const t = this.result!;
    const a = clamp(t.t / 0.8, 0, 1);
    ctx.save();
    ctx.globalAlpha = a * 0.55;
    ctx.fillStyle = 'rgba(6,5,4,0.9)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = a;
    const cy = h * 0.42;
    const bw = Math.min(w * 0.62, 560), bh = h * 0.22;
    const g = ctx.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2);
    g.addColorStop(0, 'rgba(38,26,14,0.94)');
    g.addColorStop(1, 'rgba(20,13,8,0.96)');
    ctx.fillStyle = g;
    ctx.fillRect(w / 2 - bw / 2, cy - bh / 2, bw, bh);
    ctx.strokeStyle = t.tone === 'win' ? 'rgba(240,206,128,0.95)' : 'rgba(150,168,186,0.9)';
    ctx.lineWidth = 2;
    ctx.strokeRect(w / 2 - bw / 2 + 5, cy - bh / 2 + 5, bw - 10, bh - 10);
    const font = '700 ' + Math.round(Math.min(64, h * 0.085)) + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
    drawOutlinedText(ctx, t.text, w / 2, cy, font, t.tone === 'win' ? '#f6e2ae' : '#c8d6e2', 'rgba(0,0,0,0.85)', 6);
    ctx.restore();
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.units.destroy();
    this.ro?.disconnect();
    window.removeEventListener('resize', this.onResize);
  }
}

// ---------------------------------------------------------------- 小工具

function buildGrain(size: number): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const rnd = mulberry32(31337);
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(128 + (rnd() - 0.5) * 220);
    d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function makeSmokeSprite(size: number): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(180,160,130,0.55)');
  g.addColorStop(0.55, 'rgba(150,132,106,0.25)');
  g.addColorStop(1, 'rgba(150,132,106,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function makeGlowSprite(size: number): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,244,214,0.95)');
  g.addColorStop(0.4, 'rgba(255,220,150,0.35)');
  g.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return c;
}

export function createBattleView(canvas: HTMLCanvasElement, store: Store): BattleView {
  return new BattleViewImpl(canvas, store);
}
