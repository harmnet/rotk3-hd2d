import { GAME_DATA } from '../app/src/data';
import { createNewGame, applyCommand } from '../app/src/engine';
import type { GameState } from '../app/src/types';

const opts = { scenarioId: 1, faction: '劉備', difficulty: 2, seed: 7, startGold: 12345, startRice: 6789 };
const s: GameState = createNewGame(GAME_DATA as any, opts as any);
const cap = s.selectedCity!;
const city = s.cities[cap];
console.log('start resources', city.gold, city.rice, 'expected 12345/6789');
const officerId = city.officers.find(id => s.officers[id].faction === '劉備')!;
const officer = s.officers[officerId];
// 1) 無在野人材
const beforeGold = city.gold;
const r1 = applyCommand(s, { command: 'talent', cityId: cap, officerId, option: '探索' } as any);
console.log('no-talent:', r1.ok, JSON.stringify(r1.message), 'gold', beforeGold, '->', city.gold, 'spent', s.spentOfficers.length, 'officerId', r1.officerId);
// 2) 放入一名在野武將，反覆嘗試直到得到結果
let sawSuccess = false, sawFail = false, foundId = false;
for (let i = 0; i < 40 && (!sawSuccess || !sawFail); i++) {
  const st: GameState = createNewGame(GAME_DATA as any, { ...opts, seed: 100 + i } as any);
  const cid = st.selectedCity!;
  const c = st.cities[cid];
  const oid = c.officers.find(id => st.officers[id].faction === '劉備')!;
  // 找一名在野武將移入本城
  const wild = Object.values(st.officers).find(o => !o.faction && o.status === 'active');
  if (!wild) continue;
  wild.city = cid;
  if (!c.officers.includes(wild.id)) c.officers.push(wild.id);
  const res = applyCommand(st, { command: 'talent', cityId: cid, officerId: oid, option: '探索' } as any);
  if (res.officerId) foundId = true;
  if (res.ok) sawSuccess = true; else sawFail = true;
  if (!sawSuccess || !sawFail) continue;
  console.log('found officer example:', wild.name, 'result ok', res.ok, 'officerId', res.officerId, 'msg', res.message);
}
console.log('talent branches: success', sawSuccess, 'fail', sawFail, 'foundId', foundId);
console.log('DONE');
