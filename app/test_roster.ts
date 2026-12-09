import { createNewGame, sanitizeState } from './src/engine/state';
import { GAME_DATA } from './src/data';
import { finishDomesticPhase, finishMarchPhase } from './src/engine/economy';

const s = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 7 } as any);
let dupEver = 0;
for (let i = 0; i < 60; i++) {
  if (s.phase === 'domestic') finishDomesticPhase(s); else finishMarchPhase(s);
  let bad = 0;
  for (const c of Object.values(s.cities) as any[]) if (c.officers.length !== new Set(c.officers).size) bad++;
  // 檢查武將 city 與名冊一致性
  let mismatch = 0;
  for (const c of Object.values(s.cities) as any[]) for (const id of c.officers) {
    const o = (s.officers as any)[id];
    if (!o || o.city !== c.id) mismatch++;
  }
  if (bad || mismatch) { dupEver++; console.log('turn', s.turn, 'dupcities', bad, 'citymismatch', mismatch); }
}
console.log('months with inconsistency:', dupEver, 'final turn', s.turn);
// 修復測試：人為製造重複
const c0: any = Object.values(s.cities)[0];
c0.officers.push(...c0.officers);
const before = c0.officers.length;
const fixed = sanitizeState(s);
console.log('repair: before', before, 'after', c0.officers.length, 'fixed', fixed);
