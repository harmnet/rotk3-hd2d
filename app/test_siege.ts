import { createNewGame } from './src/engine/state';
import { createBattle, battleOrder, battleRound, autoResolve, getActiveBattle, settleBattle } from './src/engine/battle';
import { GAME_DATA } from './src/data';

const s = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 9 } as any);
const own = Object.values(s.cities).find((c: any) => c.faction === s.playerFaction)! as any;
const enemy = Object.values(s.cities).find((c: any) => c.faction && c.faction !== s.playerFaction)! as any;
const atkOfficers = own.officers.slice(0, 3);
const defOfficers = enemy.officers.slice(0, 3);
const battle = createBattle(s,
  { faction: s.playerFaction, officerIds: atkOfficers, troops: 9000, morale: 75, isAttacker: true },
  { faction: enemy.faction, officerIds: defOfficers, troops: 6000, morale: 70, isAttacker: false, cityId: enemy.id },
  'city', enemy.id);
console.log('phase', battle.phase, 'wall', battle.wallHp, 'dist', battle.distance, 'units', (battle.attacker.units||[]).map(u=>u.type+':'+u.troops).join(','));
console.log('defender units', (battle.defender.units||[]).map(u=>u.type+':'+u.troops).join(','));

// 1) 推進
let guard = 0;
while ((battle.distance ?? 0) > 0 && guard++ < 10) {
  const logs = battleOrder(s, battle, 'attacker', 'advance');
  if (guard <= 2) console.log('advance:', logs.join(' / '));
}
console.log('after advance: phase', battle.phase, 'dist', battle.distance);

// 2) 計策：火攻（城下）＋挑釁
console.log('fire:', battleOrder(s, battle, 'attacker', 'fire').join(' / '));
console.log('provoke:', battleOrder(s, battle, 'attacker', 'provoke').join(' / '));
if (battle.nearWater) console.log('water:', battleOrder(s, battle, 'attacker', 'water').join(' / '));

// 3) 攻城至城防歸零
let rounds = 0;
while (battle.phase === 'wall' && rounds++ < 20) {
  const logs = battleOrder(s, battle, 'attacker', 'assault');
  if (rounds <= 2) console.log('assault:', logs.join(' / '));
}
console.log('after assault: phase', battle.phase, 'wall', battle.wallHp, 'rounds', rounds);

// 4) 野戰到結束
let r2 = 0;
while (!battle.finished && r2++ < 30) battleRound(s, battle);
console.log('finished', battle.finished, 'winner', battle.winner, 'rounds', battle.round);
const ev = settleBattle(s, battle);
console.log('settle events', ev.map(e => e.type).join(','), 'defense now', s.cities[enemy.id].defense, 'owner', s.cities[enemy.id].faction);
console.log('DONE');
