import type { CommandId, Formation, FormationId } from '../types';

export interface CommandDef {
  id: CommandId;
  category: 'domestic' | 'diplomacy' | 'military';
  name: string;
  description: string;
  target: 'none' | 'city' | 'officer' | 'enemyCity' | 'enemyOfficer' | 'amount';
  cost?: { gold?: number; rice?: number };
  requires?: string[];
}

export const COMMANDS: CommandDef[] = [
  { id: 'develop', category: 'domestic', name: '開發', description: '投入預算興修水利、開墾農田，提升產業值（上限999）。', target: 'amount' },
  { id: 'transfer', category: 'domestic', name: '調動', description: '在本勢力城池間調動武將、兵力與物資。', target: 'city', cost: { gold: 100 } },
  { id: 'intel', category: 'domestic', name: '情報', description: '調查本城或鄰近敵城的詳細情報。', target: 'enemyCity', cost: { gold: 50 } },
  { id: 'welfare', category: 'domestic', name: '福利', description: '投入預算賑濟百姓，提升統治度與武將忠誠。', target: 'amount' },
  { id: 'appoint', category: 'domestic', name: '任命', description: '任命本城太守。', target: 'officer' },
  { id: 'tax', category: 'domestic', name: '稅率', description: '調整稅率（20%~60%），稅高則民怨累積。', target: 'amount' },
  { id: 'educate', category: 'domestic', name: '教育', description: '培養武將，提升文官級/武官級與能力。', target: 'officer', cost: { gold: 300 } },
  { id: 'transport', category: 'domestic', name: '運輸', description: '向本勢力其他城池運送金與米。', target: 'city', cost: { gold: 50 } },
  { id: 'alliance', category: 'diplomacy', name: '同盟', description: '派遣使者締結同盟。', target: 'city', cost: { gold: 500 } },
  { id: 'scheme', category: 'diplomacy', name: '計策', description: '離間、暗殺、火計，削弱敵國。', target: 'enemyCity', cost: { gold: 400 } },
  { id: 'diplomacyIntel', category: 'diplomacy', name: '情報', description: '調查各國外交關係與國力。', target: 'none', cost: { gold: 100 } },
  { id: 'borrow', category: 'diplomacy', name: '借款', description: '向他國借貸錢糧，日後需償還。', target: 'amount' },
  { id: 'repay', category: 'diplomacy', name: '還款', description: '償還借款，維持信用。', target: 'amount' },
  { id: 'recruit', category: 'military', name: '徵兵', description: '招募新兵：每 100 兵需 300 金（3 金/兵），並消耗人口。', target: 'amount' },
  { id: 'weapons', category: 'military', name: '武器', description: '以預算購置兵器（約 10 金/件），提升部隊戰力。', target: 'amount' },
  { id: 'militaryIntel', category: 'military', name: '情報', description: '偵察敵城兵馬與防禦。', target: 'enemyCity', cost: { gold: 50 } },
  { id: 'talent', category: 'military', name: '人材', description: '探索在野武將（本城或他城，他城較難），或拉攏敵將。', target: 'none', cost: { gold: 200 } },
  { id: 'defend', category: 'military', name: '防衛', description: '投入預算加固城防，提升防禦率。', target: 'amount' },
  { id: 'train', category: 'military', name: '訓練', description: '操練兵馬：費用＝士兵數×0.1 金，士氣提升。', target: 'none' },
];

export const FORMATIONS: Record<FormationId, Formation> = {
  fishscale: { id: 'fishscale', name: '魚鱗', desc: '前端尖銳、突擊力強，適合騎兵突破。', attackMod: 0.18, defenseMod: -0.05, vsCavalry: 0.1 },
  crane: { id: 'crane', name: '鶴翼', desc: '兩翼張開，擅長包夾敵軍。', attackMod: 0.12, defenseMod: 0.02, vsCavalry: 0.02 },
  square: { id: 'square', name: '方圓', desc: '穩如磐石，防禦力最高。', attackMod: -0.08, defenseMod: 0.2, vsCavalry: -0.05 },
  crescent: { id: 'crescent', name: '偃月', desc: '中軍突出，左右呼應。', attackMod: 0.15, defenseMod: 0.04, vsCavalry: 0.06 },
  longsnake: { id: 'longsnake', name: '長蛇', desc: '縱隊推進，機動靈活。', attackMod: 0.08, defenseMod: -0.02, vsCavalry: 0.12 },
};

export const TACTICS: Record<string, { name: string; desc: string; cost: number }> = {
  fire: { name: '火計', desc: '焚燒敵陣，敵人士氣大降。', cost: 0 },
  rockslide: { name: '落石', desc: '山道設伏，敵兵大損。', cost: 0 },
  stonewall: { name: '止石', desc: '壘石據守，敵軍無法前進。', cost: 0 },
  provoke: { name: '挑発', desc: '誘敵出戰，敵軍二日不得行動。', cost: 0 },
  persuade: { name: '説得', desc: '勸降敵將，敵將可能倒戈。', cost: 0 },
  chain: { name: '連環', desc: '鐵鎖連舟，敵軍無法行動。', cost: 0 },
  siege: { name: '攻城', desc: '全軍攻打城門，城防大降。', cost: 0 },
};

export const WEAPONS: Record<string, { name: string; attack: number; defense: number; price: number }> = {
  '簡鎧': { name: '簡鎧', attack: 0, defense: 5, price: 0 },
  '鎧': { name: '鎧', attack: 3, defense: 18, price: 1000 },
  '拐突槍': { name: '拐突槍', attack: 20, defense: 2, price: 2000 },
  '肩尖刀': { name: '肩尖刀', attack: 34, defense: 4, price: 3000 },
};

import type { AiConfig } from '../types';
export const AI_PRESETS: Record<number, AiConfig> = {
  1: { aggression: 0.45, economy: 0.85, combat: 0.92, schemeResist: 0.85, startGold: 0.9 },
  2: { aggression: 0.7, economy: 1.0, combat: 1.0, schemeResist: 1.0, startGold: 1.0 },
  3: { aggression: 0.95, economy: 1.18, combat: 1.1, schemeResist: 1.25, startGold: 1.12 },
};
export const DIFFICULTY = AI_PRESETS;
export function aiConfigOf(state: { flags: Record<string, unknown>; difficulty: number }): AiConfig {
  const custom = (state.flags as any).aiConfig as AiConfig | undefined;
  return custom ?? AI_PRESETS[state.difficulty] ?? AI_PRESETS[2];
}
export const CUSTOM_DIFFICULTY_DEFAULT: AiConfig = { aggression: 0.7, economy: 1.0, combat: 1.0, schemeResist: 1.0, startGold: 1.0 };

export const MONTH_NAMES = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];

export function cityTier(id: number): 1 | 2 | 3 {
  const t1 = [14, 23, 24, 37, 8, 26, 6, 4, 5, 3];
  const t2 = [16, 17, 18, 19, 25, 27, 31, 32, 2, 7, 9, 10, 13, 15, 21, 22, 35, 36];
  if (t1.includes(id)) return 1;
  if (t2.includes(id)) return 2;
  return 3;
}