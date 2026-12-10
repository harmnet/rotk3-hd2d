import type { GameData, GameState, ActionResult, GameEvent, BattleState, DuelState } from '../types';
import { createNewGame, leadership, mobility, troopCapacity, citiesOf, officersOf, rulerOf, findCapital, addLog, fmt } from './state';
import { COMMANDS, FORMATIONS, TACTICS, WEAPONS, DIFFICULTY, MONTH_NAMES } from './rules';
import { applyCommand, availableOfficers } from './actions';
import { finishDomesticPhase, finishMarchPhase, unificationScore, advanceMonth } from './economy';
import { dispatchArmy, continueArmies, armiesOf, armyMovementBudget, holdArmy, resumeArmy, orderArmyMove, orderArmyReturn } from './march';
import { buildUnits, getActiveBattle, chooseFormation, battleTactic, battleRound, battleOrder, autoResolve, retreat, settleBattle, computeEndingTier } from './battle';
import { getActiveDuel, offerDuel, duelChoose, duelAuto, settleDuel } from './duel';
import { checkGameEnd } from './battle';

export type { CommandRequest } from './actions';
export type { ArmyRequest } from './march';

export {
  createNewGame, leadership, mobility, troopCapacity, citiesOf, officersOf, rulerOf, findCapital, addLog, fmt, COMMANDS, FORMATIONS, TACTICS, WEAPONS, DIFFICULTY, MONTH_NAMES,
  applyCommand, availableOfficers,
  finishDomesticPhase, finishMarchPhase, unificationScore, advanceMonth,
  dispatchArmy, continueArmies, armiesOf, armyMovementBudget, holdArmy, resumeArmy, orderArmyMove, orderArmyReturn,
  buildUnits, getActiveBattle, chooseFormation, battleTactic, battleRound, battleOrder, autoResolve, retreat, settleBattle, computeEndingTier,
  getActiveDuel, offerDuel, duelChoose, duelAuto, settleDuel, checkGameEnd,
};

export function commandSpecs() {
  return COMMANDS.map(c => ({ id: c.id, category: c.category, name: c.name, description: c.description, target: c.target, cost: c.cost }));
}
export function currentBattle(state: GameState): BattleState | null { return getActiveBattle(state); }
export function currentDuel(state: GameState): DuelState | null { return getActiveDuel(state); }
export function previewPath(_state: GameState, fromCity: number, to: { x: number; y: number }): { x: number; y: number }[] {
  return [{ x: to.x, y: to.y }];
}
export function monthCategory(state: GameState, faction?: string): 'domestic' | 'diplomacy' | 'military' | null {
  const map = (state.flags as any).monthCategoryByFaction || {};
  return (map[faction ?? state.playerFaction] as any) ?? null;
}
export function setMonthCategory(state: GameState, c: 'domestic' | 'diplomacy' | 'military', faction?: string): void {
  const flags = state.flags as any;
  flags.monthCategoryByFaction = flags.monthCategoryByFaction || {};
  flags.monthCategoryByFaction[faction ?? state.playerFaction] = c;
}
export function availableArmies(state: GameState): number { return Math.max(0, 4 - armiesOf(state, state.playerFaction).length); }
export function gameOver(state: GameState): { over: boolean; kind?: 'victory' | 'defeat'; tier?: 1 | 2 | 3 } {
  const flags = state.flags as any;
  if (flags.gameOver === 'victory') return { over: true, kind: 'victory', tier: flags.endingTier ?? computeEndingTier(state) };
  if (flags.gameOver === 'defeat') return { over: true, kind: 'defeat' };
  return { over: false };
}