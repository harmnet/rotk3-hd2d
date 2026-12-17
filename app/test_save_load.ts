import { createNewGame, sanitizeState, syncMapCoords } from './src/engine/state';
import { dispatchArmy, orderArmyMove, getArmy } from './src/engine/march';
import { planRoute } from './src/ui/route';
import { GAME_DATA } from './src/data';

function roundtrip(state: any) {
  const json = JSON.parse(JSON.stringify(state));
  sanitizeState(json);
  syncMapCoords(json, GAME_DATA.cities.map((c: any) => ({ name: c.name, x: c.x, y: c.y })));
  sanitizeState(json);
  return json;
}

// 1) 存檔→讀檔後城池座標必須是 0..1000
let s: any = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 3 } as any);
s.phase = 'march';
// 模擬舊版存檔：城池座標被寫成 0..1
for (const c of Object.values(s.cities) as any[]) { c.x = c.x / 1000; c.y = c.y / 1000; }
s = roundtrip(s);
const py = s.cities[7], cl = s.cities[45];
console.log('1) cities after load: 濮陽', py.x, py.y, '| 陳留', cl.x, cl.y, '| ok?', py.x === 607 && py.y === 359 && cl.x === 571 && cl.y === 387);

// 2) 舊版壞路線（部隊在濮陽，路線先衝到西北角再回陳留）→ 讀檔時自動修復
let s2: any = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 3 } as any);
s2.phase = 'march';
const p2 = s2.cities[7];
const r2 = dispatchArmy(s2, { cityId: 7, officerIds: p2.officers.slice(0, 2), troops: 3000, gold: 0, rice: 200, path: [{ x: 571, y: 387 }], targetCity: 45 } as any);
const badArmy: any = r2.army;
badArmy.path = [{ x: 607, y: 359 }, { x: 7, y: 7 }, { x: 35, y: 35 }, { x: 571, y: 387 }];
badArmy.x = 607; badArmy.y = 359; badArmy.state = 'idle';
// 模擬舊存檔：城池 0..1（部隊仍 0..1000）
for (const c of Object.values(s2.cities) as any[]) { c.x = c.x / 1000; c.y = c.y / 1000; }
s2 = roundtrip(s2);
const fixedArmy: any = s2.armies.find((a: any) => a.id === badArmy.id);
console.log('2) bad path repaired:', JSON.stringify(fixedArmy.path.map((p: any) => [Math.round(p.x), Math.round(p.y)])), '| ok?', fixedArmy.path.length === 2 && fixedArmy.path[1].x === 571 && fixedArmy.path[1].y === 387);

// 3) 讀檔後由部隊改目的地：路線應為直線（不得衝西北角）
const mv = orderArmyMove(s2, fixedArmy.id, { cityId: 45, path: planRoute({ routeCost: () => 1 } as any, s2, { x: fixedArmy.x, y: fixedArmy.y }, { x: s2.cities[45].x, y: s2.cities[45].y }, { toCityId: 45, fromCityId: 7 }) });
const mvArmy: any = getArmy ? getArmy(s2, fixedArmy.id) : s2.armies.find((a: any) => a.id === fixedArmy.id);
console.log('3) orderArmyMove ok?', mv.ok, '| path', JSON.stringify(mvArmy.path.map((p: any) => [Math.round(p.x), Math.round(p.y)])), '| no NW?', mvArmy.path.every((p: any) => p.x > 400 && p.y > 300));

// 4) planRoute 對 0..1 輸入也能正確換算（不再打穿到西北角）
const pr = planRoute({ routeCost: () => 1 } as any, s2, { x: 0.607, y: 0.359 }, { x: 0.571, y: 0.387 }, { fromCityId: 7, toCityId: 45 });
console.log('4) planRoute(0..1 inputs):', JSON.stringify(pr.map((p: any) => [Math.round(p.x), Math.round(p.y)])), '| ok?', pr[0].x > 500 && pr[pr.length - 1].x > 500);

// 5) 健全存檔的部隊不應被錯誤歸位（行軍中遠離出陣城）
let s3: any = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 5 } as any);
s3.phase = 'march';
const p3 = s3.cities[7];
const r3: any = dispatchArmy(s3, { cityId: 7, officerIds: p3.officers.slice(0, 2), troops: 3000, gold: 0, rice: 200, path: [{ x: 517, y: 274 }], targetCity: 13 } as any);
const mid: any = r3.army;
mid.x = 560; mid.y = 320; mid.state = 'idle';
const before = { x: mid.x, y: mid.y, path: JSON.stringify(mid.path) };
s3 = roundtrip(s3);
const after: any = s3.armies.find((a: any) => a.id === mid.id);
console.log('5) mid-march army preserved?', Math.round(after.x) === 560 && Math.round(after.y) === 320, '| path kept?', JSON.stringify(after.path.map((p: any) => [Math.round(p.x), Math.round(p.y)])));
console.log('DONE');
