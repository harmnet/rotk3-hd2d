import { GAME_DATA } from '../app/src/data';
import { createNewGame, applyCommand, availableOfficers } from '../app/src/engine';

const data = GAME_DATA;
const cmds: [string, any][] = [
  ['develop', {}], ['welfare', {}], ['tax', { amount: 45 }], ['appoint', 'targetOfficer'],
  ['educate', 'targetOfficer'], ['transfer', 'ownCity'], ['transport', 'ownCity'],
  ['intel', 'enemyCity'], ['militaryIntel', 'enemyCity'], ['diplomacyIntel', {}],
  ['alliance', 'enemyCity'], ['scheme', { scheme: '離間' }], ['borrow', { amount: 800 }],
  ['recruit', { amount: 900 }], ['weapons', { amount: 500 }], ['talent', {}],
  ['defend', {}], ['train', {}], ['repay', { amount: 500 }],
];
const results: any[] = [];
for (const [cmd, extra] of cmds) {
  const state = createNewGame(data, { scenarioId: 1, faction: '劉備', difficulty: 1, seed: 11 });
  const city = Object.values(state.cities).find(c => c.faction === '劉備')!;
  city.gold = 20000;
  const officers = availableOfficers(state, city.id);
  const officer = officers[0];
  const ownCity = Object.values(state.cities).find(c => c.faction === '劉備' && c.id !== city.id);
  const enemyCity = Object.values(state.cities).find(c => c.faction && c.faction !== '劉備');
  const enemyOfficer = enemyCity ? state.officers[enemyCity.officers[0]] : undefined;
  const req: any = { command: cmd as any, cityId: city.id, officerId: officer.id };
  if (extra === 'targetOfficer' || cmd === 'appoint' || cmd === 'educate') req.targetOfficer = officers[1]?.id ?? officer.id;
  if (extra === 'ownCity' || cmd === 'transfer' || cmd === 'transport') req.targetCity = ownCity?.id;
  if (extra === 'enemyCity' || cmd === 'intel' || cmd === 'militaryIntel' || cmd === 'alliance' || cmd === 'scheme') req.targetCity = enemyCity?.id;
  if (typeof extra === 'object') Object.assign(req, extra);
  let res: any;
  try { res = applyCommand(state, req); } catch (e: any) { res = { ok: false, message: 'THROW ' + e.message }; }
  // 檢查後續不變量
  let invariant = true;
  try { JSON.stringify(state); } catch { invariant = false; }
  results.push({ cmd, ok: res.ok, msg: String(res.message).slice(0, 60), gold: city.gold, invariant });
}
console.table(results);
const failed = results.filter(r => !r.ok);
console.log('total', results.length, 'passed', results.filter(r => r.ok).length, 'failed', failed.length);
console.log('failed:', failed.map(f => f.cmd + ':' + f.msg));
