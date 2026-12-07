import type { GameState, DuelState, GameEvent } from '../types';
import { addLog, rand, randInt } from './state';
import { WEAPONS } from './rules';
import { duelModifier, getActiveBattle } from './battle';

export function getActiveDuel(state: GameState): DuelState | null {
  return ((state.flags as any).activeDuel as DuelState) ?? null;
}

function officerCombatValue(state: GameState, oid: number): number {
  const o = state.officers[oid];
  if (!o) return 50;
  const w = WEAPONS[o.weapon] ?? WEAPONS['簡鎧'];
  return o.stats.might * 2 + o.stats.stamina * 0.6 + o.level * 8 + w.attack * 0.8;
}

export function offerDuel(state: GameState, side: 'attacker' | 'defender' = 'attacker'): DuelState | null {
  const battle = getActiveBattle(state);
  if (!battle) return null;
  const me = battle[side];
  const foe = battle[side === 'attacker' ? 'defender' : 'attacker'];
  const pick = (ids: number[]) => ids.filter(id => state.officers[id]?.status === 'active')
    .sort((a, b) => officerCombatValue(state, b) - officerCombatValue(state, a))[0];
  const a = pick(me.officers), d = pick(foe.officers);
  if (!a || !d) return null;
  const oa = state.officers[a], od = state.officers[d];
  const duel: DuelState = {
    attackerOfficer: a, defenderOfficer: d,
    attackerHp: oa?.maxStamina ?? 80, defenderHp: od?.maxStamina ?? 80,
    round: 1, log: [`${me.faction}${oa?.name} 陣前叫陣，${foe.faction}${od?.name} 拍馬迎戰！`],
    finished: false, manual: true,
  };
  (state.flags as any).activeDuel = duel;
  (state.flags as any).duelSide = side;
  return duel;
}

export function duelChoose(state: GameState, attackLevel: 0 | 1 | 2): { log: string[]; finished: boolean } {
  const duel = getActiveDuel(state);
  if (!duel || duel.finished) return { log: [], finished: true };
  const oa = state.officers[duel.attackerOfficer], od = state.officers[duel.defenderOfficer];
  if (!oa || !od) return { log: [], finished: true };
  const aiChoice = randInt(state, 0, 2) as 0 | 1 | 2;
  const names = ['下段', '中段', '上段'];
  const hitChance = [0.85, 0.7, 0.55][attackLevel];
  const baseDmg = [0.06, 0.1, 0.15][attackLevel];
  const logs: string[] = [`第${duel.round}合：${oa.name}使出${names[attackLevel]}攻擊（敵用${names[aiChoice]}）`];
  const wA = WEAPONS[oa.weapon] ?? WEAPONS['簡鎧'];
  const wD = WEAPONS[od.weapon] ?? WEAPONS['簡鎧'];
  const powerA = officerCombatValue(state, oa.id) + wA.attack * 0.5;
  const powerD = officerCombatValue(state, od.id) + wD.attack * 0.5;
  if (rand(state) < hitChance) {
    const dmg = Math.round(duel.defenderHp * baseDmg * (0.75 + rand(state) * 0.5) * Math.min(1.5, powerA / Math.max(1, powerD)));
    duel.defenderHp = Math.max(0, duel.defenderHp - dmg);
    logs.push(`${oa.name} 一擊命中，${od.name} 體力 -${dmg}`);
  } else logs.push(`${oa.name} 一擊落空！`);
  // 敵將反擊
  const counterChance = [0.7, 0.55, 0.35][aiChoice];
  if (rand(state) < counterChance) {
    const dmg = Math.round(duel.attackerHp * [0.05, 0.08, 0.12][aiChoice] * (0.7 + rand(state) * 0.5) * Math.min(1.5, powerD / Math.max(1, powerA)));
    duel.attackerHp = Math.max(0, duel.attackerHp - dmg);
    logs.push(`${od.name} 反擊得手，${oa.name} 體力 -${dmg}`);
  } else logs.push(`${od.name} 反擊被閃避`);
  duel.round++;
  if (duel.attackerHp <= 0 || duel.defenderHp <= 0 || duel.round > 5) {
    duel.finished = true;
    duel.winner = duel.attackerHp === duel.defenderHp ? (powerA >= powerD ? oa.id : od.id)
      : (duel.attackerHp > duel.defenderHp ? oa.id : od.id);
    logs.push(duel.winner === oa.id ? `${oa.name} 勝出！` : `${od.name} 勝出！`);
  }
  duel.log.push(...logs);
  return { log: logs, finished: duel.finished };
}

export function duelAuto(state: GameState): DuelState | null {
  const duel = getActiveDuel(state);
  if (!duel) return null;
  duel.manual = false;
  while (!duel.finished) {
    duelChoose(state, randInt(state, 0, 2) as 0 | 1 | 2);
    if (duel.round > 6) break;
  }
  if (!duel.finished) {
    duel.finished = true;
    duel.winner = duel.attackerHp >= duel.defenderHp ? duel.attackerOfficer : duel.defenderOfficer;
  }
  return duel;
}

export function settleDuel(state: GameState): GameEvent[] {
  const duel = getActiveDuel(state);
  const events: GameEvent[] = [];
  if (!duel || !duel.winner) return events;
  const battle = getActiveBattle(state);
  const side = ((state.flags as any).duelSide ?? 'attacker') as 'attacker' | 'defender';
  const winnerIsAttacker = duel.winner === duel.attackerOfficer;
  const winnerSide = winnerIsAttacker ? side : (side === 'attacker' ? 'defender' : 'attacker');
  if (battle) duelModifier(state, battle, winnerSide, winnerSide);
  const loserId = duel.winner === duel.attackerOfficer ? duel.defenderOfficer : duel.attackerOfficer;
  const loser = state.officers[loserId];
  if (loser) {
    if (rand(state) < 0.3) {
      loser.status = 'dead';
      addLog(state, `${loser.name} 陣前落馬身亡`, 'battle');
      const b = battle;
      if (b) {
        if (b.attacker.officers.includes(loserId)) b.attacker.officers = b.attacker.officers.filter(i => i !== loserId);
        if (b.defender.officers.includes(loserId)) b.defender.officers = b.defender.officers.filter(i => i !== loserId);
      }
      events.push({ type: 'officerDeath', text: loser.name });
    } else {
      loser.stamina = Math.max(1, Math.round(loser.maxStamina * 0.3));
      loser.status = 'wounded';
      addLog(state, `${loser.name} 負傷敗退`, 'battle');
    }
  }
  (state.flags as any).activeDuel = null;
  return events;
}
