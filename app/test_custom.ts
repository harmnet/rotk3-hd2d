import { GAME_DATA } from '../app/src/data';
import { createNewGame } from '../app/src/engine';
import type { CustomOfficerDef, AiConfig } from '../app/src/types';

const customRuler: CustomOfficerDef = {
  key: 'c1', name: '測試將軍', stats: { stamina: 96, might: 101, intellect: 88, virtue: 92 },
  appearance: { age: 1, face: 0, beard: 1, hat: 1, armor: 2, robeHue: 2, scar: 0 },
  desc: '自訂測試君主',
};
const sub: CustomOfficerDef = {
  key: 'c2', name: '測試軍師', stats: { stamina: 60, might: 40, intellect: 120, virtue: 90 },
  appearance: { age: 1, face: 1, beard: 2, hat: 0, armor: 0, robeHue: 4, scar: 0 },
};
const ai: AiConfig = { aggression: 0.9, economy: 1.5, combat: 1.2, schemeResist: 1.5, startGold: 1.5 };
const s = createNewGame(GAME_DATA, { scenarioId: 1, faction: '劉備', difficulty: 2, seed: 5, customRuler, customOfficers: [sub], customCity: 1, aiConfig: ai });
console.log('playerFaction', s.playerFaction, 'ruler', s.factions[s.playerFaction].rulerId);
console.log('city1 owner', s.cities[1].faction, 'troops', s.cities[1].troops, 'gold', s.cities[1].gold);
console.log('custom officers in city1', s.cities[1].officers.map(id => s.officers[id].name));
console.log('custom appearance kept', !!s.officers[10000].appearance);
console.log('aiConfig', JSON.stringify(s.flags.aiConfig));
const aiCity = Object.values(s.cities).find(c => c.faction && c.faction !== s.playerFaction)!;
console.log('AI city gold (startGold 1.5x check)', aiCity.name, aiCity.gold);
// 自訂部下加入既有君主
const s2 = createNewGame(GAME_DATA, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 6, customOfficers: [sub] });
const cap = Object.values(s2.cities).find(c => c.faction === '曹操')!;
console.log('caocao capital', cap.name, 'officers', cap.officers.map(id => s2.officers[id].name));
// 自訂武將加入孫權劇本 2
const s3 = createNewGame(GAME_DATA, { scenarioId: 2, faction: '孫權', difficulty: 3, seed: 7, customOfficers: [customRuler, sub] });
const cap3 = Object.values(s3.cities).find(c => c.faction === '孫權')!;
console.log('sunquan capital', cap3.name, 'officers count', cap3.officers.length);
console.log('OK');
