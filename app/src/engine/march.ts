import type { GameState, ArmyState, GameEvent, ArmyPathPoint } from '../types';
import { addLog, rand, randInt, citiesOf, troopCapacity } from './state';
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
  const path: ArmyPathPoint[] = [{ x: city.x, y: city.y }, ...req.path];
  const army: ArmyState = {
    id: 'a' + (state.armies.length + 1) + '_' + state.turn,
    faction: state.playerFaction, officerIds: [...req.officerIds], troops: req.troops,
    gold, rice, x: city.x, y: city.y, fromCity: city.id, targetCity: req.targetCity ?? null,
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
  if (army.state !== 'battle') army.state = remain > 3 ? 'idle' : 'marching';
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
  // 抵達城池
  for (const city of Object.values(state.cities)) {
    const d = Math.hypot(city.x - army.x, city.y - army.y);
    if (d < 10) {
      if (!city.faction) {
        city.faction = army.faction;
        city.troops = Math.max(300, Math.round(army.troops * 0.3));
        city.governor = army.officerIds[0];
        for (const id of army.officerIds) { const o = state.officers[id]; if (o) { o.city = city.id; city.officers.push(id); } }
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