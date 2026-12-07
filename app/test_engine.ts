import { GAME_DATA } from '../app/src/data';
import {
  createNewGame, applyCommand, finishDomesticPhase, finishMarchPhase, dispatchArmy,
  availableOfficers, getActiveBattle, autoResolve, settleBattle, armiesOf, troopCapacity,
} from '../app/src/engine';

const data = GAME_DATA;
const state = createNewGame(data, { scenarioId: 1, faction: '劉備', difficulty: 1, seed: 42 });
console.log('START', state.year, state.month, state.phase, 'cities', Object.values(state.cities).filter(c => c.faction === '劉備').length,
  'officers', Object.values(state.officers).filter(o => o.faction === '劉備').length);
const cap = Object.values(state.cities).find(c => c.faction === '劉備')!;
console.log('capital', cap.name, 'gold', cap.gold, 'rice', cap.rice, 'pop', cap.population, 'prod', cap.production, 'troops', cap.troops);
const officers = availableOfficers(state, cap.id);
console.log('available', officers.map(o => o.name + ':' + o.id));

// 1) develop
const r1 = applyCommand(state, { command: 'develop', cityId: cap.id, officerId: officers[0].id });
console.log('develop', r1.ok, r1.message);
// 2) different category should fail (month category = domestic)
const r2 = applyCommand(state, { command: 'recruit', cityId: cap.id, officerId: officers[1].id, amount: 300 });
console.log('recruit after domestic', r2.ok, r2.message, '(expect false)');
// 3) finish domestic -> march
const evs = finishDomesticPhase(state);
console.log('after domestic:', state.year, state.month, state.phase, 'events', evs.length);
// 4) march: dispatch army at empty/enemy city
const target = Object.values(state.cities).find(c => c.id === 4)!;
const disp = dispatchArmy(state, {
  cityId: cap.id, officerIds: [officers[1].id], troops: 2000, gold: 1000, rice: 500,
  path: [{ x: target.x, y: target.y }], targetCity: target.id,
});
console.log('dispatch', disp.ok, disp.message, 'army', disp.army ? [disp.army.x, disp.army.y] : null);
let battle = getActiveBattle(state);
console.log('battle?', !!battle, battle ? [battle.attacker.troops, battle.defender.troops, battle.terrain] : '');
if (battle) {
  autoResolve(state, battle);
  const se = settleBattle(state, battle);
  console.log('settled', battle.winner, 'events', se.map(e => e.type + ':' + (e.text ?? '')).join(','));
}
console.log('city4 owner', state.cities[4].faction, 'troops', state.cities[4].troops);
// 5) finish march -> month 3
const evs2 = finishMarchPhase(state);
console.log('after march:', state.year, state.month, state.phase, 'events', evs2.length);
// 6) simulate two years with naive player actions
for (let i = 0; i < 24; i++) {
  if (state.phase === 'domestic') {
    const cs = Object.values(state.cities).filter(c => c.faction === state.playerFaction);
    const c = cs[i % cs.length];
    if (c) {
      const os = availableOfficers(state, c.id);
      if (os.length) {
        const cmds = ['develop', 'welfare', 'recruit', 'train', 'defend', 'educate'] as const;
        const cmd = cmds[i % cmds.length];
        applyCommand(state, { command: cmd as any, cityId: c.id, officerId: os[0].id, amount: 500, targetOfficer: os[0].id });
      }
    }
    finishDomesticPhase(state);
  } else {
    finishMarchPhase(state);
  }
  if (state.flags.gameOver) { console.log('GAME OVER', state.flags.gameOver); break; }
}
console.log('END', state.year, state.month, state.phase, 'playerCities', Object.values(state.cities).filter(c => c.faction === state.playerFaction).length,
  'armies', state.armies.length, 'log', state.log.slice(-3).map(l => l.text));
console.log('OFFICERS alive', Object.values(state.officers).filter(o => o.status === 'active' && o.faction).length, 'captured/dead', Object.values(state.officers).filter(o => o.status !== 'active').length);
console.log('CAPACITY sample', troopCapacity(Object.values(state.officers)[0]));
console.log('OK');
