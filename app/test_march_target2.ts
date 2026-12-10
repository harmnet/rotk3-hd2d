import { createNewGame } from './src/engine/state';
import { dispatchArmy, continueArmies } from './src/engine/march';
import { getActiveBattle, autoResolve, settleBattle } from './src/engine/battle';
import { GAME_DATA } from './src/data';

function makeGame(seed = 3) {
  const s = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed } as any);
  s.phase = 'march';
  return s;
}

// 1) 空城目標：應抵達並佔領，且不誤佔其他城
const s1 = makeGame(3);
const puyang: any = s1.cities[7];
const empties = Object.values(s1.cities).filter((c: any) => !c.faction && c.id !== 7) as any[];
empties.sort((a, b) => Math.hypot(a.x - puyang.x, a.y - puyang.y) - Math.hypot(b.x - puyang.x, b.y - puyang.y));
const emptyTarget = empties[0];
const others = Object.values(s1.cities).filter((c: any) => !c.faction && c.id !== emptyTarget.id).map((c: any) => c.id);
const before = new Map(Object.values(s1.cities).map((c: any) => [c.id, c.faction]));
const r1 = dispatchArmy(s1, { cityId: 7, officerIds: puyang.officers.slice(0, 2), troops: 3000, gold: 0, rice: 200, path: [{ x: emptyTarget.x, y: emptyTarget.y }], targetCity: emptyTarget.id } as any);
console.log('1) target', emptyTarget.name, 'ok', r1.ok, '| captured?', emptyTarget.faction, '| others untouched?', others.every(id => s1.cities[id].faction === before.get(id)));

// 2) 敵城目標：應在該城開戰
const s2 = makeGame(5);
const enemyCity = Object.values(s2.cities).find((c: any) => c.faction && c.faction !== s2.playerFaction)! as any;
const own2: any = Object.values(s2.cities).find((c: any) => c.faction === s2.playerFaction)! as any;
const r2 = dispatchArmy(s2, { cityId: own2.id, officerIds: own2.officers.slice(0, 3), troops: 5000, gold: 0, rice: 300, path: [{ x: enemyCity.x, y: enemyCity.y }], targetCity: enemyCity.id } as any);
const b: any = getActiveBattle(s2);
console.log('2) target', enemyCity.name, 'battle city', b ? s2.cities[b.cityId!].name : 'none', '| match?', !!(b && b.cityId === enemyCity.id));

// 3) 手動路線偏離目標：應自動補上目標城終點
const s3 = makeGame(7);
const own3: any = Object.values(s3.cities).find((c: any) => c.faction === s3.playerFaction)! as any;
const tgt3: any = Object.values(s3.cities).find((c: any) => !c.faction)! as any;
const r3: any = dispatchArmy(s3, { cityId: own3.id, officerIds: own3.officers.slice(0, 2), troops: 2500, gold: 0, rice: 200, path: [{ x: own3.x + 20, y: own3.y }], targetCity: tgt3.id } as any);
const last = r3.army.path[r3.army.path.length - 1];
console.log('3) snapped to target?', Math.hypot(last.x - tgt3.x, last.y - tgt3.y) < 5);
console.log('DONE');
