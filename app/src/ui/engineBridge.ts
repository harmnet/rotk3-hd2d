// ===== 引擎橋接：優先呼叫 engine/，未實作時提供可展示的 UI 兜底邏輯 =====
import * as engine from '../engine';
import type { GameData, GameState, ActionResult, GameEvent, BattleState, DuelState } from '../types';
import type { UiApp } from './core';
import { clamp } from './core';
import type { UiNewGameOptions } from './state';
import { buildFallbackState, addLog, cityData, availableOfficers, WEAPONS, correctedOwners } from './state';

const E = engine as unknown as Record<string, unknown>;
type AnyFn = (...args: unknown[]) => unknown;

export function hasEngine(name: string): boolean {
  return typeof E[name] === 'function';
}

export function engineReady(): boolean {
  return ['createNewGame', 'applyCommand', 'finishDomesticPhase', 'dispatchArmy'].every(hasEngine);
}

export interface UiCommandRequest {
  command: string;
  cityId: number;
  officerId: number;
  targetCity?: number;
  targetOfficer?: number;
  amount?: number;
  option?: string;
  method?: string;
  scheme?: '離間' | '暗殺' | '火計';
}

// ---------- 命令資料（19 條） ----------
export type UiTargetKind = 'none' | 'ownCity' | 'enemyCity' | 'city' | 'ownOfficer' | 'enemyOfficer' | 'targetCity';

export interface UiCommandSpec {
  id: string;
  category: 'domestic' | 'diplomacy' | 'military';
  name: string;
  description: string;
  target: UiTargetKind;
  costLabel?: string;
  detail?: string;
}

export const CATEGORY_META = {
  domestic: { name: '內政', desc: '富國強兵，治民積糧', icon: '政' },
  diplomacy: { name: '外交', desc: '合縱連橫，遠交近攻', icon: '交' },
  military: { name: '軍事', desc: '徵兵練武，整軍經武', icon: '武' },
} as const;

export const FALLBACK_COMMANDS: UiCommandSpec[] = [
  { id: 'develop', category: 'domestic', name: '開發', description: '投入金錢提升產業值，每年四月稅收增加。知力越高成效越佳。', target: 'none', costLabel: '金（自訂預算）', detail: '產業值上限 999。' },
  { id: 'transfer', category: 'domestic', name: '調動', description: '將本城武將調往另一座本國城池。費用依距離與機動力而定。', target: 'ownCity', costLabel: '金（依距離）' },
  { id: 'intel', category: 'domestic', name: '情報', description: '查看本國或他國城池的詳細狀態。不消耗武將行動，次數不限。', target: 'city', costLabel: '無' },
  { id: 'welfare', category: 'domestic', name: '福利', description: '投入金錢提升統治度，安撫民心。統治度低於 70 易生叛亂。', target: 'none', costLabel: '金（自訂預算）', detail: '連續執行可提升擔當武將之徳。' },
  { id: 'appoint', category: 'domestic', name: '任命', description: '任命太守、軍師或授予官位。軍師需知力 100 以上。', target: 'ownOfficer', costLabel: '無' },
  { id: 'tax', category: 'domestic', name: '稅率', description: '設定該城稅率（0～99），影響四月稅收與十月米收。稅率過高將降低統治度。', target: 'none', costLabel: '無' },
  { id: 'educate', category: 'domestic', name: '教育', description: '投入金錢提升一名武將的忠誠度。一次只能教育一人。', target: 'ownOfficer', costLabel: '金（自訂）' },
  { id: 'transport', category: 'domestic', name: '運輸', description: '將金或米運往本國另一座城池。輸送當月可行軍距離會縮短。', target: 'ownCity', costLabel: '金／米 1 萬' },
  { id: 'alliance', category: 'diplomacy', name: '同盟', description: '向他國提議同盟。可選貢物或説得；成功後對方全領地與我同盟。', target: 'enemyCity', costLabel: '金（貢物時）' },
  { id: 'scheme', category: 'diplomacy', name: '計策', description: '離間、暗殺或火計。依敵將智力與我方能力判定成敗，失敗會損徳。', target: 'targetCity', costLabel: '金（依計策）' },
  { id: 'diplomacyIntel', category: 'diplomacy', name: '情報', description: '查看他國城池狀態，作為外交判斷依據。次數不限。', target: 'enemyCity', costLabel: '無' },
  { id: 'borrow', category: 'diplomacy', name: '借款', description: '向同盟國借金。每月計息，未還清前不得再借。', target: 'none', costLabel: '—' },
  { id: 'repay', category: 'diplomacy', name: '還款', description: '償還同盟國借款與利息。', target: 'none', costLabel: '金' },
  { id: 'recruit', category: 'military', name: '徵兵', description: '以 100 人為單位徵兵，每 100 人需 300 金。徵兵會減少人口。', target: 'ownOfficer', costLabel: '300 金／100 人' },
  { id: 'weapons', category: 'military', name: '武器', description: '為武將購買武器，提升攻擊力與忠誠度。可買到的武器依城池而異。', target: 'ownOfficer', costLabel: '金（依武器）' },
  { id: 'militaryIntel', category: 'military', name: '情報', description: '查看敵國城池的兵力與防禦，作為出兵依據。次數不限。', target: 'enemyCity', costLabel: '無' },
  { id: 'talent', category: 'military', name: '人材', description: '探索在野武將，或拉攏敵將。拉攏成功可獲得敵將，甚至奪取其城。', target: 'targetCity', costLabel: '金 200' },
  { id: 'defend', category: 'military', name: '防衛', description: '投入預算提升城池防禦率。知力越高成效越佳。', target: 'none', costLabel: '金（自訂預算）' },
  { id: 'train', category: 'military', name: '訓練', description: '提升部隊士氣。費用為士兵數 × 0.1 金，每次士氣約 +3。', target: 'ownOfficer', costLabel: '兵數 × 0.1 金' },
];

export function commandSpecs(): UiCommandSpec[] {
  if (hasEngine('commandSpecs')) {
    try {
      const raw = (E.commandSpecs as AnyFn)() as Array<Record<string, unknown>>;
      if (Array.isArray(raw) && raw.length) {
        return FALLBACK_COMMANDS.map(base => {
          const hit = raw.find(r => String(r.id) === base.id);
          if (!hit) return base;
          return {
            ...base,
            name: typeof hit.name === 'string' ? hit.name : base.name,
            description: typeof hit.description === 'string' ? hit.description : base.description,
            category: (hit.category as UiCommandSpec['category']) || base.category,
          };
        });
      }
    } catch (err) { console.warn('[ui] commandSpecs failed', err); }
  }
  return FALLBACK_COMMANDS;
}

// ---------- 新遊戲 ----------
export interface NewGameResult { state: GameState; source: 'engine' | 'fallback'; note?: string; }

export function createNewGame(app: UiApp, opts: UiNewGameOptions): NewGameResult {
  if (hasEngine('createNewGame')) {
    try {
      const state = (E.createNewGame as AnyFn)(app.data, {
        scenarioId: opts.scenarioId, faction: opts.faction, difficulty: opts.difficulty, seed: opts.seed,
        customRuler: opts.customRuler, customOfficers: opts.customOfficers,
        customCity: opts.customCity, aiConfig: opts.aiConfig,
        startGold: opts.startGold, startRice: opts.startRice,
      }) as GameState;
      if (state && state.cities && state.officers && Object.keys(state.cities).length) {
        ensurePlayable(app, state, opts);
        return { state, source: 'engine' };
      }
      console.warn('[ui] createNewGame 回傳無效，使用 UI 示範狀態');
    } catch (err) {
      console.warn('[ui] createNewGame 尚未可用，使用 UI 示範狀態', err);
    }
  }
  return { state: buildFallbackState(app, opts), source: 'fallback', note: '引擎尚未提供 createNewGame，目前使用 UI 內建示範存檔。' };
}

/** 修正資料不一致：可選君主若無城池（如 189 年孫堅），依劇本修正表給予君主所在城 */
function ensurePlayable(app: UiApp, state: GameState, opts: UiNewGameOptions): void {
  const own = Object.values(state.cities).filter(c => c.faction === opts.faction);
  if (!own.length) {
    const owners = correctedOwners(app.data, opts.scenarioId);
    const cityId = Object.keys(owners).map(Number).find(id => owners[id] === opts.faction);
    if (cityId != null && state.cities[cityId]) {
      const city = state.cities[cityId];
      city.faction = opts.faction;
      const lord = Object.values(state.officers).find(o => o.faction === opts.faction && o.name === opts.faction)
        || Object.values(state.officers).find(o => o.faction === opts.faction);
      const fac = state.factions[opts.faction];
      if (fac) { fac.isAlive = true; if (lord) fac.rulerId = lord.id; }
      if (lord) {
        lord.city = cityId;
        if (!city.officers.includes(lord.id)) city.officers.push(lord.id);
        city.governor = lord.id;
      }
      addLog(state, `${opts.faction}軍於${city.name}立足。`, 'info');
    }
  }
  if (state.selectedCity == null) {
    const c = Object.values(state.cities).find(c => c.faction === opts.faction);
    if (c) state.selectedCity = c.id;
  }
}

// ---------- 指令執行 ----------
function rng(state: GameState): number {
  state.rngSeed = (Math.imul(state.rngSeed || 12345, 1103515245) + 12345) | 0;
  return Math.abs(state.rngSeed % 10000) / 10000;
}

function fail(msg: string): ActionResult { return { ok: false, message: msg }; }

function logEvent(state: GameState, text: string, tone: 'info' | 'good' | 'bad' | 'battle' | 'diplomacy' = 'info'): GameEvent {
  addLog(state, text, tone);
  return { type: 'log', text, tone };
}

function spendGold(app: UiApp, cityId: number, amount: number): string | null {
  const state = app.store.state!;
  const city = state.cities[cityId];
  if (!city) return '城池不存在。';
  if (!isFinite(amount) || amount < 0) return '金額無效。';
  if (city.gold < amount) return `金不足（現有 ${city.gold} 金）。`;
  city.gold -= amount;
  return null;
}

function markSpent(state: GameState, officerId: number): void {
  if (!state.spentOfficers.includes(officerId)) state.spentOfficers.push(officerId);
}

function adjustOfficerTroops(state: GameState, cityId: number, officerId: number, delta: number): void {
  const o = state.officers[officerId];
  const c = state.cities[cityId];
  if (!o || !c) return;
  o.troops = Math.max(0, o.troops + delta);
  c.troops = Math.max(0, c.troops + delta);
}

export function applyCommand(app: UiApp, req: UiCommandRequest): { result: ActionResult; fallback: boolean } {
  const state = app.store.state;
  if (!state) return { result: fail('尚未開始遊戲。'), fallback: false };
  if (hasEngine('applyCommand')) {
    try {
      const result = (E.applyCommand as AnyFn)(state, req) as ActionResult;
      if (result && typeof result.ok === 'boolean') return { result, fallback: false };
    } catch (err) {
      console.warn('[ui] applyCommand 尚未可用，使用 UI 兜底結算', err);
    }
  }
  return { result: fallbackApplyCommand(app, req), fallback: true };
}

function fallbackApplyCommand(app: UiApp, req: UiCommandRequest): ActionResult {
  const state = app.store.state!;
  const city = state.cities[req.cityId];
  const officer = state.officers[req.officerId];
  if (!city) return fail('城池不存在。');
  if (!officer) return fail('執行武將不存在。');
  const cmd = req.command;
  const amount = Math.max(0, Math.round(req.amount || 0));
  const intel = officer.stats.intellect;
  const virtue = officer.stats.virtue;
  const events: GameEvent[] = [];
  const isIntel = cmd === 'intel' || cmd === 'diplomacyIntel' || cmd === 'militaryIntel';
  if (!isIntel && state.spentOfficers.includes(officer.id)) return fail(`${officer.name} 本月已行動。`);
  if (!isIntel && state.phase !== 'domestic') return fail('目前不是視察情況面。');

  let msg = '';
  let tone: 'info' | 'good' | 'bad' | 'battle' | 'diplomacy' = 'good';

  switch (cmd) {
    case 'develop': {
      if (amount <= 0) return fail('請決定開發預算。');
      const err = spendGold(app, city.id, amount); if (err) return fail(err);
      const gain = Math.max(1, Math.round(amount / 150 * (0.55 + intel / 110)));
      const before = city.production;
      city.production = Math.min(999, city.production + gain);
      officer.civilRank = (officer.civilRank || 0) + 1;
      msg = `${officer.name} 於 ${city.name} 開發，投入 ${amount} 金，產業值 ${before} → ${city.production}。`;
      if (city.production >= 999) msg += '（已達上限）';
      break;
    }
    case 'welfare': {
      if (amount <= 0) return fail('請決定福利預算。');
      const err = spendGold(app, city.id, amount); if (err) return fail(err);
      const gain = Math.max(1, Math.round(amount / 180 * (0.5 + intel / 120)));
      const before = city.publicOrder;
      city.publicOrder = Math.min(100, city.publicOrder + gain);
      if (rng(state) < 0.35) officer.stats.virtue = Math.min(120, officer.stats.virtue + 1);
      msg = `${officer.name} 安撫 ${city.name} 民心，統治度 ${before} → ${city.publicOrder}。`;
      break;
    }
    case 'educate': {
      const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
      if (!target) return fail('請選擇受教育武將。');
      if (amount <= 0) return fail('請決定教育費用。');
      const err = spendGold(app, city.id, amount); if (err) return fail(err);
      const gain = clamp(Math.round(3 + amount / 400 + intel / 60), 3, 15);
      target.loyalty = Math.min(100, (target.loyalty || 0) + gain);
      if (amount <= 10) officer.stats.virtue = Math.min(120, officer.stats.virtue + 1);
      msg = `${officer.name} 教育 ${target.name}，忠誠度 +恢復 ${gain}（現 ${target.loyalty}）。`;
      break;
    }
    case 'appoint': {
      const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
      if (!target) return fail('請選擇任命對象。');
      const role = req.option || '官位';
      if (role === '太守') {
        city.governor = target.id;
        target.loyalty = Math.min(100, target.loyalty + 5);
        msg = `任命 ${target.name} 為 ${city.name} 太守。`;
      } else if (role === '軍師') {
        state.flags['strategist_' + city.id] = target.id;
        target.loyalty = Math.min(100, target.loyalty + 5);
        msg = `任命 ${target.name} 為 ${city.name} 軍師。`;
      } else {
        target.militaryRank = Math.min(999, target.militaryRank + 20);
        target.civilRank = Math.min(999, target.civilRank + 20);
        target.loyalty = Math.min(100, target.loyalty + 6);
        msg = `授予 ${target.name} 官位，忠誠度上升。`;
      }
      break;
    }
    case 'tax': {
      if (amount < 0 || amount > 99) return fail('稅率需在 0～99 之間。');
      city.taxRate = amount;
      if (amount > 45) city.publicOrder = Math.max(0, city.publicOrder - 1);
      msg = `${city.name} 稅率設定為 ${amount}%。`;
      tone = amount > 45 ? 'info' : 'good';
      break;
    }
    case 'transfer': {
      const dest = req.targetCity ? state.cities[req.targetCity] : null;
      if (!dest) return fail('請選擇目的地。');
      if (dest.faction !== state.playerFaction) return fail('只能調往本國城池。');
      if (dest.id === city.id) return fail('目的地不可與所在城相同。');
      const cd1 = cityData(app, city.id), cd2 = cityData(app, dest.id);
      const dist = (cd1 && cd2) ? Math.hypot(cd1.x - cd2.x, cd1.y - cd2.y) * 900 : 300;
      const cost = Math.round(dist + 100);
      const err = spendGold(app, city.id, cost); if (err) return fail(err);
      city.officers = (city.officers || []).filter(id => id !== officer.id);
      dest.officers = (dest.officers || []).concat(officer.id);
      officer.city = dest.id;
      msg = `${officer.name} 由 ${city.name} 調往 ${dest.name}，費用 ${cost} 金。`;
      break;
    }
    case 'transport': {
      const dest = req.targetCity ? state.cities[req.targetCity] : null;
      if (!dest || dest.faction !== state.playerFaction) return fail('請選擇本國目的地。');
      const kind = req.option || '金米';
      const g = kind.includes('金') ? Math.min(city.gold, 10000) : 0;
      const r = kind.includes('米') ? Math.min(city.rice, 10000) : 0;
      if (!g && !r) return fail('城中已無可運送的物資。');
      city.gold -= g; city.rice -= r;
      dest.gold += g; dest.rice += r;
      msg = `自 ${city.name} 運往 ${dest.name}：金 ${g}、米 ${r}。`;
      break;
    }
    case 'intel':
    case 'diplomacyIntel':
    case 'militaryIntel': {
      const target = req.targetCity ? state.cities[req.targetCity] : city;
      msg = `${officer.name} 回報 ${target.name}（${target.region}）：金 ${target.gold}、米 ${target.rice}、民 ${target.population}、產業 ${target.production}、統治 ${target.publicOrder}、稅率 ${target.taxRate}、防禦 ${target.defense}、兵 ${target.troops}。`;
      tone = 'info';
      return { ok: true, message: msg, events: [logEvent(state, msg, 'info')], sound: 'intel' };
    }
    case 'alliance': {
      const targetCity = req.targetCity ? state.cities[req.targetCity] : null;
      const faction = targetCity?.faction;
      if (!faction || faction === state.playerFaction) return fail('請選擇他國城池。');
      const method = req.option || '説得';
      let cost = 0;
      if (method === '貢物') {
        if (amount <= 0) return fail('請決定貢物金額。');
        const err = spendGold(app, city.id, amount); if (err) return fail(err);
        cost = amount;
      }
      const chance = clamp(0.18 + (method === '貢物' ? Math.min(0.55, cost / 30000) : 0) + intel / 400 + virtue / 500 + state.factions[state.playerFaction].reputation / 500, 0.1, 0.92);
      if (rng(state) < chance) {
        state.factions[state.playerFaction].alliances.push(faction);
        state.factions[faction].alliances.push(state.playerFaction);
        msg = `${officer.name} 出使 ${faction}，同盟成立！（${method}）`;
        tone = 'diplomacy';
      } else {
        state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 3);
        msg = `${officer.name} 出使 ${faction} 失敗，對方婉拒同盟。`;
        tone = 'bad';
      }
      break;
    }
    case 'scheme': {
      const kind = req.option || '離間';
      if (kind === '火計') {
        const target = req.targetCity ? state.cities[req.targetCity] : null;
        if (!target || !target.faction || target.faction === state.playerFaction) return fail('請選擇敵方城池。');
        const chance = clamp(0.2 + intel / 300 - target.defense / 400, 0.08, 0.85);
        if (rng(state) < chance) {
          const rice = Math.round(target.rice * 0.25);
          target.rice = Math.max(0, target.rice - rice);
          target.gold = Math.round(target.gold * 0.8);
          target.production = Math.max(1, target.production - 3);
          target.morale = Math.max(10, target.morale - 5);
          msg = `火計成功！${target.name} 米糧損失 ${rice}，產業值下降。`;
          tone = 'good';
        } else {
          state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 2);
          msg = `火計失敗，${officer.name} 事跡敗露，我方徳望受損。`;
          tone = 'bad';
        }
        break;
      }
      const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
      if (!target || !target.faction || target.faction === state.playerFaction) return fail('請選擇敵方武將。');
      if (kind === '離間') {
        const chance = clamp(0.25 + intel / 260 - target.stats.intellect / 400, 0.1, 0.85);
        if (rng(state) < chance) {
          target.loyalty = Math.max(0, target.loyalty - (10 + Math.round(intel / 20)));
          if (target.loyalty < 30 && rng(state) < 0.4) {
            target.faction = null; target.city = null;
            msg = `離間成功！${target.name} 忠誠崩解，已離開 ${target.faction || '原主'}。`;
          } else {
            msg = `離間成功，${target.name} 忠誠度降至 ${target.loyalty}。`;
          }
          tone = 'diplomacy';
        } else { msg = `離間失敗，${target.name} 不為所動。`; tone = 'bad'; }
      } else {
        const method = req.method || '刺客';
        const cost = method === '埋伏之毒' ? 800 : 1500;
        const err = spendGold(app, city.id, cost); if (err) return fail(err);
        const chance = clamp(0.12 + intel / 500 - target.stats.might / 500, 0.03, 0.55);
        if (rng(state) < chance) {
          target.status = 'dead'; target.stamina = 0;
          target.faction = null; target.city = null;
          msg = `暗殺成功！敵將 ${target.name} 身亡。（${method}）`;
          tone = 'bad';
        } else {
          state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 5);
          msg = `暗殺失敗，${target.name} 逃過一劫，我方徳望受損。`;
          tone = 'bad';
        }
      }
      break;
    }
    case 'borrow': {
      if (amount <= 0) return fail('請決定借款金額。');
      const allies = state.factions[state.playerFaction].alliances;
      const lender = allies[0];
      if (!lender) return fail('需先與他國結盟方可借款。');
      city.gold += amount;
      state.flags['loan'] = { faction: lender, amount: Math.round(Number((state.flags['loan'] as any)?.amount || 0) + amount * 1.1) };
      msg = `向同盟國 ${lender} 借款 ${amount} 金，每月計息。`;
      tone = 'diplomacy';
      break;
    }
    case 'repay': {
      const loan = state.flags['loan'] as { faction: string; amount: number } | undefined;
      if (!loan || loan.amount <= 0) return fail('目前沒有借款。');
      const pay = Math.min(amount || loan.amount, city.gold, loan.amount);
      if (pay <= 0) return fail('金不足，無法還款。');
      city.gold -= pay;
      loan.amount -= pay;
      if (loan.amount <= 0) delete state.flags['loan'];
      msg = `償還 ${loan.faction} 借款 ${pay} 金。`;
      break;
    }
    case 'recruit': {
      if (amount <= 0) return fail('請決定徵兵數（100 人為單位）。');
      const troops = Math.max(100, Math.round(amount / 100) * 100);
      const cost = troops / 100 * 300;
      if (city.gold < cost) return fail(`金不足（需 ${cost} 金）。`);
      if (city.population < troops * 2) return fail('人口不足，無法徵集如此兵力。');
      city.gold -= cost;
      city.population -= troops * 2;
      city.troops += troops;
      adjustOfficerTroops(state, city.id, officer.id, troops);
      officer.loyalty = Math.min(100, officer.loyalty + 1);
      msg = `${city.name} 徵兵 ${troops} 人（費用 ${cost} 金），${officer.name} 麾下兵增至 ${officer.troops}。`;
      break;
    }
    case 'weapons': {
      const weapon = WEAPONS.find(w => w.name === req.option) || WEAPONS[1];
      const err = spendGold(app, city.id, weapon.price); if (err) return fail(err);
      officer.weapon = weapon.name;
      officer.loyalty = Math.min(100, officer.loyalty + 3);
      officer.militaryRank = Math.min(999, officer.militaryRank + 5);
      city.weapons += 1;
      msg = `為 ${officer.name} 購入 ${weapon.name}（${weapon.price} 金），攻擊力提升。`;
      break;
    }
    case 'talent': {
      const kind = req.option || '探索';
      if (kind === '探索') {
        const wilds = Object.values(state.officers).filter(o => !o.faction && o.city === city.id && o.status === 'active');
        const chance = clamp(0.25 + intel / 250 + virtue / 300, 0.2, 0.9);
        if (wilds.length && rng(state) < chance) {
          const found = wilds[0];
          found.faction = state.playerFaction;
          found.city = city.id;
          found.loyalty = 60;
          city.officers = (city.officers || []).concat(found.id);
          msg = `${officer.name} 於 ${city.name} 發現了 ${found.name}，已加入我軍！`;
          tone = 'good';
        } else {
          msg = `${officer.name} 遍尋 ${city.name}，未發現可用之才。`;
          tone = 'info';
        }
        break;
      }
      const target = req.targetOfficer ? state.officers[req.targetOfficer] : null;
      if (!target || !target.faction || target.faction === state.playerFaction) return fail('請選擇敵方武將。');
      const method = req.method || '説得';
      let cost = 0;
      if (method === '貢物') {
        if (amount <= 0) return fail('請決定貢物金額。');
        const err = spendGold(app, city.id, amount); if (err) return fail(err);
        cost = amount;
      }
      const chance = clamp(0.1 + virtue / 400 + intel / 500 + (100 - target.loyalty) / 250 + (method === '貢物' ? Math.min(0.3, cost / 40000) : 0), 0.05, 0.8);
      if (rng(state) < chance) {
        const oldCity = target.city;
        const wasGovernor = oldCity != null && state.cities[oldCity]?.governor === target.id;
        target.faction = state.playerFaction;
        target.city = city.id;
        target.loyalty = 62;
        city.officers = (city.officers || []).concat(target.id);
        if (oldCity && state.cities[oldCity]) {
          state.cities[oldCity].officers = (state.cities[oldCity].officers || []).filter(id => id !== target.id);
          if (wasGovernor) {
            state.cities[oldCity].faction = state.playerFaction;
            msg = `拉攏成功！${target.name} 率 ${state.cities[oldCity].name} 歸順我軍！`;
            tone = 'good';
            break;
          }
        }
        msg = `拉攏成功！${target.name} 投入我軍麾下。`;
        tone = 'good';
      } else {
        state.factions[state.playerFaction].reputation = Math.max(0, state.factions[state.playerFaction].reputation - 2);
        msg = `拉攏 ${target.name} 失敗，我方徳望受損。`;
        tone = 'bad';
      }
      break;
    }
    case 'defend': {
      if (amount <= 0) return fail('請決定防衛預算。');
      const err = spendGold(app, city.id, amount); if (err) return fail(err);
      const gain = Math.max(1, Math.round(amount / 200 * (0.6 + intel / 120)));
      const before = city.defense;
      city.defense = Math.min(100, city.defense + gain);
      msg = `${officer.name} 強化 ${city.name} 防務，防禦率 ${before} → ${city.defense}。`;
      break;
    }
    case 'train': {
      const cost = Math.round(officer.troops * 0.1);
      if (city.gold < cost) return fail(`金不足（訓練需 ${cost} 金）。`);
      city.gold -= cost;
      const gain = 3 + (intel > 90 ? 1 : 0);
      officer.morale = Math.min(100, officer.morale + gain);
      city.morale = Math.min(100, Math.round((city.morale + officer.morale) / 2));
      msg = `${officer.name} 訓練 ${officer.troops} 兵（${cost} 金），士氣 +恢復 ${gain}（現 ${officer.morale}）。`;
      break;
    }
    default:
      return fail('未知命令：' + cmd);
  }

  if (!isIntel) markSpent(state, officer.id);
  const ev = logEvent(state, msg, tone);
  events.push(ev);
  return { ok: true, message: msg, events, sound: cmd };
}

// ---------- 回合推進 ----------
function advanceMonth(app: UiApp): GameEvent[] {
  const state = app.store.state!;
  const events: GameEvent[] = [];
  const oldMonth = state.month;
  state.month += 1;
  if (state.month > 12) { state.month = 1; state.year += 1; }
  state.turn += 1;
  state.spentOfficers = [];
  state.phase = state.month % 2 === 1 ? 'domestic' : 'march';
  state.domesticDone = false;
  state.marchDone = false;
  // 俸祿/收入（4 月收金、10 月收米）
  if (state.month === 4 || oldMonth === 4) {
    let income = 0;
    for (const c of Object.values(state.cities)) {
      if (c.faction === state.playerFaction) {
        const inc = Math.round(c.population / 1000 * c.taxRate / 100 * (0.4 + c.production / 100) + c.gold * 0.01);
        c.gold += inc; income += inc;
      }
    }
    const t = `四月徵稅，各城共入帳 ${income} 金。`;
    addLog(state, t, 'good'); events.push({ type: 'log', text: t, tone: 'good' });
  }
  if (state.month === 10 || oldMonth === 10) {
    let harvest = 0;
    for (const c of Object.values(state.cities)) {
      if (c.faction === state.playerFaction) {
        const inc = Math.round(c.population / 1200 * (0.3 + c.production / 100));
        c.rice += inc; harvest += inc;
      }
    }
    const t = `十月秋收，各城共獲米 ${harvest}。`;
    addLog(state, t, 'good'); events.push({ type: 'log', text: t, tone: 'good' });
  }
  // 部隊補給與回復
  for (const a of state.armies || []) {
    if (a.state === 'marching') {
      a.supplyDays = Math.max(0, a.supplyDays - 30);
      if (a.supplyDays <= 0) {
        a.troops = Math.round(a.troops * 0.9);
        a.state = 'retreating';
      }
    }
  }
  for (const o of Object.values(state.officers)) {
    if (o.status === 'active' || o.status === 'spent') {
      o.stamina = Math.min(o.maxStamina, o.stamina + 12);
      o.status = 'active';
    }
  }
  state.unification = Math.round(Object.values(state.cities).filter(c => c.faction === state.playerFaction).length / Object.keys(state.cities).length * 100);
  const label = `${state.year}年 ${state.month}月　${state.phase === 'domestic' ? '視察情況面' : '行軍面'}開始。`;
  addLog(state, label, 'info'); events.push({ type: 'log', text: label, tone: 'info' });
  return events;
}

export function finishDomesticPhase(app: UiApp): GameEvent[] {
  const state = app.store.state!;
  if (hasEngine('finishDomesticPhase')) {
    try {
      const events = (E.finishDomesticPhase as AnyFn)(state) as GameEvent[];
      if (Array.isArray(events)) return events;
    } catch (err) { console.warn('[ui] finishDomesticPhase 尚未可用', err); }
  }
  state.domesticDone = true;
  state.phase = 'march';
  if (hasEngine('startMarchPhase')) { try { (E.startMarchPhase as AnyFn)(state); } catch { /* ignore */ } }
  const t = `本月內政部署結束，進入行軍面。請派出部隊。`;
  addLog(state, t, 'info');
  return [{ type: 'log', text: t }, { type: 'phaseChange', text: 'march' }];
}

export function finishMarchPhase(app: UiApp): GameEvent[] {
  const state = app.store.state!;
  if (hasEngine('finishMarchPhase')) {
    try {
      const events = (E.finishMarchPhase as AnyFn)(state) as GameEvent[];
      if (Array.isArray(events)) return events;
    } catch (err) { console.warn('[ui] finishMarchPhase 尚未可用', err); }
  }
  state.marchDone = true;
  const events = advanceMonth(app);
  app.store.save('auto');
  return events;
}

export interface UiArmyRequest {
  cityId: number;
  officerIds: number[];
  troops: number;
  gold: number;
  rice: number;
  path: { x: number; y: number }[];
  targetCity?: number;
}

export function dispatchArmy(app: UiApp, req: UiArmyRequest): { result: ActionResult; fallback: boolean } {
  const state = app.store.state;
  if (!state) return { result: fail('尚未開始遊戲。'), fallback: false };
  if (hasEngine('dispatchArmy')) {
    try {
      const r = (E.dispatchArmy as AnyFn)(state, req) as ActionResult;
      if (r && typeof r.ok === 'boolean') return { result: r, fallback: false };
    } catch (err) { console.warn('[ui] dispatchArmy 尚未可用', err); }
  }
  return { result: fallbackDispatchArmy(app, req), fallback: true };
}

function fallbackDispatchArmy(app: UiApp, req: UiArmyRequest): ActionResult {
  const state = app.store.state!;
  const city = state.cities[req.cityId];
  if (!city) return fail('出陣城池不存在。');
  const officers = req.officerIds.map(id => state.officers[id]).filter(Boolean);
  if (!officers.length) return fail('請選擇出陣武將。');
  if (req.cityId && (city.faction !== state.playerFaction)) return fail('只能從本國城池出陣。');
  if (req.gold > city.gold) return fail('軍資金超過城中持有金。');
  if (req.rice > city.rice) return fail('兵糧超過城中存米。');
  const activeArmies = (state.armies || []).filter(a => a.state === 'marching' || a.state === 'battle').length;
  const limit = 3;
  if (activeArmies >= limit) return fail(`本月出陣次數已達上限（${limit} 次）。`);
  if (!req.troops || req.troops <= 0) return fail('請分配兵力。');
  if (req.troops > city.troops) return fail('兵力超過城中可派之兵。');
  city.gold -= req.gold; city.rice -= req.rice; city.troops -= req.troops;
  city.officers = (city.officers || []).filter(id => !req.officerIds.includes(id));
  for (const o of officers) { o.city = null; o.troops = Math.max(100, Math.round(req.troops / officers.length)); }
  const cd = cityData(app, city.id);
  const start = { x: cd?.x ?? 0.5, y: cd?.y ?? 0.5 };
  const army = {
    id: 'army_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
    faction: state.playerFaction,
    officerIds: req.officerIds,
    troops: req.troops,
    gold: req.gold,
    rice: req.rice,
    x: req.path[0]?.x ?? start.x,
    y: req.path[0]?.y ?? start.y,
    fromCity: req.cityId,
    targetCity: req.targetCity ?? null,
    path: req.path.length ? req.path.map(p => ({ x: p.x, y: p.y })) : [{ x: start.x, y: start.y }],
    pathIndex: 0,
    movement: 10,
    state: 'marching' as const,
    supplyDays: Math.max(1, Math.round(req.rice / Math.max(1, Math.round(req.troops / 100 + officers.length)))),
  };
  state.armies.push(army);
  const t = `${officers.map(o => o.name).join('、')} 率 ${req.troops} 兵自 ${city.name} 出陣，軍資金 ${req.gold}、兵糧 ${req.rice}。`;
  addLog(state, t, 'battle');
  return { ok: true, message: t, events: [{ type: 'log', text: t, tone: 'battle' }] };
}

export type ArmyOrderKind = 'hold' | 'resume' | 'return' | 'move';
export interface ArmyOrderDest { cityId?: number | null; x?: number; y?: number; path?: { x: number; y: number }[] }

/** 對已出陣部隊下令：原地待命 / 繼續行軍 / 回城 / 變更目的地 */
export function armyOrder(app: UiApp, armyId: string, kind: ArmyOrderKind, dest?: ArmyOrderDest): { ok: boolean; message: string } {
  const state = app.store.state;
  if (!state) return { ok: false, message: '尚未開始遊戲。' };
  if (state.phase !== 'march') return { ok: false, message: '只有行軍月可以對部隊下令' };
  const fn = kind === 'hold' ? 'holdArmy' : kind === 'resume' ? 'resumeArmy' : kind === 'return' ? 'orderArmyReturn' : 'orderArmyMove';
  if (!hasEngine(fn)) return { ok: false, message: '引擎尚未支援此指令' };
  try {
    const r = (kind === 'move'
      ? (E.orderArmyMove as AnyFn)(state, armyId, dest ?? {})
      : (E[fn] as AnyFn)(state, armyId, dest?.cityId ?? undefined, dest?.path)) as { ok: boolean; message: string };
    
    return { ok: !!r.ok, message: r.message || '' };
  } catch (err) {
    console.warn('[ui] armyOrder failed', err);
    return { ok: false, message: '指令執行失敗' };
  }
}

/** 取得部隊（含出陣武將）供面板顯示 */
export function armyById(app: UiApp, armyId: string): any | null {
  const state = app.store.state;
  if (!state) return null;
  return (state.armies || []).find(a => a.id === armyId) || null;
}

export function availableArmies(app: UiApp): number {
  const state = app.store.state!;
  if (hasEngine('availableArmies')) {
    try { return (E.availableArmies as AnyFn)(state) as number; } catch { /* ignore */ }
  }
  const active = (state.armies || []).filter(a => a.state === 'marching' || a.state === 'battle').length;
  return Math.max(0, 3 - active);
}

export function unificationScore(app: UiApp): number {
  const state = app.store.state!;
  if (hasEngine('unificationScore')) {
    try { return (E.unificationScore as AnyFn)(state) as number; } catch { /* ignore */ }
  }
  let score = 0;
  for (const c of Object.values(state.cities)) if (c.faction === state.playerFaction) score += c.publicOrder * 0.4 + c.production * 0.6;
  return Math.round(score);
}

export function previewPath(app: UiApp, fromCity: number, to: { x: number; y: number }): { x: number; y: number }[] {
  const state = app.store.state!;
  if (hasEngine('previewPath')) {
    try {
      const p = (E.previewPath as AnyFn)(state, fromCity, to) as { x: number; y: number }[];
      if (Array.isArray(p)) return p;
    } catch { /* ignore */ }
  }
  const cd = cityData(app, fromCity);
  if (!cd) return [to];
  return [{ x: cd.x, y: cd.y }, { x: (cd.x + to.x) / 2, y: (cd.y + to.y) / 2 - 0.02 }, to];
}


// ---------- 引擎戰鬥／一騎討／結局 ----------
export interface EngineBattleApi {
  available: boolean;
  current(): BattleState | null;
  round(): GameEvent[];
  chooseFormation(side: 'attacker' | 'defender', formation: string): string | null;
  tactic(side: 'attacker' | 'defender', tactic: string): string[] | null;
  order(side: 'attacker' | 'defender', order: string): string[];
  auto(): BattleState | null;
  retreat(side: 'attacker' | 'defender'): string | null;
  settle(): GameEvent[];
  duelOffer(side?: 'attacker' | 'defender'): DuelState | null;
}
export function battleApi(app: UiApp): EngineBattleApi {
  const api: EngineBattleApi = {
    available: hasEngine('currentBattle') && hasEngine('battleRound'),
    current() {
      const st = app.store.state;
      if (!st) return null;
      try {
        const b = (E.currentBattle as AnyFn)(st) as BattleState | null;
        if (b) return b;
      } catch { /* ignore */ }
      return (app.nav.battle as BattleState) ?? null;
    },
    round() {
      const st = app.store.state;
      const b = api.current();
      if (!st || !b) return [];
      try { return (E.battleRound as AnyFn)(st, b) as GameEvent[]; } catch { return []; }
    },
    chooseFormation(side, formation) {
      const st = app.store.state; const b = api.current();
      if (!st || !b) return null;
      try { return (E.chooseFormation as AnyFn)(st, b, side, formation) as string; } catch { return null; }
    },
    tactic(side, tactic) {
      const st = app.store.state; const b = api.current();
      if (!st || !b) return null;
      try { return (E.battleTactic as AnyFn)(st, b, side, tactic) as string[]; } catch { return null; }
    },
    order(side, order) {
      const st = app.store.state; const b = api.current();
      if (!st || !b) return [];
      try { return (E.battleOrder as AnyFn)(st, b, side, order) as string[]; } catch { return []; }
    },
    auto() {
      const st = app.store.state; const b = api.current();
      if (!st || !b) return null;
      try { return (E.autoResolve as AnyFn)(st, b) as BattleState; } catch { return null; }
    },
    retreat(side) {
      const st = app.store.state; const b = api.current();
      if (!st || !b) return null;
      try { return (E.retreat as AnyFn)(st, b, side) as string; } catch { return null; }
    },
    settle() {
      const st = app.store.state; const b = api.current();
      if (!st || !b) return [];
      try { return (E.settleBattle as AnyFn)(st, b) as GameEvent[]; } catch { return []; }
    },
    duelOffer(side = 'attacker') {
      const st = app.store.state;
      if (!st) return null;
      try { return (E.offerDuel as AnyFn)(st, side) as DuelState | null; } catch { return null; }
    },
  };
  return api;
}

export interface EngineDuelApi {
  available: boolean;
  current(): DuelState | null;
  choose(level: 0 | 1 | 2): { log: string[]; finished: boolean } | null;
  auto(): DuelState | null;
  settle(): GameEvent[];
}
export function duelApi(app: UiApp): EngineDuelApi {
  const api: EngineDuelApi = {
    available: hasEngine('currentDuel') && hasEngine('duelChoose'),
    current() {
      const st = app.store.state;
      if (!st) return null;
      try { return (E.currentDuel as AnyFn)(st) as DuelState | null; } catch { return null; }
    },
    choose(level) {
      const st = app.store.state;
      if (!st) return null;
      try { return (E.duelChoose as AnyFn)(st, level) as { log: string[]; finished: boolean }; } catch { return null; }
    },
    auto() {
      const st = app.store.state;
      if (!st) return null;
      try { return (E.duelAuto as AnyFn)(st) as DuelState | null; } catch { return null; }
    },
    settle() {
      const st = app.store.state;
      if (!st) return [];
      try { return (E.settleDuel as AnyFn)(st) as GameEvent[]; } catch { return []; }
    },
  };
  return api;
}

export function gameOverInfo(app: UiApp): { over: boolean; kind?: 'victory' | 'defeat'; tier?: 1 | 2 | 3 } {
  const st = app.store.state;
  if (!st) return { over: false };
  if (hasEngine('gameOver')) {
    try {
      const r = (E.gameOver as AnyFn)(st) as { over: boolean; kind?: 'victory' | 'defeat'; tier?: 1 | 2 | 3 };
      if (r && typeof r.over === 'boolean') return r;
    } catch { /* ignore */ }
  }
  const flags = st.flags as any;
  if (flags.gameOver === 'victory') return { over: true, kind: 'victory', tier: flags.endingTier ?? 2 };
  if (flags.gameOver === 'defeat') return { over: true, kind: 'defeat' };
  const own = Object.values(st.cities).filter(c => c.faction === st.playerFaction).length;
  if (own === 0) return { over: true, kind: 'defeat' };
  if (own >= Object.keys(st.cities).length) return { over: true, kind: 'victory', tier: 3 };
  return { over: false };
}

export function weaponOptions(): { value: string; label: string; desc: string; cost: number }[] {
  try {
    const raw = E.WEAPONS as Record<string, { name?: string; price?: number; attack?: number; defense?: number }> | undefined;
    if (raw && typeof raw === 'object') {
      const list = Object.values(raw).map(w => ({
        value: w.name || '',
        label: w.name || '',
        desc: `攻擊 +${w.attack ?? 0} · 防禦 +${w.defense ?? 0} · 價格 ${w.price ?? 0} 金`,
        cost: w.price ?? 0,
      }));
      if (list.length) return list;
    }
  } catch { /* ignore */ }
  return WEAPONS.map(w => ({ value: w.name, label: w.name, desc: `${w.kind} · 價格 ${w.price} 金 · 強度 ${w.power}`, cost: w.price }));
}

export function monthCategoryOf(app: UiApp): 'domestic' | 'diplomacy' | 'military' | null {
  const st = app.store.state;
  if (!st) return null;
  if (hasEngine('monthCategory')) {
    try { return (E.monthCategory as AnyFn)(st) as 'domestic' | 'diplomacy' | 'military' | null; } catch { /* ignore */ }
  }
  return ((st.flags as any).monthCategory as any) ?? null;
}

export function debtOf(state: GameState): number {
  const flags = state.flags as any;
  if (typeof flags.debt === 'number') return flags.debt;
  const loan = flags.loan as { amount?: number } | undefined;
  return loan?.amount ?? 0;
}

/** 處理引擎事件：toast / 戰鬥 / 一騎討 / 結局 */
export function handleGameEvents(app: UiApp, events: GameEvent[] | undefined | null): { navigated: boolean } {
  if (!events || !events.length) return { navigated: false };
  const st = app.store.state;
  for (const ev of events) {
    if (!ev) continue;
    if (ev.type === 'toast' && ev.text) app.store.toast(ev.text, ev.tone as any, 3200);
    if (ev.type === 'log' && ev.text && st && !st.log.some(l => l.text === ev.text)) {
      st.log.push({ id: (st.log[st.log.length - 1]?.id || 0) + 1, year: st.year, month: st.month, text: ev.text, tone: ev.tone || 'info' });
    }
    if (ev.type === 'battle') {
      const b = battleApi(app).current();
      if (b) { app.nav.battle = b; app.nav.returnTo = 'main'; app.go('battle', { returnTo: 'main', battle: b }); return { navigated: true }; }
    }
    if (ev.type === 'duel') {
      const d = duelApi(app).current();
      if (d) { app.nav.duel = d; app.nav.returnTo = 'battle'; app.go('duel', { returnTo: 'battle', duel: d }); return { navigated: true }; }
    }
    if (ev.type === 'victory' || ev.type === 'gameOver') {
      const info = gameOverInfo(app);
      if (info.over) { app.go('ending', { ending: info.kind, score: unificationScore(app), returnTo: 'title' }); return { navigated: true }; }
    }
  }
  return { navigated: false };
}

export function mockBattle(app: UiApp, opts: { terrain?: BattleState['terrain']; attackerCity?: number; defenderCity?: number; siege?: boolean } = {}): BattleState {
  const state = app.store.state!;
  const player = state.playerFaction;
  const ownCities = Object.values(state.cities).filter(c => c.faction === player);
  const attackerCity = state.cities[opts.attackerCity ?? ownCities[0]?.id ?? 1];
  const defenderCity = state.cities[opts.defenderCity ?? Object.values(state.cities).find(c => c.faction && c.faction !== player)?.id ?? 2];
  const ownOfficers = Object.values(state.officers).filter(o => o.faction === player);
  const enemyOfficers = Object.values(state.officers).filter(o => o.faction && o.faction !== player);
  const atkOfficers = ownOfficers.slice(0, 5);
  const defOfficers = enemyOfficers.slice(0, 5);
  const attackerName = attackerCity?.faction || player;
  const defenderName = defenderCity?.faction || '敵軍';
  const atkTroops = atkOfficers.reduce((s, o) => s + o.troops, 0) || 8000;
  const defTroops = defenderCity?.troops || defOfficers.reduce((s, o) => s + o.troops, 0) || 6000;
  return {
    id: 'mock_battle_1',
    attacker: { faction: attackerName, officers: atkOfficers.map(o => o.id), troops: atkTroops, morale: attackerCity?.morale ?? 70, formation: 'fishscale', isAttacker: true, cityId: attackerCity?.id, units: (E.buildUnits as AnyFn)(state, atkOfficers.map(o => o.id), atkTroops, 100) as any },
    defender: { faction: defenderName, officers: defOfficers.map(o => o.id), troops: defTroops, morale: defenderCity?.morale ?? 68, formation: 'square', isAttacker: false, cityId: defenderCity?.id, units: (E.buildUnits as AnyFn)(state, defOfficers.map(o => o.id), defTroops, 0) as any },
    round: 1,
    maxRounds: 8,
    terrain: opts.terrain || (opts.siege ? 'city' : 'plain'),
    log: [
      `${attackerName}軍 與 ${defenderName}軍 在 ${defenderCity?.name || '中原'} 相遇。`,
      '我軍士氣高昂，敵軍嚴陣以待。',
      '請下達戰鬥指令。',
    ],
    finished: false,
    duelOffered: false,
    cityId: defenderCity?.id,
    phase: opts.terrain === 'city' || opts.siege ? 'approach' : 'field',
    wallHp: opts.siege || opts.terrain === 'city' ? Math.max(45, Math.round((defenderCity?.defense ?? 30) * 2.2)) : 0,
    wallMax: opts.siege || opts.terrain === 'city' ? Math.max(45, Math.round((defenderCity?.defense ?? 30) * 2.2)) : 1,
    distance: opts.siege || opts.terrain === 'city' ? 100 : 0,
    nearWater: !!(defenderCity as any)?.nearWater,
  };
}

export function mockDuel(app: UiApp): DuelState {
  const state = app.store.state!;
  const own = Object.values(state.officers).filter(o => o.faction === state.playerFaction && o.status === 'active');
  const enemy = Object.values(state.officers).filter(o => o.faction && o.faction !== state.playerFaction && o.status === 'active');
  const a = own.sort((x, y) => y.stats.might - x.stats.might)[0] || Object.values(state.officers)[0];
  const b = enemy.sort((x, y) => y.stats.might - x.stats.might)[0] || Object.values(state.officers)[1] || a;
  return {
    attackerOfficer: a?.id ?? 1,
    defenderOfficer: b?.id ?? 2,
    attackerHp: a?.stamina ?? 90,
    defenderHp: b?.stamina ?? 90,
    round: 1,
    log: [`${b?.name || '敵將'} 大喝：「一騎討ちの申し入れ、お受けいたす！」`],
    finished: false,
    manual: true,
  };
}