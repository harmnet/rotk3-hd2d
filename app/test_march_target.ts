import { createNewGame } from './src/engine/state';
import { dispatchArmy } from './src/engine/march';
import { GAME_DATA } from './src/data';

const s = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 3 } as any);
s.phase = 'march';
const puyang: any = s.cities[7];
const jinyang: any = s.cities[13];
const xiangping: any = s.cities[1];
console.log('濮陽', Math.round(puyang.x), Math.round(puyang.y), '晋陽', Math.round(jinyang.x), Math.round(jinyang.y), '襄平', Math.round(xiangping.x), Math.round(xiangping.y));
const offs = puyang.officers.slice(0, 2);
const res = dispatchArmy(s, { cityId: 7, officerIds: offs, troops: 3000, gold: 0, rice: 200, path: [{ x: jinyang.x, y: jinyang.y }], targetCity: 13 } as any);
const army: any = (res as any).army;
console.log('dispatch ok', res.ok, res.message);
console.log('movement', (army as any).movement);
console.log('army pos', Math.round(army.x), Math.round(army.y), 'state', army.state, 'target', army.targetCity);
console.log('晋陽 faction', jinyang.faction, '襄平 faction', xiangping.faction);
console.log('path', army.path.map((p: any) => [Math.round(p.x), Math.round(p.y)]));
console.log('DONE');
