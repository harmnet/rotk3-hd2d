import type { GameState, BattleState, BattleSide, BattleUnit, FormationId, TacticId, GameEvent, OfficerState } from '../types';
import { FORMATIONS, aiConfigOf } from './rules';
import {addLog, rand, randInt, addOfficerToCity, sanitizeState } from './state';

export interface SideInput {
  faction: string;
  officerIds: number[];
  troops: number;
  morale: number;
  isAttacker: boolean;
  cityId?: number;
}

export const UNIT_LABEL: Record<string, string> = { spear: '槍兵', cavalry: '騎兵', archer: '弓兵', shield: '盾兵' };

export function unitTypeOf(o: OfficerState): 'spear' | 'cavalry' | 'archer' | 'shield' {
  const st = o.stats;
  if (st.might >= 85 && st.might >= st.intellect) return 'cavalry';
  if (st.intellect >= 82 && st.intellect > st.might) return 'archer';
  if (st.stamina >= 85) return 'shield';
  if (st.intellect > st.might + 10) return 'archer';
  return 'spear';
}

export function buildUnits(state: GameState, officerIds: number[], troops: number, pos: number): BattleUnit[] {
  const ids = officerIds.slice(0, 5);
  const n = Math.max(1, ids.length);
  const each = Math.round(troops / n);
  const os = ids.map(id => state.officers[id]).filter(Boolean) as OfficerState[];
  // 依隊伍內的相對能力分配兵種，確保槍／騎／弓／盾混編
  const byMight = [...os].sort((a, b) => b.stats.might - a.stats.might);
  const byInt = [...os].sort((a, b) => b.stats.intellect - a.stats.intellect);
  const byStam = [...os].sort((a, b) => b.stats.stamina - a.stats.stamina);
  const role = new Map<number, 'spear' | 'cavalry' | 'archer' | 'shield'>();
  if (byMight[0]) role.set(byMight[0].id, 'cavalry');
  if (byInt[0]) role.set(byInt[0].id, 'archer');
  if (byStam[0]) role.set(byStam[0].id, 'shield');
  if (byMight[1]) role.set(byMight[1].id, 'spear');
  return ids.map((id, i) => {
    const o = state.officers[id];
    return {
      id: i + 1,
      type: role.get(id) ?? (o ? unitTypeOf(o) : 'spear'),
      troops: i === n - 1 ? Math.max(1, troops - each * (n - 1)) : each,
      officerId: id,
      pos,
    };
  });
}

function syncUnits(side: BattleSide): void {
  if (!side.units || !side.units.length) return;
  const total = side.units.reduce((a, u) => a + u.troops, 0) || 1;
  const ratio = Math.max(0, side.troops) / total;
  for (const u of side.units) u.troops = Math.max(0, Math.round(u.troops * ratio));
}

function unitShare(side: BattleSide, type: string): number {
  if (!side.units || !side.units.length) return 0;
  const total = side.units.reduce((a, u) => a + u.troops, 0) || 1;
  return side.units.filter(u => u.type === type).reduce((a, u) => a + u.troops, 0) / total;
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
  const atkSide = mkSide(attacker, 'fishscale');
  const defSide = mkSide(defender, 'square');
  const city = cityId != null ? state.cities[cityId] : null;
  atkSide.units = buildUnits(state, atkSide.officers, atkSide.troops, 100);
  defSide.units = buildUnits(state, defSide.officers, defSide.troops, 0);
  const siege = terrain === 'city';
  const battle: BattleState = {
    id: 'b' + (state.turn * 97 + (state.flags as any).battleSeq++ % 1000),
    attacker: atkSide,
    defender: defSide,
    round: 1, maxRounds: 12, terrain, log: [], finished: false, cityId,
    phase: siege ? 'approach' : 'field',
    wallHp: siege ? Math.max(45, Math.round((city?.defense ?? 30) * 2.2)) : 0,
    wallMax: siege ? Math.max(45, Math.round((city?.defense ?? 30) * 2.2)) : 1,
    distance: siege ? 100 : 0,
    nearWater: !!(city as any)?.nearWater,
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

/** 攻城階段的自動推進（AI／自動戰鬥使用） */
function siegeApproachRound(state: GameState, battle: BattleState): GameEvent[] {
  const events: GameEvent[] = [];
  const atk = battle.attacker, def = battle.defender;
  const cav = unitShare(atk, 'cavalry');
  const step = 24 + cav * 34;
  battle.distance = Math.max(0, (battle.distance ?? 100) - step);
  // 守軍弓矢阻擊
  const archers = unitShare(def, 'archer');
  const volley = Math.round(def.troops * (0.012 + archers * 0.05) * (0.8 + rand(state) * 0.4));
  if (volley > 0) {
    atk.troops = Math.max(0, atk.troops - volley);
    syncUnits(atk);
    battle.log.push(`城頭弓矢齊發，我軍中箭 ${volley} 人（距城牆 ${Math.round(battle.distance)}）`);
  } else {
    battle.log.push(`大軍推進，距城牆 ${Math.round(battle.distance)}`);
  }
  if ((battle.distance ?? 0) <= 0) {
    battle.phase = 'wall';
    for (const u of atk.units || []) u.pos = 0;
    battle.log.push('大軍抵達城下，攻城開始！');
  }
  if (atk.troops <= 0) finishBattle(state, battle);
  else battle.round++;
  return events;
}

/** 攻打城牆：削減城防，城防歸零 → 守軍被迫出城決戰 */
function siegeWallRound(state: GameState, battle: BattleState): GameEvent[] {
  const events: GameEvent[] = [];
  const atk = battle.attacker, def = battle.defender;
  const spear = unitShare(atk, 'spear'), shield = unitShare(atk, 'shield');
  const wallDmg = Math.round(atk.troops * (0.0011 + spear * 0.0008 + shield * 0.0005) * (0.85 + rand(state) * 0.3));
  battle.wallHp = Math.max(0, (battle.wallHp ?? 0) - wallDmg);
  const arrows = Math.round(def.troops * (0.010 + unitShare(def, 'archer') * 0.035) * (0.8 + rand(state) * 0.4));
  atk.troops = Math.max(0, atk.troops - arrows);
  syncUnits(atk);
  battle.log.push(`攻城！城防 -${wallDmg}（餘 ${Math.max(0, Math.round(battle.wallHp ?? 0))}），我軍傷亡 ${arrows}`);
  if ((battle.wallHp ?? 0) <= 0) {
    battle.phase = 'field';
    def.morale = Math.max(1, def.morale - 12);
    battle.log.push('城防崩潰！守軍被迫出城決戰');
  } else if (def.morale > 62 && rand(state) < 0.18) {
    battle.phase = 'field';
    atk.morale = Math.max(1, atk.morale - 8);
    battle.log.push('守軍主動開城出擊！');
  }
  if (atk.troops <= 0) finishBattle(state, battle);
  else if (battle.round >= battle.maxRounds) {
    battle.log.push('攻城逾時，糧盡退兵');
    finishBattle(state, battle);
  } else battle.round++;
  return events;
}

export type BattleOrder = 'advance' | 'assault' | 'fire' | 'water' | 'provoke' | 'sortie';

/** 攻城戰中的即時指令（行軍途中可行計策，抵達城下後可攻城） */
export function battleOrder(state: GameState, battle: BattleState, side: 'attacker' | 'defender', order: BattleOrder): string[] {
  if (battle.finished) return ['戰鬥已結束'];
  const me = battle[side];
  const foe = battle[side === 'attacker' ? 'defender' : 'attacker'];
  const city = battle.cityId != null ? state.cities[battle.cityId] : null;
  const logs: string[] = [];
  const intellect = avg(state, me.officers, 'intellect');
  const failChance = Math.max(0.08, 0.42 - intellect / 380);
  const phase = battle.phase ?? 'field';
  switch (order) {
    case 'advance': {
      if (phase !== 'approach') { logs.push('我軍已抵城下，無需再推進'); break; }
      const cav = unitShare(me, 'cavalry');
      battle.distance = Math.max(0, (battle.distance ?? 100) - (44 + cav * 42));
      const archers = unitShare(foe, 'archer');
      const volley = Math.round(foe.troops * (0.012 + archers * 0.05) * (0.8 + rand(state) * 0.4));
      me.troops = Math.max(0, me.troops - volley);
      syncUnits(me);
      logs.push(`全軍推進，距城牆 ${Math.round(battle.distance ?? 0)}${volley > 0 ? '，城頭弓矢造成傷亡 ' + volley : ''}`);
      if ((battle.distance ?? 0) <= 0) {
        battle.phase = 'wall';
        for (const u of me.units || []) u.pos = 0;
        logs.push('大軍抵達城下，可以開始攻城！');
      }
      if (me.troops <= 0) finishBattle(state, battle);
      break;
    }
    case 'assault': {
      if (phase === 'approach') { logs.push('尚未抵達城牆，先推進大軍'); break; }
      if (phase === 'field') { logs.push('守軍已出城，改以野戰指揮'); break; }
      const spear = unitShare(me, 'spear'), shield = unitShare(me, 'shield');
      const dmg = Math.round(me.troops * (0.0016 + spear * 0.0011 + shield * 0.0007) * (0.9 + rand(state) * 0.22));
      battle.wallHp = Math.max(0, (battle.wallHp ?? 0) - dmg);
      const arrows = Math.round(foe.troops * (0.012 + unitShare(foe, 'archer') * 0.04) * (0.8 + rand(state) * 0.4));
      me.troops = Math.max(0, me.troops - arrows);
      syncUnits(me);
      logs.push(`猛攻城牆！城防 -${dmg}（餘 ${Math.max(0, Math.round(battle.wallHp ?? 0))}），我軍傷亡 ${arrows}`);
      if ((battle.wallHp ?? 0) <= 0) {
        battle.phase = 'field';
        foe.morale = Math.max(1, foe.morale - 12);
        logs.push('城防崩潰！守軍被迫出城決戰');
      }
      if (me.troops <= 0) finishBattle(state, battle);
      break;
    }
    case 'fire': {
      if (rand(state) < failChance) { logs.push('火計失敗，敵軍早有防備'); break; }
      if (phase === 'wall' || phase === 'field') {
        const cas = Math.round(foe.troops * (0.05 + rand(state) * 0.05));
        foe.troops = Math.max(0, foe.troops - cas);
        foe.morale = Math.max(1, foe.morale - 10);
        syncUnits(foe);
        logs.push(`火計成功！敵軍燒死 ${cas}，士氣大挫`);
      } else {
        const dmg = Math.round(6 + rand(state) * 8);
        battle.wallHp = Math.max(0, (battle.wallHp ?? 0) - dmg);
        logs.push(`順風縱火，城防 -${dmg}（餘 ${Math.max(0, Math.round(battle.wallHp ?? 0))}）`);
        if ((battle.wallHp ?? 0) <= 0) { battle.phase = 'field'; foe.morale = Math.max(1, foe.morale - 12); logs.push('城防崩潰！守軍被迫出城決戰'); }
      }
      break;
    }
    case 'water': {
      if (!battle.nearWater) { logs.push('此處無水，水計難以施展'); break; }
      if (rand(state) < failChance) { logs.push('水計失敗，敵軍破壞了堤壩'); break; }
      const cas = Math.round((foe.troops * (0.08 + rand(state) * 0.06)));
      foe.troops = Math.max(0, foe.troops - cas);
      foe.morale = Math.max(1, foe.morale - 16);
      syncUnits(foe);
      logs.push(`水計成功！決水灌城，敵軍溺亡 ${cas}，士氣大跌`);
      break;
    }
    case 'provoke': {
      if (rand(state) < failChance) { logs.push('挑釁失敗，敵軍不為所動'); break; }
      foe.morale = Math.max(1, foe.morale - 18);
      logs.push('挑釁成功，敵軍陣腳大亂，士氣 -18');
      if (foe.morale <= 32 && phase !== 'field') {
        battle.phase = 'field';
        battle.log.push('守軍被激怒，開城出戰！');
        logs.push('守軍被激怒，開城出戰！');
      }
      break;
    }
    case 'sortie': {
      if (side !== 'defender') { logs.push('只有守方可以出城迎戰'); break; }
      if (phase === 'field') { logs.push('守軍已在城外'); break; }
      battle.phase = 'field';
      me.morale = Math.min(100, me.morale + 6);
      foe.morale = Math.max(1, foe.morale - 6);
      logs.push('守軍開城出擊！兩軍展開野戰');
      break;
    }
  }
  battle.log.push(...logs);
  return logs;
}

export function battleRound(state: GameState, battle: BattleState): GameEvent[] {
  if (battle.finished) return [];
  const phase = battle.phase ?? 'field';
  if (phase === 'approach' && battle.terrain === 'city') return siegeApproachRound(state, battle);
  if (phase === 'wall') return siegeWallRound(state, battle);
  return fieldRound(state, battle);
}

function fieldRound(state: GameState, battle: BattleState): GameEvent[] {
  if (battle.finished) return [];
  const events: GameEvent[] = [];
  const cityDef = battle.cityId && state.cities[battle.cityId] ? state.cities[battle.cityId].defense : 0;
  const atk = sidePower(state, battle.attacker, 0);
  const def = sidePower(state, battle.defender, cityDef);
  const ratio = atk / (atk + def);
  // 兵種加成：騎兵突擊、槍兵制騎、盾兵減傷、弓兵遠射
  const atkBonus = 1 + unitShare(battle.attacker, 'cavalry') * 0.08 + unitShare(battle.attacker, 'archer') * 0.04;
  const defGuard = 1 - unitShare(battle.defender, 'shield') * 0.10 - unitShare(battle.defender, 'spear') * 0.04;
  const dmgDef = Math.round(battle.defender.troops * (0.05 + 0.1 * ratio) * (0.8 + rand(state) * 0.4) * atkBonus);
  const dmgAtk = Math.round(battle.attacker.troops * (0.05 + 0.1 * (1 - ratio)) * (0.8 + rand(state) * 0.4) * Math.max(0.6, defGuard));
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
          if (wc) addOfficerToCity(state, wc, o.id);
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
              o.faction = prevFaction;
              addOfficerToCity(state, refuge, oid);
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
          if (o && o.status === 'active') addOfficerToCity(state, city, id);
        }
        army.state = 'destroyed';
      } else army.state = 'idle';
    } else {
      army.state = 'idle';
    }
  }
  (state.flags as any).activeBattle = null;
  sanitizeState(state);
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