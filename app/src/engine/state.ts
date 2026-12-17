import type { GameData, GameState, OfficerState, CityState, FactionState, ScenarioData, OfficerData, Difficulty, LogEntry, CustomOfficerDef, AiConfig, PortraitAppearance } from '../types';
import { WEAPONS, AI_PRESETS } from './rules';

let logCounter = 1;

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rand(state: GameState): number {
  if (!(state.flags as any).__rng) (state.flags as any).__rng = mulberry32(state.rngSeed);
  return ((state.flags as any).__rng as () => number)();
}

export function randInt(state: GameState, lo: number, hi: number): number {
  return Math.floor(rand(state) * (hi - lo + 1)) + lo;
}

export function addLog(state: GameState, text: string, tone: LogEntry['tone'] = 'info'): void {
  state.log.push({ id: logCounter++, year: state.year, month: state.month, text, tone });
  if (state.log.length > 400) state.log.splice(0, state.log.length - 400);
}

export function scenarioOf(data: GameData, id: number): ScenarioData {
  const s = data.scenarios.find(s => s.id === id);
  if (!s) throw new Error('scenario not found');
  return s;
}

function officerLevel(o: OfficerData): number {
  const s = o.stats;
  return Math.max(2, Math.min(7, Math.round((s.might + s.intellect) / 45) + 1));
}

function initialRanks(o: OfficerData, level: number): { civil: number; military: number } {
  const m = (o as any).manual || {};
  const civil = m.civilRank ?? Math.round(o.stats.intellect * 0.9 + level * 8 + 10);
  const military = m.militaryRank ?? Math.round(o.stats.might * 0.9 + level * 8 + 10);
  return { civil: Math.min(999, civil), military: Math.min(999, military) };
}

function chooseWeapon(o: OfficerData): string {
  const might = o.stats.might;
  if (might >= 125) return '肩尖刀';
  if (might >= 105) return '拐突槍';
  if (might >= 85) return '鎧';
  return '簡鎧';
}

export interface NewGameExtra {
  customRuler?: CustomOfficerDef;
  customOfficers?: CustomOfficerDef[];
  customCity?: number;
  aiConfig?: AiConfig;
  startGold?: number;
  startRice?: number;
}

const PALETTE = ['#c0392b','#3f8f5f','#3a5f9e','#a9892f','#7d3c98','#2b7a8c','#a85a24','#1f8a78','#8b2e2e','#5d6d7e','#b7950b','#6c3483'];
function hueColor(hue: number): { color: string; accent: string } {
  const h = (hue % 12) * 30;
  return {
    color: `hsl(${h} 52% 42%)`,
    accent: `hsl(${h} 60% 68%)`,
  };
}
function customOfficerState(def: CustomOfficerDef, faction: string, city: number, id: number, isRuler: boolean): OfficerState {
  const level = isRuler ? 6 : Math.max(2, Math.min(7, Math.round((def.stats.might + def.stats.intellect) / 45)));
  const weapon = def.stats.might >= 125 ? '肩尖刀' : def.stats.might >= 105 ? '拐突槍' : def.stats.might >= 85 ? '鎧' : '簡鎧';
  return {
    id, name: def.name, faction, city,
    stats: { ...def.stats },
    loyalty: isRuler ? 100 : 80,
    level,
    civilRank: Math.round(def.stats.intellect * 0.9 + level * 8 + 10),
    militaryRank: Math.round(def.stats.might * 0.9 + level * 8 + 10),
    troops: isRuler ? 12000 : Math.round(600 + level * 700 + def.stats.might * 18),
    morale: 72,
    weapon,
    stamina: def.stats.stamina, maxStamina: def.stats.stamina,
    status: 'active', skills: [],
    appearance: def.appearance,
    portraitPath: def.portraitPath,
  };
}

export function createNewGame(data: GameData, opts: { scenarioId: number; faction: string; difficulty: Difficulty; seed?: number } & NewGameExtra): GameState {
  const sc = scenarioOf(data, opts.scenarioId);
  const seed = opts.seed ?? Math.floor(Math.random() * 1e9);
  const state: GameState = {
    scenarioId: sc.id, startYear: sc.year, year: sc.year, month: 1, turn: 1, phase: 'domestic',
    playerFaction: opts.faction, difficulty: opts.difficulty,
    factions: {}, cities: {}, officers: {}, armies: [], log: [],
    selectedCity: null, spentOfficers: [], domesticDone: false, marchDone: false,
    unification: 0, flags: {}, rngSeed: seed,
  };
  (state.flags as any).__rng = mulberry32(seed);

  const factionNames = new Set<string>([...Object.values(sc.owners), ...sc.lords]);
  for (const name of factionNames) {
    const fd = data.factions.find(f => f.name === name);
    const st: FactionState = {
      name, rulerId: null, color: fd?.color ?? '#888', accent: fd?.accent ?? '#ccc',
      isPlayer: name === opts.faction, isAlive: true, alliances: [], atWar: [], reputation: 60,
    };
    state.factions[name] = st;
  }

  // 城池
  for (const c of data.cities) {
    const stat = (sc.cityStats as any)[c.id] ?? (sc.cityStats as any)[String(c.id)];
    const faction = (sc.owners as any)[c.id] ?? (sc.owners as any)[String(c.id)] ?? null;
    const city: CityState = {
      id: c.id, name: c.name, region: c.region, x: Math.round(c.x * 1000), y: Math.round(c.y * 1000), faction,
      nearWater: !!(c as any).nearWater,
      governor: null, officers: [],
      gold: stat?.gold ?? 3000, rice: stat?.rice ?? 2000, population: stat?.population ?? 150000,
      production: stat?.production ?? 15, publicOrder: stat?.publicOrder ?? 60, taxRate: stat?.taxRate ?? 40,
      defense: stat?.defense ?? 25, troops: stat?.troops ?? 2000, weapons: stat?.weapons ?? 100, morale: stat?.morale ?? 65,
    };
    state.cities[c.id] = city;
  }

  // 武将
  const officerData = new Map<number, OfficerData>();
  data.officers.forEach(o => officerData.set(o.id, o));
  for (const o of data.officers) {
    const s = o.scenarios[String(sc.id) as '1' | '2' | '3'];
    const level = officerLevel(o);
    const ranks = initialRanks(o, level);
    let faction: string | null = null;
    let city: number | null = null;
    if (s && s.kind === 'lord') { faction = o.name; city = s.city ?? null; }
    else if (s && s.kind === 'subordinate') { faction = s.faction ?? null; city = s.city ?? null; }
    else if (s && s.kind === 'wild') { faction = null; city = s.city ?? null; }
    else continue;
    const isLord = s.kind === 'lord';
    const os: OfficerState = {
      id: o.id, name: o.name, faction, city,
      stats: { ...o.stats }, loyalty: o.loyalty ?? (isLord ? 100 : 70),
      level, civilRank: ranks.civil, militaryRank: ranks.military,
      troops: isLord ? (sc.id === 1 ? 12000 : 15000) : Math.round(600 + level * 700 + o.stats.might * 18),
      morale: 70, weapon: chooseWeapon(o),
      stamina: o.stats.stamina, maxStamina: o.stats.stamina, status: 'active', skills: [],
    };
    state.officers[o.id] = os;
    if (city != null && state.cities[city]) {
      if (faction) state.cities[city].officers.push(o.id);
      if (isLord) {
        const fac = city != null ? state.cities[city].faction : null;
        if (fac && state.factions[fac]) state.factions[fac].rulerId = o.id;
        if (city != null && state.cities[city].faction === faction) state.cities[city].governor = o.id;
      }
    }
  }
  // 无效归属修正（武将在没有所属城的势力）
  for (const o of Object.values(state.officers)) {
    if (o.faction && !o.city) o.faction = null;
  }

  // 每城太守：最高文官级武将
  for (const city of Object.values(state.cities)) {
    if (!city.faction) continue;
    const officers = city.officers.map(id => state.officers[id]).filter(o => o && o.faction === city.faction);
    if (!officers.length) continue;
    if (!city.governor || !city.officers.includes(city.governor)) {
      officers.sort((a, b) => (b.civilRank + b.militaryRank) - (a.civilRank + a.militaryRank));
      city.governor = officers[0].id;
    }
  }
  // ===== 電腦難度配置 =====
  const ai: AiConfig = opts.aiConfig ?? AI_PRESETS[opts.difficulty] ?? AI_PRESETS[2];
  (state.flags as any).aiConfig = ai;
  (state.flags as any).customDifficulty = !!opts.aiConfig;
  if (ai.startGold !== 1) {
    for (const c of Object.values(state.cities)) {
      if (!c.faction || c.faction === opts.faction) continue;
      c.gold = Math.round(c.gold * ai.startGold);
      c.rice = Math.round(c.rice * ai.startGold);
    }
  }

  // ===== 自訂君主 / 自訂武將 =====
  let nextCustomId = 10000;
  const addCustom = (def: CustomOfficerDef, faction: string, cityId: number, isRuler: boolean): OfficerState => {
    const id = nextCustomId++;
    const st = customOfficerState(def, faction, cityId, id, isRuler);
    state.officers[id] = st;
    state.cities[cityId].officers.push(id);
    return st;
  };
  if (opts.customRuler) {
    const def = opts.customRuler;
    let facName = def.name && def.name.trim() ? def.name.trim() : '無名軍';
    while (state.factions[facName]) facName = facName + '軍';
    let cityId = opts.customCity && state.cities[opts.customCity] ? opts.customCity : null;
    if (!cityId) {
      const empty = Object.values(state.cities).find(c => !c.faction);
      cityId = empty ? empty.id : (findCapital(state, opts.faction) ?? 3);
    }
    const city = state.cities[cityId];
    // 原勢力處理
    if (city.faction && city.faction !== facName) {
      const prev = city.faction;
      const prevFaction = state.factions[prev];
      // 城內原守將遷往該勢力其他城池，若無則成在野
      for (const oid of [...city.officers]) {
        const o = state.officers[oid];
        if (!o) continue;
        const refuge = Object.values(state.cities).find(c => c.faction === prev && c.id !== city.id);
        if (refuge) { o.city = refuge.id; refuge.officers.push(oid); }
        else { o.faction = null; o.city = city.id; }
      }
      city.officers = [];
      const remaining = Object.values(state.cities).filter(c => c.faction === prev && c.id !== city.id);
      if (prevFaction && remaining.length === 0) prevFaction.isAlive = false;
    }
    // 新勢力
    const { color, accent } = hueColor(def.appearance?.robeHue ?? 1);
    const fac: FactionState = {
      name: facName, rulerId: null, color, accent, isPlayer: true, isAlive: true,
      alliances: [], atWar: [], reputation: 60,
    };
    state.factions[facName] = fac;
    const prevPlayer = state.factions[state.playerFaction];
    if (prevPlayer) prevPlayer.isPlayer = false;
    state.playerFaction = facName;
    // 君主武將
    const ruler = addCustom(def, facName, cityId, true);
    fac.rulerId = ruler.id;
    city.faction = facName;
    city.governor = ruler.id;
    city.troops = Math.max(city.troops, 6000);
    city.gold = Math.max(city.gold, 6000);
    city.rice = Math.max(city.rice, 3000);
    state.selectedCity = cityId;
    addLog(state, `${facName} 於 ${city.name} 舉兵，自訂君主登場。`, 'good');
  }
  if (opts.customOfficers?.length) {
    const targetCityId = (opts.customRuler ? state.selectedCity : findCapital(state, state.playerFaction)) ?? 3;
    const city = state.cities[targetCityId];
    let added = 0;
    for (const def of opts.customOfficers) {
      if (!def || !def.name) continue;
      if (Object.values(state.officers).some(o => o.name === def.name)) continue;
      if (city.officers.length >= 10) break;
      addCustom(def, state.playerFaction, targetCityId, false);
      added++;
    }
    if (added > 0) addLog(state, `${added} 名自訂武將加入 ${city.name}。`, 'good');
  }
  state.selectedCity = state.selectedCity ?? findCapital(state, state.playerFaction);
  // 玩家可自訂主公起家城池的初始金／米
  const capId = state.selectedCity;
  const cap = capId != null ? state.cities[capId] : null;
  if (cap) {
    if (typeof opts.startGold === 'number' && Number.isFinite(opts.startGold)) {
      cap.gold = Math.max(0, Math.min(999999, Math.round(opts.startGold)));
    }
    if (typeof opts.startRice === 'number' && Number.isFinite(opts.startRice)) {
      cap.rice = Math.max(0, Math.min(999999, Math.round(opts.startRice)));
    }
  }
  addLog(state, `${sc.year}年 正月，${state.playerFaction}軍崛起於亂世。`, 'info');
  return state;
}

export function findCapital(state: GameState, faction: string): number | null {
  const ruler = Object.values(state.officers).find(o => o.faction === faction && state.factions[faction]?.rulerId === o.id);
  if (ruler && ruler.city) return ruler.city;
  const c = Object.values(state.cities).find(c => c.faction === faction);
  return c ? c.id : null;
}

export function citiesOf(state: GameState, faction: string): CityState[] {
  return Object.values(state.cities).filter(c => c.faction === faction);
}

export function officersOf(state: GameState, faction: string): OfficerState[] {
  return Object.values(state.officers).filter(o => o.faction === faction && o.status === 'active');
}

export function officerAt(state: GameState, id: number): OfficerState | undefined { return state.officers[id]; }

export function rulerOf(state: GameState, faction: string): OfficerState | undefined {
  const f = state.factions[faction];
  return f?.rulerId != null ? state.officers[f.rulerId] : undefined;
}

export function fmt(n: number): string {
  if (n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, '') + '萬';
  return String(Math.round(n));
}
export function leadership(o: OfficerState): number {
  return Math.max(60, Math.min(150, Math.round(60 + o.stats.might * 0.45 + o.level * 4)));
}
export function mobility(o: OfficerState): number {
  return Math.max(4, Math.min(10, Math.round(4 + o.stats.stamina / 40)));
}
export function troopCapacity(o: OfficerState): number {
  return leadership(o) * 100;
}
// ---------------------------------------------------------------- 城池武將名冊維護

/** 將武將加入城池名冊（去重，並同步 o.city）。 */
export function addOfficerToCity(state: GameState, city: CityState, officerId: number): void {
  if (!city || !state.officers[officerId]) return;
  if (!city.officers.includes(officerId)) city.officers.push(officerId);
  const o = state.officers[officerId];
  o.city = city.id;
}

/** 從城池名冊移除武將（保留其在其他城的紀錄時不動）。 */
export function removeOfficerFromCity(city: CityState, officerId: number): void {
  if (!city) return;
  city.officers = city.officers.filter(id => id !== officerId);
  if (city.governor === officerId) city.governor = city.officers[0] ?? null;
}

/**
 * 修正存檔／長期遊玩累積的名冊不一致：
 * - 同一武將在同一城名冊重複登錄（會造成武將列表出現同名重複）
 * - 名冊中的 id 已不存在或已死亡
 * - o.city 與名冊所在城不一致（部隊歸建、攻城歸順等路徑造成）
 * 此函式為冪等，可在讀檔、月底結算、戰鬥結算後呼叫。
 */
/**
 * 校正地圖座標（載入存檔時呼叫）：
 * - 城池座標依名稱對齊最新地理資料，統一為 0..1000 世界座標
 * - 部隊座標／路徑：修復舊版混用 0..1 與 0..1000 造成的「路線衝到地圖西北角」
 */
export function syncMapCoords(state: GameState, dataCities: { name: string; x: number; y: number }[]): number {
  let fixed = 0;
  const toWorld = (v: number) => (Math.abs(v) <= 1.5001 ? v * 1000 : v);
  const byName = new Map(dataCities.map(c => [c.name, c]));
  for (const city of Object.values(state.cities || {})) {
    const d = byName.get(city.name);
    const nx = d ? Math.round(d.x * 1000) : Math.round(toWorld(city.x));
    const ny = d ? Math.round(d.y * 1000) : Math.round(toWorld(city.y));
    if (city.x !== nx || city.y !== ny) { city.x = nx; city.y = ny; fixed++; }
  }
  const inBounds = (p: { x: number; y: number }) => p && isFinite(p.x) && isFinite(p.y) && p.x >= 20 && p.x <= 980 && p.y >= 20 && p.y <= 980;
  for (const a of state.armies || []) {
    if (!a || a.state === 'destroyed') continue;
    a.x = toWorld(a.x); a.y = toWorld(a.y);
    const from = state.cities[a.fromCity];
    const tgt = a.targetCity != null ? state.cities[a.targetCity] : null;
    // 舊地圖存檔：部隊位置與出陣城差距過大 → 歸位到出陣城，路線重建
    if (from) {
      const off = tgt
        ? distToSegment(a.x, a.y, from.x, from.y, tgt.x, tgt.y)
        : Math.hypot(a.x - from.x, a.y - from.y);
      if (off > 150) {
        a.x = from.x; a.y = from.y;
        a.path = tgt ? [{ x: from.x, y: from.y }, { x: tgt.x, y: tgt.y }] : [{ x: from.x, y: from.y }];
        fixed++;
        continue;
      }
    }
    // 路線本身異常（有超出地圖的點，或總長度遠超直線距離）→ 重建為直線
    if (Array.isArray(a.path) && a.path.length > 0) {
      for (const p of a.path) { if (p) { p.x = toWorld(p.x); p.y = toWorld(p.y); } }
      let bad = a.path.some(p => !inBounds(p));
      if (!bad && tgt) {
        const d0 = Math.hypot(tgt.x - a.x, tgt.y - a.y);
        let len = 0;
        const pts = [{ x: a.x, y: a.y }, ...a.path];
        for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        if (len > 2.6 * d0 + 300) bad = true;
      }
      if (bad) {
        a.path = tgt ? [{ x: a.x, y: a.y }, { x: tgt.x, y: tgt.y }] : [{ x: a.x, y: a.y }];
        fixed++;
      }
    }
  }
  return fixed;
}

function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy || 1;
  let t = ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}

export function sanitizeState(state: GameState | null | undefined): number {
  if (!state || !state.cities || !state.officers) return 0;
  let fixed = 0;
  // 0) 城池座標：舊存檔可能存成 0..1，統一換算為 0..1000
  for (const city of Object.values(state.cities)) {
    if (Math.abs(city.x) <= 1.5001) { city.x = Math.round(city.x * 1000); fixed++; }
    if (Math.abs(city.y) <= 1.5001) { city.y = Math.round(city.y * 1000); fixed++; }
  }
  // 1) 每座城：去重、剔除無效 id、修正太守
  for (const city of Object.values(state.cities)) {
    if (!Array.isArray(city.officers)) { city.officers = []; continue; }
    const seen = new Set<number>();
    const kept: number[] = [];
    for (const id of city.officers) {
      const o = state.officers[id];
      if (!o) { fixed++; continue; }
      if (o.status === 'dead') { fixed++; continue; }
      if (seen.has(id)) { fixed++; continue; }
      seen.add(id);
      kept.push(id);
    }
    if (kept.length !== city.officers.length) city.officers = kept;
    if (city.governor != null && !city.officers.includes(city.governor)) {
      city.governor = city.officers[0] ?? null;
      fixed++;
    }
  }
  // 2) 每名武將：確認只在一個城名冊中，且 o.city 指向該城
  const homeOf = new Map<number, number>();
  for (const city of Object.values(state.cities)) {
    for (const id of city.officers) homeOf.set(id, city.id);
  }
  for (const id of Object.keys(state.officers)) {
    const oid = Number(id);
    const o = state.officers[oid];
    if (!o) continue;
    if (o.status === 'dead') continue;
    const listed = homeOf.get(oid);
    if (o.city != null) {
      const c = state.cities[o.city];
      if (c && c.faction === o.faction && listed !== o.city) {
        if (listed != null) {
          const old = state.cities[listed];
          if (old) { old.officers = old.officers.filter(x => x !== oid); fixed++; }
        }
        if (!c.officers.includes(oid)) { c.officers.push(oid); fixed++; }
        homeOf.set(oid, o.city);
      } else if (!c) {
        o.city = null;
      }
    } else if (listed != null) {
      o.city = listed;
    }
  }
  // 3) 部隊路徑／座標：把舊存檔中 0..1 的點換算成 0..1000，避免混用造成瞬移
  for (const army of state.armies || []) {
    if (!army) continue;
    if (Array.isArray(army.path)) {
      for (const p of army.path) {
        if (!p) continue;
        if (Math.abs(p.x) <= 1.5001) { p.x = p.x * 1000; fixed++; }
        if (Math.abs(p.y) <= 1.5001) { p.y = p.y * 1000; fixed++; }
      }
    }
    if (Math.abs(army.x) <= 1.5001) { army.x *= 1000; fixed++; }
    if (Math.abs(army.y) <= 1.5001) { army.y *= 1000; fixed++; }
  }
  return fixed;
}

