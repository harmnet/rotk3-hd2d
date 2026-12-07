import raw from './data/game-data.json';
import type { GameData, ScenarioData, CityData, OfficerData, FactionData } from './types';

export const GAME_DATA = raw as unknown as GameData;

export function scenarioById(id: number): ScenarioData {
  const s = GAME_DATA.scenarios.find(s => s.id === id);
  if (!s) throw new Error('scenario not found: ' + id);
  return s;
}
export function cityById(id: number): CityData {
  const c = GAME_DATA.cities.find(c => c.id === id);
  if (!c) throw new Error('city not found: ' + id);
  return c;
}
export function officerById(id: number): OfficerData | undefined {
  return GAME_DATA.officers.find(o => o.id === id);
}
export function factionByName(name: string): FactionData | undefined {
  return GAME_DATA.factions.find(f => f.name === name);
}
export function cityName(id: number): string { return cityById(id).name; }
