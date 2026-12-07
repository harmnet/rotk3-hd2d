import { GAME_DATA } from '../app/src/data';
import {
  createNewGame, applyCommand, finishDomesticPhase, finishMarchPhase, dispatchArmy,
  availableOfficers, getActiveBattle, getActiveDuel, autoResolve, settleBattle, battleRound,
  chooseFormation, battleTactic, offerDuel, duelChoose, duelAuto, settleDuel, gameOver, armiesOf,
} from '../app/src/engine';
import type { GameState } from '../app/src/types';

const data = GAME_DATA;
let state = createNewGame(data, { scenarioId: 1, faction: '劉備', difficulty: 2, seed: 7 });
let battles = 0, duels = 0, captures = 0, commands = 0, months = 0;
const cmds = ['develop','welfare','recruit','train','defend','educate','tax','transport','transfer','talent','repair','weapons','appoint'] as const;

function doTimers() {
  // pick player city and execute a command
  const cities = Object.values(state.cities).filter(c => c.faction === state.playerFaction);
  for (const city of cities) {
    const os = availableOfficers(state, city.id);
    if (!os.length) continue;
    const o = os[0];
    const cmd = cmds[Math.floor(Math.random() * cmds.length)] as any;
    const req: any = { command: cmd, cityId: city.id, officerId: o.id, amount: 500, targetOfficer: os[1]?.id, targetCity: Object.values(state.cities).find(c => c.faction === state.playerFaction && c.id !== city.id)?.id };
    const r = applyCommand(state, req);
    if (r.ok) commands++;
    break;
  }
}

function doMarch() {
  const cities = Object.values(state.cities).filter(c => c.faction === state.playerFaction && c.troops > 1500 && c.officers.length);
  if (!cities.length) return;
  const from = cities[0];
  const os = from.officers.map(id => state.officers[id]).filter(o => o && o.status === 'active');
  if (!os.length) return;
  const targets = Object.values(state.cities).filter(c => c.faction !== state.playerFaction);
  targets.sort((a, b) => Math.hypot(a.x - from.x, a.y - from.y) - Math.hypot(b.x - from.x, b.y - from.y));
  const target = targets[0];
  if (!target) return;
  const disp = dispatchArmy(state, {
    cityId: from.id, officerIds: [os[0].id], troops: Math.min(2500, from.troops), gold: 0, rice: 0,
    path: [{ x: target.x, y: target.y }], targetCity: target.id,
  });
  if (!disp.ok) return;
  let battle = getActiveBattle(state);
  if (battle) {
    battles++;
    chooseFormation(state, battle, 'attacker', 'crescent');
    battleTactic(state, battle, 'attacker', 'fire');
    const duel = offerDuel(state, 'attacker');
    if (duel) {
      duels++;
      duelAuto(state);
      settleDuel(state);
    }
    autoResolve(state, battle);
    const evs = settleBattle(state, battle);
    captures += evs.filter(e => e.type === 'cityCapture').length;
  }
}

for (let i = 0; i < 96; i++) {
  if (gameOver(state).over) break;
  if (state.phase === 'domestic') {
    doTimers();
    finishDomesticPhase(state);
  } else {
    doMarch();
    if (getActiveBattle(state)) { autoResolve(state, getActiveBattle(state)!); settleBattle(state, getActiveBattle(state)!); }
    finishMarchPhase(state);
  }
  months++;
  if (state.year >= 197) break;
}
console.log('SOAK END', state.year, state.month, 'months', months, 'commands', commands, 'battles', battles, 'duels', duels, 'captures', captures);
console.log('player cities', Object.values(state.cities).filter(c => c.faction === state.playerFaction).length, 'armies', state.armies.length, 'log', state.log.length);
console.log('gameOver', gameOver(state));
// save/load roundtrip
const raw = JSON.stringify(state);
const copy = JSON.parse(raw) as GameState;
console.log('SAVE size', raw.length, 'cities ok', Object.keys(copy.cities).length, 'officers', Object.keys(copy.officers).length);
console.log('OK');
