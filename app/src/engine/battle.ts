import type { GameState, BattleState, BattleSide, FormationId, TacticId, GameEvent, OfficerState } from '../types';
import { FORMATIONS, aiConfigOf } from './rules';
import { addLog, rand, randInt } from './state';

export interface SideInput {
  faction: string;
  officerIds: number[];
  troops: number;
  morale: number;
  isAttacker: boolean;
  cityId?: number;
}

function avg(state: GameState, ids: number[], key: 'level' | 'might' | 'intellect' | 'virtue'): number {
  const os = ids.map(id => state.officers[id]).filter(Boolean) as OfficerState[];
  if (!os.length) return 60;
  return os.reduce((s, o) => s + (key === 'level' ? o.level : (o.stats as any)[key]), 0) / os.length;
}

export function sidePower(state: GameState, side: BattleSide, cityDefense = 0): number {
  const f = FORMATIONS[side.formation];
  const avgLevel = avg(state, side.officers, 'level');
  const avgMight = avg(state, side.officers, 'might');
  const base = (side.troops / 1000) * (0.65 + side.morale / 130);
  const officerBonus = 0.6 + avgLevel * 0.045 + avgMight / 260;
  const formation = 1 + f.attackMod;
  const def = side.isAttacker ? 1 : 1 + cityDefense / 160;
  const ai = aiConfigOf(state);
  const aiMult = side.faction !== state.playerFaction && side.faction ? ai.combat : 1;
  return Math.max(1, base * officerBonus * formation * def * aiMult);
}

export function createBattle(state: GameState, attacker: SideInput, defender: SideInput, terrain: BattleState['terrain'], cityId?: number): BattleState {
  const mkSide = (s: SideInput, formation: FormationId): BattleSide => ({
    faction: s.faction, officerIds: [...s.officerIds], officers: [...s.officerIds],
    troops: Math.max(1, Math.round(s.troops)), morale: s.morale, formation, isAttacker: s.isAttacker,
    cityId: s.cityId,
  });
  const battle: BattleState = {
    id: 'b' + (state.turn * 97 + (state.flags as any).battleSeq++ % 1000),
    attacker: mkSide(attacker, 'fishscale'),
    defender: mkSide(defender, 'square'),
    round: 1, maxRounds: 12, terrain, log: [], finished: false, cityId,
  };
  (state.flags as any).battleSeq = ((state.flags as any).battleSeq ?? 1) + 1;
  (state.flags as any).activeBattle = battle;
  battle.log.push(attacker.isAttacker ? `${attacker.faction}軍向${defender.faction}軍發起進攻！` : `${attacker.faction}軍迎擊${defender.faction}軍！`);
  return battle;
}

export function getActiveBattle(state: GameState): BattleState | null {
  return ((state.flags as any).activeBattle as BattleState) ?? null;
}

export function chooseFormation(state: GameState, battle: BattleState, side: 'attacker' | 'defender', formation: FormationId): string {
  battle[side].formation = formation;
  return `${side === 'attacker' ? '我軍' : '敵軍'}改列${FORMATIONS[formation].name}陣`;
}

export function battleTactic(state: GameState, battle: BattleState, side: 'attacker' | 'defender', tactic: TacticId): string[] {
  const me = battle[side];
  const foe = battle[side === 'attacker' ? 'defender' : 'attacker'];
  const intel = avg(state, me.officers, 'intellect');
  const city = battle.cityId ? state.cities[battle.cityId] : null;
  const logs: string[] = [];
  const failChance = Math.max(0.12, 0.5 - intel / 400);
  if (rand(state) < failChance) { logs.push('計策失敗，敵軍識破了意圖'); return logs; }
  switch (tactic) {
    case 'fire':
      if (['mountain', 'forest', 'river'].includes(battle.terrain) || true) {
        const cas = Math.round(foe.troops * (0.06 + rand(state) * 0.06));
        foe.troops = Math.max(0, foe.troops - cas);
        foe.morale = Math.max(0, foe.morale - 12);
        logs.push(`火計成功！敵軍傷亡 ${cas}，士氣大挫`);
      }
      break;
    case 'rockslide':
      if (battle.terrain === 'mountain') {
        const cas = Math.round(foe.troops * 0.12);
        foe.troops = Math.max(0, foe.troops - cas);
        logs.push(`落石如雨！敵軍損失 ${cas} 兵`);
      } else logs.push('此處無山可設落石，效果大減');
      break;
    case 'stonewall':
      me.formation = 'square';
      me.morale = Math.min(100, me.morale + 8);
      logs.push('壘石據守，我軍防禦大增');
      break;
    case 'provoke':
      foe.morale = Math.max(0, foe.morale - 18);
      logs.push('敵軍受挑発，陣腳大亂');
      break;
    case 'persuade': {
      const cands = foe.officers.map(id => state.officers[id]).filter(o => o && o.loyalty < 80);
      if (cands.length && rand(state) < 0.5) {
        const t = cands[randInt(state, 0, cands.length - 1)];
        t.faction = me.faction; t.city = battle.cityId ?? t.city; t.loyalty = 55;
        foe.officers = foe.officers.filter(id => id !== t.id);
        logs.push(`説得成功！${t.name} 倒戈加入我軍`);
      } else logs.push('説得失敗，敵將不為所動');
      break;
    }
    case 'chain':
      if (battle.terrain === 'river') {
        foe.troops = Math.round(foe.troops * 0.88);
        logs.push('連環鎖敵，敵軍潰散');
      } else logs.push('此地無水，連環之計難以施展');
      break;
    case 'siege': {
      if (!city) { logs.push('並非攻城戰'); break; }
      const before = city.defense;
      city.defense = Math.max(0, city.defense - 12);
      logs.push(`攻城車破門！城防 ${before} → ${city.defense}`);
      break;
    }
  }
  battle.log.push(...logs);
  return logs;
}

export function duelModifier(state: GameState, battle: BattleState, side: 'attacker' | 'defender', winnerSide: 'attacker' | 'defender'): void {
  if (winnerSide === side) {
    battle[side].morale = Math.min(100, battle[side].morale + 10);
    battle[side === 'attacker' ? 'defender' : 'attacker'].morale = Math.max(0, battle[side === 'attacker' ? 'defender' : 'attacker'].morale - 10);
  }
}

export function battleRound(state: GameState, battle: BattleState): GameEvent[] {
  if (battle.finished) return [];
  const events: GameEvent[] = [];
  const cityDef = battle.cityId && state.cities[battle.cityId] ? state.cities[battle.cityId].defense : 0;
  const atk = sidePower(state, battle.attacker, 0);
  const def = sidePower(state, battle.defender, cityDef);
  const ratio = atk / (atk + def);
  const dmgDef = Math.round(battle.defender.troops * (0.05 + 0.1 * ratio) * (0.8 + rand(state) * 0.4));
  const dmgAtk = Math.round(battle.attacker.troops * (0.05 + 0.1 * (1 - ratio)) * (0.8 + rand(state) * 0.4));
  battle.defender.troops = Math.max(0, battle.defender.troops - dmgDef);
  battle.attacker.troops = Math.max(0, battle.attacker.troops - dmgAtk);
  battle.defender.morale = Math.max(1, battle.defender.morale - Math.round(3 + dmgDef / Math.max(1, battle.defender.troops) * 60));
  battle.attacker.morale = Math.max(1, battle.attacker.morale - Math.round(3 + dmgAtk / Math.max(1, battle.attacker.troops) * 60));
  battle.log.push(`第${battle.round}陣：${battle.attacker.faction}軍造成 ${dmgDef} 傷亡，${battle.defender.faction}軍造成 ${dmgAtk} 傷亡`);
  if (battle.round >= battle.maxRounds || battle.defender.troops <= 0 || battle.attacker.troops <= 0 ||
      battle.defender.morale <= 5 || battle.attacker.morale <= 5) {
    finishBattle(state, battle);
    events.push({ type: 'battle', data: { finished: true, winner: battle.winner } });
  } else {
    battle.round++;
  }
  return events;
}

function finishBattle(state: GameState, battle: BattleState): void {
  battle.finished = true;
  const atkAlive = battle.attacker.troops > 0 && battle.attacker.morale > 4;
  const defAlive = battle.defender.troops > 0 && battle.defender.morale > 4;
  if (atkAlive && !defAlive) battle.winner = battle.attacker.faction;
  else if (defAlive && !atkAlive) battle.winner = battle.defender.faction;
  else battle.winner = battle.attacker.troops >= battle.defender.troops ? battle.attacker.faction : battle.defender.faction;
  battle.log.push(battle.winner === battle.attacker.faction ? `${battle.attacker.faction}軍取得勝利！` : `${battle.defender.faction}軍守住了陣地！`);
}

export function autoResolve(state: GameState, battle: BattleState): BattleState {
  let guard = 40;
  while (!battle.finished && guard-- > 0) {
    const evs = battleRound(state, battle);
    if (evs.length) break;
    if (battle.round > battle.maxRounds) { finishBattle(state, battle); break; }
  }
  if (!battle.finished) finishBattle(state, battle);
  return battle;
}

export function retreat(state: GameState, battle: BattleState, side: 'attacker' | 'defender'): string {
  const me = battle[side];
  me.troops = Math.round(me.troops * 0.7);
  me.morale = Math.max(1, me.morale - 20);
  battle.finished = true;
  battle.winner = side === 'attacker' ? battle.defender.faction : battle.attacker.faction;
  battle.log.push(`${me.faction}軍撤退，損失部分兵馬`);
  return battle.log[battle.log.length - 1];
}

/** 结算战斗：夺城、伤亡、俘虏处理，并清除 activeBattle */
export function settleBattle(state: GameState, battle: BattleState): GameEvent[] {
  const events: GameEvent[] = [];
  const winnerSide = battle.winner === battle.attacker.faction ? 'attacker' : 'defender';
  const loserSide = winnerSide === 'attacker' ? 'defender' : 'attacker';
  const winner = battle[winnerSide], loser = battle[loserSide];
  // 武将伤退/俘虏
  for (const sideName of ['attacker', 'defender'] as const) {
    const side = battle[sideName];
    for (const oid of side.officers) {
      const o = state.officers[oid];
      if (!o) continue;
      const lost = sideName !== winnerSide;
      if (lost && rand(state) < 0.35) {
        o.status = 'captured';
        events.push({ type: 'officerDeath', text: `${o.name} 被俘` });
        const captor = state.factions[winner.faction];
        if (captor) {
          o.faction = winner.faction; o.status = 'active'; o.loyalty = 45;
          const wc = Object.values(state.cities).find(c => c.faction === winner.faction);
          if (wc) { o.city = wc.id; wc.officers.push(o.id); }
          events.push({ type: 'officerJoin', text: `${o.name} 歸順${winner.faction}` });
        }
      } else if (lost) {
        o.status = 'wounded';
        o.stamina = Math.max(1, Math.round(o.maxStamina * 0.4));
      }
    }
  }

  if (battle.cityId) {
    const city = state.cities[battle.cityId];
    if (winnerSide === 'attacker' && winner.troops > 0) {
      const prevFaction = city.faction;
      // 城破後處理守方武將：被俘/歸順/逃往他城/落草為在野
      const keep: number[] = [];
      for (const oid of [...city.officers]) {
        const o = state.officers[oid];
        if (!o || o.status !== 'active') continue;
        if (o.faction === winner.faction) { keep.push(oid); continue; }
        if (o.faction === prevFaction) {
          if (rand(state) < 0.4) {
            o.faction = winner.faction; o.loyalty = 50; keep.push(oid);
            events.push({ type: 'officerJoin', text: `${o.name} 歸順${winner.faction}` });
            addLog(state, `${o.name} 歸順${winner.faction}`, 'good');
          } else {
            const refuge = Object.values(state.cities).find(c => c.faction === o.faction && c.id !== city.id);
            if (refuge) {
              o.city = refuge.id; o.faction = prevFaction;
              if (!refuge.officers.includes(oid)) refuge.officers.push(oid);
            } else {
              o.faction = null; o.city = city.id; o.loyalty = 50; // 落草為在野
            }
          }
        }
      }
      city.faction = winner.faction;
      city.troops = Math.max(300, Math.round(winner.troops * 0.55));
      city.morale = Math.max(30, winner.morale);
      city.defense = Math.max(5, Math.round(city.defense * 0.6));
      city.gold = Math.round(city.gold * 0.7);
      city.rice = Math.round(city.rice * 0.7);
      city.officers = keep;
      city.governor = city.officers[0] ?? null;
      addLog(state, `${winner.faction}攻陷${city.name}！`, 'battle');
      events.push({ type: 'cityCapture', text: city.name });
      if (prevFaction) checkFactionAlive(state, prevFaction);
    } else if (winnerSide === 'defender') {
      // 守軍傷亡後僅保留戰場上的殘兵，避免重複計算
      city.troops = Math.max(200, Math.round(battle.defender.troops));
      city.defense = Math.max(0, city.defense - 5);
      addLog(state, `${city.name}守住了${battle.attacker.faction}軍的進攻`, 'battle');
    }
  } else {
    // 野战
    if (winnerSide === 'attacker') {
      addLog(state, `${winner.faction}軍於野戰擊破${loser.faction}軍`, 'battle');
    } else {
      addLog(state, `${winner.faction}軍擊退${loser.faction}軍`, 'battle');
    }
  }
  // 更新武将体力
  for (const oid of [...battle.attacker.officers, ...battle.defender.officers]) {
    const o = state.officers[oid];
    if (o && o.status === 'active') {
      o.stamina = Math.max(1, o.stamina - Math.round(o.maxStamina * (0.15 + rand(state) * 0.2)));
      if (o.stamina <= 1) o.status = 'wounded';
    }
  }
  // 清理参战部队
  const involved = new Set([...battle.attacker.officers, ...battle.defender.officers]);
  for (const army of state.armies) {
    if (army.state === 'destroyed') continue;
    if (!army.officerIds.some(id => involved.has(id))) continue;
    const won = army.faction === battle.winner;
    if (!won) { army.state = 'destroyed'; continue; }
    if (battle.cityId && winnerSide === 'attacker') {
      // 攻陷城池后部队并入城中
      const city = state.cities[battle.cityId];
      if (city && city.faction === army.faction) {
        city.troops += Math.round(army.troops * 0.4);
        for (const id of army.officerIds) {
          const o = state.officers[id];
          if (o && o.status === 'active') { o.city = city.id; city.officers.push(id); }
        }
        army.state = 'destroyed';
      } else army.state = 'idle';
    } else {
      army.state = 'idle';
    }
  }
  (state.flags as any).activeBattle = null;
  checkGameEnd(state);
  return events;
}

export function checkFactionAlive(state: GameState, faction: string): void {
  const f = state.factions[faction];
  if (!f || !f.isAlive) return;
  const cities = Object.values(state.cities).filter(c => c.faction === faction);
  if (!cities.length) {
    f.isAlive = false;
    // 亡國武將成為在野（可被招攬），避免資料幽靈
    for (const o of Object.values(state.officers)) {
      if (o.faction !== faction) continue;
      const home = cityById(state, o.city) ?? Object.values(state.cities)[0];
      o.faction = null;
      o.city = home ? home.id : null;
      o.loyalty = 45;
    }
    addLog(state, `${faction}勢力滅亡`, 'bad');
  }
}

function cityById(state: GameState, id: number | null) {
  return id != null ? state.cities[id] : undefined;
}

export function checkGameEnd(state: GameState): void {
  const playerCities = Object.values(state.cities).filter(c => c.faction === state.playerFaction);
  const playerFaction = state.factions[state.playerFaction];
  if (!playerFaction) return;
  if (playerCities.length === 0 || !playerFaction.isAlive) {
    (state.flags as any).gameOver = 'defeat';
    addLog(state, '大勢已去……', 'bad');
  } else if (playerCities.length === 40) {
    (state.flags as any).gameOver = 'victory';
    (state.flags as any).endingTier = computeEndingTier(state);
    addLog(state, '天下統一！', 'good');
  }
}

export function computeEndingTier(state: GameState): 1 | 2 | 3 {
  const cities = Object.values(state.cities);
  const avgOrder = cities.reduce((s, c) => s + c.publicOrder, 0) / cities.length;
  const officers = Object.values(state.officers).filter(o => o.faction === state.playerFaction);
  const avgLoyalty = officers.length ? officers.reduce((s, o) => s + o.loyalty, 0) / officers.length : 0;
  const score = avgOrder + avgLoyalty + (state.factions[state.playerFaction]?.reputation ?? 60);
  if (score >= 260) return 1;
  if (score >= 200) return 2;
  return 3;
}