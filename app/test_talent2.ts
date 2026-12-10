import { createNewGame } from './src/engine/state';
import { applyCommand } from './src/engine/actions';
import { GAME_DATA } from './src/data';

const base = createNewGame(GAME_DATA as any, { scenarioId: 1, faction: '曹操', difficulty: 1, seed: 1234 } as any);
const own = Object.values(base.cities).find((c: any) => c.faction === base.playerFaction)! as any;
const foreign = Object.values(base.cities).find((c: any) => c.faction && c.faction !== base.playerFaction)! as any;
const officerId = own.officers[0];

// 找一個在野武將（無勢力）
const wild = Object.values(base.officers).find((o: any) => !o.faction)! as any;
if (!wild) { console.log('no wild officer'); process.exit(1); }

function trial(virtue: number, targetCity: number, n: number): number {
  let ok = 0;
  for (let i = 0; i < n; i++) {
    const st = JSON.parse(JSON.stringify(base));
    st.rngSeed = 1000 + i * 7919; st.flags.__rng = undefined;
    st.officers[officerId].stats.virtue = virtue;
    st.officers[officerId].city = own.id;
    st.officers[officerId].faction = st.playerFaction;
    // 目標在野武將放到指定城
    const t = st.officers[wild.id];
    t.faction = null; t.city = targetCity; t.status = 'active';
    st.cities[own.id].gold = 9999;
    const res: any = applyCommand(st, { command: 'talent', cityId: own.id, officerId, faction: st.playerFaction, option: '探索', targetCity });
    if (res && res.ok) ok++;
  }
  return ok;
}

console.log('wild:', wild.name, 'virtue', wild.stats.virtue);
const n = 120;
const own50 = trial(50, own.id, n);
const own85 = trial(85, own.id, n);
const foreign50 = trial(50, foreign.id, n);
const foreign85 = trial(85, foreign.id, n);
console.log('本城 德50 成功率', (own50 / n * 100).toFixed(0) + '%');
console.log('本城 德85 成功率', (own85 / n * 100).toFixed(0) + '%');
console.log('他城 德50 成功率', (foreign50 / n * 100).toFixed(0) + '%');
console.log('他城 德85 成功率', (foreign85 / n * 100).toFixed(0) + '%');

// 無在野武將的他城 → 失敗且不扣金
const st2 = JSON.parse(JSON.stringify(base));
for (const o of Object.values(st2.officers) as any[]) { if (!o.faction) o.city = 9999; }
const goldBefore = st2.cities[own.id].gold;
const r2: any = applyCommand(st2, { command: 'talent', cityId: own.id, officerId, faction: st2.playerFaction, option: '探索', targetCity: foreign.id });
console.log('empty foreign search ok?', r2.ok, '| msg', r2.message, '| gold', goldBefore, '->', st2.cities[own.id].gold);
console.log('DONE');
