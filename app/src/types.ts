// ===== 三國志列傳 HD-2D —— 核心类型定义 =====
export type ScenarioKey = '1' | '2' | '3';
export type Difficulty = 1 | 2 | 3;

export interface OfficerStats {
  stamina: number;   // 体力
  might: number;     // 武力
  intellect: number; // 知力
  virtue: number;    // 徳
}

export type OfficerScenarioKind = 'lord' | 'subordinate' | 'wild' | 'unknown' | 'absent';

export interface OfficerScenarioInfo {
  kind: OfficerScenarioKind;
  faction: string | null;
  city: number | null;
  raw?: string;
}

export interface OfficerData {
  id: number;
  name: string;
  kana?: string;
  stats: OfficerStats;
  loyalty: number | null;
  scenarios: Record<ScenarioKey, OfficerScenarioInfo>;
  manual?: { civilRank?: number; militaryRank?: number; stamina?: number; might?: number; intellect?: number; virtue?: number };
}

export interface CityData {
  id: number;
  name: string;
  region: string;
  x: number; // 0..1000 (地图归一化)
  y: number;
  neighbors: number[];
}

export interface VillageData { x: number; y: number; }

export interface FactionData {
  name: string;
  color: string;   // 旗帜/UI 主色
  accent?: string; // 辅色
}

export interface ScenarioRuntimeOfficer {
  officerId: number;
  faction: string | null;
  city: number | null;
  kind: OfficerScenarioKind;
}

export interface ScenarioData {
  id: number;
  year: number;
  title: string;
  subtitle: string;
  lords: string[];
  /** cityId -> faction name */
  owners: Record<number, string>;
  /** officerId -> runtime placement */
  officers: ScenarioRuntimeOfficer[];
  /** designed city starting stats */
  cityStats: Record<number, CityStats>;
}

export interface CityStats {
  gold: number;        // 金
  rice: number;        // 米
  population: number;  // 民
  production: number;  // 產值
  publicOrder: number; // 統治度 (0-100)
  taxRate: number;     // 税率 (0-100)
  defense: number;     // 防禦率 (0-100)
  troops: number;      // 兵力
  weapons: number;     // 武器数
  morale: number;      // 士气 (0-100)
}

// ===== 自訂武將 / 電腦難度 =====
export interface PortraitAppearance {
  age: number;        // 0 年輕 ~ 2 年老
  face: number;       // 0 剛毅 1 儒雅 2 陰鷙 3 豪邁 4 清秀
  beard: number;      // 0 無 1 短鬚 2 長鬚 3 虯髯 4 山羊鬚
  hat: number;        // 0 進賢冠 1 頭盔 2 綸巾 3 冕冠 4 道冠 5 巾幘
  armor: number;      // 0 布袍 1 皮甲 2 重鎧 3 華服
  robeHue: number;    // 0..11 色相索引
  scar: number;       // 0 無 1 刀疤 2 眼罩
  female?: boolean;
}

export interface CustomOfficerDef {
  key: string;
  name: string;
  stats: OfficerStats;
  appearance: PortraitAppearance;
  desc?: string;
  /** 選用的武將立繪路徑（assets/hd2d/...）；未設定時使用程序化剪影 */
  portraitPath?: string;
}

export interface AiConfig {
  aggression: number;   // 0..1 AI 出陣意願
  economy: number;      // 0.6..1.8 AI 經濟倍率
  combat: number;       // 0.8..1.3 AI 戰力倍率
  schemeResist: number; // 0.5..2.0 對玩家計略抗性
  startGold: number;    // 0.5..2.0 AI 初始金米倍率
}

export interface GameData {
  cities: CityData[];
  villages: VillageData[];
  factions: FactionData[];
  officers: OfficerData[];
  scenarios: ScenarioData[];
  map: { villages: VillageData[]; fortresses?: { x: number; y: number; name?: string }[] };
}

// ===== 运行时状态 =====
export type OfficerStatus = 'active' | 'spent' | 'dead' | 'captured' | 'wounded';

export interface OfficerState {
  id: number;
  name: string;
  faction: string | null;
  city: number | null;
  stats: OfficerStats;
  loyalty: number;
  level: number;
  civilRank: number;
  militaryRank: number;
  troops: number;      // 直属兵力（行军时）
  morale: number;
  weapon: string;
  stamina: number;
  maxStamina: number;
  status: OfficerStatus;
  skills: string[];
  appearance?: PortraitAppearance;
  portraitPath?: string;
}

export type Phase = 'domestic' | 'march';

export interface CityState extends CityStats {
  id: number;
  name: string;
  region: string;
  x: number;
  y: number;
  faction: string | null;
  governor: number | null;
  officers: number[];
}

export interface FactionState {
  name: string;
  rulerId: number | null;  // officer id
  color: string;
  accent: string;
  isPlayer: boolean;
  isAlive: boolean;
  alliances: string[];
  atWar: string[];
  reputation: number;      // 人德/声望
}

export interface ArmyPathPoint { x: number; y: number; }

export interface ArmyState {
  id: string;
  faction: string;
  officerIds: number[];
  troops: number;
  gold: number;
  rice: number;
  x: number;             // 地图坐标 0..1000
  y: number;
  fromCity: number;
  targetCity: number | null;
  path: ArmyPathPoint[];
  pathIndex: number;
  movement: number;      // 本月剩余移动力
  state: 'idle' | 'hold' | 'marching' | 'battle' | 'siege' | 'retreating' | 'destroyed';
  supplyDays: number;
}

export interface LogEntry { id: number; year: number; month: number; text: string; tone?: 'info'|'good'|'bad'|'battle'|'diplomacy'; }

export interface GameState {
  scenarioId: number;
  startYear: number;
  year: number;
  month: number;        // 1..12
  turn: number;
  phase: Phase;
  playerFaction: string;
  difficulty: Difficulty;
  factions: Record<string, FactionState>;
  cities: Record<number, CityState>;
  officers: Record<number, OfficerState>;
  armies: ArmyState[];
  log: LogEntry[];
  selectedCity: number | null;
  /** 每月已下达命令的武将 */
  spentOfficers: number[];
  /** 本月是否已完成内政部署（进入行军阶段） */
  domesticDone: boolean;
  marchDone: boolean;
  unification: number;
  flags: Record<string, unknown>;
  rngSeed: number;
}

// ===== 命令/事件 =====
export type DomesticCategory = 'domestic' | 'diplomacy' | 'military';

export type CommandId =
  | 'develop' | 'transfer' | 'intel' | 'welfare' | 'appoint' | 'tax' | 'educate' | 'transport'
  | 'alliance' | 'scheme' | 'diplomacyIntel' | 'borrow' | 'repay'
  | 'recruit' | 'weapons' | 'militaryIntel' | 'talent' | 'defend' | 'train';

export interface CommandSpec {
  id: CommandId;
  category: DomesticCategory;
  name: string;
  description: string;
  /** 需要选择的目标类型 */
  target: 'none' | 'city' | 'officer' | 'enemyCity' | 'enemyOfficer' | 'amount';
  cost?: { gold?: number; rice?: number };
}

export interface ActionResult {
  ok: boolean;
  message: string;
  events?: GameEvent[];
  sound?: string;
  /** 人材等命令找到的武將（供結果視窗顯示頭像與資訊） */
  officerId?: number;
}

export interface GameEvent {
  type: 'log' | 'toast' | 'battle' | 'duel' | 'cityCapture' | 'officerJoin' | 'officerDeath' | 'gameOver' | 'victory' | 'monthChange' | 'phaseChange';
  text?: string;
  tone?: LogEntry['tone'];
  data?: Record<string, unknown>;
}

// ===== 战斗 =====
export type FormationId = 'fishscale' | 'crane' | 'square' | 'crescent' | 'longsnake';
export interface Formation { id: FormationId; name: string; desc: string; attackMod: number; defenseMod: number; vsCavalry: number; }
export type TacticId = 'fire' | 'rockslide' | 'stonewall' | 'provoke' | 'persuade' | 'chain' | 'siege';
export interface BattleSide {
  faction: string;
  officers: number[];
  officerIds?: number[];
  troops: number;
  morale: number;
  formation: FormationId;
  isAttacker: boolean;
  cityId?: number;
  units?: BattleUnit[];
}
export type BattleUnitType = 'spear' | 'cavalry' | 'archer' | 'shield';

export interface BattleUnit {
  id: number;
  type: BattleUnitType;
  troops: number;
  officerId: number;
  pos: number;      // 0 = 城牆／守方陣地，100 = 攻方出發位置
}

export type BattlePhase = 'approach' | 'wall' | 'field';

export interface BattleState {
  id: string;
  attacker: BattleSide;
  defender: BattleSide;
  round: number;
  maxRounds: number;
  terrain: 'plain' | 'mountain' | 'river' | 'forest' | 'city';
  log: string[];
  finished: boolean;
  winner?: string;
  duelOffered?: boolean;
  cityId?: number;
  phase?: BattlePhase;
  wallHp?: number;
  wallMax?: number;
  distance?: number;
  nearWater?: boolean;
}
export interface DuelState {
  attackerOfficer: number;
  defenderOfficer: number;
  attackerHp: number;
  defenderHp: number;
  round: number;
  log: string[];
  finished: boolean;
  winner?: number;
  manual: boolean;
}