// ===== 狀態查詢、資料映射、引擎缺失時的完整示範狀態 =====
import type { GameData, GameState, ScenarioData, CityState, OfficerState, FactionState, CityStats } from '../types';
import type { UiApp } from './core';
import { clamp } from './core';
import { mockState } from '../engine/mock';

import type { CustomOfficerDef, AiConfig } from '../types';
export interface UiNewGameOptions {
  scenarioId: number;
  faction: string;
  difficulty: 1 | 2 | 3;
  animation: boolean;
  speed: 'slow' | 'normal' | 'fast';
  seed?: number;
  /** 自訂君主（使用時 faction 為其姓名，引擎會建立新勢力） */
  customRuler?: CustomOfficerDef;
  /** 加入本局的自訂部下（不含君主本身） */
  customOfficers?: CustomOfficerDef[];
  /** 自訂君主起家城池 id（僅 customRuler 時有效） */
  customCity?: number;
  /** 自訂電腦難度；缺省用 difficulty 對應預設 */
  aiConfig?: AiConfig;
  /** 自訂君主/部下存檔 key（用於讀檔重建外觀） */
  customKeys?: string[];
  /** 主公起家城池初始金（不設則用劇本預設） */
  startGold?: number;
  /** 主公起家城池初始米 */
  startRice?: number;
}

export function gameData(app: UiApp): GameData { return app.data; }

export function officerData(app: UiApp, id: number) {
  return app.data.officers.find(o => o.id === id);
}

export function cityData(app: UiApp, id: number) {
  return app.data.cities.find(c => c.id === id);
}

export function scenarioData(app: UiApp, id: number): ScenarioData | null {
  return app.data.scenarios.find(s => s.id === id) || null;
}

export function getState(app: UiApp): GameState | null { return app.store.state; }

export function cityOf(state: GameState, id: number | null | undefined): CityState | null {
  if (id == null) return null;
  return state.cities[id] || null;
}

export function officerOf(state: GameState, id: number | null | undefined): OfficerState | null {
  if (id == null) return null;
  return state.officers[id] || null;
}

export function playerFaction(app: UiApp): FactionState | null {
  const s = app.store.state;
  return s ? (s.factions[s.playerFaction] || null) : null;
}

export function playerCities(app: UiApp): CityState[] {
  const s = app.store.state;
  if (!s) return [];
  return Object.values(s.cities).filter(c => c.faction === s.playerFaction);
}

export function factionCities(state: GameState, faction: string): CityState[] {
  return Object.values(state.cities).filter(c => c.faction === faction);
}

export function factionOfficers(state: GameState, faction: string): OfficerState[] {
  return Object.values(state.officers).filter(o => o.faction === faction && o.status === 'active');
}

export function cityOfficers(state: GameState, cityId: number): OfficerState[] {
  const city = state.cities[cityId];
  if (!city) return [];
  const ids = city.officers?.length ? city.officers : Object.values(state.officers).filter(o => o.city === cityId && o.faction).map(o => o.id);
  const seen = new Set<number>();
  const list: OfficerState[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const o = state.officers[id];
    if (o && o.status !== 'dead') list.push(o);
  }
  return list.sort((a, b) => (b.level - a.level) || (b.stats.intellect + b.stats.might - a.stats.intellect - a.stats.might));
}

/** 出陣中的武將（屬於本城但跟隨部隊在外，因此不在城內名冊）。 */
export function cityOfficersAway(state: GameState, cityId: number): OfficerState[] {
  const out: OfficerState[] = [];
  const seen = new Set<number>();
  for (const army of state.armies || []) {
    if (army.state === 'destroyed') continue;
    if (army.fromCity !== cityId) continue;
    for (const id of army.officerIds) {
      if (seen.has(id)) continue;
      const o = state.officers[id];
      if (o && o.status !== 'dead' && o.status !== 'captured') { seen.add(id); out.push(o); }
    }
  }
  return out;
}

export function availableOfficers(state: GameState, cityId: number): OfficerState[] {
  return cityOfficers(state, cityId).filter(o => !state.spentOfficers.includes(o.id) && o.status === 'active' && o.faction === state.playerFaction);
}

export function rulerOf(state: GameState, faction: string): OfficerState | null {
  const f = state.factions[faction];
  if (!f) return null;
  if (f.rulerId != null) return state.officers[f.rulerId] || null;
  const cand = Object.values(state.officers).filter(o => o.faction === faction);
  cand.sort((a, b) => b.stats.virtue - a.stats.virtue);
  return cand[0] || null;
}

export function factionLabel(state: GameState | null, faction: string | null | undefined): string {
  if (!faction) return '空城';
  return faction + '軍';
}

export function totalCities(state: GameState): number { return Object.keys(state.cities).length || 40; }

export function controlledCities(state: GameState): number {
  return Object.values(state.cities).filter(c => c.faction && state.factions[c.faction]?.isAlive !== false).length;
}

export function relations(state: GameState, a: string, b: string): '同盟' | '敵對' | '中立' {
  const fa = state.factions[a];
  if (!fa) return '中立';
  if (fa.alliances?.includes(b)) return '同盟';
  if (fa.atWar?.includes(b)) return '敵對';
  return '中立';
}

export function officerRelation(state: GameState, a: string, b: string): string {
  return relations(state, a, b);
}

export function derivedCommand(o: OfficerState): number {
  return clamp(40 + Math.round(o.stats.might * 0.7 + o.stats.virtue * 0.2 + o.level * 1.5), 30, 150);
}

export function derivedMobility(o: OfficerState): number {
  return clamp(Math.round(5 + (o.stats.stamina + o.stats.intellect) / 45 + o.level * 0.2), 3, 15);
}

export function officerBattleAttack(o: OfficerState): number {
  return Math.round(o.stats.might * 0.7 + derivedCommand(o) * 0.5);
}

export function weaponName(state: GameState, o: OfficerState): string {
  return o.weapon || '簡鎧';
}

export const WEAPONS = [
  { name: '手刀', kind: '劍', price: 1000, power: 4, weight: 1 },
  { name: '短劍', kind: '劍', price: 1800, power: 8, weight: 2 },
  { name: '七星劍', kind: '劍', price: 3200, power: 14, weight: 2 },
  { name: '拐突槍', kind: '槍', price: 2000, power: 10, weight: 3 },
  { name: '蛇矛', kind: '槍', price: 3600, power: 18, weight: 4 },
  { name: '方天畫戟', kind: '槍', price: 6000, power: 26, weight: 5 },
  { name: '眉尖刀', kind: '大刀', price: 3000, power: 15, weight: 4 },
  { name: '偃月刀', kind: '大刀', price: 4800, power: 21, weight: 5 },
  { name: '雌雄雙股劍', kind: '大刀', price: 8000, power: 30, weight: 5 },
];

export const SKILLS = ['火計', '落石', '止石', '挑発', '説得', '連環'];

// ---------- 劇本 / 君主 ----------
export interface LordChoice {
  name: string;
  color: string;
  accent: string;
  cityCount: number;
  cityIds: number[];
  officerCount: number;
  rulerId: number | null;
  note: string;
}

/** 修正劇本歸屬：可選君主若在 owners 中沒有城池，但有君主武將所在城，則以該城為領地 */
export function correctedOwners(data: GameData, scenarioId: number): Record<number, string> {
  const sc = data.scenarios.find(s => s.id === scenarioId);
  if (!sc) return {};
  const owners: Record<number, string> = {};
  for (const [k, v] of Object.entries(sc.owners || {})) owners[Number(k)] = v;
  for (const lord of sc.lords) {
    const has = Object.values(owners).includes(lord);
    if (has) continue;
    const lordPlacement = (sc.officers || []).find(p => {
      const od = data.officers.find(o => o.id === p.officerId);
      return p.kind === 'lord' && od?.name === lord;
    });
    if (lordPlacement?.city) owners[lordPlacement.city] = lord;
  }
  return owners;
}

export function lordChoices(data: GameData, scenarioId: number): LordChoice[] {
  const sc = data.scenarios.find(s => s.id === scenarioId);
  if (!sc) return [];
  const owners = correctedOwners(data, scenarioId);
  return sc.lords.map(name => {
    const cityIds = Object.keys(owners).filter(k => owners[Number(k)] === name).map(Number);
    const factionData = [...data.factions].reverse().find(f => f.name === name);
    const lordPlacement = (sc.officers || []).find(p => {
      const od = data.officers.find(o => o.id === p.officerId);
      return p.kind === 'lord' && od?.name === name;
    });
    const fallbackOfficer = data.officers.find(o => o.name === name);
    const rulerId = lordPlacement?.officerId ?? fallbackOfficer?.id ?? null;
    const officerCount = (sc.officers || []).filter(p => p.faction === name).length;
    let note = '';
    if (name === '劉備' && scenarioId === 1) note = '桃園結義';
    if (name === '曹操' && scenarioId === 1) note = '亂世之梟雄';
    if (name === '孫堅') note = '江東之虎';
    if (name === '董卓') note = '暴虐太師';
    if (name === '袁紹') note = '四世三公';
    if (name === '劉表') note = '荊州之主';
    if (name === '馬騰') note = '西涼豪傑';
    return {
      name,
      color: factionData?.color || '#8a8170',
      accent: factionData?.accent || '#c9bd9a',
      cityCount: cityIds.length,
      cityIds,
      officerCount,
      rulerId,
      note,
    };
  });
}

/** 由 UI 建立的完整示範存檔（引擎尚未提供 createNewGame 時） */
export function buildFallbackState(app: UiApp, opts: UiNewGameOptions): GameState {
  const data = app.data;
  const sc = data.scenarios.find(s => s.id === opts.scenarioId) || data.scenarios[0];
  const state: GameState = mockState(data, sc.id, opts.faction);
  state.difficulty = opts.difficulty;
  state.scenarioId = sc.id;
  state.year = sc.year;
  state.startYear = sc.year;
  state.month = 1;
  state.phase = 'domestic';
  state.turn = 1;
  state.domesticDone = false;
  state.marchDone = false;
  state.spentOfficers = [];
  state.armies = [];
  state.log = [];
  state.flags = { animation: opts.animation, speed: opts.speed, fallback: true };
  state.rngSeed = opts.seed || 12345;

  const owners = correctedOwners(data, sc.id);
  // 城池基礎
  for (const cd of data.cities) {
    const cs = state.cities[cd.id];
    if (!cs) continue;
    cs.faction = owners[cd.id] || null;
    const st: CityStats | undefined = (sc.cityStats as Record<string, CityStats>)[String(cd.id)];
    if (st) {
      cs.gold = st.gold; cs.rice = st.rice; cs.population = st.population; cs.production = st.production;
      cs.publicOrder = st.publicOrder; cs.taxRate = st.taxRate; cs.defense = st.defense;
      cs.troops = st.troops; cs.weapons = st.weapons; cs.morale = st.morale;
    }
    cs.officers = [];
    cs.governor = null;
  }
  // 勢力狀態
  for (const f of data.factions) {
    const fs = state.factions[f.name];
    if (!fs) continue;
    fs.color = f.color; fs.accent = f.accent || f.color;
    fs.isPlayer = f.name === opts.faction;
    fs.isAlive = Object.values(owners).includes(f.name);
    fs.rulerId = null; fs.alliances = []; fs.atWar = []; fs.reputation = 55 + (f.name === opts.faction ? 10 : 0);
  }
  // 武將歸屬
  for (const os of Object.values(state.officers)) {
    os.faction = null; os.city = null; os.status = 'active'; os.troops = 0;
  }
  const placements = sc.officers || [];
  for (const p of placements) {
    const os = state.officers[p.officerId];
    if (!os) continue;
    if (p.kind === 'absent' || p.kind === 'unknown') continue;
    if (p.faction) os.faction = p.faction;
    if (p.city) os.city = p.city;
    if (p.kind === 'wild') { os.faction = null; os.city = p.city || null; }
  }
  // 君主城池缺失時，用君主武將所在城作為首都
  for (const lord of sc.lords) {
    const owned = Object.values(owners).includes(lord);
    if (owned) continue;
    const lordPlacement = placements.find(p => {
      const od = data.officers.find(o => o.id === p.officerId);
      return p.kind === 'lord' && od?.name === lord;
    });
    if (lordPlacement?.city) {
      owners[lordPlacement.city] = lord;
      const c = state.cities[lordPlacement.city];
      if (c) { c.faction = lord; }
      const fs = state.factions[lord];
      if (fs) fs.isAlive = true;
      if (lordPlacement.officerId) {
        const os = state.officers[lordPlacement.officerId];
        if (os) { os.faction = lord; os.city = lordPlacement.city; }
      }
    }
  }
  // 虛擬君主：孫權等無君主武將的勢力
  for (const f of data.factions) {
    const fs = state.factions[f.name];
    if (!fs) continue;
    const officers = Object.values(state.officers).filter(o => o.faction === f.name);
    fs.isAlive = Object.values(owners).includes(f.name) || officers.length > 0;
    if (fs.rulerId == null) {
      const named = data.officers.find(o => o.name === f.name);
      const candidate = (named && state.officers[named.id]?.faction === f.name ? named.id : null)
        ?? officers.sort((a, b) => b.stats.virtue - a.stats.virtue)[0]?.id ?? null;
      fs.rulerId = candidate;
    }
  }
  // 武將衍生數值 + 城池武將列表
  const officerIdsByCity: Record<number, number[]> = {};
  for (const os of Object.values(state.officers)) {
    if (!os.faction || !os.city) continue;
    const od = data.officers.find(o => o.id === os.id);
    const manual = (od?.manual || {}) as Record<string, number | undefined>;
    const city = state.cities[os.city];
    if (!city) { os.city = null; continue; }
    if (city.faction !== os.faction) {
      // 武將所在城不屬於其勢力（例如劇本配置在空城）→ 以武將勢力最近的城覆蓋
      const fc = Object.values(state.cities).filter(c => c.faction === os.faction);
      if (fc.length) { os.city = fc[0].id; }
      else { os.faction = null; os.city = null; continue; }
    }
    const baseLoyalty = (od?.stats as unknown as Record<string, number>)?.loyalty;
    os.loyalty = os.faction === state.factions[state.playerFaction]?.name && os.id === state.factions[os.faction]?.rulerId
      ? 100
      : (typeof baseLoyalty === 'number' ? baseLoyalty : (od?.loyalty ?? 72));
    os.stamina = os.stats.stamina;
    os.maxStamina = os.stats.stamina;
    os.level = manual.level ? Number(manual.level) : clamp(1 + Math.round((os.stats.intellect + os.stats.might + os.stats.virtue) / 150), 1, 12);
    os.civilRank = manual.bunkan ? Number(manual.bunkan) : Math.round(os.stats.intellect * 1.1);
    os.militaryRank = manual.bukan ? Number(manual.bukan) : Math.round(os.stats.might * 1.1);
    os.weapon = WEAPONS[clamp(Math.floor((os.stats.might + os.level * 8) / 60), 0, WEAPONS.length - 1)].name;
    os.morale = city.morale;
    os.skills = [];
    if (os.stats.intellect >= 80) os.skills.push('火計');
    if (os.stats.intellect >= 90) os.skills.push('連環');
    if (os.stats.virtue >= 80) os.skills.push('説得');
    (officerIdsByCity[os.city!] ||= []).push(os.id);
  }
  // 分配兵力、士氣與城主
  for (const [cityIdStr, ids] of Object.entries(officerIdsByCity)) {
    const cityId = Number(cityIdStr);
    const city = state.cities[cityId];
    if (!city) continue;
    city.officers = ids;
    const per = Math.max(100, Math.floor(city.troops / Math.max(1, ids.length)));
    ids.forEach(id => {
      const os = state.officers[id];
      if (!os) return;
      os.troops = clamp(Math.round(per * (0.75 + (os.stats.might / 400))), 100, derivedCommand(os) * 100);
      os.morale = city.morale;
    });
    const ruler = state.factions[city.faction || '']?.rulerId;
    const inCity = ruler != null && ids.includes(ruler);
    city.governor = inCity ? ruler! : ids.sort((a, b) => state.officers[b].stats.virtue - state.officers[a].stats.virtue)[0];
    // 沒有武將的城池：給一支守軍虛擬數值
    if (!city.officers.length) city.troops = Math.round(city.troops);
  }
  // 在野武將：保留所在城，但不列入城市武將
  // 玩家選城
  const owned = Object.values(state.cities).filter(c => c.faction === opts.faction).sort((a, b) => a.id - b.id);
  state.selectedCity = owned[0]?.id ?? null;
  state.playerFaction = opts.faction;
  state.unification = Math.round(owned.length / (Object.keys(state.cities).length || 40) * 100);
  // 初始日誌
  state.log = [
    { id: 1, year: state.year, month: state.month, text: `${state.year}年 ${state.month}月　${opts.faction}軍，群雄逐鹿之勢已起。`, tone: 'info' },
    { id: 2, year: state.year, month: state.month, text: `本月為視察情況面，請下達內政、外交或軍事命令。`, tone: 'info' },
    { id: 3, year: state.year, month: state.month, text: `佔領天下四十城者，可成霸業。`, tone: 'good' },
  ];
  return state;
}

export function addLog(state: GameState, text: string, tone: 'info' | 'good' | 'bad' | 'battle' | 'diplomacy' = 'info'): void {
  state.log.unshift({ id: (state.log[0]?.id || 0) + 1, year: state.year, month: state.month, text, tone });
  if (state.log.length > 200) state.log.length = 200;
}

export function logToneLabel(tone?: string): string {
  return ({ info: '軍報', good: '吉報', bad: '凶報', battle: '戰報', diplomacy: '外交' } as Record<string, string>)[tone || 'info'] || '軍報';
}

export function cityBackgroundKey(region: string): 'city_north' | 'city_center' | 'city_south' | 'city_west' {
  if (['幽州', '冀州', '并州', '青州', '涼州', '司隸', '兗州'].some(r => region.includes(r))) return 'city_north';
  if (['荊州', '豫州'].some(r => region.includes(r))) return 'city_center';
  if (['揚州', '交州', '徐州'].some(r => region.includes(r))) return 'city_south';
  return 'city_west';
}