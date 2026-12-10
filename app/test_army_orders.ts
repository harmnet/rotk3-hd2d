import { createNewGame } from './src/engine/state';
import { GAME_DATA } from './src/data';
import { dispatchArmy, holdArmy, resumeArmy, orderArmyMove, orderArmyReturn, continueArmies } from './src/engine/march';

const s = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 11 } as any);
s.phase = 'march';
const own = Object.values(s.cities).find((c: any) => c.faction === s.playerFaction)! as any;
const officers = own.officers.slice(0, 2);
const r = dispatchArmy(s, { cityId: own.id, officerIds: officers, troops: 2000, gold: 0, rice: 200, path: [{ x: 0.55, y: 0.45 }], targetCity: null } as any);
if (!r.ok) { console.log('dispatch failed', r.message); process.exit(1); }
const army = r.army!;
const startX = army.x, startY = army.y;
console.log('army', army.id, 'at', Math.round(startX), Math.round(startY), 'state', army.state);

// 1) 原地待命：月底不移動
const h = holdArmy(s, army.id);
const hx = army.x, hy = army.y;
s.phase = 'march';
continueArmies(s, s.playerFaction);
console.log('hold:', h.ok, h.message, 'state', army.state, 'moved?', Math.round(army.x) !== Math.round(hx) || Math.round(army.y) !== Math.round(hy));

// 2) 繼續行軍：恢復推進
const rs = resumeArmy(s, army.id);
s.phase = 'march';
continueArmies(s, s.playerFaction);
console.log('resume:', rs.ok, 'state', army.state, 'pos', Math.round(army.x), Math.round(army.y));

// 3) 更改目的地
const enemyCity: any = Object.values(s.cities).find((c: any) => c.faction && c.faction !== s.playerFaction && c.id !== own.id)!;
const mv = orderArmyMove(s, army.id, { cityId: enemyCity.id });
console.log('move:', mv.ok, 'target', army.targetCity === enemyCity.id, 'pathEnd', Math.round(army.path[army.path.length - 1].x), Math.round(army.path[army.path.length - 1].y), 'cityXY', Math.round(enemyCity.x), Math.round(enemyCity.y));

// 4) 回城
const rt = orderArmyReturn(s, army.id);
console.log('return:', rt.ok, 'target==from', army.targetCity === own.id);

// 5) 敵方部隊不能下令
const enemyArmy = (s.armies as any[]).find(a => a.faction !== s.playerFaction && a.state !== 'destroyed');
if (enemyArmy) {
  const bad = holdArmy(s, enemyArmy.id);
  console.log('enemy order rejected:', !bad.ok, bad.message);
} else {
  console.log('enemy order rejected: (no enemy army)');
}

// 6) 待命部隊月底不歸建
const army2 = holdArmy(s, army.id);
const before = s.armies.length;
s.phase = 'march';
continueArmies(s, s.playerFaction);
console.log('hold keeps army:', s.armies.some(a => a.id === army.id));
console.log('DONE');
