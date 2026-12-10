import type { GameState, GameEvent, CityState } from '../types';
import {addLog, rand, citiesOf, addOfficerToCity, sanitizeState } from './state';
import { aiDomesticTurn, aiMarchTurn } from './ai';
import { supplyArmies, continueArmies, armiesOf } from './march';
import { checkGameEnd } from './battle';
import { aiConfigOf } from './rules';

export function monthlyUpkeep(state: GameState): void {
  for (const city of Object.values(state.cities)) {
    const officers = city.officers.map(id => state.officers[id]).filter(Boolean);
    const eat = Math.round(city.troops / 450 + officers.length * 2);
    if (city.rice >= eat) city.rice -= eat;
    else {
      city.rice = 0;
      city.troops = Math.max(0, Math.round(city.troops * 0.93));
      city.morale = Math.max(10, city.morale - 3);
      addLog(state, `${city.name}兵糧不足，士卒逃散`, 'bad');
    }
    if (city.taxRate > 50) city.publicOrder = Math.max(0, city.publicOrder - 1);
    else if (city.taxRate <= 40) city.publicOrder = Math.min(100, city.publicOrder + 0.5);
  }
  supplyArmies(state);
  // 武將休養：負傷者逐月恢復，恢復到六成體力即歸隊；在野/待機者也緩慢回復
  for (const o of Object.values(state.officers)) {
    if (o.status === 'wounded') {
      o.stamina = Math.min(o.maxStamina, o.stamina + Math.round(o.maxStamina * 0.3) + 6);
      if (o.stamina >= Math.round(o.maxStamina * 0.6)) {
        o.status = 'active';
        o.stamina = Math.max(o.stamina, Math.round(o.maxStamina * 0.6));
      }
    } else if (o.status === 'active' && o.stamina < o.maxStamina) {
      o.stamina = Math.min(o.maxStamina, o.stamina + Math.max(1, Math.round(o.maxStamina * 0.05)));
    }
  }
}

export function collectIncome(state: GameState): GameEvent[] {
  const events: GameEvent[] = [];
  let gold = 0, rice = 0;
  const ai = aiConfigOf(state);
  for (const city of Object.values(state.cities)) {
    const mult = city.faction && city.faction !== state.playerFaction ? ai.economy : 1;
    if (state.month === 4) {
      const g = Math.round((city.production * 22 * (city.taxRate / 100) + city.population / 2600) * mult);
      city.gold += g; gold += g;
    }
    if (state.month === 10) {
      const r = Math.round((city.production * 30 + city.population / 1600) * mult);
      city.rice += r; rice += r;
    }
  }
  // AI 每月小額補貼（economy 高於 1 時）
  if (ai.economy !== 1) {
    for (const city of Object.values(state.cities)) {
      if (!city.faction || city.faction === state.playerFaction) continue;
      if (ai.economy > 1) city.gold += Math.round(city.production * (ai.economy - 1) * 2.2);
    }
  }
  if (state.month === 4 && gold > 0) {
    addLog(state, `四月徵稅：全國入金 ${gold}`, 'good');
    events.push({ type: 'toast', text: `四月徵稅：金 +${gold}`, tone: 'good' });
  }
  if (state.month === 10 && rice > 0) {
    addLog(state, `十月秋收：全國入米 ${rice}`, 'good');
    events.push({ type: 'toast', text: `十月秋收：米 +${rice}`, tone: 'good' });
  }
  return events;
}

export function advanceMonth(state: GameState): GameEvent[] {
  const events: GameEvent[] = [];
  state.month++;
  if (state.month > 12) { state.month = 1; state.year++; }
  state.turn++;
  state.spentOfficers = [];
  (state.flags as any).monthCategory = null;
  (state.flags as any).monthCategoryByFaction = {};
  state.domesticDone = false;
  state.marchDone = false;
  state.phase = state.month % 2 === 1 ? 'domestic' : 'march';
  monthlyUpkeep(state);
  const incomeEvents = collectIncome(state);
  events.push(...incomeEvents);
  // 每年初：忠诚/治安自然变化
  if (state.month === 1) {
    for (const o of Object.values(state.officers)) {
      if (o.faction && o.status === 'active') {
        if (o.loyalty < 50) o.loyalty = Math.min(100, o.loyalty + 3);
        else if (o.loyalty > 90) o.loyalty = Math.max(60, o.loyalty - 1);
      }
    }
  }
  // 部队归建与清理
  for (const army of state.armies) {
    if (army.state === 'destroyed') continue;
    if (!army.officerIds.some(id => state.officers[id]?.status === 'active')) { army.state = 'destroyed'; continue; }
    if (army.state === 'idle' || army.state === 'hold') {
      const home = Object.values(state.cities).find(c => c.faction === army.faction && Math.hypot(c.x - army.x, c.y - army.y) < 12);
      if (home && army.state === 'idle') {
        home.troops += Math.round(army.troops * 0.9);
        home.rice += army.rice;
        for (const id of army.officerIds) {
          const o = state.officers[id];
          if (o && o.status === 'active') addOfficerToCity(state, home, id);
          if (o) o.troops = 0;
        }
        army.state = 'destroyed';
      }
    }
  }
  state.armies = state.armies.filter(a => a.state !== 'destroyed');
  sanitizeState(state);
  state.unification = unificationScore(state);
  addLog(state, `${state.year}年 ${state.month}月`, 'info');
  events.push({ type: 'monthChange', text: `${state.year}年${state.month}月`, data: { phase: state.phase } });
  if (state.phase === 'march') {
    const evs = continueArmies(state, state.playerFaction);
    events.push(...evs);
  }
  checkGameEnd(state);
  return events;
}

export function finishDomesticPhase(state: GameState): GameEvent[] {
  if (state.phase !== 'domestic') return [];
  const events: GameEvent[] = [];
  events.push(...aiDomesticTurn(state));
  state.domesticDone = true;
  events.push(...advanceMonth(state));
  return events;
}

export function finishMarchPhase(state: GameState): GameEvent[] {
  if (state.phase !== 'march') return [];
  const events: GameEvent[] = [];
  events.push(...aiMarchTurn(state));
  state.marchDone = true;
  events.push(...advanceMonth(state));
  return events;
}

export function unificationScore(state: GameState): number {
  const cities = Object.values(state.cities);
  const owned = cities.filter(c => c.faction === state.playerFaction);
  const order = cities.reduce((s, c) => s + c.publicOrder, 0) / Math.max(1, cities.length);
  return Math.round(owned.length * 2 + order + owned.reduce((s, c) => s + c.production, 0) / 8);
}

export function playerArmiesLeft(state: GameState): number {
  return armiesOf(state, state.playerFaction).length;
}