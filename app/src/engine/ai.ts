import type { GameState, GameEvent, OfficerState, CityState } from '../types';
import { addLog, rand, randInt, citiesOf } from './state';
import { applyCommand } from './actions';
import { armiesOf, moveArmy, armyMovementBudget, continueArmies } from './march';
import { getActiveBattle, autoResolve, settleBattle, checkGameEnd } from './battle';
import { aiConfigOf } from './rules';

function pickOfficers(state: GameState, city: CityState, n: number): OfficerState[] {
  return city.officers.map(id => state.officers[id]).filter(o => o && o.status === 'active')
    .sort((a, b) => (b.stats.might + b.stats.intellect) - (a.stats.might + a.stats.intellect)).slice(0, n);
}

export function aiDomesticTurn(state: GameState): GameEvent[] {
  const events: GameEvent[] = [];
  const diff = aiConfigOf(state);
  for (const faction of Object.values(state.factions)) {
    if (!faction.isAlive || faction.isPlayer) continue;
    const cities = citiesOf(state, faction.name);
    for (const city of cities) {
      if (rand(state) > 0.85) continue;
      const officers = city.officers.map(id => state.officers[id]).filter(o => o && o.status === 'active' && !state.spentOfficers.includes(o.id));
      if (!officers.length) continue;
      const officer = officers[randInt(state, 0, officers.length - 1)];
      const actions: { cmd: any; amount?: number; targetCity?: number }[] = [];
      if (city.gold > 1500) actions.push({ cmd: 'develop' });
      if (city.gold > 1000) actions.push({ cmd: 'recruit', amount: Math.min(city.gold, 800) });
      if (city.troops > 2500) actions.push({ cmd: 'train' });
      if (city.publicOrder < 60) actions.push({ cmd: 'welfare' });
      if (city.defense < 50 && city.gold > 500) actions.push({ cmd: 'defend' });
      const act = actions[randInt(state, 0, Math.max(0, actions.length - 1))];
      if (!act) continue;
      const res = applyCommand(state, { command: act.cmd, cityId: city.id, officerId: officer.id, faction: faction.name, amount: act.amount, targetCity: act.targetCity });
      if (!res.ok && city.gold > 800) {
        applyCommand(state, { command: 'develop', cityId: city.id, officerId: officer.id, faction: faction.name });
      }
    }
  }
  return events;
}

function nearestTarget(state: GameState, from: CityState, faction: string, aggression: number): CityState | null {
  const options = Object.values(state.cities).filter(c => c.faction !== faction);
  if (!options.length) return null;
  let best: CityState | null = null, bestScore = Infinity;
  for (const c of options) {
    const d = Math.hypot(c.x - from.x, c.y - from.y);
    if (d > 340) continue;
    const strength = c.faction ? c.troops + c.defense * 40 : 400;
    const score = d + strength * 0.35 * (1.2 - aggression);
    if (score < bestScore) { bestScore = score; best = c; }
  }
  return best;
}

export function aiMarchTurn(state: GameState): GameEvent[] {
  const events: GameEvent[] = [];
  const diff = aiConfigOf(state);
  for (const faction of Object.values(state.factions)) {
    if (!faction.isAlive || faction.isPlayer) continue;
    if (getActiveBattle(state)) break;
    // 先讓已在路上的 AI 部隊繼續行軍（避免舊部隊永遠停在野外、路線殘留）
    events.push(...continueArmies(state, faction.name));
    {
      const ongoing = getActiveBattle(state);
      if (ongoing) {
        autoResolve(state, ongoing);
        events.push(...settleBattle(state, ongoing));
        checkGameEnd(state);
        if (getActiveBattle(state)) break;
      }
    }
    // 同勢力同時在野部隊過多時，本月不再派新軍
    if (armiesOf(state, faction.name).length >= 3) continue;
    const cities = citiesOf(state, faction.name).filter(c => c.troops > 2200 && c.officers.length > 0);
    if (!cities.length) continue;
    if (rand(state) > 0.3 + diff.aggression * 0.65) continue;
    const from = cities[randInt(state, 0, cities.length - 1)];
    const target = nearestTarget(state, from, faction.name, diff.aggression);
    if (!target) continue;
    const officers = pickOfficers(state, from, Math.min(2, from.officers.length));
    if (!officers.length) continue;
    const troops = Math.round(Math.min(from.troops * 0.7, 9000) * Math.min(1.25, diff.combat));
    if (troops < 800) continue;
    from.troops -= troops;
    for (const o of officers) {
      from.officers = from.officers.filter(id => id !== o.id);
      o.city = null;
    }
    const army = {
      id: 'ai' + state.turn + '_' + faction.name + '_' + from.id + '_' + randInt(state, 1, 9999),
      faction: faction.name, officerIds: officers.map(o => o.id), troops,
      gold: 0, rice: Math.round(from.rice * 0.2), x: from.x, y: from.y, fromCity: from.id,
      targetCity: target.id, path: [{ x: from.x, y: from.y }, { x: target.x, y: target.y }],
      pathIndex: 1, movement: 0, state: 'marching' as const, supplyDays: 30,
    };
    from.rice -= army.rice;
    army.movement = armyMovementBudget(state, army as any);
    state.armies.push(army);
    const evs = moveArmy(state, army as any);
    events.push(...evs);
    addLog(state, `${faction.name}軍自${from.name}出陣，兵鋒直指${target.name}`, 'info');
    const battle = getActiveBattle(state);
    if (battle) {
      autoResolve(state, battle);
      events.push(...settleBattle(state, battle));
      if (army.state === 'battle') army.state = 'idle';
      checkGameEnd(state);
    }
  }
  return events;
}