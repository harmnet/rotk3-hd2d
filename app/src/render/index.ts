// ===== 渲染器入口 =====
// 對外只暴露 createWorldRenderer / createBattleView / createDuelView 與相關類型。

import type { Store } from '../store';
import { createWorldRenderer } from './world';

export type { WorldRenderer, BattleView, DuelView } from './types';
export { createBattleView } from './battleview';
export { createDuelView } from './duelview';
export { createWorldRenderer } from './world';

export default createWorldRenderer;
