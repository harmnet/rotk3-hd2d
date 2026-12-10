import type { GameState, ActionResult, GameEvent, OfficerState, CityState, CommandId } from '../types';
import { COMMANDS, WEAPONS } from './rules';
import {addLog, rand, randInt, citiesOf, addOfficerToCity, removeOfficerFromCity } from './state';
import { aiConfigOf } from './rules';

export interface CommandRequest {
  command: CommandId;
  cityId: number;
  officerId: number;
  targetCity?: number;
  targetOfficer?: number;
  amount?: number;
  scheme?: '離間' | '暗殺' | '火計';
  faction?: string;
}

const ok = (message: string, events: GameEvent[] = []): ActionResult => ({ ok: true, message, events });
const fail = (message: string): ActionResult => ({ ok: false, message });

function isSpent(state: GameState, officerId: number): boolean {
  return state.spentOfficers.includes(officerId);
}

export function commandDef(id: CommandId) {
  return COMMANDS.find(c => c.id === id)!;
}

function clamp(v: number, a: number, b: number): number { return Math.max(a, Math.min(b, v)); }

export function applyCommand(state: GameState, req: CommandRequest): ActionResult {
  const cmd = commandDef(req.command);
  if (!cmd) return fail('未知命令');
  const city = state.cities[req.cityId];
  if (!city) return fail('城池不存在');
  const faction = req.faction ?? state.playerFaction;
  if (city.faction !== faction) return fail('只能在己方城池執行命令');
  const officer = state.officers[req.officerId];
  if (!officer || officer.faction !== faction || officer.city !== req.cityId) return fail('該武將不在本城');
  if (officer.status !== 'active') return fail('該武將無法行動');
  if (isSpent(state, officer.id)) return fail('該武將本月已行動');
  if (cmd.cost?.gold && city.gold < cmd.cost.gold) return fail('金不足');

  // 原版规则：每月全部领国合计只能选择 内政/外交/军事 其中一类（情报不受限）
  const isIntel = req.command === 'intel' || req.command === 'militaryIntel' || req.command === 'diplomacyIntel';
  const flags = state.flags as any;
  if (!isIntel) {
    flags.monthCategoryByFaction = flags.monthCategoryByFaction || {};
    const chosen = flags.monthCategoryByFaction[faction];
    if (!chosen) flags.monthCategoryByFaction[faction] = cmd.category;
    else if (chosen !== cmd.category) {
      const names: any = { domestic: '內政', diplomacy: '外交', military: '軍事' };
      return fail(`本月已定為「${names[chosen]}」，無法再執行${names[cmd.category]}命令`);
    }
  }

  const settle = (msg: string, events: GameEvent[], officerId?: number): ActionResult => {
    state.spentOfficers.push(officer.id);
    if (cmd.cost?.gold) city.gold = Math.max(0, city.gold - cmd.cost.gold);
    addLog(state, `${officer.name}於${city.name}執行「${cmd.name}」：${msg}`);
    return { ok: true, message: msg, events, officerId };
  };
  const done = (msg: string, events: GameEvent[] = [], officerId?: number): ActionResult => settle(msg, events, officerId);
  // 有實際嘗試但結果失敗：仍消耗行動與費用，但結果視窗顯示「失敗」
  const attempted = (msg: string, officerId?: number): ActionResult => {
    const r = settle(msg, [], officerId);
    return { ...r, ok: false };
  };

  switch (req.command) {
    case 'develop': {
      const budget = clamp(Math.round(req.amount ?? 300), 100, Math.min(5000, city.gold));
      if (city.gold < budget) return fail('預算不足');
      city.gold -= budget;
      const gain = clamp(Math.round(1 + officer.stats.intellect / 55 + budget / 500 + randInt(state, 0, 2)), 1, 20);
      const before = city.production;
      city.production = clamp(city.production + gain, 0, 999);
      return done(`投入 ${budget} 金：產業值 +${city.production - before}（現 ${city.production}）`);
    }
    case 'welfare': {
      const budget = clamp(Math.round(req.amount ?? 200), 50, Math.min(3000, city.gold));
      if (city.gold < budget) return fail('預算不足');
      city.gold -= budget;
      const gain = clamp(Math.round(2 + officer.stats.virtue / 45 + budget / 700), 2, 12);
      city.publicOrder = clamp(city.publicOrder + gain, 0, 100);
      city.officers.forEach(id => {
        const o = state.officers[id];
        if (o && o.faction === faction) o.loyalty = clamp(o.loyalty + randInt(state, 1, 3), 0, 100);
      });
      return done(`投入 ${budget} 金：統治度 +${gain}，民心稍安`);
    }
    case 'tax': {
      const rate = clamp(Math.round(req.amount ?? city.taxRate), 0, 99);
      city.taxRate = rate;
      return done(`稅率定為 ${rate}%`);
    }
    case 'appoint': {
      const target = state.officers[req.targetOfficer ?? 0];
      if (!target || target.faction !== faction || target.city !== city.id) return fail('任命對象不在本城');
      city.governor = target.id;
      return done(`任命 ${target.name} 為太守`);
    }
    case 'educate': {
      const target = state.officers[req.targetOfficer ?? 0];
      if (!target || target.faction !== faction || target.city !== city.id) return fail('教育對象不在本城');
      // 原版教育：提升 1 名武將的忠誠度（一次一人），並累積少量文官/武官功績
      const gain = clamp(3 + Math.floor(officer.stats.virtue / 30), 3, 12);
      const before = target.loyalty;
      target.loyalty = clamp(target.loyalty + gain, 0, 100);
      target.civilRank = clamp(target.civilRank + randInt(state, 1, 2), 0, 999);
      let extra = '';
      if (rand(state) < 0.2) { target.stats.intellect = clamp(target.stats.intellect + 1, 0, 150); extra = '，知力 +1'; }
      return done(`${target.name} 忠誠 ${before} → ${target.loyalty}${extra}`);
    }
    case 'transport': {
      const targetCity = state.cities[req.targetCity ?? 0];
      if (!targetCity || targetCity.faction !== faction || targetCity.id === city.id) return fail('目標城池無效');
      const amount = clamp(Math.round(req.amount ?? 500), 0, city.gold);
      city.gold -= amount; targetCity.gold += amount;
      const rice = Math.min(city.rice, Math.round(city.rice * 0.3));
      city.rice -= rice; targetCity.rice += rice;
      return done(`向 ${targetCity.name} 運送 金 ${amount}、米 ${rice}`);
    }
    case 'transfer': {
      const targetCity = state.cities[req.targetCity ?? 0];
      if (!targetCity || targetCity.faction !== faction || targetCity.id === city.id) return fail('目標城池無效');
      const troops = Math.min(city.troops, 3000);
      city.troops -= troops; targetCity.troops += troops;
      removeOfficerFromCity(city, officer.id);
      addOfficerToCity(state, targetCity, officer.id);
      if (city.governor === officer.id) city.governor = city.officers[0] ?? null;
      if (!targetCity.governor) targetCity.governor = officer.id;
      return done(`${officer.name} 率 ${troops} 兵調往 ${targetCity.name}`);
    }
    case 'intel':
    case 'militaryIntel': {
      const target = state.cities[req.targetCity ?? 0];
      if (!target) return fail('目標城池無效');
      const flags = state.flags as any;
      flags.intel = flags.intel || {};
      flags.intel[target.id] = state.year * 12 + state.month;
      const msg = `${target.name}：${target.faction ?? '空城'}，兵 ${target.troops}，防禦 ${target.defense}，金 ${target.gold}，米 ${target.rice}`;
      return done(msg);
    }
    case 'alliance': {
      const targetCity = state.cities[req.targetCity ?? 0];
      const other = targetCity?.faction;
      if (!other || other === faction) return fail('目標勢力無效');
      const chance = clamp(0.25 + officer.stats.virtue / 300 + officer.stats.intellect / 400 - 0.1, 0.05, 0.85);
      if (rand(state) < chance) {
        state.factions[faction].alliances.push(other);
        state.factions[other].alliances.push(faction);
        state.factions[faction].atWar = state.factions[faction].atWar.filter(f => f !== other);
        return done(`與 ${other} 締結同盟！`);
      }
      return done(`${other} 拒絕了同盟請求`);
    }
    case 'scheme': {
      const target = state.cities[req.targetCity ?? 0];
      if (!target || !target.faction || target.faction === faction) return fail('目標城池無效');
      const scheme = req.scheme ?? '離間';
      const diff = officer.stats.intellect - 70;
      const ai = aiConfigOf(state);
      const resist = target.faction !== faction ? ai.schemeResist : 1;
      const base = clamp((0.35 + diff / 200) / resist, 0.05, 0.8);
      if (rand(state) > base) return done(`${scheme}失敗，敵軍有所察覺`);
      if (scheme === '離間') {
        const enemies = target.officers.map(id => state.officers[id]).filter(o => o && o.faction === target.faction);
        if (enemies.length) {
          const t = enemies[randInt(state, 0, enemies.length - 1)];
          const loss = randInt(state, 5, 15);
          t.loyalty = clamp(t.loyalty - loss, 0, 100);
          return done(`離間成功：${t.name} 忠誠 -${loss}`);
        }
        return done('城中無將可離間');
      }
      if (scheme === '暗殺') {
        const enemies = target.officers.map(id => state.officers[id]).filter(o => o && o.faction === target.faction);
        if (enemies.length && rand(state) < 0.35) {
          const t = enemies[randInt(state, 0, enemies.length - 1)];
          t.status = 'dead';
          target.officers = target.officers.filter(id => id !== t.id);
          return done(`暗殺成功：${t.name} 身亡！`, [{ type: 'officerDeath', text: t.name }]);
        }
        return done('暗殺失敗，刺客逃脫');
      }
      // 火計
      const goldLoss = Math.round(target.gold * 0.25), riceLoss = Math.round(target.rice * 0.25);
      target.gold -= goldLoss; target.rice -= riceLoss; target.troops = Math.round(target.troops * 0.92);
      return done(`火計成功：敵城金 -${goldLoss}、米 -${riceLoss}、兵 -${Math.round(target.troops * 0.08)}`);
    }
    case 'diplomacyIntel': {
      const lines = Object.values(state.factions).filter(f => f.isAlive).map(f => `${f.name}(${citiesOf(state, f.name).length}城)`);
      return done(lines.join('、'));
    }
    case 'borrow': {
      const amount = clamp(Math.round(req.amount ?? 1000), 500, 5000);
      const flags = state.flags as any;
      flags.debt = (flags.debt ?? 0) + amount;
      city.gold += amount;
      return done(`借款 ${amount} 金（累計負債 ${flags.debt}）`);
    }
    case 'repay': {
      const flags = state.flags as any;
      const debt = flags.debt ?? 0;
      if (debt <= 0) return fail('並無負債');
      const amount = clamp(Math.round(req.amount ?? debt), 0, Math.min(debt, city.gold));
      city.gold -= amount; flags.debt -= amount;
      return done(`償還 ${amount} 金（剩餘負債 ${flags.debt}）`);
    }
    case 'recruit': {
      // 原版：每 100 兵 = 300 金（3 金/兵）
      const amount = clamp(Math.round(req.amount ?? 1000), 300, city.gold);
      let soldiers = Math.min(Math.floor(amount / 3), Math.floor(city.population * 0.012));
      soldiers = Math.max(0, Math.floor(soldiers / 100) * 100);
      if (soldiers <= 0) return fail('人口不足，無法徵兵');
      city.gold -= soldiers * 3;
      city.troops += soldiers;
      city.population = Math.max(1000, city.population - soldiers * 2);
      return done(`徵兵 ${soldiers} 人（金 -${soldiers * 3}、民 -${soldiers * 2}）`);
    }
    case 'weapons': {
      const amount = clamp(Math.round(req.amount ?? 500), 100, city.gold);
      city.gold -= amount;
      const w = Math.floor(amount / 10);
      city.weapons += w;
      return done(`購置兵器 ${w} 件（金 -${amount}）`);
    }
    case 'talent': {
      const mode = req.option;
      // 探索：可在本城或他城尋找在野武將（他城較難，德高者較易）
      if (mode !== '拉攏') {
        const searchId = req.targetCity != null ? req.targetCity : city.id;
        const searchCity = state.cities[searchId];
        if (!searchCity) return fail('目標城池無效');
        const wilds = Object.values(state.officers).filter(o => !o.faction && o.city === searchCity.id && o.status === 'active');
        if (!wilds.length) {
          return fail(searchCity.id === city.id ? '此城暫無在野人材' : searchCity.name + '暫無在野人材');
        }
        const t = wilds[randInt(state, 0, wilds.length - 1)];
        const foreign = searchCity.id !== city.id;
        const virtue = officer.stats.virtue;
        // 德望是關鍵：德高者即使遠赴他城也較易打動在野之士
        const base = 0.20 + virtue / 140;
        const resist = t.stats.virtue / 700;
        const foreignPenalty = foreign ? Math.max(0, 0.34 - virtue / 420) : 0;
        const chance = clamp(base - resist - foreignPenalty, 0.05, 0.9);
        if (rand(state) < chance) {
          t.faction = faction; t.loyalty = 60;
          addOfficerToCity(state, city, t.id);
          return done('登用 ' + t.name + (foreign ? '（自' + searchCity.name + '）' : ''), [{ type: 'officerJoin', text: t.name }], t.id);
        }
        return attempted(t.name + ' 婉拒了招攬' + (foreign ? '（他城較難）' : ''), t.id);
      }
      // 拉攏：敵方城池中的低忠誠武將
      const target = state.cities[req.targetCity ?? 0];
      if (!target || !target.faction || target.faction === faction) return fail('請選擇敵方城池');
      const cands = target.officers.map(id => state.officers[id]).filter(o => o && o.faction === target.faction && o.loyalty < 75);
      if (!cands.length) return fail('該城暫無可拉攏之將');
      const t = cands[randInt(state, 0, cands.length - 1)];
      const chance = clamp(0.08 + (75 - t.loyalty) / 100 + officer.stats.virtue / 330, 0.05, 0.78);
      if (rand(state) < chance) {
        t.faction = faction; t.city = city.id; t.loyalty = 55;
        removeOfficerFromCity(target, t.id);
        addOfficerToCity(state, city, t.id);
        return done('拉攏 ' + t.name + ' 成功', [{ type: 'officerJoin', text: t.name }], t.id);
      }
      return attempted('拉攏 ' + t.name + ' 失敗', t.id);
    }
    case 'defend': {
      const budget = clamp(Math.round(req.amount ?? 300), 50, Math.min(5000, city.gold));
      if (city.gold < budget) return fail('預算不足');
      city.gold -= budget;
      const gain = clamp(Math.round(3 + officer.stats.intellect / 60 + budget / 600), 3, 15);
      city.defense = clamp(city.defense + gain, 0, 100);
      return done(`投入 ${budget} 金：城防 +${gain}（現 ${city.defense}）`);
    }
    case 'train': {
      // 原版：訓練費 = 士兵數 × 0.1 金；每次士氣約 +3（能力略有加成）
      const fee = Math.max(10, Math.round(city.troops * 0.1));
      if (city.gold < fee) return fail(`訓練費不足（需 ${fee} 金）`);
      city.gold -= fee;
      const gain = clamp(2 + Math.floor(officer.stats.might / 60), 2, 5);
      city.morale = clamp(city.morale + gain, 0, 100);
      city.officers.forEach(id => {
        const o = state.officers[id];
        if (o && o.faction === faction) o.militaryRank = clamp(o.militaryRank + randInt(state, 1, 2), 0, 999);
      });
      return done(`訓練完成（費 ${fee} 金）：士氣 +${gain}（現 ${city.morale}）`);
    }
  }
  return fail('未實作命令');
}

export function availableOfficers(state: GameState, cityId: number): OfficerState[] {
  const city = state.cities[cityId];
  if (!city) return [];
  return city.officers.map(id => state.officers[id]).filter(o => o && o.status === 'active' && !isSpent(state, o.id));
}