import { GAME_DATA } from '../app/src/data';
import { createNewGame, finishDomesticPhase, finishMarchPhase, getActiveBattle, autoResolve, settleBattle } from '../app/src/engine';
const s = createNewGame(GAME_DATA, { scenarioId: 1, faction: '劉備', difficulty: 1, seed: 77 });
for (let i = 0; i < 240; i++) {
  if (s.flags.gameOver) break;
  if (s.phase === 'domestic') finishDomesticPhase(s);
  else { finishMarchPhase(s); const b = getActiveBattle(s); if (b) { autoResolve(s, b); settleBattle(s, b); } }
}
const by: Record<string, number> = {};
Object.values(s.officers).forEach(o => { const k = o.status + ':' + (o.faction ? 'faction' : 'wild'); by[k] = (by[k] || 0) + 1; });
console.log('year', s.year, 'statuses', by);
console.log('active with faction', Object.values(s.officers).filter(o => o.faction && o.status === 'active').length);
console.log('wild', Object.values(s.officers).filter(o => !o.faction).length);
console.log('wounded', Object.values(s.officers).filter(o => o.status === 'wounded').length);
