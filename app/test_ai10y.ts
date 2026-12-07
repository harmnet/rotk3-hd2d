import { GAME_DATA } from '../app/src/data';
import { createNewGame, finishDomesticPhase, finishMarchPhase, getActiveBattle, autoResolve, settleBattle } from '../app/src/engine';

for (const diff of [1, 3] as const) {
  const s = createNewGame(GAME_DATA, { scenarioId: 1, faction: '劉備', difficulty: diff, seed: 77 });
  for (let i = 0; i < 240; i++) {
    if (s.flags.gameOver) break;
    if (s.phase === 'domestic') finishDomesticPhase(s);
    else {
      finishMarchPhase(s);
      const b = getActiveBattle(s);
      if (b) { autoResolve(s, b); settleBattle(s, b); }
    }
  }
  const counts: Record<string, number> = {};
  Object.values(s.cities).forEach(c => { const k = c.faction ?? '空城'; counts[k] = (counts[k] ?? 0) + 1; });
  console.log('difficulty', diff, 'year', s.year, 'player cities', counts['劉備'] ?? 0, 'gameOver', s.flags.gameOver ?? 'no');
  console.log('  map:', Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + v).join(' '));
  console.log('  officers:', Object.values(s.officers).filter(o => o.faction && o.status === 'active').length, 'armies:', s.armies.length);
}
console.log('OK');
