// ===== 戰鬥界面（部隊戰／攻城戰）：陣形、計略、一騎討、自動戰鬥、戰果 =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, fmtWan, portraitHtml, flagHtml, factionColor, clamp, monthLabel, confirmDialog } from './core';
import { getState, officerData, WEAPONS } from './state';
import { mockDuel } from './engineBridge';
import type { BattleState, FormationId, TacticsId } from '../types';
import { createBattleView } from '../render';
import type { BattleView } from '../render';
import { battleApi, handleGameEvents, gameOverInfo } from './engineBridge';

const FORMATIONS: { id: FormationId; name: string; desc: string; atk: number; def: number }[] = [
  { id: 'fishscale', name: '魚鱗', desc: '前銳後張，騎兵突擊破敵之陣。攻 +15% / 守 -5%', atk: .15, def: -.05 },
  { id: 'crane', name: '鶴翼', desc: '左右展開，適合包圍與退卻。攻 -5% / 守 +10%', atk: -.05, def: .1 },
  { id: 'square', name: '方圓', desc: '最安定之陣，完全護衛本陣。攻 -10% / 守 +20%', atk: -.1, def: .2 },
  { id: 'crescent', name: '偃月', desc: '橫向展開，克制敵軍正面突擊。攻 +5% / 守 +10%', atk: .05, def: .1 },
  { id: 'longsnake', name: '長蛇', desc: '縱深配置，兩翼薄弱但機動靈活。攻 +8% / 守 -8%', atk: .08, def: -.08 },
];

const TACTICS: { id: string; name: string; desc: string; terrains: string[] }[] = [
  { id: 'fire', name: '火計', desc: '焚燒敵陣，降低敵兵力與士氣。', terrains: ['mountain', 'forest', 'river'] },
  { id: 'rockslide', name: '落石', desc: '自山崖落石，敵體力大減。', terrains: ['mountain'] },
  { id: 'stonewall', name: '止石', desc: '封鎖敵軍移動，使其無法行動。', terrains: ['mountain', 'forest'] },
  { id: 'provoke', name: '挑發', desc: '激怒敵將，使其命令不可。', terrains: ['plain', 'mountain', 'river', 'forest', 'city'] },
  { id: 'persuade', name: '説得', desc: '遊説敵將倒戈，忠誠越低越易成功。', terrains: ['plain', 'mountain', 'river', 'forest', 'city'] },
  { id: 'chain', name: '連環', desc: '以鐵鎖連舟，封鎖敵軍行動。', terrains: ['river'] },
  { id: 'siege', name: '攻城', desc: '攻打城牆，降低敵城防禦率。', terrains: ['city'] },
];

export function createBattleScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen battle-screen';
  let battle: BattleState | null = null;
  let initialAtk = 1;
  let initialDef = 1;
  let logs: { text: string; tone?: string }[] = [];
  let autoTimer: number | null = null;
  let active = false;
  let finished = false;
  let engineMode = false;
  let battleView: BattleView | null = null;
  let viewCanvas: HTMLCanvasElement | null = null;

  function getBattle(): BattleState | null {
    return battle || (app.nav.battle as BattleState) || null;
  }

  function commander(side: 'attacker' | 'defender'): { name: string; officer: any; faction: string; color: string } {
    const s = getState(app);
    const b = getBattle();
    if (!s || !b) return { name: '—', officer: null, faction: '', color: '#d8b36a' };
    const sideData = b[side];
    const id = sideData.officers[0];
    const o = id != null ? s.officers[id] : null;
    return { name: o?.name || '主將', officer: o, faction: sideData.faction, color: factionColor(app, sideData.faction) };
  }

  function setup(): void {
    const s = getState(app);
    if (!s) return;
    const api = battleApi(app);
    const live = api.current();
    engineMode = !!live;
    battle = (live || app.nav.battle || null) as BattleState | null;
    if (!battle) return;
    initialAtk = Math.max(1, battle.attacker.troops);
    initialDef = Math.max(1, battle.defender.troops);
    logs = (battle.log || []).map(t => ({ text: t, tone: 'info' }));
    finished = !!battle.finished;
    render();
  }

  function render(): void {
    const s = getState(app);
    const b = getBattle();
    if (!s || !b) { el.innerHTML = '<div class="battle-empty serif">戰鬥資料不存在。</div>'; return; }
    const atkC = commander('attacker');
    const defC = commander('defender');
    const terrainLabel = ({ plain: '平地', mountain: '山地', river: '河川', forest: '森林', city: '城池' } as any)[b.terrain] || '平地';
    const siege = b.terrain === 'city';
    const phase: string = (b as any).phase ?? 'field';
    const defCity = b.cityId != null ? s.cities[b.cityId] : null;
    el.innerHTML = `
      <div class="battle-bg ${siege ? 'siege' : 'field'}"></div>
      <div class="battle-shade"></div>
      <div class="battle-sky"><div class="bs-moon"></div><div class="bs-cloud c1"></div><div class="bs-cloud c2"></div></div>
      <div class="battle-scenery">
        <div class="bs-mountain m1"></div><div class="bs-mountain m2"></div><div class="bs-mountain m3"></div>
        <div class="bs-ground"></div>
        ${siege ? '<div class="bs-castle"><div class="castle-wall"></div><div class="castle-gate"></div><div class="castle-tower l"></div><div class="castle-tower r"></div><div class="castle-flag"></div></div>' : '<div class="bs-trees"><i></i><i></i><i></i><i></i></div>'}
      </div>

      <header class="battle-top">
        <div class="bt-mode"><span class="serif">${siege ? '攻城戰' : '野 戰'}</span><em>${terrainLabel} · ${esc(defCity?.name || '')}</em></div>
        <div class="bt-turn"><span>第</span><b class="serif">${b.round}</b><span>/ ${b.maxRounds}</span><i></i><em>日數 ${b.round}</em></div>
        <div class="bt-weather">天候 · 晴 <span>風向 · 東</span></div>
      </header>

      <div class="battle-cmders">
        <div class="bc-card attacker" style="--fc:${atkC.color}">
          <div class="bc-flag">${flagHtml(app, b.attacker.faction)}<b class="serif">${esc(b.attacker.faction)}軍</b><em>攻方</em></div>
          <div class="bc-main">
            ${portraitHtml(app, atkC.name, 72)}
            <div class="bc-id"><b class="serif">${esc(atkC.name)}</b><small>總大將 · ${esc(FORMATIONS.find(f => f.id === b.attacker.formation)?.name || '')}之陣</small></div>
          </div>
          <div class="bc-bars">
            <div class="bc-bar"><span>兵力</span><div class="bc-track"><i class="atk-troop" style="width:${clamp(b.attacker.troops / initialAtk * 100, 0, 100)}%"></i></div><b class="atk-troops">${fmt(b.attacker.troops)}</b></div>
            <div class="bc-bar"><span>士氣</span><div class="bc-track morale"><i class="atk-morale" style="width:${clamp(b.attacker.morale, 0, 100)}%"></i></div><b class="atk-morale-v">${Math.round(b.attacker.morale)}</b></div>
          </div>
        </div>
        <div class="bc-vs serif">戰</div>
        <div class="bc-card defender" style="--fc:${defC.color}">
          <div class="bc-flag">${flagHtml(app, b.defender.faction)}<b class="serif">${esc(b.defender.faction)}軍</b><em>守方</em></div>
          <div class="bc-main">
            ${portraitHtml(app, defC.name, 72)}
            <div class="bc-id"><b class="serif">${esc(defC.name)}</b><small>總大將 · ${esc(FORMATIONS.find(f => f.id === b.defender.formation)?.name || '')}之陣</small></div>
          </div>
          <div class="bc-bars">
            <div class="bc-bar"><span>兵力</span><div class="bc-track"><i class="def-troop" style="width:${clamp(b.defender.troops / initialDef * 100, 0, 100)}%"></i></div><b class="def-troops">${fmt(b.defender.troops)}</b></div>
            <div class="bc-bar"><span>士氣</span><div class="bc-track morale"><i class="def-morale" style="width:${clamp(b.defender.morale, 0, 100)}%"></i></div><b class="def-morale-v">${Math.round(b.defender.morale)}</b></div>
          </div>
        </div>
      </div>

      <div class="battlefield" id="battlefield"><canvas class="battle-canvas" id="battle-canvas"></canvas>
        <div class="bf-line bf-own-line"></div>
        <div class="bf-line bf-enemy-line"></div>
        <div class="bf-army own" data-side="attacker">
          ${[1,2,3,4,5,6,7,8].map(i => `<span class="unit own-unit u${i}" style="--i:${i}"><i class="unit-flag"></i><i class="unit-body"></i></span>`).join('')}
          <span class="bf-commander own-cmd"><i></i><b class="serif">${esc(atkC.name)}</b></span>
        </div>
        <div class="bf-army enemy" data-side="defender">
          ${[1,2,3,4,5,6,7,8].map(i => `<span class="unit enemy-unit u${i}" style="--i:${i}"><i class="unit-flag"></i><i class="unit-body"></i></span>`).join('')}
          <span class="bf-commander enemy-cmd"><i></i><b class="serif">${esc(defC.name)}</b></span>
        </div>
        <div class="bf-effect" id="bf-effect"></div>
        <div class="bf-caption">${siege ? '攻城部隊雲集城下，戰鼓震天。' : '兩軍列陣對峙，塵土飛揚。'}</div>
      </div>

      <button class="battle-log-toggle" data-b="log" type="button"><i></i>戰 報</button>
      <aside class="battle-log">
        <div class="blog-head"><b class="serif">戰 報</b><span>即時</span></div>
        <div class="blog-list" id="battle-log-list">
          ${logs.slice(-16).map(l => `<div class="blog-row tone-${l.tone || 'info'}"><i></i><p>${esc(l.text)}</p></div>`).join('')}
        </div>
      </aside>

      ${siege ? `<div class="siege-status">
        <span class="ss-item">階段 <b>${phase === 'approach' ? '行軍' : phase === 'wall' ? '攻城' : '野戰'}</b></span>
        <span class="ss-item">距城牆 <b>${Math.round(b.distance ?? 0)}</b></span>
        <span class="ss-item">城防 <b>${Math.max(0, Math.round(b.wallHp ?? 0))}</b> / ${Math.round(b.wallMax ?? 0)}</span>
        <span class="ss-bar"><i style="width:${Math.max(0, Math.min(100, ((b.wallHp ?? 0) / Math.max(1, b.wallMax ?? 1)) * 100))}%"></i></span>
        ${b.nearWater ? '<span class="ss-item water">近水 · 可用水計</span>' : ''}
      </div>` : ''}
      <footer class="battle-commands">
        ${siege && phase === 'approach' ? `<button class="bcmd primary" data-b="advance" type="button" ${finished ? 'disabled' : ''}><b class="serif">前 進</b><span>推進至城下</span></button>` : ''}
        ${siege && phase === 'wall' ? `<button class="bcmd primary" data-b="assault" type="button" ${finished ? 'disabled' : ''}><b class="serif">攻 城</b><span>削減城防</span></button>` : ''}
        ${siege ? `<button class="bcmd" data-b="fire" type="button" ${finished ? 'disabled' : ''}><b class="serif">火 計</b><span>焚燒敵軍</span></button>` : ''}
        ${siege ? `<button class="bcmd" data-b="water" type="button" ${finished || !b.nearWater ? 'disabled' : ''}><b class="serif">水 計</b><span>${b.nearWater ? '決水灌城' : '此地無水'}</span></button>` : ''}
        ${siege ? `<button class="bcmd" data-b="provoke" type="button" ${finished ? 'disabled' : ''}><b class="serif">挑 釁</b><span>誘敵出戰</span></button>` : ''}
        <button class="bcmd primary ${siege && phase !== 'field' ? 'hidden-btn' : ''}" data-b="attack" type="button" ${finished ? 'disabled' : ''}><b class="serif">突 擊</b><span>全軍攻擊</span></button>
        <button class="bcmd ${siege && phase !== 'field' ? 'hidden-btn' : ''}" data-b="hold" type="button" ${finished ? 'disabled' : ''}><b class="serif">固 守</b><span>原地迎擊</span></button>
        <button class="bcmd ${siege && phase !== 'field' ? 'hidden-btn' : ''}" data-b="tactics" type="button" ${finished ? 'disabled' : ''}><b class="serif">計 略</b><span>依地形施計</span></button>
        <button class="bcmd ${siege && phase !== 'field' ? 'hidden-btn' : ''}" data-b="formation" type="button" ${finished ? 'disabled' : ''}><b class="serif">陣 形</b><span>${esc(FORMATIONS.find(f => f.id === b.attacker.formation)?.name || '')}</span></button>
        <button class="bcmd" data-b="duel" type="button" ${finished ? 'disabled' : ''}><b class="serif">一騎討</b><span>主將單挑</span></button>
        <button class="bcmd" data-b="auto" type="button" ${finished ? 'disabled' : ''}><b class="serif">自動戰鬥</b><span>交由軍師</span></button>
        <button class="bcmd danger" data-b="retreat" type="button" ${finished ? 'disabled' : ''}><b class="serif">撤 退</b><span>脫離戰場</span></button>
        <button class="bcmd ghost" data-b="back" type="button">返回</button>
      </footer>

      <div class="battle-result" id="battle-result"></div>
    `;
    bind();
    updateHud();
    ensureBattleView();
    if (finished) showResult();
  }

  function ensureBattleView(): void {
    const canvas = el.querySelector('#battle-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    if (viewCanvas === canvas && battleView) { battleView.setBattle(battle); return; }
    battleView?.destroy();
    battleView = null;
    viewCanvas = canvas;
    try {
      battleView = createBattleView(canvas, app.store);
      battleView.setBattle(battle);
    } catch (err) { console.warn('[ui] BattleView init failed', err); battleView = null; }
  }

  function bind(): void {
    el.querySelectorAll<HTMLButtonElement>('[data-b]').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.b;
      if (act === 'advance' || act === 'assault' || act === 'fire' || act === 'water' || act === 'provoke') doOrder(act);
      else if (act === 'attack') doRound('attack');
      else if (act === 'hold') doRound('hold');
      else if (act === 'tactics') openTactics();
      else if (act === 'formation') openFormation();
      else if (act === 'duel') doDuel();
      else if (act === 'auto') autoBattle();
      else if (act === 'retreat') retreat();
      else if (act === 'log') el.classList.toggle('log-open');
      else if (act === 'back') leave();
    }));
  }

  function addLog(text: string, tone = 'info'): void {
    logs.push({ text, tone });
    const list = el.querySelector('#battle-log-list');
    if (list) {
      const node = document.createElement('div');
      node.className = 'blog-row tone-' + tone;
      node.innerHTML = `<i></i><p>${esc(text)}</p>`;
      list.appendChild(node);
      list.scrollTop = list.scrollHeight;
      while (list.childElementCount > 24) list.firstElementChild?.remove();
    }
  }

  function updateHud(): void {
    const b = getBattle();
    if (!b) return;
    const set = (sel: string, v: number) => { const n = el.querySelector<HTMLElement>(sel); if (n) n.style.width = clamp(v, 0, 100) + '%'; };
    set('.atk-troop', b.attacker.troops / initialAtk * 100);
    set('.atk-morale', b.attacker.morale);
    set('.def-troop', b.defender.troops / initialDef * 100);
    set('.def-morale', b.defender.morale);
    const at = el.querySelector('.atk-troops'); if (at) at.textContent = fmt(b.attacker.troops);
    const dt = el.querySelector('.def-troops'); if (dt) dt.textContent = fmt(b.defender.troops);
    const am = el.querySelector('.atk-morale-v'); if (am) am.textContent = String(Math.round(b.attacker.morale));
    const dm = el.querySelector('.def-morale-v'); if (dm) dm.textContent = String(Math.round(b.defender.morale));
  }

  function floatDamage(side: 'attacker' | 'defender', value: number): void {
    const host = el.querySelector('#bf-effect');
    if (!host) return;
    const node = document.createElement('div');
    node.className = 'dmg-float ' + (side === 'defender' ? 'on-enemy' : 'on-own');
    node.textContent = '-' + fmt(value);
    node.style.left = (side === 'defender' ? 58 + Math.random() * 26 : 16 + Math.random() * 26) + '%';
    node.style.top = (34 + Math.random() * 30) + '%';
    host.appendChild(node);
    setTimeout(() => node.remove(), 1200);
  }

  function shake(side: 'attacker' | 'defender'): void {
    const army = el.querySelector('.bf-army.' + (side === 'defender' ? 'enemy' : 'own'));
    if (!army) return;
    army.classList.add('hit');
    setTimeout(() => army.classList.remove('hit'), 380);
  }

  function doRound(mode: 'attack' | 'hold' | 'counter'): void {
    const b = getBattle();
    const s = getState(app);
    if (!b || !s || finished) return;
    if (engineMode) {
      const api = battleApi(app);
      const prevLog = b.log.length;
      const atkBefore = b.defender.troops, defBefore = b.attacker.troops;
      try { api.round(); } catch (err) { console.warn(err); }
      for (let i = prevLog; i < b.log.length; i++) addLog(b.log[i], 'battle');
      const dmgDef = Math.max(0, atkBefore - b.defender.troops);
      const dmgAtk = Math.max(0, defBefore - b.attacker.troops);
      if (dmgDef) { playView({ type: 'damage', data: { side: 'defender', amount: dmgDef } }); shake('defender'); }
      if (dmgAtk) { playView({ type: 'damage', data: { side: 'attacker', amount: dmgAtk } }); shake('attacker'); }
      playView({ type: 'clash' });
      updateHud();
      const roundEl = el.querySelector('.bt-turn b');
      if (roundEl) roundEl.textContent = String(b.round);
      if (b.finished) { finishBattle(b.winner === b.attacker.faction ? 'attacker' : 'defender'); }
      return;
    }
    const atkPow = b.attacker.troops * (0.9 + b.attacker.morale / 200) * (1 + (b.attacker.formation === 'fishscale' ? .15 : b.attacker.formation === 'square' ? -.1 : 0));
    const defPow = b.defender.troops * (0.9 + b.defender.morale / 200) * (1 + (b.defender.formation === 'square' ? .2 : 0)) * (b.terrain === 'city' ? 1.25 : 1);
    const atkDamage = Math.max(40, Math.round(defPow * (mode === 'hold' ? .04 : .065) * (0.6 + Math.random() * .7)));
    const defDamage = Math.max(30, Math.round(atkPow * (mode === 'hold' ? .03 : .05) * (0.5 + Math.random() * .7)));
    b.defender.troops = Math.max(0, b.defender.troops - atkDamage);
    b.attacker.troops = Math.max(0, b.attacker.troops - defDamage);
    b.attacker.morale = clamp(b.attacker.morale + (mode === 'attack' ? 2 : 1), 0, 100);
    b.defender.morale = clamp(b.defender.morale - 3, 0, 100);
    b.round += 1;
    b.log = logs.map(l => l.text);
    const atkC = commander('attacker'), defC = commander('defender');
    if (mode === 'attack') {
      addLog(`${atkC.name}軍 突擊！${defC.name}軍 損失 ${fmt(atkDamage)} 兵。`, 'battle');
    } else {
      addLog(`${atkC.name}軍 固守陣地，敵軍強攻。`, 'info');
    }
    if (Math.random() < .75) addLog(`${defC.name}軍 反擊，我軍損失 ${fmt(defDamage)} 兵。`, 'bad');
    floatDamage('defender', atkDamage);
    floatDamage('attacker', defDamage);
    shake('defender'); setTimeout(() => shake('attacker'), 120);
    updateHud();
    const roundEl = el.querySelector('.bt-turn b');
    if (roundEl) roundEl.textContent = String(b.round);
    checkFinish();
  }

  function checkFinish(): void {
    const b = getBattle();
    if (!b || finished) return;
    const atkRatio = b.attacker.troops / initialAtk;
    const defRatio = b.defender.troops / initialDef;
    if (b.defender.troops <= 0 || (defRatio < .18 && b.round >= 2)) {
      finishBattle('attacker');
    } else if (b.attacker.troops <= 0 || (atkRatio < .18 && b.round >= 2)) {
      finishBattle('defender');
    } else if (b.round > b.maxRounds) {
      finishBattle(atkRatio >= defRatio ? 'attacker' : 'defender');
    }
  }

  function autoBattle(): void {
    if (finished) return;
    if (engineMode) {
      addLog('軍師接掌指揮，自動戰鬥開始。', 'info');
      const b = getBattle();
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; el.querySelector('[data-b="auto"]')?.classList.remove('running'); addLog('自動戰鬥停止，改由主公指揮。'); return; }
      const api = battleApi(app);
      const prev = b ? b.log.length : 0;
      try { api.auto(); } catch (err) { console.warn(err); }
      if (b) for (let i = prev; i < b.log.length; i++) addLog(b.log[i], 'battle');
      playView({ type: 'clash' });
      updateHud();
      if (b) {
        if (!b.finished) { b.finished = true; b.winner = b.attacker.troops >= b.defender.troops ? b.attacker.faction : b.defender.faction; }
        finishBattle(b.winner === b.attacker.faction ? 'attacker' : 'defender');
      }
      return;
    }
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; el.querySelector('[data-b="auto"]')?.classList.remove('running'); addLog('自動戰鬥停止，改由主公指揮。'); return; }
    addLog('軍師接掌指揮，自動戰鬥開始。', 'info');
    el.querySelector('[data-b="auto"]')?.classList.add('running');
    autoTimer = window.setInterval(() => {
      if (finished) { if (autoTimer) clearInterval(autoTimer); autoTimer = null; return; }
      doRound(Math.random() < .7 ? 'attack' : 'hold');
    }, 900);
  }

  function openFormation(): void {
    const b = getBattle();
    if (!b) return;
    app.modal.open({
      title: '陣 形 選 擇', subtitle: '陣形影響攻擊、防禦與特殊效果', width: 720,
      body: `<div class="formation-grid">${FORMATIONS.map(f => `<button class="formation-card ${b.attacker.formation === f.id ? 'active' : ''}" data-form="${f.id}" type="button">
        <span class="fc-mark serif">${esc(f.name.slice(0, 1))}</span>
        <b class="serif">${esc(f.name)}</b>
        <p>${esc(f.desc)}</p>
      </button>`).join('')}</div>`,
    });
    app.modal.layer.querySelectorAll<HTMLButtonElement>('[data-form]').forEach(btn => btn.addEventListener('click', () => {
      const fid = btn.dataset.form as FormationId;
      if (engineMode) {
        const msg = battleApi(app).chooseFormation('attacker', fid);
        if (msg) addLog(msg, 'good');
        b.attacker.formation = fid;
      } else {
        b.attacker.formation = fid;
        addLog(`我軍變陣為「${FORMATIONS.find(f => f.id === fid)?.name}」。`, 'good');
      }
      app.modal.closeAll();
      render();
    }));
  }

  function openTactics(): void {
    const b = getBattle();
    if (!b) return;
    const s = getState(app);
    const own = Object.values(s!.officers).filter(o => o.faction === s!.playerFaction);
    const strategist = own.find(o => o.stats.intellect >= 90) || own[0];
    app.modal.open({
      title: '計 略', subtitle: `軍師：${esc(strategist?.name || '無')} · 地形：${{ plain: '平地', mountain: '山地', river: '河川', forest: '森林', city: '城池' }[b.terrain]}`, width: 760,
      body: `<div class="tactic-grid">${TACTICS.map(t => {
        const ok = t.terrains.includes(b.terrain);
        return `<button class="tactic-card ${ok ? '' : 'disabled'}" data-tactic="${t.id}" type="button">
          <b class="serif">${esc(t.name)}</b>
          <p>${esc(t.desc)}</p>
          ${ok ? '<span class="tactic-ok">可用</span>' : '<span class="tactic-no">地形不合</span>'}
        </button>`;
      }).join('')}</div>`,
    });
    app.modal.layer.querySelectorAll<HTMLButtonElement>('[data-tactic]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.classList.contains('disabled')) return;
      const t = TACTICS.find(x => x.id === btn.dataset.tactic)!;
      if (engineMode) {
        const logs = battleApi(app).tactic('attacker', t.id) || [];
        logs.forEach(l => addLog(l, /失敗/.test(l) ? 'bad' : 'good'));
        playView({ type: 'tactic', data: { tactic: t.id, name: t.name } });
        app.modal.closeAll();
        updateHud();
        const bb = getBattle();
        if (bb?.finished) finishBattle(bb.winner === bb.attacker.faction ? 'attacker' : 'defender');
        return;
      }
      const power = strategist ? strategist.stats.intellect : 70;
      const success = Math.random() < clamp(power / 160 + (b.terrain === 'city' && t.id === 'siege' ? .2 : 0), .2, .9);
      if (success) {
        if (t.id === 'fire') { const d = Math.round(b.defender.troops * .12); b.defender.troops -= d; b.defender.morale = clamp(b.defender.morale - 12, 0, 100); addLog(`火計成功！敵軍損失 ${fmt(d)} 兵，士氣大跌。`, 'good'); floatDamage('defender', d); }
        else if (t.id === 'rockslide') { const d = Math.round(b.defender.troops * .1); b.defender.troops -= d; addLog(`落石成功！敵軍死傷 ${fmt(d)}。`, 'good'); floatDamage('defender', d); }
        else if (t.id === 'persuade') { addLog('説得成功！敵軍一部倒戈，敵軍士氣瓦解。', 'good'); b.defender.morale = clamp(b.defender.morale - 20, 0, 100); b.defender.troops = Math.round(b.defender.troops * .9); }
        else if (t.id === 'siege') { addLog('攻城成功！城牆崩落，敵軍防禦大減。', 'good'); b.terrain = 'city'; }
        else if (t.id === 'chain') { addLog('連環成功！敵軍行動被封鎖。', 'good'); b.defender.morale = clamp(b.defender.morale - 10, 0, 100); }
        else if (t.id === 'provoke') { addLog('挑發成功！敵將怒而出戰，陣形散亂。', 'good'); b.defender.morale = clamp(b.defender.morale - 8, 0, 100); }
        else { addLog('止石成功！敵軍寸步難行。', 'good'); b.defender.morale = clamp(b.defender.morale - 6, 0, 100); }
      } else {
        addLog(`${t.name}失敗，我軍士氣受挫。`, 'bad');
        b.attacker.morale = clamp(b.attacker.morale - 8, 0, 100);
      }
      app.modal.closeAll();
      updateHud();
      checkFinish();
    }));
  }

  function doOrder(order: string): void {
    const b = getBattle();
    const s = getState(app);
    if (!b || !s || finished) return;
    const api = battleApi(app);
    const prevLog = b.log.length;
    try { api.order('attacker', order); } catch (err) { console.warn(err); }
    for (let i = prevLog; i < b.log.length; i++) addLog(b.log[i], 'battle');
    playView({ type: order === 'advance' ? 'clash' : 'damage', data: { side: 'defender', amount: 200 } });
    updateHud();
    if (b.finished) { finishBattle(b.winner === b.attacker.faction ? 'attacker' : 'defender'); return; }
    render();
  }

  function doDuel(): void {
    const b = getBattle();
    if (!b) return;
    addLog('敵我主將陣前單挑！');
    if (engineMode) {
      const d = battleApi(app).duelOffer('attacker');
      if (d) {
        app.nav.duel = d;
        app.nav.returnTo = 'battle';
        app.go('duel', { returnTo: 'battle', duel: d });
        return;
      }
    }
    app.nav.duel = mockDuel(app);
    app.nav.returnTo = 'battle';
    app.go('duel', { returnTo: 'battle', duel: app.nav.duel });
  }

  function retreat(): void {
    confirmDialog(app, {
      title: '撤 退', text: '確定脫離戰場？我軍將退回本國城池。', yes: '撤退', no: '再戰',
      onYes: () => {
        if (engineMode) {
          const msg = battleApi(app).retreat('attacker');
          if (msg) addLog(msg, 'bad');
          const bb = getBattle();
          if (bb) { bb.finished = true; bb.winner = bb.defender.faction; }
          finishBattle('defender', true);
          return;
        }
        finishBattle('defender', true);
      },
    });
  }

  function playView(evt: { type: string; data?: Record<string, unknown> }): void {
    try { battleView?.playEvent(evt); } catch { /* ignore */ }
  }

  function finishBattle(winner: 'attacker' | 'defender', retreated = false): void {
    const b = getBattle();
    if (!b || finished) return;
    finished = true;
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    if (engineMode) {
      try { handleGameEvents(app, battleApi(app).settle()); } catch (err) { console.warn(err); }
    } else {
      b.finished = true;
      b.winner = winner === 'attacker' ? b.attacker.faction : b.defender.faction;
    }
    if (winner === 'attacker') addLog('敵軍潰敗，我軍大獲全勝！', 'good');
    else addLog(retreated ? '我軍鳴金收兵，脫離戰場。' : '我軍敗退，戰場歸於敵手。', 'bad');
    playView({ type: 'result', data: { winner: b.winner } });
    updateHud();
    showResult();
  }

  function showResult(): void {
    const b = getBattle();
    const s = getState(app);
    if (!b || !s) return;
    const host = el.querySelector('#battle-result');
    if (!host) return;
    const win = b.winner === b.attacker.faction;
    const atkLoss = Math.max(0, initialAtk - b.attacker.troops);
    const defLoss = Math.max(0, initialDef - b.defender.troops);
    const captured = win ? Object.values(s.officers).filter(o => o.faction && o.faction !== s.playerFaction && b.defender.officers.includes(o.id)).slice(0, 3) : [];
    const city = b.cityId != null ? s.cities[b.cityId] : null;
    host.innerHTML = `
      <div class="result-panel gold-frame ${win ? 'win' : 'lose'}">
        <div class="rp-seal serif">${win ? '勝' : '敗'}</div>
        <h2 class="serif">${win ? '大 獲 全 勝' : '敗 走'}</h2>
        <p class="rp-sub">${win ? '敵軍潰散，我軍威震四方。' : '我軍力戰不敵，暫且退回。'}</p>
        <div class="rp-stats">
          <div><span>我軍損失</span><b class="serif">${fmt(atkLoss)}</b></div>
          <div><span>敵軍損失</span><b class="serif">${fmt(defLoss)}</b></div>
          <div><span>殘存兵力</span><b class="serif">${fmt(b.attacker.troops)}</b></div>
          ${win && city ? `<div><span>奪取城池</span><b class="serif">${esc(city.name)}</b></div>` : ''}
          ${win && captured.length ? `<div><span>俘虜武將</span><b class="serif">${captured.map(o => esc(o.name)).join('、')}</b></div>` : ''}
        </div>
        <div class="rp-actions">
          <button class="btn primary" data-rp="back" type="button">返回地圖</button>
        </div>
      </div>`;
    host.classList.add('show');
    host.querySelector('[data-rp="back"]')?.addEventListener('click', leave);
  }

  function leave(): void {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    app.nav.returnTo = 'main';
    app.nav.battle = undefined;
    app.go('main');
  }

  window.addEventListener('keydown', (ev) => {
    if (!active || app.modal.depth > 0) return;
    if (ev.key === 'Escape') { if (!finished) retreat(); else leave(); }
  });

  return {
    el,
    show() {
      active = true;
      finished = false;
      setup();
    },
    hide() { active = false; if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } try { battleView?.destroy(); } catch { /* ignore */ } battleView = null; viewCanvas = null; },
    refresh() { const st = getState(app); if (active && st) { /* 狀態更新時不重建戰鬥，避免動畫中斷 */ } },
  };
}
