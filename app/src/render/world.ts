// ===== HD-2D 世界地圖渲染器 =====
// 分層：底圖 → 道路/村落 → 雲影 → 水面閃光 → 霧 → 陽光 → 城池/部隊 → 粒子 → 金色行軍路線
// 之後走 WebGL2 後期（bloom/色調/暗角/顆粒/色差/景深），最後 Canvas2D 疊加銳利文字木牌。

import type { Store } from '../store';
import { toHans } from '../i18n';
import type { AssetKey } from '../assets';
import type { WorldRenderer } from './types';
import { Camera } from './camera';
import { PointerInput } from './input';
import { PostFX, DEFAULT_POST, type PostSettings } from './postfx';
import {
  buildCloudTexture, buildFogTexture, buildGrainTexture, buildSparkleTexture,
  createCanvas, ctx2d, smoothPolyline,
} from './procgen';
import { buildProceduralWorld, buildTerrainNav } from './procgen-world';
import { buildArmyToken, buildBoatToken, buildCitySprite } from './sprites';
import type { CityStyleId } from './sprites';
import { clamp, lerp, mulberry32 } from './rand';
import {
  drawFlowingPath, drawFlag, drawNamePlaque, drawOutlinedText, makeDustSprite, makeGlowSprite,
  makeLeafSprite, makeShadowSprite, rgba, shade, smoothPathPts, warnMissing,
} from './gfx';

type Tex = HTMLCanvasElement | HTMLImageElement;

interface CityVis {
  id: number; name: string;
  x: number; y: number;
  faction: string | null;
  color: string; accent: string;
  importance: number;
  empty: boolean;
  isPlayer: boolean;
  selected: boolean;
  variant: 'a' | 'b' | 'c';
  spriteH: number;
  /** 立繪錨點（0..1，sprite 高度比例） */
  anchor: number;
  troops: number;
  scaleMul: number;
  popScale?: number;
  styleId?: CityStyleId;
  tex?: Tex;
  gray?: Tex;
  population: number;
}

interface ArmyVis {
  id: string;
  faction: string;
  color: string; accent: string;
  x: number; y: number;
  troops: number;
  state: string;
  path: { x: number; y: number }[];
  targetCity: number | null;
  fromCity: number | null;
}

interface ArmyAnim { x: number; y: number; px: number; py: number; ready: boolean; }

interface Dust { x: number; y: number; vx: number; vy: number; r: number; a: number; ph: number; }

interface PathPoint { x: number; y: number; cityId?: number; }

const W = 1000; // 世界座標寬高

function normCoord(v: number | undefined): number {
  if (v == null || !isFinite(v)) return 500;
  return Math.abs(v) <= 1.5001 ? v * 1000 : v;
}

/** 對外 API 接受 0..1 或 0..1000；內部統一 0..1000 */
function toWorldUnits(v: number): number {
  if (v == null || !isFinite(v)) return 500;
  return Math.abs(v) <= 1.5001 ? v * 1000 : v;
}

export class WorldRenderer implements WorldRenderer {
  private canvas: HTMLCanvasElement;
  private store: Store;
  private viewCtx: CanvasRenderingContext2D;
  private scene: HTMLCanvasElement;
  private sceneCtx: CanvasRenderingContext2D;
  private scratch: HTMLCanvasElement;
  private scratchCtx: CanvasRenderingContext2D;
  private cssW = 1; private cssH = 1; private dpr = 1;
  private ro: ResizeObserver | null = null;
  private raf = 0;
  private lastT = 0;
  private time = 0;
  private fps = 60; private fpsAcc = 0; private fpsN = 0;
  private perf = { step: 0, scene: 0, present: 0, total: 0 };
  private running = true;
  private externalRenderAt = -1e9;
  private lastExternalAt = -1e9;
  private interactive = true;
  private destroyed = false;

  readonly camera = new Camera();
  private input: PointerInput | null = null;
  private post: PostFX | null = null;
  private postSettings: PostSettings = { ...DEFAULT_POST };

  // 紋理
  private mapTex: Tex | null = null;
  private waterMask: HTMLCanvasElement | null = null;
  private cloudTex: Tex | null = null;
  private fogTex: Tex | null = null;
  private sparkleTex: HTMLCanvasElement;
  private grainTex: HTMLCanvasElement;
  private citySprites: Record<'a' | 'b' | 'c', Tex[]> = { a: [], b: [], c: [] };
  private cityGray: Record<'a' | 'b' | 'c', Tex[]> = { a: [], b: [], c: [] };
  private citySpriteIsAsset: Record<'a' | 'b' | 'c', boolean> = { a: false, b: false, c: false };
  private cityTexCache = new Map<string, { tex: Tex; gray?: Tex; custom: boolean }>();
  private cityImages = new Map<number, Tex | null>();
  private cityImageLoading = new Set<number>();
  /** HD-2D 立繪錨點（asset 為等角菱形，錨點在中心；程序化 sprite 底部為地基） */
  private cityAnchor: Record<'a' | 'b' | 'c', number> = { a: 0.94, b: 0.94, c: 0.94 };
  private armySprites: Tex[] = [];
  private boatSprites: Tex[] = [];

  // 小精靈
  private glowTex: HTMLCanvasElement;
  private shadowTex: HTMLCanvasElement;
  private dustTex: HTMLCanvasElement;
  private leafTex: HTMLCanvasElement;

  // 靜態資料
  private roads: { pts: { x: number; y: number }[]; seed: number }[] = [];
  private villages: { x: number; y: number; s: number; seed: number }[] = [];
  private modelCities: CityVis[] = [];
  private modelArmies: ArmyVis[] = [];
  private armyAnim = new Map<string, ArmyAnim>();
  private nav: { size: number; sea: Float32Array; mtn: Float32Array; river: Float32Array } | null = null;
  private marchFx: { pts: { x: number; y: number }[]; start: number; dur: number; color: string; accent: string; armyId: string | null; resolve: () => void; done: boolean } | null = null;
  private importanceCacheKey = '';
  private hoverCity: number | null = null;
  private hoverArmy: string | null = null;
  private selectedArmy: string | null = null;
  private pathMode = false;
  private pathPts: PathPoint[] = [];
  private pathCursor: PathPoint | null = null;
  private wasStateFocused = false;

  // 粒子
  private dust: Dust[] = [];
  private leaves: Dust[] = [];
  private driftSeed = mulberry32(2024);
  private debugPath: { n: number; first: [number, number] | null; last: [number, number] | null; alpha: number; t: number } = { n: 0, first: null, last: null, alpha: 1, t: 0 };

  // 暫存矩形（避免每幀配置）
  private labelRects: { x0: number; y0: number; x1: number; y1: number }[] = [];

  constructor(canvas: HTMLCanvasElement, store: Store) {
    this.canvas = canvas;
    this.store = store;
    const vctx = canvas.getContext('2d', { alpha: false });
    if (!vctx) throw new Error('Canvas2D unavailable');
    this.viewCtx = vctx;
    this.scene = createCanvas(2, 2);
    this.sceneCtx = ctx2d(this.scene);
    this.scratch = createCanvas(2, 2);
    this.scratchCtx = ctx2d(this.scratch);

    // ---- 載入素材 / 程序化兜底 ----
    this.mapTex = this.asset('map_world');
    // 行軍尋路用的地形採樣（與底圖生成同一組參數，缺圖時也保持一致）
    const navAnchors = store.data.cities.map(c => ({
      x: Math.abs(c.x) <= 1.5 ? c.x : c.x / 1000,
      y: Math.abs(c.y) <= 1.5 ? c.y : c.y / 1000,
    }));
    try { this.nav = buildTerrainNav(128, 1337, navAnchors); } catch (e) { console.warn('[render] nav build failed', e); }
    if (this.mapTex) {
      this.waterMask = buildWaterMaskFromImage(this.mapTex, store);
    } else {
      warnMissing('map_world');
      // 用城池座標保證每座城都落在陸地上（海岸岬角）
      const anchors = store.data.cities.map(c => ({
        x: Math.abs(c.x) <= 1.5 ? c.x : c.x / 1000,
        y: Math.abs(c.y) <= 1.5 ? c.y : c.y / 1000,
      }));
      const world = buildProceduralWorld(1337, 1536, anchors);
      this.mapTex = world.base;
      this.waterMask = world.water;
    }
    const cloudImg = this.asset('map_clouds');
    // map_clouds 是「黑底白雲」JPG，需轉成「暗色 + 亮度 alpha」的雲影遮罩，否則 multiply 會把地圖壓黑
    this.cloudTex = cloudImg ? prepareCloudShadow(cloudImg) : this.fallbackTexture(buildCloudTexture(1024, 71), 'map_clouds');
    this.fogTex = this.asset('map_fog') ?? this.fallbackTexture(buildFogTexture(512, 313), 'map_fog');
    this.sparkleTex = buildSparkleTexture(256, 5);
    this.grainTex = buildGrainTexture(256, 99);

    const cityKeys: AssetKey[] = ['city_sprite_a', 'city_sprite_b', 'city_sprite_c'];
    const variants: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
    variants.forEach((v, i) => {
      const img = this.asset(cityKeys[i]);
      if (img) {
        this.citySprites[v] = [img];
        this.cityGray[v] = [desaturate(img)];
        this.citySpriteIsAsset[v] = true;
        this.cityAnchor[v] = 0.53;
      } else {
        this.citySpriteIsAsset[v] = false;
        this.cityAnchor[v] = 0.94;
        warnMissing(cityKeys[i]);
        const list: Tex[] = [];
        const gray: Tex[] = [];
        // 每級兩種變體，讓 40 座城不至於完全一樣
        for (let k = 0; k < 2; k++) {
          const tex = buildCitySprite(v, 11 + i * 7 + k * 131);
          list.push(tex);
          gray.push(desaturate(tex));
        }
        this.citySprites[v] = list;
        this.cityGray[v] = gray;
      }
    });
    this.boatSprites = [buildBoatToken(61), buildBoatToken(97)];
    const armyKeys: AssetKey[] = ['army_sprite_a', 'army_sprite_b'];
    armyKeys.forEach((k, i) => {
      this.armySprites.push(this.asset(k) ?? this.fallbackTexture(buildArmyToken(21 + i * 11), k));
    });

    this.glowTex = makeGlowSprite(128);
    this.shadowTex = makeShadowSprite(128);
    this.dustTex = makeDustSprite(32);
    this.leafTex = makeLeafSprite(3);

    this.buildStaticMapData();
    this.initParticles();
    this.resize();

    this.post = PostFX.create();
    if (this.post) this.post.resize(this.scene.width, this.scene.height);

    this.camera.setViewport(this.cssW, this.cssH);
    this.camera.focusInstant(W * 0.55, W * 0.48, 0.92);

    this.input = new PointerInput(canvas, {
      onDrag: (dx, dy) => this.camera.panByScreen(dx, dy),
      onClick: (x, y) => this.onClick(x, y),
      onDoubleClick: (x, y) => this.onDoubleClick(x, y),
      onHover: (x, y) => this.onHover(x, y),
      onLeave: () => { this.hoverCity = null; this.pathCursor = null; },
      onWheel: (x, y, dy) => {
        const factor = Math.pow(1.0016, -dy * (dy > 0 ? 1 : 0.9));
        this.camera.zoomAt(x, y, clamp(factor, 0.7, 1.35));
      },
      onPinch: (cx, cy, factor) => this.camera.pinch(cx, cy, factor),
      isEnabled: () => this.interactive && !this.destroyed,
    });
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('resize', this.onResize);

    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(canvas);
    }

    // 初始鏡頭：先看全圖，等 state 到位再平滑聚焦玩家城池
    this.lastT = performance.now();
    const loop = (now: number) => {
      if (this.destroyed) return;
      this.raf = requestAnimationFrame(loop);
      if (now - this.lastExternalAt < 120) return; // 外部已在驅動 render()
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastT) / 1000));
      this.lastT = now;
      this.frame(dt);
    };
    this.raf = requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------------- 資產輔助

  private asset(key: AssetKey): Tex | null {
    try {
      const im = this.store.assets?.get?.(key);
      if (im && (im as HTMLImageElement).complete !== false) return im;
      return im ?? null;
    } catch { return null; }
  }

  private fallbackTexture(c: HTMLCanvasElement, key: AssetKey | string): HTMLCanvasElement {
    warnMissing(String(key));
    return c;
  }

  private buildStaticMapData(): void {
    const data = this.store.data;
    const cities = data.cities.map(c => ({ id: c.id, x: normCoord(c.x), y: normCoord(c.y), nb: c.neighbors || [] }));
    const byId = new Map(cities.map(c => [c.id, c]));
    const seen = new Set<string>();
    const rnd = mulberry32(777);
    for (const c of cities) {
      for (const nb of c.nb) {
        const key = c.id < nb ? c.id + '-' + nb : nb + '-' + c.id;
        if (seen.has(key)) continue;
        seen.add(key);
        const other = byId.get(nb);
        if (!other) continue;
        const seed = Math.floor(rnd() * 1e6);
        this.roads.push({ pts: curveBetween(c.x, c.y, other.x, other.y, seed), seed });
      }
    }
    const vs = data.map?.villages || [];
    for (const v of vs) {
      this.villages.push({ x: normCoord(v.x), y: normCoord(v.y), s: 0.7 + rnd() * 0.6, seed: Math.floor(rnd() * 1e6) });
    }
    // 少量在地圖空白處的村落點綴（不與城池重疊）
    const dataCities = data.cities;
    for (let i = 0; i < 16; i++) {
      const x = 60 + rnd() * 880, y = 60 + rnd() * 880;
      let ok = true;
      for (const c of dataCities) {
        if (Math.hypot(normCoord(c.x) - x, normCoord(c.y) - y) < 55) { ok = false; break; }
      }
      if (!ok) continue;
      this.villages.push({ x, y, s: 0.55 + rnd() * 0.5, seed: Math.floor(rnd() * 1e6) });
    }
  }

  private initParticles(): void {
    const rnd = mulberry32(515);
    this.dust = [];
    const n = this.isLowPower() ? 34 : 64;
    for (let i = 0; i < n; i++) {
      this.dust.push({ x: rnd(), y: rnd(), vx: (rnd() - 0.5) * 9, vy: -2 - rnd() * 6, r: 0.6 + rnd() * 2.1, a: 0.15 + rnd() * 0.4, ph: rnd() * 6.28 });
    }
    this.leaves = [];
    const nl = this.isLowPower() ? 7 : 13;
    for (let i = 0; i < nl; i++) {
      this.leaves.push({ x: rnd(), y: rnd(), vx: 6 + rnd() * 12, vy: 4 + rnd() * 8, r: 3 + rnd() * 4.5, a: 0.5 + rnd() * 0.4, ph: rnd() * 6.28 });
    }
  }

  private lowPower = false;
  private computeLowPower(): void {
    const coarse = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
    this.lowPower = coarse || this.cssW * this.cssH < 520 * 720;
  }
  private isLowPower(): boolean { return this.lowPower; }

  // ---------------------------------------------------------------- 尺寸

  private resize(): void {
    if (this.destroyed) return;
    const rect = this.canvas.getBoundingClientRect();
    const cw = Math.max(1, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
    const ch = Math.max(1, Math.round(rect.height || this.canvas.clientHeight || window.innerHeight));
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    // 像素預算：避免 4K 屏 + DPR2 造成過大後期負擔
    const maxPixels = 5.8e6;
    const px = cw * ch * dpr * dpr;
    if (px > maxPixels) dpr = Math.max(1, dpr * Math.sqrt(maxPixels / px));
    this.dpr = dpr;
    if (cw === this.cssW && ch === this.cssH && this.scene.width === Math.round(cw * dpr)) return;
    this.cssW = cw; this.cssH = ch;
    const pw = Math.max(2, Math.round(cw * dpr));
    const ph = Math.max(2, Math.round(ch * dpr));
    this.canvas.width = pw;
    this.canvas.height = ph;
    this.scene.width = pw;
    this.scene.height = ph;
    this.scratch.width = Math.max(2, Math.round(pw * 0.5));
    this.scratch.height = Math.max(2, Math.round(ph * 0.5));
    this.camera.setViewport(cw, ch);
    this.computeLowPower();
    this.post?.resize(pw, ph);
    this.sceneCtx.imageSmoothingEnabled = true;
    this.sceneCtx.imageSmoothingQuality = 'high';
    this.viewCtx.imageSmoothingEnabled = true;
    this.viewCtx.imageSmoothingQuality = 'high';
    this.initParticles();
  }

  private onResize = () => this.resize();
  private onKeyDown = (e: KeyboardEvent) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'Enter' && this.pathMode) { e.preventDefault(); this.endPath(); }
    else if (e.key === 'Escape' && this.pathMode) { e.preventDefault(); this.cancelPath(); }
  };

  // ---------------------------------------------------------------- 狀態同步

  setState(): void {
    const st = this.store.state;
    if (st && !this.wasStateFocused) {
      this.wasStateFocused = true;
      this.focusPlayerCity();
    }
  }

  private focusPlayerCity(): void {
    const st = this.store.state;
    if (!st) return;
    let cityId = st.selectedCity;
    if (cityId == null) {
      for (const k in st.cities) {
        if (st.cities[k].faction === st.playerFaction) { cityId = st.cities[k].id; break; }
      }
    }
    if (cityId != null) {
      const c = this.getCityWorld(cityId);
      if (c) { this.camera.focus(c.x, c.y, Math.max(this.camera.tzoom, 1.22)); return; }
    }
    this.camera.focus(W * 0.55, W * 0.48, 1.1);
  }

  private getCityWorld(id: number): { x: number; y: number } | null {
    const st = this.store.state;
    if (st?.cities?.[id]) return { x: normCoord(st.cities[id].x), y: normCoord(st.cities[id].y) };
    const c = this.store.data.cities.find(c => c.id === id);
    return c ? { x: normCoord(c.x), y: normCoord(c.y) } : null;
  }

  private rebuildModel(): void {
    const st = this.store.state;
    const data = this.store.data;
    const owners: Record<number | string, string> = {};
    if (!st) {
      const sc = data.scenarios.find(s => s.id === 1) ?? data.scenarios[0];
      if (sc) for (const k in sc.owners) owners[k] = sc.owners[k];
    }
    const citySrc: { id: number; name: string; x: number; y: number; faction: string | null; pop: number; troops: number; region: string; production: number }[] = [];
    if (st) {
      for (const k in st.cities) {
        const c = st.cities[k];
        citySrc.push({ id: c.id, name: c.name, x: normCoord(c.x), y: normCoord(c.y), faction: c.faction, pop: c.population || 0, troops: c.troops || 0, region: c.region || '', production: c.production || 0 });
      }
    } else {
      for (const c of data.cities) {
        const sc = data.scenarios.find(s => s.id === 1) ?? data.scenarios[0];
        const stat = sc?.cityStats?.[c.id] ?? (sc?.cityStats as any)?.[String(c.id)];
        citySrc.push({
          id: c.id, name: c.name, x: normCoord(c.x), y: normCoord(c.y),
          faction: owners[c.id] ?? owners[String(c.id)] ?? null,
          pop: stat?.population ?? 0, troops: stat?.troops ?? 0,
          region: c.region || '', production: stat?.production ?? 0,
        });
      }
    }
    citySrc.sort((a, b) => (b.pop + b.troops * 0.4) - (a.pop + a.troops * 0.4));
    const n = citySrc.length;
    const sel = st?.selectedCity ?? null;
    const player = st?.playerFaction ?? null;
    const next: CityVis[] = [];
    for (let i = 0; i < n; i++) {
      const c = citySrc[i];
      const rank = n <= 1 ? 0 : i / (n - 1);
      const importance = 1 - rank;
      const fc = this.factionColor(c.faction);
      const variant: 'a' | 'b' | 'c' = importance > 0.62 ? 'a' : importance > 0.3 ? 'b' : 'c';
      const assetCity = this.citySpriteIsAsset[variant];
      const spriteH = assetCity
        ? (variant === 'a' ? 38 : variant === 'b' ? 34 : 30)
        : (variant === 'a' ? 32 : variant === 'b' ? 28 : 25);
      next.push({
        id: c.id, name: c.name, x: c.x, y: c.y,
        faction: c.faction, color: fc.color, accent: fc.accent,
        importance, empty: !c.faction, isPlayer: !!player && c.faction === player,
        selected: sel === c.id, variant, spriteH, anchor: this.cityAnchor[variant],
        troops: c.troops, population: c.pop, scaleMul: 1,
        popScale: this.cityPopScale(c.pop || 0),
        styleId: this.cityStyleOf(c.region || ''),
        ...(() => {
          const t = this.cityTexFor(c, variant);
          const big = t.custom ? 1.12 : 1;
          return { tex: t.tex, gray: t.gray, spriteH: spriteH * big, anchor: t.custom ? 0.74 : this.cityAnchor[variant] };
        })(),
      });
    }
    next.sort((a, b) => a.id - b.id);
    for (const c of next) {
      let nearest = 999;
      for (const o of next) {
        if (o.id === c.id) continue;
        const d = Math.hypot(o.x - c.x, o.y - c.y) / 1000;
        if (d < nearest) nearest = d;
      }
      c.scaleMul = Math.max(0.62, Math.min(1, nearest / 0.075));
    }
    this.modelCities = next;

    const armies: ArmyVis[] = [];
    if (st?.armies) {
      for (const a of st.armies) {
        if (a.state === 'destroyed') continue;
        if (this.marchFx && this.marchFx.armyId === a.id) continue;
        const fc = this.factionColor(a.faction);
        armies.push({
          id: a.id, faction: a.faction, color: fc.color, accent: fc.accent,
          x: normCoord(a.x), y: normCoord(a.y), troops: a.troops, state: a.state,
          path: (a.path || []).map(p => ({ x: normCoord(p.x), y: normCoord(p.y) })),
          targetCity: a.targetCity ?? null,
          fromCity: a.fromCity ?? null,
        });
      }
    }
    this.modelArmies = armies;
    // 平滑追蹤部隊位置
    const seen = new Set<string>();
    for (const a of armies) {
      seen.add(a.id);
      let anim = this.armyAnim.get(a.id);
      if (!anim) { anim = { x: a.x, y: a.y, px: a.x, py: a.y, ready: false }; this.armyAnim.set(a.id, anim); }
      if (!anim.ready) { anim.x = a.x; anim.y = a.y; anim.ready = true; }
    }
    for (const key of [...this.armyAnim.keys()]) {
      if (!seen.has(key)) this.armyAnim.delete(key);
    }
  }

  /** 依州域挑選城池建築風格 */
  private cityStyleOf(region: string): CityStyleId {
    if (/幽|冀|并|青/.test(region)) return 'north';
    if (/涼/.test(region)) return 'northwest';
    if (/益/.test(region)) return 'west';
    if (/揚|荊|交/.test(region)) return 'south';
    return 'central';
  }

  /** 依人口取尺寸倍率（0.82 ~ 1.26） */
  private cityPopScale(pop: number): number {
    const p = clamp((pop - 60000) / 240000, 0, 1);
    return 0.84 + p * 0.34;
  }

  /** 讀取每城專屬手繪圖（assets/hd2d/cities/city_<id>.webp|png），載入中先回傳 null 用舊圖 */
  private cityImage(id: number): Tex | null {
    if (this.cityImages.has(id)) return this.cityImages.get(id) ?? null;
    if (!this.cityImageLoading.has(id)) {
      this.cityImageLoading.add(id);
      const img = new Image();
      img.onload = () => { this.cityImages.set(id, img); this.cityImageLoading.delete(id); };
      img.onerror = () => {
        if (String(img.src).endsWith(".webp")) {
          img.src = 'assets/hd2d/cities/city_' + id + '.png';
        } else { this.cityImages.set(id, null); this.cityImageLoading.delete(id); }
      };
      img.src = 'assets/hd2d/cities/city_' + id + '.webp';
    }
    return null;
  }
  /** 取得（並快取）單一城池的外觀：素材底圖 + 地域色調 + 發展度裝飾 */
  private cityTexFor(city: { id: number; region: string; production: number }, variant: 'a' | 'b' | 'c'): { tex: Tex; gray?: Tex; custom: boolean } {
    const style = this.cityStyleOf(city.region || '');
    const tier = city.production >= 20 ? 2 : city.production >= 15 ? 1 : 0;
    const key = city.id + '|' + style + '|' + tier + '|' + variant;
    const hit = this.cityTexCache.get(key);
    if (hit) return hit;
    const S = 256;
    const canvas = createCanvas(S, S);
    const ctx = ctx2d(canvas);
    const custom = this.cityImage(city.id);
    const img = custom ?? this.asset(('city_sprite_' + variant) as AssetKey);
    if (img) {
      ctx.drawImage(img as CanvasImageSource, 0, 0, S, S);
    } else {
      const proc = buildCitySprite(variant, city.id * 7 + 1, style, tier);
      ctx.drawImage(proc, 0, 0, S, S);
    }
    if (!custom) {
      ctx.globalCompositeOperation = 'source-atop';
      const tints: Record<string, string> = {
        north: 'rgba(150,175,205,0.26)',
        central: 'rgba(240,206,140,0.20)',
        south: 'rgba(198,226,214,0.24)',
        west: 'rgba(186,206,160,0.24)',
        northwest: 'rgba(214,186,140,0.30)',
      };
      ctx.fillStyle = tints[style] || 'rgba(240,206,140,0.2)';
      ctx.fillRect(0, 0, S, S);
      ctx.globalCompositeOperation = 'source-over';
      const rnd = mulberry32(city.id * 977 + tier * 31 + 7);
      const houses = [1, 3, 5][tier];
      const groundY = S * 0.94;
      for (let i = 0; i < houses; i++) {
        const hw = S * (0.16 + rnd() * 0.09);
        const hh = S * (0.08 + rnd() * 0.05);
        const hx = S * 0.16 + i * (S * 0.62 / houses) + rnd() * S * 0.03;
        const hy = groundY - hh;
        ctx.fillStyle = 'rgba(214,200,168,0.92)';
        ctx.fillRect(hx, hy, hw, hh);
        ctx.fillStyle = 'rgba(120,74,52,0.9)';
        ctx.fillRect(hx + hw * 0.12, hy + hh * 0.15, hw * 0.76, Math.max(1, hh * 0.18));
        ctx.fillStyle = 'rgba(52,58,60,0.92)';
        ctx.beginPath();
        ctx.moveTo(hx - S * 0.02, hy);
        ctx.lineTo(hx + hw + S * 0.02, hy);
        ctx.lineTo(hx + hw * 0.78, hy - S * 0.035);
        ctx.lineTo(hx + hw * 0.22, hy - S * 0.035);
        ctx.closePath();
        ctx.fill();
      }
    }
    const tex: { tex: Tex; gray?: Tex; custom: boolean } = { tex: canvas as Tex, custom: !!custom };
    this.cityTexCache.set(key, tex);
    if (this.cityTexCache.size > 320) {
      const first = this.cityTexCache.keys().next().value;
      if (first) this.cityTexCache.delete(first);
    }
    return tex;
  }

  private factionColor(name: string | null): { color: string; accent: string } {
    if (!name) return { color: '#8b8578', accent: '#cbc2ae' };
    const st = this.store.state;
    const f = st?.factions?.[name];
    if (f) return { color: f.color || '#b08a50', accent: f.accent || '#e0c48a' };
    const d = this.store.data.factions.find(f => f.name === name);
    if (d) return { color: d.color || '#b08a50', accent: d.accent || '#e0c48a' };
    return { color: '#a8875a', accent: '#e2c68e' };
  }

  // ---------------------------------------------------------------- 主循環

  render(dt: number): void {
    this.lastExternalAt = performance.now();
    if (this.destroyed) return;
    this.frame(dt);
  }

  private frame(dt: number): void {
    const t0 = performance.now();
    this.time += dt;
    this.camera.update(dt);
    this.rebuildModel();
    this.updateAnimations(dt);
    const t1 = performance.now();
    this.drawScene();
    const t2 = performance.now();
    this.present();
    const t3 = performance.now();
    this.perf = { step: t1 - t0, scene: t2 - t1, present: t3 - t2, total: t3 - t0 };
    // FPS
    const spent = this.perf.total;
    this.fpsAcc += spent; this.fpsN++;
    if (this.fpsN >= 10) {
      const ms = this.fpsAcc / this.fpsN;
      this.fps = Math.round(1000 / Math.max(1, ms));
      this.fpsAcc = 0; this.fpsN = 0;
    }
  }

  private updateAnimations(dt: number): void {
    if (this.marchFx && !this.marchFx.done && this.time - this.marchFx.start >= this.marchFx.dur / 1000) {
      this.marchFx.done = true;
    }
    for (const a of this.modelArmies) {
      const anim = this.armyAnim.get(a.id);
      if (!anim) continue;
      const k = 1 - Math.exp(-dt * 3.4);
      anim.px = anim.x; anim.py = anim.y;
      anim.x += (a.x - anim.x) * k;
      anim.y += (a.y - anim.y) * k;
    }
    const w = this.cssW, h = this.cssH;
    for (const d of this.dust) {
      d.x += d.vx * dt / Math.max(1, w) * 60;
      d.y += d.vy * dt / Math.max(1, h) * 60;
      if (d.x < -0.05) d.x = 1.05;
      if (d.x > 1.05) d.x = -0.05;
      if (d.y < -0.05) d.y = 1.05;
      if (d.y > 1.05) d.y = -0.05;
    }
    for (const l of this.leaves) {
      l.x += l.vx * dt * 0.0016;
      l.y += l.vy * dt * 0.0016;
      if (l.x > 1.08) { l.x = -0.08; l.y = this.driftSeed() * 0.9; }
      if (l.y > 1.08) { l.y = -0.08; l.x = this.driftSeed(); }
    }
  }

  // ---------------------------------------------------------------- 繪製

  private drawScene(): void {
    const ctx = this.sceneCtx;
    const w = this.cssW, h = this.cssH, dpr = this.dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0f0e';
    ctx.fillRect(0, 0, w, h);

    const cam = this.camera;
    const sc = cam.scale;
    const ox = w / 2 - cam.x * sc;
    const oy = h / 2 - cam.y * sc;
    const view = cam.viewRect(120);

    // --- 世界層 1：地形、道路、村落、雲影
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(sc, sc);
    this.drawMapCover(ctx);
    this.drawRoads(ctx, view);
    this.drawVillageGround(ctx, view);
    this.drawCloudShadows(ctx, view);
    ctx.restore();

    // --- 螢幕層：水面閃光
    this.drawWaterShimmer(ctx, w, h, ox, oy, sc);

    // --- 螢幕層：霧氣
    this.drawFog(ctx, w, h, ox, oy, sc);

    // --- 螢幕層：暖色陽光
    this.drawSunGlow(ctx, w, h);

    // --- 世界層 2：城池、部隊
    this.drawSettlements(ctx, w, h, ox, oy, sc, view);

    // --- 螢幕層：行軍路線（金線流光）
    this.drawPathLayer(ctx, w, h);

    // --- 螢幕層：近景薄霧（疊在城池前，增加空氣感）
    this.drawNearFog(ctx, w, h);

    // --- 螢幕層：浮塵/落葉
    this.drawParticles(ctx, w, h);

    // --- 近景加深（讓城池與文字更突出）
    this.drawDepthShade(ctx, w, h);
  }

  private drawDepthShade(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const top = ctx.createLinearGradient(0, 0, 0, h * 0.12);
    top.addColorStop(0, 'rgba(8,10,12,0.10)');
    top.addColorStop(1, 'rgba(8,10,12,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, w, h * 0.12);
    const bottom = ctx.createLinearGradient(0, h * 0.66, 0, h);
    bottom.addColorStop(0, 'rgba(6,6,5,0)');
    bottom.addColorStop(1, 'rgba(6,6,5,0.52)');
    ctx.fillStyle = bottom;
    ctx.fillRect(0, h * 0.66, w, h * 0.34);
    ctx.restore();
  }

  /** 底圖：以邊緣像素延伸（clamp-to-edge）鋪滿整個視口，任何縮放/平移都不露黑邊 */
  private drawMapCover(ctx: CanvasRenderingContext2D): void {
    const tex = this.mapTex;
    if (!tex) return;
    const tw = (tex as HTMLImageElement).naturalWidth || (tex as HTMLCanvasElement).width || 2048;
    const th = (tex as HTMLImageElement).naturalHeight || (tex as HTMLCanvasElement).height || 1536;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(tex, 0, 0, W, W);
    const view = this.camera.viewRect(40);
    if (view.x0 >= 0 && view.y0 >= 0 && view.x1 <= W && view.y1 <= W) return;
    const sw = Math.max(1, Math.round(tw * 0.008));
    const sh = Math.max(1, Math.round(th * 0.008));
    if (view.x0 < 0) ctx.drawImage(tex, 0, 0, sw, th, view.x0 - 2, 0, -view.x0 + 2, W);
    if (view.x1 > W) ctx.drawImage(tex, tw - sw, 0, sw, th, W, 0, view.x1 - W + 2, W);
    if (view.y0 < 0) ctx.drawImage(tex, 0, 0, tw, sh, 0, view.y0 - 2, W, -view.y0 + 2);
    if (view.y1 > W) ctx.drawImage(tex, 0, th - sh, tw, sh, 0, W, W, view.y1 - W + 2);
    // 四角
    if (view.x0 < 0 && view.y0 < 0) ctx.drawImage(tex, 0, 0, 1, 1, view.x0 - 2, view.y0 - 2, -view.x0 + 2, -view.y0 + 2);
    if (view.x1 > W && view.y0 < 0) ctx.drawImage(tex, tw - 1, 0, 1, 1, W, view.y0 - 2, view.x1 - W + 2, -view.y0 + 2);
    if (view.x0 < 0 && view.y1 > W) ctx.drawImage(tex, 0, th - 1, 1, 1, view.x0 - 2, W, -view.x0 + 2, view.y1 - W + 2);
    if (view.x1 > W && view.y1 > W) ctx.drawImage(tex, tw - 1, th - 1, 1, 1, W, W, view.x1 - W + 2, view.y1 - W + 2);
  }

  private drawRoads(ctx: CanvasRenderingContext2D, view: { x0: number; y0: number; x1: number; y1: number }): void {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const road of this.roads) {
      const p = road.pts;
      let visible = false;
      for (const pt of p) {
        if (pt.x > view.x0 && pt.x < view.x1 && pt.y > view.y0 && pt.y < view.y1) { visible = true; break; }
      }
      if (!visible) continue;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
      ctx.strokeStyle = 'rgba(64,48,28,0.20)';
      ctx.lineWidth = 3.4;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(232,206,156,0.12)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(46,34,20,0.16)';
      ctx.lineWidth = 0.6;
      ctx.setLineDash([2.4, 5.2]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  private drawVillageGround(ctx: CanvasRenderingContext2D, view: { x0: number; y0: number; x1: number; y1: number }): void {
    ctx.save();
    for (const v of this.villages) {
      if (v.x < view.x0 - 20 || v.x > view.x1 + 20 || v.y < view.y0 - 20 || v.y > view.y1 + 20) continue;
      const s = 9 * v.s;
      const rnd = mulberry32(v.seed);
      // 村落陰影
      ctx.beginPath();
      ctx.ellipse(v.x, v.y + 1.4, s * 1.5, s * 0.6, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(20,14,8,0.25)';
      ctx.fill();
      // 茅屋
      for (let i = 0; i < 3; i++) {
        const dx = (i - 1) * s * 1.05 + (rnd() - 0.5) * 2;
        const dy = (rnd() - 0.5) * s * 0.7;
        const hw = s * (0.72 + rnd() * 0.2);
        ctx.fillStyle = 'rgba(120,96,64,0.9)';
        ctx.fillRect(v.x + dx - hw / 2, v.y + dy - hw * 0.4, hw, hw * 0.55);
        ctx.beginPath();
        ctx.moveTo(v.x + dx - hw * 0.72, v.y + dy - hw * 0.38);
        ctx.lineTo(v.x + dx, v.y + dy - hw * 1.2);
        ctx.lineTo(v.x + dx + hw * 0.72, v.y + dy - hw * 0.38);
        ctx.closePath();
        ctx.fillStyle = 'rgba(84,64,42,0.95)';
        ctx.fill();
        ctx.fillStyle = 'rgba(224,190,132,0.28)';
        ctx.fillRect(v.x + dx - hw / 2, v.y + dy - hw * 0.4, hw, Math.max(0.5, hw * 0.09));
      }
    }
    ctx.restore();
  }

  private drawCloudShadows(ctx: CanvasRenderingContext2D, view: { x0: number; y0: number; x1: number; y1: number }): void {
    if (!this.cloudTex) return;
    const tile = 1150;
    const ox = (this.time * 7.5) % tile;
    const oy = (this.time * 3.1) % tile;
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = this.isLowPower() ? 0.15 : 0.22;
    const startX = Math.floor((view.x0 - ox) / tile) * tile + ox;
    const startY = Math.floor((view.y0 - oy) / tile) * tile + oy;
    for (let x = startX; x < view.x1; x += tile) {
      for (let y = startY; y < view.y1; y += tile) {
        ctx.drawImage(this.cloudTex, x, y, tile, tile);
      }
    }
    // 第二層：更慢更大的雲影（低效能裝置略過）
    if (this.isLowPower()) { ctx.restore(); return; }
    ctx.globalAlpha = 0.09;
    const tile2 = 2100;
    const ox2 = (this.time * 3.6) % tile2;
    const oy2 = (this.time * 1.4) % tile2;
    const sx2 = Math.floor((view.x0 - ox2) / tile2) * tile2 + ox2;
    const sy2 = Math.floor((view.y0 - oy2) / tile2) * tile2 + oy2;
    for (let x = sx2; x < view.x1; x += tile2) {
      for (let y = sy2; y < view.y1; y += tile2) {
        ctx.drawImage(this.cloudTex, x, y, tile2, tile2);
      }
    }
    ctx.restore();
  }

  private drawWaterShimmer(ctx: CanvasRenderingContext2D, w: number, h: number, ox: number, oy: number, sc: number): void {
    if (!this.waterMask) return;
    const sctx = this.scratchCtx;
    const s = this.scratch;
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.globalCompositeOperation = 'source-over';
    sctx.globalAlpha = 1;
    sctx.clearRect(0, 0, s.width, s.height);
    const k = 0.5;
    sctx.setTransform(this.dpr * k, 0, 0, this.dpr * k, 0, 0);
    sctx.save();
    sctx.translate(ox, oy);
    sctx.scale(sc, sc);
    sctx.globalCompositeOperation = 'lighter';
    // 閃光層 1
    const pat = sctx.createPattern(this.sparkleTex, 'repeat');
    if (pat) {
      sctx.globalAlpha = 0.22 + 0.06 * Math.sin(this.time * 0.7);
      if (typeof DOMMatrix !== 'undefined' && (pat as any).setTransform) {
        try { (pat as any).setTransform(new DOMMatrix().translate((this.time * 9) % 256, (this.time * 3.5) % 256)); } catch { /* ignore */ }
      }
      sctx.fillStyle = pat;
      const pad = 80;
      sctx.fillRect(this.camera.viewRect(pad).x0 - 300, this.camera.viewRect(pad).y0 - 300, (this.camera.viewRect(pad).x1 - this.camera.viewRect(pad).x0) + 600, (this.camera.viewRect(pad).y1 - this.camera.viewRect(pad).y0) + 600);
    }
    // 閃光層 2（較大、反向漂移；低效能裝置略過）
    const pat2 = this.isLowPower() ? null : sctx.createPattern(this.sparkleTex, 'repeat');
    if (pat2) {
      sctx.globalAlpha = 0.10;
      if (typeof DOMMatrix !== 'undefined' && (pat2 as any).setTransform) {
        try { (pat2 as any).setTransform(new DOMMatrix().scale(2.1).translate(-this.time * 5 % 256, -this.time * 2 % 256)); } catch { /* ignore */ }
      }
      sctx.fillStyle = pat2;
      const vr = this.camera.viewRect(80);
      sctx.fillRect(vr.x0 - 500, vr.y0 - 500, (vr.x1 - vr.x0) + 1000, (vr.y1 - vr.y0) + 1000);
    }
    // 水面遮罩
    sctx.globalCompositeOperation = 'destination-in';
    sctx.globalAlpha = 1;
    sctx.drawImage(this.waterMask, 0, 0, W, W);
    sctx.restore();

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.5;
    ctx.drawImage(this.scratch, 0, 0, w, h);
    ctx.restore();
  }

  private drawFog(ctx: CanvasRenderingContext2D, w: number, h: number, ox: number, oy: number, sc: number): void {
    if (!this.fogTex) return;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'screen';
    // 視差漂移：以相機位移與時間共同決定
    const par = 0.22;
    const bx = -this.camera.x * par * 0.35 + this.time * 4.2;
    const by = -this.camera.y * par * 0.35 + this.time * 1.1;
    const size = Math.max(w, h) * 1.55;
    const aspect = texAspect(this.fogTex, 2);
    ctx.globalAlpha = 0.09;
    drawTiled(ctx, this.fogTex, bx, by, size, size / aspect, w, h);
    if (!this.isLowPower()) {
      ctx.globalAlpha = 0.05;
      drawTiled(ctx, this.fogTex, bx * 1.8 + size * 0.37, by * 1.6 + size * 0.21, size * 1.55, (size * 1.55) / aspect, w, h);
    }
    ctx.restore();
  }

  private drawNearFog(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    if (!this.fogTex || this.isLowPower()) return;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.018;
    const size = Math.max(w, h) * 2.2;
    drawTiled(ctx, this.fogTex, this.time * 2.2, -h * 0.15 + this.time * 0.8, size, size * 0.7, w, h);
    ctx.restore();
  }

  private drawSunGlow(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'screen';
    const cx = w * 0.72, cy = h * 0.06;
    const rad = Math.max(w, h) * 0.72;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, 'rgba(255,226,168,0.19)');
    g.addColorStop(0.22, 'rgba(255,206,132,0.095)');
    g.addColorStop(0.55, 'rgba(255,184,104,0.032)');
    g.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // 斜向光束
    const beam = ctx.createLinearGradient(w * 0.35, 0, w * 0.95, h * 0.6);
    beam.addColorStop(0, 'rgba(255,232,186,0)');
    beam.addColorStop(0.5, 'rgba(255,222,166,0.03)');
    beam.addColorStop(1, 'rgba(255,222,166,0)');
    ctx.fillStyle = beam;
    ctx.fillRect(0, 0, w, h * 0.75);
    ctx.restore();
  }

  private drawSettlements(
    ctx: CanvasRenderingContext2D, w: number, h: number,
    ox: number, oy: number, sc: number,
    view: { x0: number; y0: number; x1: number; y1: number },
  ): void {
    interface Item { kind: 'city' | 'army'; y: number; city?: CityVis; army?: ArmyVis; sx: number; sy: number; }
    const items: Item[] = [];
    for (const c of this.modelCities) {
      if (c.x < view.x0 - 120 || c.x > view.x1 + 120 || c.y < view.y0 - 160 || c.y > view.y1 + 160) continue;
      items.push({ kind: 'city', y: c.y, city: c, sx: c.x * sc + ox, sy: c.y * sc + oy });
    }
    for (const a of this.modelArmies) {
      if (a.x < view.x0 - 120 || a.x > view.x1 + 120 || a.y < view.y0 - 160 || a.y > view.y1 + 160) continue;
      const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y, ready: true };
      items.push({ kind: 'army', y: anim.y, army: a, sx: anim.x * sc + ox, sy: anim.y * sc + oy });
    }
    items.sort((a, b) => a.y - b.y);

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    for (const it of items) {
      if (it.kind === 'city') this.drawCitySprite(ctx, it.city!, it.sx, it.sy, sc, w, h);
      else this.drawArmySprite(ctx, it.army!, it.sx, it.sy, sc);
    }
    this.drawMarchFx(ctx, sc, ox, oy);
    ctx.restore();
  }

  /** 行軍演出：沿路線畫虛線箭頭，並讓部隊旗幟由出發城推進到目的地。 */
  private drawMarchFx(ctx: CanvasRenderingContext2D, sc: number, ox: number, oy: number): void {
    const f = this.marchFx;
    if (!f || !f.pts.length) return;
    const p = Math.max(0, Math.min(1, (this.time - f.start) / (f.dur / 1000)));
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const pts = f.pts;
    let total = 0;
    for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    const dist = total * eased;
    let acc = 0;
    let pos = { x: pts[0].x, y: pts[0].y };
    const traveled: { x: number; y: number }[] = [{ x: pts[0].x, y: pts[0].y }];
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (seg <= 0) continue;
      if (dist <= acc + seg) {
        const k = (dist - acc) / seg;
        pos = { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k };
        traveled.push(pos);
        break;
      }
      acc += seg;
      traveled.push({ x: pts[i].x, y: pts[i].y });
      pos = { x: pts[i].x, y: pts[i].y };
    }
    const linePts = traveled.map(pt => ({ x: pt.x * sc + ox, y: pt.y * sc + oy }));
    if (linePts.length >= 2) {
      drawFlowingPath(ctx, linePts, this.time, { color: f.accent, width: Math.max(2.4, 3.4 * sc * 0.6), dash: 10, flow: true, alpha: 0.98, dots: 7 });
    }
    const sx = pos.x * sc + ox, sy = pos.y * sc + oy;
    const prev = traveled.length > 1 ? traveled[traveled.length - 2] : null;
    if (prev) {
      const ang = Math.atan2(pos.y - prev.y, pos.x - prev.x);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(ang);
      ctx.fillStyle = rgba(f.accent, 0.95);
      ctx.beginPath();
      ctx.moveTo(6, 0); ctx.lineTo(-14, 7); ctx.lineTo(-14, -7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    const size = 34 * Math.max(0.7, sc * 0.9);
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.drawImage(this.shadowTex, sx - size * 0.4, sy - size * 0.1, size * 0.8, size * 0.18);
    ctx.globalAlpha = 1;
    const bob = Math.sin(this.time * 8) * 2;
    drawFlag(ctx, sx + size * 0.12, sy - size * 0.34 + bob, Math.max(3.2, size * 0.1), f.color, f.accent, this.time, 1.7);
    ctx.fillStyle = rgba(f.color, 0.95);
    ctx.fillRect(sx - size * 0.03, sy - size * 0.34 + bob, Math.max(1.6, size * 0.045), size * 0.34);
    for (let i = 0; i < 5; i++) {
      const ph = ((this.time * 1.6 + i / 5) % 1);
      ctx.globalAlpha = 0.28 * (1 - ph);
      const dx = sx - Math.cos(0.5) * ph * size * 0.7 + (i - 2) * 2;
      const dy = sy + ph * size * 0.18;
      ctx.beginPath();
      ctx.arc(dx, dy, size * (0.06 + ph * 0.1), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(200,186,156,1)';
      ctx.fill();
    }
    ctx.restore();
    if (f.done) {
      this.marchFx = null;
      f.resolve();
    }
  }

  /** 城池顯示高度：俯瞰時很小，隨地圖縮放放大 */
  private cityDrawH(c: CityVis, vw: number): number {
    const cam = this.camera;
    const g = clamp((cam.zoom - cam.minZoom) / (cam.maxZoom - cam.minZoom), 0, 1);
    const ui = clamp(vw / 1440, 0.85, 1.6);
    return c.spriteH * (1 + g * 3.2) * ui * (c.scaleMul || 1) * (c.popScale || 1);
  }

  private drawCitySprite(ctx: CanvasRenderingContext2D, c: CityVis, sx: number, sy: number, sc: number, w: number, h: number): void {
    const spH = this.cityDrawH(c, w);
    const spW = spH;
    const anchor = c.anchor;
    const isAsset = anchor < 0.7;
    const dx = sx - spW / 2;
    const dy = sy - spH * anchor;
    // 接觸陰影（貼地、柔和）
    const shY = sy + (isAsset ? spH * 0.12 : -spH * 0.02);
    const shW = spW * (isAsset ? 0.64 : 0.92);
    const shH = spH * (isAsset ? 0.19 : 0.17);
    ctx.globalAlpha = c.empty ? 0.3 : 0.4;
    ctx.drawImage(this.shadowTex, sx - shW / 2, shY - shH / 2, shW, shH);
    ctx.globalAlpha = 1;
    // 選中/懸停 光環（畫在城池底下）
    const selPulse = 0.5 + 0.5 * Math.sin(this.time * 2.6);
    if (c.selected || this.hoverCity === c.id) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const glowSize = spW * 1.7;
      ctx.globalAlpha = (c.selected ? 0.30 : 0.18) * (0.72 + selPulse * 0.45);
      ctx.drawImage(this.glowTex, sx - glowSize / 2, shY - glowSize * 0.34, glowSize, glowSize * 0.68);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = c.selected ? 0.9 : 0.55;
      ctx.strokeStyle = c.selected ? 'rgba(255,220,142,' + (0.55 + selPulse * 0.4) + ')' : 'rgba(255,232,190,0.55)';
      ctx.lineWidth = Math.max(1.4, 2.0 * sc * 0.55);
      ctx.beginPath();
      ctx.ellipse(sx, shY, spW * (isAsset ? 0.30 : 0.34) + selPulse * spW * 0.03, spH * (isAsset ? 0.09 : 0.105), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    // 玩家城池地面微光
    if (c.isPlayer && !c.selected) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.09 + 0.03 * Math.sin(this.time * 1.7);
      const gs = spW * 1.2;
      ctx.drawImage(this.glowTex, sx - gs / 2, shY - gs * 0.22, gs, gs * 0.44);
      ctx.restore();
    }
    // 城池 sprite（同級兩種變體輪替）
    const variantList = c.empty ? this.cityGray[c.variant] : this.citySprites[c.variant];
    let tex: Tex | null = c.tex ?? null;
    if (c.empty && tex) {
      const cacheKey = c.id + '|gray';
      const g = this.cityTexCache.get(cacheKey) as any;
      if (g && g.tex) tex = g.tex;
      else { tex = desaturate(tex as any); this.cityTexCache.set(cacheKey, { tex, custom: true }); }
    }
    if (!tex && variantList && variantList.length) tex = variantList[c.id % variantList.length];
    if (tex) {
      ctx.save();
      if (c.empty) ctx.globalAlpha = 0.86;
      ctx.drawImage(tex, dx, dy, spW, spH);
      ctx.restore();
    } else {
      // 極端兜底
      ctx.fillStyle = 'rgba(120,100,70,0.9)';
      ctx.fillRect(sx - spW * 0.2, sy - spH * 0.25, spW * 0.4, spH * 0.25);
    }
    // 旗幟：重要城池 / 玩家 / 選中 / 懸停
    const showFlag = c.selected || this.hoverCity === c.id || c.isPlayer || c.importance > 0.62;
    if (showFlag && !c.empty) {
      const fs = Math.max(3.4, spH * (isAsset ? 0.070 : 0.082));
      const fy = isAsset ? sy + spH * 0.20 : sy - spH * 0.005;
      drawFlag(ctx, sx + spW * (isAsset ? 0.30 : 0.24), fy, fs, c.color, c.accent, this.time, c.id * 1.7);
      if (c.importance > 0.8) {
        drawFlag(ctx, sx - spW * (isAsset ? 0.32 : 0.28), fy - (isAsset ? spH * 0.03 : 0), fs * 0.85, c.color, c.accent, this.time, c.id * 2.3 + 1.2);
      }
    }
    // 空城標記（灰旗）
    if (c.empty) {
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = 'rgba(180,172,150,0.8)';
      ctx.lineWidth = Math.max(1, spH * 0.012);
      const baseY = isAsset ? sy + spH * 0.10 : sy - spH * 0.02;
      ctx.beginPath();
      ctx.moveTo(sx, baseY);
      ctx.lineTo(sx, baseY - spH * 0.32);
      ctx.stroke();
      ctx.fillStyle = 'rgba(150,144,126,0.65)';
      ctx.beginPath();
      ctx.moveTo(sx, baseY - spH * 0.32);
      ctx.lineTo(sx + spH * 0.11, baseY - spH * 0.28);
      ctx.lineTo(sx, baseY - spH * 0.24);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  private drawArmySprite(ctx: CanvasRenderingContext2D, a: ArmyVis, sx: number, sy: number, sc: number): void {
    const anim = this.armyAnim.get(a.id);
    const running = a.state === 'marching' || (anim && Math.hypot(anim.x - a.x, anim.y - a.y) > 0.4);
    const wx = anim ? anim.x : a.x;
    const wy = anim ? anim.y : a.y;
    const terr = this.terrainAt(wx, wy);
    const size = 40 * sc;
    const anchor = 0.86;
    // 行進節奏：兩張素材交替形成「走路」動態
    const walkFrame = running ? (Math.floor(this.time * 6.5) % 2) : 0;
    const stepPhase = Math.sin(this.time * 9.2);
    const bob = running ? Math.abs(stepPhase) * 2.6 * sc : Math.sin(this.time * 2.1 + a.id.length) * 0.5 * sc;
    const dirX = anim ? anim.x - anim.px : 0;
    const tilt = running ? Math.max(-0.10, Math.min(0.10, dirX * 4)) : 0;
    // 地形不同 → 部隊外觀不同：平地／山地用兵馬，渡河改用舟船
    const tex = terr.river
      ? this.boatSprites[Math.min(walkFrame, this.boatSprites.length - 1)]
      : this.armySprites[Math.min(terr.mountain ? 1 : walkFrame, this.armySprites.length - 1)];

    // 地形底層效果：河流＝渡河水紋、山脈＝山道塵土、平地＝一般
    if (terr.river) {
      ctx.save();
      ctx.globalAlpha = 0.5 + 0.18 * Math.sin(this.time * 3.2);
      ctx.strokeStyle = 'rgba(176,214,255,0.85)';
      ctx.lineWidth = Math.max(1.2, size * 0.035);
      ctx.beginPath();
      ctx.ellipse(sx, sy + size * 0.02, size * 0.46, size * 0.14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = 'rgba(120,180,240,0.6)';
      ctx.beginPath();
      ctx.ellipse(sx, sy + size * 0.02, size * 0.42, size * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // 地面陰影
    ctx.globalAlpha = 0.55;
    ctx.drawImage(this.shadowTex, sx - size * 0.42, sy - size * 0.12, size * 0.84, size * 0.2);
    ctx.globalAlpha = 1;
    // 陣營色地面環
    ctx.save();
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = rgba(a.color, 0.85);
    ctx.lineWidth = Math.max(1.2, size * 0.028);
    ctx.beginPath();
    ctx.ellipse(sx, sy, size * 0.30, size * 0.095, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = a.color;
    ctx.beginPath();
    ctx.ellipse(sx, sy, size * 0.30, size * 0.095, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // 選中／懸停光環
    if (this.selectedArmy === a.id || this.hoverArmy === a.id) {
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 3.4);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = this.selectedArmy === a.id ? 0.55 + pulse * 0.25 : 0.3;
      ctx.strokeStyle = this.selectedArmy === a.id ? 'rgba(255,226,150,0.95)' : 'rgba(255,240,200,0.7)';
      ctx.lineWidth = Math.max(1.6, size * 0.045);
      ctx.beginPath();
      ctx.ellipse(sx, sy, size * (0.36 + pulse * 0.04), size * 0.13, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    // 部隊棋子（含行進擺動與方向傾斜）
    ctx.save();
    ctx.translate(sx, sy - bob);
    ctx.rotate(tilt);
    if (tex) ctx.drawImage(tex, -size / 2, -size * anchor, size, size);
    // 陣營旗
    drawFlag(ctx, size * 0.20, -size * 0.02, size * 0.10, a.color, a.accent, this.time, a.id.length * 2.1);
    ctx.restore();
    // 行軍塵土（平地／山地較多，渡河較少）
    if (running && !this.isLowPower()) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const puffs = terr.mountain ? 4 : terr.river ? 1 : 3;
      for (let i = 0; i < puffs; i++) {
        const ph = (this.time * 1.7 + i * 0.33) % 1;
        const rr = size * (0.10 + ph * 0.28);
        ctx.globalAlpha = (1 - ph) * 0.20;
        ctx.drawImage(this.dustTex, sx - rr + Math.sin(i * 2.3 + this.time) * size * 0.12, sy - rr * 0.7, rr * 2, rr * 1.6);
      }
      ctx.restore();
    }
  }

  private drawPathLayer(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    // 行軍中的部隊：顯示已規劃路線（較淡）
    for (const a of this.modelArmies) {
      if (!a.path || a.path.length < 2) continue;
      const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
      const pts = [{ x: anim.x, y: anim.y }, ...a.path.map(p => ({ x: p.x, y: p.y }))];
      const sm = smoothPathPts(pts, 8).map(p => this.camera.worldToScreen(p.x, p.y));
      ctx.globalAlpha = 0.35;
      drawFlowingPath(ctx, sm, this.time + 3, { color: a.accent, width: 1.5, dash: 6, flow: true, dots: 3 });
      ctx.globalAlpha = 1;
    }
    // 玩家繪製中的行軍路線
    if (this.pathMode) {
      const pts = this.pathPts.slice();
      if (this.pathCursor) pts.push({ x: this.pathCursor.x, y: this.pathCursor.y });
      if (pts.length >= 2) {
        const sm = smoothPathPts(pts, 14).map(p => this.camera.worldToScreen(p.x, p.y));
        this.debugPath = {
          n: sm.length,
          first: sm.length ? [sm[0].x, sm[0].y] : null,
          last: sm.length ? [sm[sm.length - 1].x, sm[sm.length - 1].y] : null,
          alpha: ctx.globalAlpha,
          t: this.time,
        };
        // 深色描邊 + 金色流光（在亮黃地圖上仍清楚）
        drawFlowingPath(ctx, sm, this.time, { color: '#3b2408', width: 7.0, dash: 12, flow: false, alpha: 0.78 });
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        drawFlowingPath(ctx, sm, this.time, { color: '#c8862a', width: 4.6, dash: 12, flow: false, alpha: 0.5 });
        ctx.restore();
        drawFlowingPath(ctx, sm, this.time, { color: '#ffd36e', width: 2.9, dash: 12, flow: true, dots: 7 });
      }
      // 路徑點
      for (let i = 0; i < this.pathPts.length; i++) {
        const p = this.pathPts[i];
        const s = this.camera.worldToScreen(p.x, p.y);
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(Math.PI / 4);
        const sz = i === 0 ? 7 : 5;
        ctx.fillStyle = i === 0 ? 'rgba(255,236,180,0.95)' : 'rgba(246,212,138,0.9)';
        ctx.strokeStyle = 'rgba(60,38,12,0.9)';
        ctx.lineWidth = 1.2;
        ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
        ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      }
      // 起點城池光環
      if (this.pathPts.length > 0) {
        const start = this.pathPts[0];
        const s = this.camera.worldToScreen(start.x, start.y);
        const pulse = 0.5 + 0.5 * Math.sin(this.time * 4);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.30 + pulse * 0.25;
        const gs = 90 * (0.9 + pulse * 0.18);
        ctx.drawImage(this.glowTex, s.x - gs / 2, s.y - gs * 0.34, gs, gs * 0.68);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      // 游標/吸附提示
      if (this.pathCursor) {
        const s = this.camera.worldToScreen(this.pathCursor.x, this.pathCursor.y);
        ctx.save();
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = this.pathCursor.cityId != null ? 'rgba(255,226,150,0.9)' : 'rgba(244,214,148,0.7)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, this.pathCursor.cityId != null ? 16 : 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,240,200,0.95)';
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  private drawParticles(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'lighter';
    for (const d of this.dust) {
      const tw = 0.55 + 0.45 * Math.sin(this.time * 1.8 + d.ph);
      ctx.globalAlpha = d.a * tw * 0.5;
      const r = d.r * 7;
      ctx.drawImage(this.dustTex, d.x * w - r, d.y * h - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
    for (const l of this.leaves) {
      const wob = Math.sin(this.time * 1.6 + l.ph) * 14;
      const rot = this.time * 1.3 + l.ph;
      ctx.save();
      ctx.globalAlpha = l.a * 0.65;
      ctx.translate(l.x * w + wob, l.y * h);
      ctx.rotate(rot);
      ctx.drawImage(this.leafTex, -l.r, -l.r, l.r * 2, l.r * 2);
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- 合成 + 後期

  private present(): void {
    const ctx = this.viewCtx;
    const w = this.cssW, h = this.cssH, dpr = this.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0f0e';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    let usedGl = false;
    if (this.post) {
      usedGl = this.post.render(this.scene, this.time, this.postSettings);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (usedGl && this.post) {
      ctx.drawImage(this.post.canvas, 0, 0, w, h);
    } else {
      ctx.drawImage(this.scene, 0, 0, w, h);
      this.drawFallbackGrade(ctx, w, h);
    }
    this.drawLabels(ctx, w, h);
  }

  private drawFallbackGrade(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    // 簡易 2D 後期：假 bloom + 暖色調 + 暗角 + 顆粒
    const bw = Math.max(2, Math.floor(this.canvas.width / 4));
    const bh = Math.max(2, Math.floor(this.canvas.height / 4));
    if (!this.fbCanvas || this.fbCanvas.width !== bw || this.fbCanvas.height !== bh) {
      this.fbCanvas = createCanvas(bw, bh);
      this.fbCtx = ctx2d(this.fbCanvas);
    }
    const fctx = this.fbCtx!;
    fctx.setTransform(1, 0, 0, 1, 0, 0);
    fctx.globalCompositeOperation = 'source-over';
    fctx.clearRect(0, 0, bw, bh);
    fctx.filter = 'blur(3px) brightness(1.35) contrast(1.1)';
    fctx.drawImage(this.scene, 0, 0, bw, bh);
    fctx.filter = 'none';
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.28;
    ctx.drawImage(this.fbCanvas, 0, 0, w, h);
    // 暖金 / 青綠分色
    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = 0.5;
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, 'rgba(255,198,120,0.42)');
    g.addColorStop(0.5, 'rgba(255,226,180,0.10)');
    g.addColorStop(1, 'rgba(20,54,64,0.34)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    // 暗角
    const v = ctx.createRadialGradient(w * 0.5, h * 0.46, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(6,8,8,0.62)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
    // 顆粒
    ctx.globalAlpha = 0.05;
    ctx.globalCompositeOperation = 'overlay';
    const pat = ctx.createPattern(this.grainTex, 'repeat');
    if (pat) {
      ctx.translate((this.time * 37) % 256, (this.time * 61) % 256);
      ctx.fillStyle = pat;
      ctx.fillRect(-256, -256, w + 512, h + 512);
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  }
  private fbCanvas: HTMLCanvasElement | null = null;
  private fbCtx: CanvasRenderingContext2D | null = null;

  // ---------------------------------------------------------------- 銳利疊層（文字）

  private drawLabels(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    const cam = this.camera;
    const sc = cam.scale;
    const zoomT = clamp((cam.zoom - cam.minZoom) / (cam.maxZoom - cam.minZoom), 0, 1);
    const labelScale = clamp(0.72 + zoomT * 0.55, 0.72, 1.2);
    const rects = this.labelRects;
    rects.length = 0;

    // 先畫重要城池，避免擁擠時低優先級名字蓋住重要城池
    const cities = this.modelCities.slice().sort((a, b) => b.importance - a.importance);
    const cityLabeled: CityVis[] = [];
    for (const c of cities) {
      const s = cam.worldToScreen(c.x, c.y);
      const spH = this.cityDrawH(c, w);
      let labelY = s.y - spH * c.anchor - 9;
      // 避開 UI 頂欄（約 88px）
      if (labelY < 96) labelY = 96;
      if (s.x < -120 || s.x > w + 120 || labelY > h + 60) continue;
      const forced = c.selected || this.hoverCity === c.id;
      const show = forced || (c.importance > 0.16 && cam.zoom > 0.86) || c.isPlayer;
      if (!show) continue;
      const scale = labelScale * (c.selected ? 1.14 : 1) * (c.importance > 0.62 ? 1.04 : 1);
      ctx.font = '600 ' + Math.round(19 * scale) + 'px "Songti TC","Songti SC","Noto Serif TC",serif';
      const displayName = toHans(c.name);
      const tw = ctx.measureText(displayName).width;
      const sub = c.empty ? toHans('空城') : '';
      const bw = tw + 18 * scale;
      const bh = 21 * scale;
      const rect = { x0: s.x - bw / 2, y0: labelY - bh / 2, x1: s.x + bw / 2, y1: labelY + bh / 2 };
      let overlaps = false;
      if (!forced) {
        for (const r of rects) {
          if (rect.x0 < r.x1 && rect.x1 > r.x0 && rect.y0 < r.y1 && rect.y1 > r.y0) { overlaps = true; break; }
        }
      }
      if (overlaps) continue;
      rects.push(rect);
      cityLabeled.push(c);
      // 勢力色小條
      if (!c.empty) {
        ctx.save();
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = c.color;
        ctx.fillRect(s.x - bw / 2 + 2 * scale, labelY + bh / 2 - 1.6 * scale, bw - 4 * scale, Math.max(1.4, 1.8 * scale));
        ctx.restore();
      }
      drawNamePlaque(ctx, s.x, labelY, displayName, {
        scale, dim: c.empty,
        color: c.selected ? 'rgba(255,224,158,1)' : rgba(c.accent, 0.9),
        sub,
      });
      // 選中城池額外的浮動金色光點
      if (c.selected) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 5; i++) {
          const ph = (this.time * 0.55 + i / 5) % 1;
          const ang = i * 1.256 + this.time * 0.8;
          const rr = spH * (0.34 + 0.12 * Math.sin(this.time * 2 + i));
          const px = s.x + Math.cos(ang) * rr;
          const py = s.y - spH * 0.4 + Math.sin(ang) * rr * 0.32 - ph * 8;
          ctx.globalAlpha = 0.5 * (1 - ph);
          ctx.drawImage(this.glowTex, px - 7, py - 7, 14, 14);
        }
        ctx.restore();
      }
    }

    // 選中部隊的行軍路線與目的地標記（金色虛線 = 我軍預定行軍路線）
    if (this.selectedArmy) {
      const sel = this.modelArmies.find(a => a.id === this.selectedArmy);
      if (sel && sel.path && sel.path.length >= 2) {
        const focus = this.store.state?.selectedCity != null ? this.modelCities.find(c => c.id === this.store.state.selectedCity) : null;
        // 直接使用實際路徑折線（不做曲線平滑，避免平滑後切進城池）
        const sm = sel.path.map(p => this.camera.worldToScreen(p.x, p.y));
        drawFlowingPath(ctx, sm, this.time, { color: sel.accent, width: Math.max(2.2, 3.4 * sc * 0.6), dash: 11, flow: true, alpha: 0.9, dots: 7 });
        // 起點標記：藍灰「起 · 城名」，與金色目的地區隔
        const startPt = sm[0];
        const fromName = sel.fromCity != null ? (this.modelCities.find(c => c.id === sel.fromCity)?.name || '') : '';
        ctx.save();
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = 'rgba(170,205,255,0.95)';
        ctx.beginPath(); ctx.arc(startPt.x, startPt.y, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(120,160,220,0.9)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(startPt.x, startPt.y, 9, 0, Math.PI * 2); ctx.stroke();
        const sTag = '起' + (fromName ? ' · ' + fromName : '');
        const sFont = '600 ' + Math.round(13.5 * Math.max(0.85, sc * 0.7)) + 'px "Songti TC","Songti SC",serif';
        ctx.font = sFont;
        const stw = ctx.measureText(sTag).width;
        const sbw = stw + 16, sbh = 22;
        const sbx = startPt.x - sbw / 2, sby = startPt.y + 14;
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = 'rgba(16,22,34,0.82)';
        ctx.strokeStyle = 'rgba(140,175,225,0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.rect(sbx, sby, sbw, sbh);
        ctx.fill(); ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(200,222,255,0.98)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sTag, startPt.x, sby + sbh / 2 + 1);
        ctx.restore();
        // 箭頭（行進方向）
        const mid = sm[Math.max(1, Math.floor(sm.length * 0.55))];
        const prev = sm[Math.max(0, Math.floor(sm.length * 0.55) - 1)];
        const ang = Math.atan2(mid.y - prev.y, mid.x - prev.x);
        ctx.save();
        ctx.translate(mid.x, mid.y);
        ctx.rotate(ang);
        ctx.fillStyle = 'rgba(255,238,196,0.95)';
        ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-9, 6.5); ctx.lineTo(-9, -6.5); ctx.closePath(); ctx.fill();
        ctx.restore();
        // 目的地光環 + 名稱標籤
        const lastP = sel.path[sel.path.length - 1];
        const endPt = this.camera.worldToScreen(lastP.x, lastP.y);
        const pulse = 0.5 + 0.5 * Math.sin(this.time * 3);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.45 + pulse * 0.3;
        ctx.strokeStyle = 'rgba(255,232,170,0.95)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(endPt.x, endPt.y, 22 + pulse * 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        const target = sel.targetCity != null ? this.modelCities.find(c => c.id === sel.targetCity) : null;
        const label = target ? '→ ' + target.name : '→ 指定地點';
        const font = '600 ' + Math.round(15 * Math.max(0.85, sc * 0.7)) + 'px "Songti TC","Songti SC",serif';
        ctx.save();
        ctx.font = font;
        const tw = ctx.measureText(label).width;
        const bw = tw + 22, bh = 26;
        const bx = endPt.x - bw / 2, by = endPt.y + 26;
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = 'rgba(18,12,7,0.82)';
        ctx.strokeStyle = rgba(sel.accent, 0.85);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        const rr = 5;
        ctx.moveTo(bx + rr, by);
        ctx.lineTo(bx + bw - rr, by);
        ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + rr);
        ctx.lineTo(bx + bw, by + bh - rr);
        ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - rr, by + bh);
        ctx.lineTo(bx + rr, by + bh);
        ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - rr);
        ctx.lineTo(bx, by + rr);
        ctx.quadraticCurveTo(bx, by, bx + rr, by);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,240,205,0.98)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, endPt.x, by + bh / 2 + 1);
        ctx.restore();
      }
    }
    // 部隊標籤
    if (cam.zoom > 0.8) {
      for (const a of this.modelArmies) {
        const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
        const s = cam.worldToScreen(anim.x, anim.y);
        if (s.x < -60 || s.x > w + 60 || s.y < -60 || s.y > h + 60) continue;
        const size = 40 * sc;
        const y = s.y - size * 1.0;
        const txt = '兵 ' + Math.round(a.troops / 100) * 100;
        if (cam.zoom > 1.0) {
          drawOutlinedText(ctx, txt, s.x, y, '600 ' + Math.round(13 * labelScale) + 'px "PingFang TC","PingFang SC",sans-serif', '#f4e6c4', 'rgba(20,12,6,0.9)', 3);
          ctx.save();
          ctx.fillStyle = a.color;
          ctx.beginPath();
          ctx.arc(s.x - ctx.measureText(txt).width / 2 - 8 * labelScale, y, 3 * labelScale, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        if (a.state === 'marching' && cam.zoom > 1.2) {
          drawOutlinedText(ctx, '行軍', s.x, y - 15 * labelScale, '500 ' + Math.round(9 * labelScale) + 'px "PingFang TC",sans-serif', rgba(a.accent, 0.9), 'rgba(20,12,6,0.85)', 2);
        }
      }
    }

    // 行軍路線繪製提示
if (this.pathMode) {
        const txt = "\u79FB\u52D5\u8DEF\u7DDA\uFF1A\u9EDE\u64CA\u5730\u5716\u6DFB\u52A0\u8DEF\u5F91 \xB7 Enter \u5B8C\u6210 \xB7 Esc \u53D6\u6D88";
        const font = "500 " + Math.round(13 * labelScale) + 'px "PingFang TC","PingFang SC",sans-serif';
        ctx2.save();
        ctx2.font = font;
        const tw = ctx2.measureText(txt).width;
        const bw = tw + 34, bh = 30;
        const bx = w / 2 - bw / 2, by = h - 54;
        ctx2.globalAlpha = 0.92;
        ctx2.fillStyle = "rgba(20,14,9,0.82)";
        ctx2.strokeStyle = "rgba(216,179,106,0.7)";
        ctx2.lineWidth = 1;
        ctx2.beginPath();
        const r = 4;
        ctx2.moveTo(bx + r, by);
        ctx2.lineTo(bx + bw - r, by);
        ctx2.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
        ctx2.lineTo(bx + bw, by + bh - r);
        ctx2.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
        ctx2.lineTo(bx + r, by + bh);
        ctx2.quadraticCurveTo(bx, by + bh, bx, by + bh - r);
        ctx2.lineTo(bx, by + r);
        ctx2.quadraticCurveTo(bx, by, bx + r, by);
        ctx2.closePath();
        ctx2.fill();
        ctx2.stroke();
        ctx2.fillStyle = "#f0dfb4";
        ctx2.textAlign = "center";
        ctx2.textBaseline = "middle";
        ctx2.fillText(txt, w / 2, by + bh / 2 + 0.5);
        ctx2.restore();
      }
    }
    // ---------------------------------------------------------------- 互動
    onHover(px, py) {
      this.hoverArmy = this.hitTestArmy(px, py);
      this.hoverCity = this.hoverArmy ? null : this.hitTestCity(px, py);
      if (this.pathMode) {
        const wp = this.camera.screenToWorld(px, py);
        this.pathCursor = this.snapWorld(wp.x, wp.y);
      }
      this.canvas.style.cursor = this.hoverCity != null || this.hoverArmy != null || this.pathMode ? "pointer" : "grab";
    }
    onClick(px, py) {
      if (this.pathMode) {
        const wp = this.camera.screenToWorld(px, py);
        const p = this.snapWorld(wp.x, wp.y);
        this.addPathPoint(p.x, p.y);
        return;
      }
      const armyId = this.hitTestArmy(px, py);
      if (armyId != null) {
        this.selectedArmy = armyId;
        this.dispatch("rotk:armyclick", { armyId });
        return;
      }
      const id = this.hitTestCity(px, py);
      if (id != null) {
        this.selectedArmy = null;
        this.dispatch("rotk:cityclick", { cityId: id });
        return;
      }
      this.selectedArmy = null;
    }
    onDoubleClick(px, py) {
      if (this.pathMode) {
        this.endPath();
        return;
      }
      const id = this.hitTestCity(px, py);
      if (id != null) this.dispatch("rotk:citydblclick", { cityId: id });
    }
    snapWorld(x, y) {
      let best = null;
      let bestD = 1e9;
      for (const c of this.modelCities) {
        const d = Math.hypot(c.x - x, c.y - y);
        if (d < 26 && d < bestD) {
          bestD = d;
          best = c;
        }
      }
      if (best) return { x: best.x, y: best.y, cityId: best.id };
      return { x, y };
    }
    dispatch(name, detail) {
      try {
        this.canvas.dispatchEvent(new CustomEvent(name, { detail }));
      } catch {
      }
    }
    // ---------------------------------------------------------------- 對外 API
    /** 螢幕 → 世界（回傳 0..1 歸一化座標，與 data/engine 的 city.x/y 一致） */
    screenToWorld(px, py) {
      const p = this.camera.screenToWorld(px, py);
      return { x: p.x / 1e3, y: p.y / 1e3 };
    }
    /** 世界 → 螢幕；輸入可為 0..1（data 座標）或 0..1000（世界單位） */
    worldToScreen(x, y) {
      return this.camera.worldToScreen(toWorldUnits(x), toWorldUnits(y));
    }
    hitTestCity(px, py) {
      const cam = this.camera;
      const sc = cam.scale;
      let best = null;
      for (const c of this.modelCities) {
        const s = cam.worldToScreen(c.x, c.y);
        const spH = this.cityDrawH(c, this.camera.vw);
        const spW = spH;
        const isAsset = c.anchor < 0.7;
        const left = s.x - spW * (isAsset ? 0.44 : 0.5);
        const top = s.y - spH * (isAsset ? 0.38 : 0.94);
        const right = s.x + spW * (isAsset ? 0.44 : 0.5);
        const bottom = s.y + spH * (isAsset ? 0.42 : 0.06);
        if (px >= left && px <= right && py >= top && py <= bottom) {
          const depth = py;
          if (!best || depth > best.depth) best = { id: c.id, depth };
        }
      }
      return best ? best.id : null;
    }
    /** 地形採樣（x,y 為 0..1000 世界座標）：供水／山／河判斷與行軍尋路使用 */
    terrainAt(x, y) {
      const n = this.nav;
      if (!n) return { water: false, mountain: false, river: false, seaT: 0, mtnT: 0, riverT: 0 };
      const N = n.size;
      const gx = Math.max(0, Math.min(N - 1, Math.floor((x / 1000) * N)));
      const gy = Math.max(0, Math.min(N - 1, Math.floor((y / 1000) * N)));
      const i = gy * N + gx;
      const seaT = n.sea[i], mtnT = n.mtn[i], riverT = n.river[i];
      return { water: seaT > 0.5, mountain: mtnT > 0.45, river: riverT > 0.35, seaT, mtnT, riverT };
    }
    /** 行軍尋路成本：海不可通行，山／河提高成本 */
    routeCost(x, y) {
      const t = this.terrainAt(x, y);
      if (t.water) return Infinity;
      return 1 + t.mtnT * 1.45 + t.riverT * 0.95;
    }
    /** 命中部隊棋子（以平滑追蹤中的位置判定） */
    hitTestArmy(px, py) {
      const cam = this.camera;
      const sc = cam.scale;
      const size = 40 * sc;
      let best = null;
      let bestDepth = -Infinity;
      for (const a of this.modelArmies) {
        if (a.state === 'destroyed') continue;
        const anim = this.armyAnim.get(a.id) ?? { x: a.x, y: a.y };
        const s = cam.worldToScreen(anim.x, anim.y);
        const cx = s.x;
        const cy = s.y - size * 0.5;
        const half = Math.max(16, size * 0.55);
        if (Math.abs(px - cx) <= half && Math.abs(py - cy) <= half) {
          const depth = cy;
          if (depth > bestDepth) { bestDepth = depth; best = a.id; }
        }
      }
      return best;
    }
    setSelectedArmy(id) {
      this.selectedArmy = id ?? null;
    }
    focusCity(cityId, instant) {
      const c = this.getCityWorld(cityId);
      if (!c) return;
      const zoom = Math.max(this.camera.tzoom, 1.18);
      if (instant) this.camera.focusInstant(c.x, c.y, zoom);
      else this.camera.focus(c.x, c.y, zoom);
    }
    zoomBy(factor) {
      this.camera.zoomAt(this.cssW / 2, this.cssH / 2, factor);
    }
    beginPath() {
      this.pathMode = true;
      this.pathPts = [];
      const st = this.store.state;
      const sel = st?.selectedCity ?? null;
      if (sel != null) {
        const c = this.getCityWorld(sel);
        if (c) this.pathPts.push({ x: c.x, y: c.y, cityId: sel });
      }
      this.pathCursor = null;
      this.canvas.style.cursor = "crosshair";
      const start = this.pathPts[0];
      this.dispatch("rotk:pathbegin", { from: start ? { x: start.x / 1e3, y: start.y / 1e3, cityId: start.cityId } : null });
    }
    /** 加入路徑點；輸入可為 0..1 或 0..1000 */
    addPathPoint(x, y) {
      if (!this.pathMode) this.beginPath();
      const p = this.snapWorld(toWorldUnits(x), toWorldUnits(y));
      const last = this.pathPts[this.pathPts.length - 1];
      if (last && Math.hypot(last.x - p.x, last.y - p.y) < 4) return;
      this.pathPts.push(p);
      this.dispatch("rotk:pathpoint", { points: this.pathPts.length, point: { x: p.x / 1e3, y: p.y / 1e3, cityId: p.cityId } });
    }
    /** 結束並回傳 0..1 歸一化路徑（可直接交給 engine 的 dispatchArmy） */
    endPath() {
      const pts = this.pathPts.map((p) => ({ x: Math.round(p.x) / 1e3, y: Math.round(p.y) / 1e3 }));
      this.pathMode = false;
      this.pathPts = [];
      this.pathCursor = null;
      this.canvas.style.cursor = "grab";
      this.dispatch("rotk:pathend", { points: pts });
      return pts;
    }
    cancelPath() {
      this.pathMode = false;
      this.pathPts = [];
      this.pathCursor = null;
      this.canvas.style.cursor = "grab";
      this.dispatch("rotk:pathcancel", {});
    }
    /** 行軍演出：points 為 0..1 歸一化世界座標（起點城 → 目的地）。 */
    playMarch(points, opts) {
      const norm = (points || []).map((p) => ({ x: toWorldUnits(p.x), y: toWorldUnits(p.y) }));
      if (norm.length < 2) return Promise.resolve();
      let len = 0;
      for (let i = 1; i < norm.length; i++) len += Math.hypot(norm[i].x - norm[i - 1].x, norm[i].y - norm[i - 1].y);
      const fc = opts && opts.faction ? this.factionColor(opts.faction) : null;
      const dcolor = (fc && fc.color) || "#c8a05a";
      const daccent = (fc && fc.accent) || "#ffe1a8";
      const dur = Math.max(700, Math.min(4200, (opts && opts.duration) || Math.round(len * 5.2 + 650)));
      return new Promise((resolve) => {
        this.marchFx = { pts: norm, start: this.time, dur, color: dcolor, accent: daccent, armyId: (opts && opts.armyId) || null, resolve, done: false };
      });
    }
    setInteractive(v) {
      this.interactive = v;
      this.canvas.style.cursor = v ? "grab" : "default";
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      cancelAnimationFrame(this.raf);
      this.input?.destroy();
      this.post?.destroy();
      this.ro?.disconnect();
      window.removeEventListener("keydown", this.onKeyDown);
      window.removeEventListener("resize", this.onResize);
    }
    /** 除錯用：把程序化底圖縮小成 dataURL（避免 CDP 大 payload） */
    debugMapURL(maxSize = 768) {
      const t = this.mapTex;
      if (!t || typeof t.toDataURL !== "function") return "";
      const c = createCanvas(maxSize, maxSize);
      ctx2d(c).drawImage(t, 0, 0, maxSize, maxSize);
      return c.toDataURL("image/png");
    }
    // 除錯用
    get debug() {
      return {
        fps: this.fps,
        post: !!this.post,
        dpr: this.dpr,
        time: this.time,
        camera: { x: this.camera.x, y: this.camera.y, zoom: this.camera.zoom },
        cities: this.modelCities.length,
        armies: this.modelArmies.length,
        pathMode: this.pathMode,
        pathPoints: this.pathPts.length,
        debugPath: this.debugPath,
        perf: { ...this.perf }
      };
    }
  
}
;
  function prepareCloudShadow(img) {
    const iw = img.naturalWidth || 1024;
    const ih = img.naturalHeight || 512;
    const w = 1024, h = Math.max(256, Math.round(w * ih / iw));
    const c = createCanvas(w, h);
    const ctx2 = ctx2d(c);
    ctx2.drawImage(img, 0, 0, w, h);
    try {
      const data = ctx2.getImageData(0, 0, w, h);
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
        d[i] = 26;
        d[i + 1] = 24;
        d[i + 2] = 20;
        d[i + 3] = Math.round(255 * Math.pow(lum, 1.35) * 0.92);
      }
      ctx2.putImageData(data, 0, 0);
    } catch {
      return buildCloudTexture(1024, 71);
    }
    return c;
  }
  function texAspect(tex, fallback) {
    const tw = tex.naturalWidth || tex.width || 0;
    const th = tex.naturalHeight || tex.height || 0;
    return tw > 0 && th > 0 ? tw / th : fallback;
  }
  function drawTiled(ctx2, tex, x, y, tw, th, w, h) {
    const startX = x % tw;
    const startY = y % th;
    const sx = startX > 0 ? startX - tw : startX;
    const sy = startY > 0 ? startY - th : startY;
    ctx2.save();
    ctx2.beginPath();
    ctx2.rect(0, 0, w, h);
    ctx2.clip();
    for (let px = sx; px < w + tw; px += tw) {
      for (let py = sy; py < h + th; py += th) {
        ctx2.drawImage(tex, px, py, tw, th);
      }
    }
    ctx2.restore();
  }
  function curveBetween(x1, y1, x2, y2, seed) {
    const rnd = mulberry32(seed);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const pts = [];
    const steps = 10;
    const amp = 0.16 + rnd() * 0.2;
    const sign = rnd() > 0.5 ? 1 : -1;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bow = Math.sin(t * Math.PI) * len * amp * sign;
      const jitter = i > 0 && i < steps ? (rnd() - 0.5) * len * 0.04 : 0;
      pts.push({ x: x1 + dx * t + nx * (bow + jitter), y: y1 + dy * t + ny * (bow + jitter) });
    }
    return smoothPolyline(pts.map((p) => [p.x, p.y]), 3).map((p) => ({ x: p[0], y: p[1] }));
  }
  function desaturate(tex) {
    const w = tex.naturalWidth || tex.width || 512;
    const h = tex.naturalHeight || tex.height || 512;
    const c = createCanvas(w, h);
    const ctx2 = ctx2d(c);
    try {
      ctx2.filter = "grayscale(0.88) brightness(0.76) contrast(0.92) saturate(0.55)";
    } catch {
    }
    ctx2.drawImage(tex, 0, 0, w, h);
    ctx2.filter = "none";
    return c;
  }
  function buildWaterMaskFromImage(img, store) {
    const sw = 384, sh = Math.max(2, Math.round(384 * (img.naturalHeight ? img.naturalHeight / img.naturalWidth : 0.75)));
    const c = createCanvas(sw, sh);
    const ctx2 = ctx2d(c);
    try {
      ctx2.drawImage(img, 0, 0, sw, sh);
      const data = ctx2.getImageData(0, 0, sw, sh);
      const d = data.data;
      const out = ctx2.createImageData(sw, sh);
      const od = out.data;
      for (let i = 0; i < sw * sh * 4; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        const sat = mx > 0 ? (mx - mn) / mx : 0;
        const blueish = b > r * 1.05 && b > 52 && g > r * 0.92 && sat > 0.1;
        const deep = b > 40 && b > r * 1.25 && g > r * 0.85;
        const water = blueish || deep;
        od[i] = 255;
        od[i + 1] = 255;
        od[i + 2] = 255;
        od[i + 3] = water ? 255 : 0;
      }
      ctx2.putImageData(out, 0, 0);
    } catch {
      ctx2.fillStyle = "#000";
      ctx2.fillRect(0, 0, sw, sh);
      store?.toast?.("\u6C34\u9762\u9AD8\u5149\u4E0D\u53EF\u7528", "info", 1200);
    }
    return c;
  }
  export function createWorldRenderer(canvas: HTMLCanvasElement, store: any) {
    return new WorldRenderer(canvas, store);
  }
