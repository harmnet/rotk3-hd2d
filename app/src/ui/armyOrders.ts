// ===== 部隊指令面板：點擊地圖上的行軍部隊後顯示，可待命／續行／回城／改目的地 =====
import type { UiApp } from './core';
import { esc, fmt, portraitHtml, monthLabel } from './core';
import { armyOrder, armyById } from './engineBridge';
import { planRoute } from './route';
import type { OfficerState } from '../types';

let pickArmyId: string | null = null;

export function armyPickTarget(): string | null { return pickArmyId; }

export function cancelArmyPick(): void { pickArmyId = null; }

const STATE_LABEL: Record<string, string> = {
  marching: '行軍中', idle: '待命', hold: '原地駐紮', battle: '交戰中', siege: '攻城', retreating: '撤退', destroyed: '潰散',
};

export function openArmyOrderPanel(app: UiApp, armyId: string): void {
  const state = app.store.state;
  if (!state) return;
  const army = armyById(app, armyId);
  if (!army) { app.store.toast('部隊已不存在', 'bad'); return; }
  const isPlayer = army.faction === state.playerFaction;
  const officers = army.officerIds.map((id: number) => state.officers[id]).filter((o: OfficerState | undefined): o is OfficerState => !!o);
  const lead = officers[0];
  const targetName = army.targetCity != null && state.cities[army.targetCity] ? state.cities[army.targetCity].name : '自由行軍';
  const fromName = state.cities[army.fromCity]?.name || '—';
  const canOrder = isPlayer && state.phase === 'march' && army.state !== 'battle';

  app.modal.open({
    title: '部 隊',
    subtitle: `${esc(army.faction)}軍 · ${lead ? esc(lead.name) : '無主將'}隊`,
    width: 600,
    body: `
      <div class="ap-order">
        <div class="apo-head">
          ${lead ? portraitHtml(app, lead.name, 72) : ''}
          <div class="apo-head-txt">
            <b class="serif">${officers.map(o => o.name).join('、') || '部隊'}</b>
            <span>狀態：${STATE_LABEL[army.state] || army.state}${army.state === 'hold' ? '（本月不會移動）' : ''}</span>
            <span>${state.year}年 ${monthLabel(state.month)} · 自 ${esc(fromName)} 出陣</span>
          </div>
        </div>
        <div class="apo-grid">
          <div><span>兵力</span><b>${fmt(army.troops)}</b></div>
          <div><span>軍資金</span><b>${fmt(army.gold)}</b></div>
          <div><span>兵糧</span><b>${fmt(army.rice)}</b></div>
          <div><span>目標</span><b>${esc(targetName)}</b></div>
          <div><span>目前座標</span><b>${Math.round(army.x)}, ${Math.round(army.y)}</b></div>
          <div><span>本月移動力</span><b>${Math.round(army.movement)}</b></div>
        </div>
        ${officers.length > 1 ? `<div class="apo-roster">${officers.slice(1).map(o => '<span class="apo-chip">' + esc(o.name) + ' Lv' + o.level + '</span>').join('')}</div>` : ''}
        ${canOrder ? '' : '<p class="apo-warn">' + (!isPlayer ? '只能對己方部隊下令。' : army.state === 'battle' ? '交戰中的部隊無法下令。' : '只有行軍月可以對己方部隊下令。') + '</p>'}
      </div>`,
    actions: canOrder ? [
      { label: '關閉', cls: 'ghost' },
      { label: '原地待命', onClick: () => applyOrder(app, armyId, 'hold') },
      { label: '繼續行軍', onClick: () => applyOrder(app, armyId, 'resume') },
      { label: '返回城池', onClick: () => applyOrder(app, armyId, 'return') },
      { label: '更改目的地', primary: true, onClick: () => { app.modal.closeAll(); startPick(app, armyId); } },
    ] : [{ label: '關閉', primary: true }],
  });
}

function applyOrder(app: UiApp, armyId: string, kind: 'hold' | 'resume' | 'return'): void {
  const st = app.store.state;
  const army = armyById(app, armyId);
  let dest: { cityId?: number; path?: { x: number; y: number }[] } | undefined;
  if (kind === 'return' && st && army) {
    const from = st.cities[army.fromCity];
    if (from && from.faction === st.playerFaction) {
      dest = { cityId: from.id, path: planRoute(app.renderer as any, st, { x: army.x, y: army.y }, { x: from.x, y: from.y }, { toCityId: from.id, fromCityId: army.fromCity }) };
    }
  }
  const r = armyOrder(app, armyId, kind, dest);
  app.modal.closeAll();
  app.store.toast(r.message || (r.ok ? '指令已下達' : '指令失敗'), r.ok ? 'good' : 'bad', 3000);
  if (r.ok) {
    app.store.save('auto');
    app.refresh();
  }
}

function startPick(app: UiApp, armyId: string): void {
  pickArmyId = armyId;
  app.store.toast('請在地圖上點擊目標城池（Esc 取消）', 'info', 4200);
}

/** 由 HUD 在點擊城池時呼叫；若有待選部隊則改為下達目的地。 */
export function handleArmyPick(app: UiApp, cityId: number): boolean {
  if (!pickArmyId) return false;
  const armyId = pickArmyId;
  pickArmyId = null;
  const st = app.store.state!;
  const army = armyById(app, armyId);
  const city = st.cities[cityId];
  const path = army && city ? planRoute(app.renderer as any, st, { x: army.x, y: army.y }, { x: city.x, y: city.y }, { toCityId: cityId, fromCityId: army.fromCity }) : undefined;
  const r = armyOrder(app, armyId, 'move', { cityId, path });
  app.store.toast(r.message || (r.ok ? '已下令' : '指令失敗'), r.ok ? 'good' : 'bad', 3200);
  if (r.ok) {
    app.store.save('auto');
    app.refresh();
  }
  return true;
}
