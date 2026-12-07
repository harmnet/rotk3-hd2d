import { GAME_DATA } from '../app/src/data';
import { createNewGame, applyCommand, availableOfficers } from '../app/src/engine';

const data = GAME_DATA;
const state = createNewGame(data, { scenarioId: 2, faction: '孫權', difficulty: 1, seed: 21 });
const cities = Object.values(state.cities).filter(c => c.faction === '孫權');
const city = cities[0], other = cities[1];
city.gold = 20000;
const officers = availableOfficers(state, city.id);
const o = officers[0];
console.log('cities', cities.map(c => c.id + ':' + c.name).join(', '));
console.log('transfer', applyCommand(state, { command: 'transfer', cityId: city.id, officerId: o.id, targetCity: other.id }));
console.log('officer moved to', state.officers[o.id].city, 'target city officers', other.officers.length);
const o2 = availableOfficers(state, other.id)[0];
console.log('transport', applyCommand(state, { command: 'transport', cityId: other.id, officerId: o2.id, targetCity: city.id, amount: 500 }));
console.log('gold city/other', city.gold, other.gold);
// 借款→還款
const s2 = createNewGame(data, { scenarioId: 1, faction: '劉備', difficulty: 1, seed: 22 });
const c2 = Object.values(s2.cities).find(c => c.faction === '劉備')!;
c2.gold = 20000;
const oo = availableOfficers(s2, c2.id)[0];
console.log('borrow', applyCommand(s2, { command: 'borrow', cityId: c2.id, officerId: oo.id, amount: 1200 }));
(s2.flags as any).monthCategoryByFaction = {};
const oo2 = availableOfficers(s2, c2.id)[1] ?? oo;
console.log('repay', applyCommand(s2, { command: 'repay', cityId: c2.id, officerId: oo2.id, amount: 600 }));
console.log('debt', (s2.flags as any).debt);
console.log('OK');
