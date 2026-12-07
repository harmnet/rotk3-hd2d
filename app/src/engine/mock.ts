import type { GameData, GameState } from '../types';

/** 开发期占位状态：让 UI 可以在引擎完成前独立调试 */
export function mockState(data: GameData, scenarioId = 1, faction = '劉備'): GameState {
  const sc = data.scenarios.find(s => s.id === scenarioId)!;
  const state: GameState = {
    scenarioId, startYear: sc.year, year: sc.year, month: 1, turn: 1, phase: 'domestic',
    playerFaction: faction, difficulty: 1, factions: {}, cities: {}, officers: {}, armies: [], log: [],
    selectedCity: Object.keys(sc.owners).find(k => sc.owners[k] === faction) ? Number(Object.keys(sc.owners).find(k => sc.owners[k] === faction)) : null,
    spentOfficers: [], domesticDone: false, marchDone: false, unification: 0, flags: {}, rngSeed: 12345,
  };
  for (const f of data.factions) {
    state.factions[f.name] = { name: f.name, rulerId: null, color: f.color, accent: f.accent || f.color, isPlayer: f.name === faction, isAlive: true, alliances: [], atWar: [], reputation: 60 };
  }
  data.officers.forEach((o, idx) => {
    state.officers[o.id] = {
      id: o.id, name: o.name, faction: null, city: null, stats: { ...o.stats }, loyalty: o.loyalty ?? 70,
      level: 3, civilRank: 100, militaryRank: 100, troops: 3000, morale: 70, weapon: '簡鎧',
      stamina: o.stats.stamina, maxStamina: o.stats.stamina, status: 'active', skills: [],
    };
  });
  for (const c of data.cities) {
    const cs = sc.cityStats[c.id] || sc.cityStats[String(c.id)] as any;
    state.cities[c.id] = {
      id: c.id, name: c.name, region: c.region, x: c.x, y: c.y,
      faction: sc.owners[c.id] ?? sc.owners[String(c.id)] ?? null,
      governor: null, officers: [],
      gold: cs?.gold ?? 4000, rice: cs?.rice ?? 2000, population: cs?.population ?? 200000,
      production: cs?.production ?? 20, publicOrder: cs?.publicOrder ?? 60, taxRate: cs?.taxRate ?? 40,
      defense: cs?.defense ?? 30, troops: cs?.troops ?? 3000, weapons: cs?.weapons ?? 150, morale: cs?.morale ?? 70,
    };
  }
  return state;
}
