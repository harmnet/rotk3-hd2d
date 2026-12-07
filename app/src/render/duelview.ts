// ===== 一騎討（單挑）場景 =====
// 夕陽平原 + 兩名騎將剪影對衝/交鋒、速度線、揚塵、兵器火花、震屏。
// 介面：setDuel(duel) / playEvent({type,data}) / render(dt)。

import type { Store } from '../store';
import type { DuelView } from './types';
import { createCanvas, ctx2d } from './procgen';
import { buildDuelBackground } from './sprites';
import { clamp, lerp, mulberry32 } from './rand';
import { drawOutlinedText, makeGlowSprite, rgba, shade } from './gfx';
import { drawHorseman } from './horseman';
import { UnitBank } from './units';
import type { AssetKey } from '../assets';

type Ctx = CanvasRenderingContext2D;
type Tex = HTMLCanvasElement | HTMLImageElement;

interface Rider {
  name: string;
  faction: string;
  color: string;
  accent: string;
  x: number;      // 0..1
  baseX: number;
  facing: number; // 1 = 朝右
  hp: number;
  maxHp: number;
}

interface Puff { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; a: number; }
interface Spark { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; }
interface SpeedLine { x: number; y: number; len: number; a: number; }

export class DuelViewImpl implements DuelView {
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

  private duel: any = null;
  private duelId = '';
  private bg: Tex | null = null;
  private grainTex: HTMLCanvasElement;
  private dustSprite: HTMLCanvasElement;
  private units: UnitBank;

  private atk: Rider = { name: '我將', faction: '', color: '#8f2f2a', accent: '#e8b47a', x: 0.22, baseX: 0.225, facing: 1, hp: 100, maxHp: 100 };
  private def: Rider = { name: '敵將', faction: '', color: '#2f4a7a', accent: '#a8c4e8', x: 0.78, baseX: 0.775, facing: -1, hp: 100, maxHp: 100 };

  private phase: 'intro' | 'idle' | 'charge' | 'impact' | 'recover' | 'result' = 'intro';
  private phaseT = 0;
  private introT = 0;
  private clashOffset = 0; // 0 = 原位, 1 = 交鋒點
  private shake = 0;
  private flash = 0;
  private zoom = 1;
  private autoTimer = 5;
  private rnd = mulberry32(8123);

  private puffs: Puff[] = [];
  private sparks: Spark[] = [];
  private lines: SpeedLine[] = [];

  constructor(canvas: HTMLCanvasElement, store: Store) {
    this.canvas = canvas;
    this.store = store;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) throw new Error('Canvas2D unavailable');
    this.ctx = ctx;
    this.units = new UnitBank(store);
    this.grainTex = buildGrain(256);
    this.dustSprite = makeGlowSprite(48);
    this.resize();
    window.addEventListener('resize', this.onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(canvas);
    }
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
  }
  private onResize = () => this.resize();

  // ---------------------------------------------------------------- API

  setDuel(duel: unknown): void {
    const d = (duel ?? {}) as any;
    const id = String(d.id ?? (String(d.attackerOfficer) + '-' + String(d.defenderOfficer) + '-' + String(d.round)));
    this.duel = d;
    const newDuel = id !== this.duelId;
    if (newDuel) {
      this.duelId = id;
      this.phase = 'intro';
      this.phaseT = 0;
      this.introT = 0;
      this.puffs.length = 0;
      this.sparks.length = 0;
      this.lines.length = 0;
    }
    this.atk = this.riderFrom(d.attackerOfficer, true, d.attackerHp, d.attackerMaxHp);
    this.def = this.riderFrom(d.defenderOfficer, false, d.defenderHp, d.defenderMaxHp);
    if (newDuel) {
      this.atk.x = -0.25; this.def.x = 1.25;
    }
    if (this.cssW > 2 && this.cssH > 2) this.frame(1 / 60);
  }

  private riderFrom(officerId: unknown, isAttacker: boolean, hp: unknown, maxHp: unknown): Rider {
    const st = this.store.state;
    const idNum = Number(officerId);
    const off = (st && isFinite(idNum)) ? st.officers?.[idNum] : undefined;
    const faction = off?.faction ?? (isAttacker ? st?.playerFaction ?? '' : '');
    const f = (st?.factions?.[faction]) ?? this.store.data.factions.find(x => x.name === faction);
    const color = f?.color ?? (isAttacker ? '#8f2f2a' : '#2f4a7a');
    const accent = f?.accent ?? shade(color, 0.5);
    const max = Number(maxHp ?? 100) || 100;
    return {
      name: off?.name ?? (isAttacker ? '我將' : '敵將'),
      faction,
      color,
      accent,
      x: isAttacker ? this.atk.x : this.def.x,
      baseX: isAttacker ? 0.235 : 0.765,
      facing: isAttacker ? 1 : -1,
      hp: Number(hp ?? max),
      maxHp: max,
    };
  }

  playEvent(evt: { type: string; data?: Record<string, unknown> }): void {
    const type = evt?.type ?? 'clash';
    if (type === 'clash' || type === 'charge') {
      if (this.phase === 'idle' || this.phase === 'intro' || this.phase === 'recover' || this.phase === 'result') {
        if (this.phase !== 'result') { this.phase = 'charge'; this.phaseT = 0; }
      }
    } else if (type === 'damage' || type === 'hit') {
      this.spawnSparks(this.cssW * 0.5, this.cssH * 0.52, 26);
      this.shake = Math.max(this.shake, 12);
      this.flash = Math.max(this.flash, 0.35);
    } else if (type === 'duel') {
      this.phase = 'charge'; this.phaseT = 0;
    } else if (type === 'result') {
      const winner = Number(evt?.data?.winner);
      this.phase = 'result';
      this.phaseT = 0;
      this.zoom = 1.05;
      this.shake = Math.max(this.shake, 8);
      this.flash = 0.5;
      if (isFinite(winner)) {
        // 勝者留在中央
        const attackerWin = winner === Number(this.duel?.attackerOfficer);
        this.clashOffset = 0.85;
      }
    }
  }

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
    this.introT += dt;
    this.phaseT += dt;
    const inPhase = (d: number) => this.phaseT >= d;
    if (this.phase === 'intro') {
      const t = clamp(this.introT / 1.15, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      this.atk.x = lerp(-0.25, this.atk.baseX, e);
      this.def.x = lerp(1.25, this.def.baseX, e);
      this.spawnHoofDust(0.035);
      if (t >= 1) { this.phase = 'idle'; this.phaseT = 0; }
    } else if (this.phase === 'idle') {
      this.atk.x += (this.atk.baseX - this.atk.x) * Math.min(1, dt * 6);
      this.def.x += (this.def.baseX - this.def.x) * Math.min(1, dt * 6);
      this.spawnHoofDust(0.012);
      this.autoTimer -= dt;
      if (this.autoTimer <= 0) { this.autoTimer = 6 + this.rnd() * 5; this.phase = 'charge'; this.phaseT = 0; }
    } else if (this.phase === 'charge') {
      const t = clamp(this.phaseT / 0.62, 0, 1);
      const e = t * t * (3 - 2 * t);
      this.atk.x = lerp(this.atk.baseX, 0.335, e);
      this.def.x = lerp(this.def.baseX, 0.665, e);
      this.spawnHoofDust(0.09);
      this.spawnSpeedLines();
      if (t >= 1) {
        this.phase = 'impact';
        this.phaseT = 0;
        this.spawnSparks(this.cssW * 0.5, this.cssH * 0.52, 34);
        this.shake = Math.max(this.shake, 18);
        this.flash = 0.55;
        this.zoom = 1.035;
      }
    } else if (this.phase === 'impact') {
      const t = clamp(this.phaseT / 0.28, 0, 1);
      this.atk.x = lerp(0.335, 0.322, t);
      this.def.x = lerp(0.665, 0.678, t);
      if (t >= 1) { this.phase = 'recover'; this.phaseT = 0; }
    } else if (this.phase === 'recover') {
      const t = clamp(this.phaseT / 0.75, 0, 1);
      this.atk.x = lerp(0.322, this.atk.baseX, t);
      this.def.x = lerp(0.678, this.def.baseX, t);
      if (t >= 1) { this.phase = 'idle'; this.phaseT = 0; }
    } else if (this.phase === 'result') {
      this.atk.x += (0.40 - this.atk.x) * Math.min(1, dt * 2.2);
      this.def.x += (0.60 - this.def.x) * Math.min(1, dt * 2.2);
    }

    // 粒子
    for (const p of this.puffs) {
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 6 * dt;
      p.r += dt * 12;
    }
    this.puffs = this.puffs.filter(p => p.life < p.max);
    for (const s of this.sparks) {
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 260 * dt;
      s.vx *= 1 - dt * 1.2;
    }
    this.sparks = this.sparks.filter(s => s.life < s.max);
    for (const l of this.lines) { l.a -= dt * 2.4; }
    this.lines = this.lines.filter(l => l.a > 0);

    this.shake = Math.max(0, this.shake - dt * 58);
    this.flash = Math.max(0, this.flash - dt * 2.6);
    this.zoom += (1 - this.zoom) * Math.min(1, dt * 3.2);
  }

  private spawnHoofDust(rate: number): void {
    if (this.rnd() > rate * 3) return;
    for (const rider of [this.atk, this.def]) {
      const x = rider.x * this.cssW - rider.facing * 26;
      const y = this.cssH * 0.875;
      this.puffs.push({
        x: x + (this.rnd() - 0.5) * 16, y: y + (this.rnd() - 0.5) * 6,
        vx: -rider.facing * (10 + this.rnd() * 40), vy: -6 - this.rnd() * 20,
        r: 6 + this.rnd() * 16, life: 0, max: 0.8 + this.rnd() * 0.9, a: 0.16 + this.rnd() * 0.2,
      });
    }
  }
  private spawnSpeedLines(): void {
    const n = 2;
    for (let i = 0; i < n; i++) {
      this.lines.push({
        x: this.rnd() * this.cssW, y: this.cssH * (0.18 + this.rnd() * 0.5),
        len: 60 + this.rnd() * 160, a: 0.25 + this.rnd() * 0.4,
      });
    }
  }
  private spawnSparks(x: number, y: number, n: number): void {
    for (let i = 0; i < n; i++) {
      const ang = this.rnd() * Math.PI * 2;
      const sp = 120 + this.rnd() * 420;
      this.sparks.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 80, life: 0, max: 0.35 + this.rnd() * 0.5, r: 1 + this.rnd() * 2.4 });
    }
  }

  // ---------------------------------------------------------------- 繪製

  private draw(): void {
    const ctx = this.ctx;
    const w = this.cssW, h = this.cssH, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0806';
    ctx.fillRect(0, 0, w, h);

    const sx = this.shake > 0 ? (this.rnd() - 0.5) * this.shake : 0;
    const sy = this.shake > 0 ? (this.rnd() - 0.5) * this.shake * 0.6 : 0;
    ctx.save();
    ctx.translate(w / 2 + sx, h / 2 + sy);
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-w / 2, -h / 2);

    this.drawBackground(ctx, w, h);
    this.drawSpeedLines(ctx, w, h);
    this.drawPuffs(ctx);
    this.drawRider(ctx, this.atk, w, h, 1);
    this.drawRider(ctx, this.def, w, h, -1);
    this.drawSparks(ctx);
    this.drawAtmosphere(ctx, w, h);
    ctx.restore();

    this.drawOverlays(ctx, w, h);
  }

  private getBg(): Tex {
    if (this.bg) return this.bg;
    const key: AssetKey = 'duel_plain';
    const img = this.store.assets?.get?.(key);
    if (!img) console.warn('[render] 缺少 HD-2D 資產：duel_plain，一騎討背景使用程序化兜底');
    this.bg = img ?? buildDuelBackground();
    return this.bg;
  }

  private drawBackground(ctx: Ctx, w: number, h: number): void {
    const tex = this.getBg();
    const iw = (tex as HTMLImageElement).naturalWidth || tex.width || 1600;
    const ih = (tex as HTMLImageElement).naturalHeight || tex.height || 900;
    const zoom = 1.05 + 0.03 * Math.sin(this.time * 0.05);
    const scale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * scale, dh = ih * scale;
    const panX = Math.sin(this.time * 0.03) * w * 0.008;
    ctx.drawImage(tex, (w - dw) / 2 + panX, (h - dh) / 2, dw, dh);
    // 夕陽光暈
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, Math.max(w, h) * 0.7);
    g.addColorStop(0, 'rgba(255,210,150,0.20)');
    g.addColorStop(0.4, 'rgba(255,180,110,0.07)');
    g.addColorStop(1, 'rgba(255,160,90,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  private drawSpeedLines(ctx: Ctx, w: number, h: number): void {
    if (this.lines.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.strokeStyle = 'rgba(255,240,210,0.5)';
    ctx.lineCap = 'round';
    for (const l of this.lines) {
      ctx.globalAlpha = l.a * 0.5;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(l.x, l.y);
      ctx.lineTo(l.x + l.len, l.y - l.len * 0.06);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawPuffs(ctx: Ctx): void {
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    for (const p of this.puffs) {
      const lf = p.life / p.max;
      ctx.globalAlpha = p.a * (1 - lf) * 0.9;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, 'rgba(214,190,148,0.7)');
      g.addColorStop(1, 'rgba(190,166,124,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r, p.r * 0.66, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawRider(ctx: Ctx, rider: Rider, w: number, h: number, dirSign: number): void {
    const groundY = h * 0.86;
    const targetH = Math.min(h * 0.31, w * 0.36);
    const x = rider.x * w;
    const charging = this.phase === 'charge' || this.phase === 'impact';
    const gallop = this.phase === 'charge' ? 1 : this.phase === 'impact' ? 0.75 : this.phase === 'recover' ? 0.45 : 0.06;
    const bob = Math.sin(this.time * 2.0 + dirSign * 2.3) * 1.8 - (charging ? 2.5 : 0);

    // 地面陰影
    const shW = targetH * 0.62;
    ctx.save();
    ctx.globalAlpha = 0.5;
    const sg = ctx.createRadialGradient(x, groundY, 0, x, groundY, shW * 0.55);
    sg.addColorStop(0, 'rgba(10,7,5,0.8)');
    sg.addColorStop(1, 'rgba(10,7,5,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(x, groundY + 2, shW * 0.55, targetH * 0.055, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 衝鋒速度線
    if (charging) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = 'rgba(255,238,208,0.32)';
      ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const yy = groundY - targetH * (0.10 + i * 0.16);
        const len = targetH * (0.22 + this.rnd() * 0.28) * (1 - i * 0.10);
        ctx.lineWidth = Math.max(0.8, targetH * 0.004);
        ctx.beginPath();
        ctx.moveTo(x - rider.facing * targetH * (0.18 + i * 0.08), yy);
        ctx.lineTo(x - rider.facing * (targetH * 0.18 + len), yy);
        ctx.stroke();
      }
      ctx.restore();
    }

    const tex = this.units.get('duel_rider_a', rider.color, targetH, 0.07);
    if (tex) {
      // 衝鋒時略微前傾／回位時回正
      const lean = (charging ? 0.035 : 0.0) * rider.facing;
      ctx.save();
      ctx.translate(x, groundY + bob);
      if (rider.facing < 0) ctx.scale(-1, 1);
      ctx.rotate(lean);
      ctx.drawImage(tex.c, -tex.foot, -tex.h, tex.w, tex.h);
      ctx.restore();
      // 馬蹄揚塵（在精靈前緣）
      if (charging) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 2; i++) {
          const ph = (this.time * 1.9 + i * 0.5) % 1;
          ctx.globalAlpha = (1 - ph) * 0.28;
          const rr = targetH * (0.06 + ph * 0.14);
          ctx.drawImage(this.dustSprite, x - rider.facing * targetH * 0.18 - rr, groundY - rr * 0.7, rr * 2, rr * 1.4);
        }
        ctx.restore();
      }
      return;
    }

    // ---- 程序化兜底：騎將剪影 ----
    drawHorseman(ctx, x, groundY + bob, {
      facing: rider.facing as 1 | -1,
      s: targetH / 1.62,
      t: this.time + dirSign * 5.0,
      gallop,
      color: rider.color,
      accent: rider.accent,
      rim: 1.0,
      weapon: 'glaive',
    });
  }

  private drawSparks(ctx: Ctx): void {
    if (this.sparks.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const s of this.sparks) {
      const lf = 1 - s.life / s.max;
      ctx.globalAlpha = lf;
      ctx.fillStyle = 'rgba(255,' + Math.round(180 + 70 * lf) + ',' + Math.round(90 + 60 * lf) + ',0.95)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (0.5 + lf), 0, Math.PI * 2);
      ctx.fill();
    }
    // 中央閃光
    if (this.flash > 0.05) {
      const g = ctx.createRadialGradient(this.cssW * 0.5, this.cssH * 0.52, 0, this.cssW * 0.5, this.cssH * 0.52, Math.min(this.cssW, this.cssH) * 0.22);
      g.addColorStop(0, 'rgba(255,250,225,' + (this.flash * 0.9) + ')');
      g.addColorStop(0.3, 'rgba(255,220,150,' + (this.flash * 0.35) + ')');
      g.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, this.cssW, this.cssH);
    }
    ctx.restore();
  }

  private drawAtmosphere(ctx: Ctx, w: number, h: number): void {
    // 落葉/餘燼
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const t = (this.time * 0.06 + i / 16) % 1;
      const x = ((i * 137.5) % w) + Math.sin(this.time * 0.8 + i) * 22;
      const y = h * (0.75 - t * 0.55);
      ctx.globalAlpha = (1 - t) * 0.35;
      ctx.fillStyle = 'rgba(255,220,160,0.8)';
      ctx.beginPath();
      ctx.arc(x, y, 1.2 + (i % 3) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawOverlays(ctx: Ctx, w: number, h: number): void {
    const dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // 暖色分色
    ctx.save();
    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = 0.55;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(255,190,110,0.40)');
    g.addColorStop(0.5, 'rgba(255,226,180,0.06)');
    g.addColorStop(1, 'rgba(18,48,58,0.32)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
    // 暗角
    const v = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(5,4,4,0.68)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    // 顆粒
    ctx.save();
    ctx.globalAlpha = 0.045;
    ctx.globalCompositeOperation = 'overlay';
    const pat = ctx.createPattern(this.grainTex, 'repeat');
    if (pat) {
      ctx.translate((this.time * 39) % 256, (this.time * 63) % 256);
      ctx.fillStyle = pat;
      ctx.fillRect(-256, -256, w + 512, h + 512);
    }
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

function buildGrain(size: number): HTMLCanvasElement {
  const c = createCanvas(size, size);
  const ctx = ctx2d(c);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const rnd = mulberry32(2718);
  for (let i = 0; i < size * size; i++) {
    const v = Math.floor(128 + (rnd() - 0.5) * 220);
    d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

export function createDuelView(canvas: HTMLCanvasElement, store: Store): DuelView {
  return new DuelViewImpl(canvas, store);
}
