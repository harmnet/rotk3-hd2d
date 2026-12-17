import type { GameState, ArmyState, GameEvent, ArmyPathPoint, CityState } from '../types';
import {addLog, rand, randInt, citiesOf, troopCapacity, addOfficerToCity } from './state';
import { createBattle, getActiveBattle, autoResolve } from './battle';

export interface ArmyRequest {
  cityId: number;
  officerIds: number[];
  troops: number;
  gold: number;
  rice: number;
  path: { x: number; y: number }[];
  targetCity?: number;
}


/** 座標歸一化：0..1 與 0..1000 兩種寫法都接受（舊存檔與渲染器路徑可能混用）。 */
export function normPoint(p: { x: number; y: number }): { x: number; y: number } {
  const fx = Math.abs(p.x) <= 1.5001 ? p.x * 1000 : p.x;
  const fy = Math.abs(p.y) <= 1.5001 ? p.y * 1000 : p.y;
  return { x: fx, y: fy };
}

export function armiesOf(state: GameState, faction: string): ArmyState[] {
  return state.armies.filter(a => a.faction === faction && a.state !== 'destroyed');
}

export function armyMovementBudget(state: GameState, army: ArmyState): number {
  const os = army.officerIds.map(id => state.officers[id]).filter(Boolean);
  const avgLevel = os.length ? os.reduce((s, o) => s + o.level, 0) / os.length : 3;
  return 130 + avgLevel * 6;
}

export function pathLength(path: ArmyPathPoint[]): number {
  let len = 0;
  for (let i = 1; i < path.length; i++) len += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
  return len;
}

function pointAt(path: ArmyPathPoint[], dist: number): ArmyPathPoint | null {
  let rem = dist;
  for (let i = 1; i < path.length; i++) {
    const seg = Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
    if (rem <= seg && seg > 0) {
      const t = rem / seg;
      return { x: path[i - 1].x + (path[i].x - path[i - 1].x) * t, y: path[i - 1].y + (path[i].y - path[i - 1].y) * t };
    }
    rem -= seg;
  }
  return path.length ? path[path.length - 1] : null;
}

export function dispatchArmy(state: GameState, req: ArmyRequest): { ok: boolean; message: string; events: GameEvent[]; army?: ArmyState } {
  const city = state.cities[req.cityId];
  if (!city) return { ok: false, message: '城池不存在', events: [] };
  if (city.faction !== state.playerFaction) return { ok: false, message: '只能從己方城池出陣', events: [] };
  if (state.phase !== 'march') return { ok: false, message: '當前非行軍月', events: [] };
  if (!req.officerIds.length) return { ok: false, message: '需選擇至少一名武將', events: [] };
  for (const id of req.officerIds) {
    const o = state.officers[id];
    if (!o || o.faction !== state.playerFaction || o.city !== city.id || o.status !== 'active') return { ok: false, message: '武將不可出陣', events: [] };
  }
  if (req.troops < 100 || req.troops > city.troops) return { ok: false, message: '兵力不足', events: [] };
  const cap = req.officerIds.reduce((sum, id) => sum + troopCapacity(state.officers[id]), 0);
  if (req.troops > cap) return { ok: false, message: `超出統率上限（${cap}）`, events: [] };
  const used = armiesOf(state, state.playerFaction).length;
  if (used >= 4) return { ok: false, message: '本月出陣部隊已達上限（4）', events: [] };
  const gold = Math.min(city.gold, Math.max(0, req.gold | 0));
  const rice = Math.min(city.rice, Math.max(0, req.rice | 0));
  city.troops -= req.troops;
  city.gold -= gold;
  city.rice -= rice;
  for (const id of req.officerIds) {
    city.officers = city.officers.filter(i => i !== id);
    const o = state.officers[id];
    o.city = null;
    o.troops = Math.round(req.troops / req.officerIds.length);
  }
  if (city.governor != null && req.officerIds.includes(city.governor)) city.governor = city.officers[0] ?? null;
  const cityPos = normPoint({ x: city.x, y: city.y });
  const path: ArmyPathPoint[] = [{ x: cityPos.x, y: cityPos.y }, ...req.path.map(normPoint)];
  // 有指定目標城池時，確保路線終點落在該城，避免手動路線與目標不一致
  if (req.targetCity != null) {
    const tc = state.cities[req.targetCity];
    if (tc) {
      const tp = normPoint({ x: tc.x, y: tc.y });
      const last = path[path.length - 1];
      if (!last || Math.hypot(tp.x - last.x, tp.y - last.y) > 4) path.push({ x: tp.x, y: tp.y });
    }
  }
  const army: ArmyState = {
    id: 'a' + (state.armies.length + 1) + '_' + state.turn,
    faction: state.playerFaction, officerIds: [...req.officerIds], troops: req.troops,
    gold, rice, x: cityPos.x, y: cityPos.y, fromCity: city.id, targetCity: req.targetCity ?? null,
    path, pathIndex: 1, movement: armyMovementBudget(state, { officerIds: req.officerIds } as ArmyState),
    state: 'marching', supplyDays: Math.round((rice || 0) / Math.max(1, req.troops / 800)),
  };
  state.armies.push(army);
  addLog(state, `${state.officers[req.officerIds[0]].name} 率 ${req.troops} 兵自 ${city.name} 出陣`, 'info');
  const events = moveArmy(state, army);
  return { ok: true, message: '出陣', events, army };
}

export function moveArmy(state: GameState, army: ArmyState): GameEvent[] {
  const events: GameEvent[] = [];
  const total = pathLength(army.path);
  const start = distanceAlong(army.path, army.x, army.y);
  let remain = army.movement;
  while (remain > 3) {
    const target = pointAt(army.path, start + remain);
    if (!target) { army.state = 'idle'; break; }
    // 逐步推进，检测遭遇
    const step = Math.min(remain, 12);
    const cur = pointAt(army.path, start + (army.movement - remain) + step);
    if (!cur) break;
    army.x = cur.x; army.y = cur.y;
    remain -= step;
    const ev = contactAt(state, army);
    if (ev) { events.push(ev); break; }
    const distTotal = distanceAlong(army.path, cur.x, cur.y);
    if (distTotal >= total - 2) { army.state = 'idle'; break; }
  }
  if (army.state !== 'battle' && army.state !== 'destroyed') army.state = remain > 3 ? 'idle' : 'marching';
  return events;
}

function distanceAlong(path: ArmyPathPoint[], x: number, y: number): number {
  let best = 0, bestD = Infinity, acc = 0;
  for (let i = 1; i < path.length; i++) {
    const seg = Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
    if (seg > 0) {
      const t = Math.max(0, Math.min(1, ((x - path[i - 1].x) * (path[i].x - path[i - 1].x) + (y - path[i - 1].y) * (path[i].y - path[i - 1].y)) / (seg * seg)));
      const px = path[i - 1].x + (path[i].x - path[i - 1].x) * t;
      const py = path[i - 1].y + (path[i].y - path[i - 1].y) * t;
      const d = Math.hypot(px - x, py - y);
      if (d < bestD - 0.001) { bestD = d; best = acc + seg * t; }
    }
    acc += seg;
  }
  return best;
}

function contactAt(state: GameState, army: ArmyState): GameEvent | null {
  // 遭遇敵軍
  for (const other of state.armies) {
    if (other.state === 'destroyed' || other.faction === army.faction) continue;
    if (Math.hypot(other.x - army.x, other.y - army.y) < 14) {
      const battle = createBattle(state,
        { faction: army.faction, officerIds: army.officerIds, troops: army.troops, morale: 70, isAttacker: true },
        { faction: other.faction, officerIds: other.officerIds, troops: other.troops, morale: 70, isAttacker: false },
        'plain');
      army.state = 'battle'; other.state = 'battle';
      addLog(state, `${army.faction}軍與${other.faction}軍於野外交鋒！`, 'battle');
      return { type: 'battle', data: { battleId: battle.id, terrain: 'plain' } };
    }
  }
  // 抵達城池：只有「目標城池」才會攻城／進佔，自由行軍僅在極近距離才算抵達
  for (const city of Object.values(state.cities)) {
    const cp = normPoint({ x: city.x, y: city.y });
    const d = Math.hypot(cp.x - army.x, cp.y - army.y);
    const isTarget = army.targetCity != null && city.id === army.targetCity;
    const reach = isTarget ? 14 : army.targetCity == null ? 6 : 0;
    if (reach > 0 && d < reach) {
      if (!city.faction) {
        city.faction = army.faction;
        city.troops = Math.max(300, Math.round(army.troops * 0.3));
        city.governor = army.officerIds[0];
        for (const id of army.officerIds) addOfficerToCity(state, city, id);
        army.state = 'destroyed';
        addLog(state, `${army.faction}軍進佔空城 ${city.name}`, 'good');
        return { type: 'cityCapture', text: city.name };
      }
      if (city.faction !== army.faction) {
        const battle = createBattle(state,
          { faction: army.faction, officerIds: army.officerIds, troops: army.troops, morale: 70, isAttacker: true },
          { faction: city.faction, officerIds: [...city.officers], troops: Math.max(300, city.troops), morale: city.morale, isAttacker: false, cityId: city.id },
          'city', city.id);
        army.state = 'battle';
        addLog(state, `${army.faction}軍兵臨 ${city.name} 城下！`, 'battle');
        return { type: 'battle', data: { battleId: battle.id, terrain: 'city', cityId: city.id } };
      }
      army.state = 'idle';
      return null;
    }
  }
  return null;
}

export function removeArmy(state: GameState, armyId: string): void {
  const idx = state.armies.findIndex(a => a.id === armyId);
  if (idx >= 0) state.armies[idx].state = 'destroyed';
}

export function continueArmies(state: GameState, faction: string): GameEvent[] {
  const events: GameEvent[] = [];
  for (const army of armiesOf(state, faction)) {
    if (getActiveBattle(state)) break;
    if (army.state === 'idle' || army.state === 'marching') {
      army.state = 'marching';
      army.movement = armyMovementBudget(state, army);
      events.push(...moveArmy(state, army));
    }
  }
  return events;
}

export function supplyArmies(state: GameState): void {
  // 原版：1 日兵糧 = 全兵士數 ÷ 100 + 武將數；这里按一次行军面约 15 日结算
  for (const army of state.armies) {
    if (army.state === 'destroyed') continue;
    const need = Math.round((army.troops / 100 + army.officerIds.length) * 15);
    if (army.rice >= need) army.rice -= need;
    else {
      army.rice = 0;
      army.troops = Math.max(0, Math.round(army.troops * 0.85));
      for (const id of army.officerIds) {
        const o = state.officers[id];
        if (o) { o.stamina = Math.max(1, o.stamina - 8); if (o.stamina <= 1) o.status = 'wounded'; }
      }
      if (army.troops <= 0) army.state = 'destroyed';
    }
  }
}
// ---------------------------------------------------------------- 部隊指令（玩家）

export interface ArmyOrderResult { ok: boolean; message: string; army?: ArmyState }

function ownArmy(state: GameState, armyId: string): ArmyState | null {
  const army = state.armies.find(a => a.id === armyId);
  if (!army) return null;
  if (army.faction !== state.playerFaction) return null;
  if (army.state === 'destroyed') return null;
  return army;
}

function nearestOwnCity(state: GameState, x: number, y: number, exceptCity?: number | null): CityState | null {
  let best: CityState | null = null;
  let bestD = Infinity;
  for (const c of Object.values(state.cities)) {
    if (c.faction !== state.playerFaction) continue;
    if (exceptCity != null && c.id === exceptCity) continue;
    const d = Math.hypot(c.x - x, c.y - y);
    if (d < bestD) { bestD = d; best = c; }
  }
  return best;
}

/** 原地待命：本月不再推進，也不會自動歸建。 */
export function holdArmy(state: GameState, armyId: string): ArmyOrderResult {
  const army = ownArmy(state, armyId);
  if (!army) return { ok: false, message: '部隊不存在' };
  if (army.state === 'battle') return { ok: false, message: '交戰中的部隊無法下令' };
  army.state = 'hold';
  army.movement = 0;
  const lead = state.officers[army.officerIds[0]];
  addLog(state, `${lead ? lead.name : '部隊'} 奉命原地待命`, 'info');
  return { ok: true, message: '已下令：原地待命', army };
}

/** 繼續行軍：回到原本的目標路線。 */
export function resumeArmy(state: GameState, armyId: string): ArmyOrderResult {
  const army = ownArmy(state, armyId);
  if (!army) return { ok: false, message: '部隊不存在' };
  if (army.state === 'battle') return { ok: false, message: '交戰中的部隊無法下令' };
  if (!army.path || army.path.length < 2) return { ok: false, message: '此部隊尚無行軍路線' };
  army.state = 'marching';
  const lead = state.officers[army.officerIds[0]];
  addLog(state, `${lead ? lead.name : '部隊'} 繼續行軍`, 'info');
  return { ok: true, message: '已下令：繼續行軍', army };
}

/** 變更目的地：重新規劃由目前位置到指定城池（或座標）的路線。 */
export function orderArmyMove(state: GameState, armyId: string, dest: { cityId?: number | null; x?: number; y?: number; path?: { x: number; y: number }[] }): ArmyOrderResult {
  const army = ownArmy(state, armyId);
  if (!army) return { ok: false, message: '部隊不存在' };
  if (army.state === 'battle') return { ok: false, message: '交戰中的部隊無法下令' };
  let tx = dest.x, ty = dest.y;
  let targetCity: number | null = dest.cityId ?? null;
  if (targetCity != null) {
    const c = state.cities[targetCity];
    if (!c) return { ok: false, message: '目的地城池不存在' };
    const cp = normPoint({ x: c.x, y: c.y });
    tx = cp.x; ty = cp.y;
  }
  if (tx == null || ty == null) return { ok: false, message: '目的地無效' };
  let plan: { x: number; y: number }[] = [];
  if (dest.path && dest.path.length > 1) {
    plan = dest.path.map(normPoint);
    // 去掉與目前位置重複的起點
    while (plan.length > 1 && Math.hypot(plan[0].x - army.x, plan[0].y - army.y) < 0.5) plan.shift();
  }
  army.path = plan.length ? [{ x: army.x, y: army.y }, ...plan] : [{ x: army.x, y: army.y }, { x: tx, y: ty }];
  army.pathIndex = 1;
  army.targetCity = targetCity;
  army.state = 'marching';
  const lead = state.officers[army.officerIds[0]];
  const destName = targetCity != null ? state.cities[targetCity].name : '指定地點';
  addLog(state, `${lead ? lead.name : '部隊'} 改向 ${destName} 行軍`, 'info');
  return { ok: true, message: `已下令：前往 ${destName}`, army };
}

/** 回城：返回最近的己方城池（預設為出陣城池）。 */
export function orderArmyReturn(state: GameState, armyId: string, cityId?: number | null, path?: { x: number; y: number }[]): ArmyOrderResult {
  const army = ownArmy(state, armyId);
  if (!army) return { ok: false, message: '部隊不存在' };
  if (army.state === 'battle') return { ok: false, message: '交戰中的部隊無法下令' };
  let home: CityState | null = null;
  if (cityId != null) {
    const c = state.cities[cityId];
    if (c && c.faction === state.playerFaction) home = c;
  }
  if (!home) {
    const from = state.cities[army.fromCity];
    home = from && from.faction === state.playerFaction ? from : nearestOwnCity(state, army.x, army.y);
  }
  if (!home) return { ok: false, message: '沒有可返回的己方城池' };
  let plan2: { x: number; y: number }[] = [];
  if (path && path.length > 1) {
    plan2 = path.map(normPoint);
    while (plan2.length > 1 && Math.hypot(plan2[0].x - army.x, plan2[0].y - army.y) < 0.5) plan2.shift();
  }
  const hp = normPoint({ x: home.x, y: home.y });
  army.path = plan2.length ? [{ x: army.x, y: army.y }, ...plan2] : [{ x: army.x, y: army.y }, { x: hp.x, y: hp.y }];
  army.pathIndex = 1;
  army.targetCity = home.id;
  army.state = 'marching';
  const lead = state.officers[army.officerIds[0]];
  addLog(state, `${lead ? lead.name : '部隊'} 奉命返回 ${home.name}`, 'info');
  return { ok: true, message: `已下令：返回 ${home.name}`, army };
}

