// ===== 一騎討界面：自動／手動模式，上中下段攻防 =====
import type { UiApp, ScreenView } from './core';
import { esc, fmt, portraitHtml, flagHtml, factionColor, clamp, bgStyle } from './core';
import { getState, officerData } from './state';
import type { DuelState } from '../types';
import { createDuelView } from '../render';
import type { DuelView } from '../render';
import { duelApi } from './engineBridge';

type Strike = 'high' | 'mid' | 'low';

const STRIKE_LABEL: Record<Strike, string> = { high: '上段', mid: '中段', low: '下段' };

export function createDuelScreen(app: UiApp): ScreenView {
  const el = document.createElement('section');
  el.className = 'ui-screen duel-screen';
  let duel: DuelState | null = null;
  let maxA = 100, maxD = 100;
  let log: string[] = [];
  let finished = false;
  let manual = true;
  let active = false;
  let busy = false;
  let engineMode = false;
  let duelView: DuelView | null = null;
  let viewCanvas: HTMLCanvasElement | null = null;

  function getDuel(): DuelState | null { return (app.nav.duel as DuelState) || duel; }
  function s() { return getState(app); }
  function officerOf(id: number) { return s()!.officers[id]; }

  function setup(): void {
    const api = duelApi(app);
    const live = api.current();
    engineMode = !!live;
    const cur = (live || app.nav.duel) as DuelState | undefined;
    duel = cur ? (live || JSON.parse(JSON.stringify(cur))) : null;
    if (!duel) return;
    maxA = Math.max(1, duel.attackerHp);
    maxD = Math.max(1, duel.defenderHp);
    log = (duel.log || []).slice();
    finished = !!duel.finished;
    manual = duel.manual !== false;
    render();
  }

  function render(): void {
    const d = getDuel();
    const st = s();
    if (!d || !st) { el.innerHTML = '<div class="battle-empty serif">一騎討資料不存在。</div>'; return; }
    const a = st.officers[d.attackerOfficer];
    const b = st.officers[d.defenderOfficer];
    if (!a || !b) { el.innerHTML = '<div class="battle-empty serif">武將資料不存在。</div>'; return; }
    const bg = bgStyle(app, 'duel_plain');
    el.innerHTML = `
      <canvas class="duel-canvas" id="duel-canvas"></canvas>
      <div class="duel-bg ${bg ? '' : 'duel-bg-fallback'}" ${bg}></div>
      <div class="duel-sun"></div>
      <div class="duel-mountain m1"></div><div class="duel-mountain m2"></div>
      <div class="duel-dust"></div>
      <header class="duel-top">
        <div class="duel-mode"><span class="serif">一 騎 討</span><em>${manual ? '手動' : '自動'}模式</em></div>
        <div class="duel-round serif">第 <b>${d.round}</b> 合</div>
        <button class="duel-mode-toggle" data-act="toggleMode" type="button">切換為${manual ? '自動' : '手動'}</button>
      </header>

      <div class="duel-arena">
        <div class="duel-side left" style="--fc:${factionColor(app, a.faction)}">
          <div class="ds-hp">
            <div class="ds-name">${flagHtml(app, a.faction)}<b class="serif">${esc(a.name)}</b><small>武力 ${a.stats.might} · ${esc(a.weapon)}</small></div>
            <div class="ds-bar"><i class="ds-fill a-fill" style="width:${clamp(d.attackerHp / maxA * 100, 0, 100)}%"></i><span class="a-hp">${Math.round(d.attackerHp)}</span></div>
          </div>
          <div class="duel-fighter left-fighter" id="fighter-a">
            <div class="fighter-glow"></div>
            ${portraitHtml(app, a.name, 230, 'duel-portrait pt-xl')}
            <div class="fighter-base"></div>
            <div class="fighter-weapon left-weapon"></div>
          </div>
          <div class="ds-info"><span>體力</span><b class="serif">${Math.round(d.attackerHp)} / ${maxA}</b></div>
        </div>

        <div class="duel-center">
          <div class="duel-vs serif">VS</div>
          <div class="duel-lines"></div>
          <div class="duel-msgbox"><p class="serif" id="duel-msg">${esc(log[log.length - 1] || '兩將策馬對峙，殺氣騰騰。')}</p></div>
        </div>

        <div class="duel-side right" style="--fc:${factionColor(app, b.faction)}">
          <div class="ds-hp">
            <div class="ds-name">${flagHtml(app, b.faction)}<b class="serif">${esc(b.name)}</b><small>武力 ${b.stats.might} · ${esc(b.weapon)}</small></div>
            <div class="ds-bar"><i class="ds-fill d-fill" style="width:${clamp(d.defenderHp / maxD * 100, 0, 100)}%"></i><span class="d-hp">${Math.round(d.defenderHp)}</span></div>
          </div>
          <div class="duel-fighter right-fighter" id="fighter-b">
            <div class="fighter-glow"></div>
            ${portraitHtml(app, b.name, 230, 'duel-portrait pt-xl')}
            <div class="fighter-base"></div>
            <div class="fighter-weapon right-weapon"></div>
          </div>
          <div class="ds-info"><span>體力</span><b class="serif">${Math.round(d.defenderHp)} / ${maxD}</b></div>
        </div>
      </div>

      <div class="duel-battlefield"><div class="duel-ground"></div><div class="duel-sparks" id="duel-sparks"></div></div>

      <footer class="duel-controls">
        <div class="duel-attacks">
          <button class="dbtn high" data-strike="high" type="button" ${finished ? 'disabled' : ''}><b class="serif">上 段</b><span>攻擊上部</span></button>
          <button class="dbtn mid" data-strike="mid" type="button" ${finished ? 'disabled' : ''}><b class="serif">中 段</b><span>攻擊中部</span></button>
          <button class="dbtn low" data-strike="low" type="button" ${finished ? 'disabled' : ''}><b class="serif">下 段</b><span>攻擊下部</span></button>
        </div>
        <div class="duel-commands">
          <button class="dbtn ghost" data-dcmd="guard" type="button" ${finished ? 'disabled' : ''}><b>防 禦</b></button>
          <button class="dbtn ghost" data-dcmd="persuade" type="button" ${finished ? 'disabled' : ''}><b>説 得</b></button>
          <button class="dbtn ghost" data-dcmd="taunt" type="button" ${finished ? 'disabled' : ''}><b>罵 聲</b></button>
          <button class="dbtn ghost" data-dcmd="surrender" type="button" ${finished ? 'disabled' : ''}><b>投 降</b></button>
          <button class="dbtn danger" data-dcmd="retreat" type="button" ${finished ? 'disabled' : ''}><b>退 卻</b></button>
          <button class="dbtn auto" data-dcmd="auto" type="button" ${finished ? 'disabled' : ''}><b>自動對決</b></button>
        </div>
        <div class="duel-log">
          ${log.slice(-4).map(l => `<p>${esc(l)}</p>`).join('')}
        </div>
      </footer>

      <div class="duel-result" id="duel-result"></div>
    `;
    bind();
    ensureDuelView();
    if (finished) showResult();
  }

  function ensureDuelView(): void {
    const canvas = el.querySelector('#duel-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    if (viewCanvas === canvas && duelView) { duelView.setDuel(duel); return; }
    duelView?.destroy();
    duelView = null;
    viewCanvas = canvas;
    try {
      duelView = createDuelView(canvas, app.store);
      duelView.setDuel(duel);
    } catch (err) { console.warn('[ui] DuelView init failed', err); duelView = null; }
  }

  function playView(evt: { type: string; data?: Record<string, unknown> }): void {
    try { duelView?.playEvent?.(evt); } catch { /* ignore */ }
  }

  function bind(): void {
    el.querySelectorAll<HTMLButtonElement>('[data-strike]').forEach(b => b.addEventListener('click', () => strike(b.dataset.strike as Strike)));
    el.querySelectorAll<HTMLButtonElement>('[data-dcmd]').forEach(b => b.addEventListener('click', () => {
      const cmd = b.dataset.dcmd;
      if (cmd === 'guard') guard();
      else if (cmd === 'auto') autoDuel();
      else if (cmd === 'retreat') retreat();
      else if (cmd === 'surrender') surrender();
      else if (cmd === 'persuade') persuade();
      else if (cmd === 'taunt') taunt();
    }));
    el.querySelectorAll<HTMLButtonElement>('[data-act="toggleMode"]').forEach(b => b.addEventListener('click', () => {
      manual = !manual;
      const d = getDuel(); if (d) d.manual = manual;
      addLog(manual ? '改為手動對決：請選擇上、中、下段攻擊。' : '改為自動對決：兩將以能力值一決勝負。');
      render();
    }));
  }

  function addLog(text: string): void {
    log.push(text);
    const msg = el.querySelector('#duel-msg');
    if (msg) msg.textContent = text;
    const logEl = el.querySelector('.duel-log');
    if (logEl) {
      logEl.innerHTML = log.slice(-4).map(l => `<p>${esc(l)}</p>`).join('');
    }
  }

  function animate(cls: string, side: 'left' | 'right'): void {
    const fighter = el.querySelector('#fighter-' + (side === 'left' ? 'a' : 'b'));
    if (!fighter) return;
    fighter.classList.add(cls);
    setTimeout(() => fighter.classList.remove(cls), 500);
  }

  function sparks(): void {
    const host = el.querySelector('#duel-sparks');
    if (!host) return;
    host.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('i');
      p.style.left = (40 + Math.random() * 20) + '%';
      p.style.top = (30 + Math.random() * 30) + '%';
      p.style.animationDelay = (Math.random() * .18) + 's';
      host.appendChild(p);
    }
    setTimeout(() => { host.innerHTML = ''; }, 700);
  }

  function hpUpdate(): void {
    const d = getDuel();
    if (!d) return;
    const af = el.querySelector<HTMLElement>('.a-fill'); if (af) af.style.width = clamp(d.attackerHp / maxA * 100, 0, 100) + '%';
    const df = el.querySelector<HTMLElement>('.d-fill'); if (df) df.style.width = clamp(d.defenderHp / maxD * 100, 0, 100) + '%';
    const ah = el.querySelector('.a-hp'); if (ah) ah.textContent = String(Math.round(d.attackerHp));
    const dh = el.querySelector('.d-hp'); if (dh) dh.textContent = String(Math.round(d.defenderHp));
  }

  function strike(kind: Strike): void {
    const d = getDuel();
    const st = s();
    if (!d || !st || finished || busy) return;
    busy = true;
    const a = st.officers[d.attackerOfficer], b = st.officers[d.defenderOfficer];
    if (engineMode) {
      const level: 0 | 1 | 2 = kind === 'high' ? 0 : kind === 'low' ? 2 : 1;
      animate('lunge', 'left');
      playView({ type: 'clash' });
      setTimeout(() => {
        const res = duelApi(app).choose(level);
        if (res) {
          res.log.forEach(l => addLog(l));
          if (/命中|受傷|-d/.test(res.log.join(''))) { playView({ type: 'damage' }); sparks(); animate('hurt', 'right'); }
        }
        const dd = getDuel();
        if (dd) {
          dd.round += 1;
          hpUpdate();
          const roundEl = el.querySelector('.duel-round b'); if (roundEl) roundEl.textContent = String(dd.round);
          if (dd.finished || res?.finished) {
            const winner = dd.winner === dd.attackerOfficer ? 'attacker' : 'defender';
            finish(winner, 'ko');
          }
        }
        busy = false;
      }, 300);
      return;
    }
    const dmgBase = 8 + a.stats.might * .12 + Math.random() * 10;
    const defRoll = Math.random();
    const defHigh = b.stats.might / 160;
    animate('lunge', 'left');
    setTimeout(() => {
      if (defRoll < defHigh * .55) {
        addLog(`${b.name} 擋下了${STRIKE_LABEL[kind]}攻擊！`);
        animate('guard-hit', 'right');
      } else {
        const dmg = Math.round(dmgBase * (kind === 'high' ? 1.15 : kind === 'low' ? .9 : 1));
        d.defenderHp = Math.max(0, d.defenderHp - dmg);
        addLog(`${a.name} 的${STRIKE_LABEL[kind]}攻擊命中！${b.name} 體力 -${dmg}。`);
        animate('hurt', 'right');
        sparks();
        const host = el.querySelector('#duel-sparks');
        const num = document.createElement('b');
        num.className = 'duel-dmg';
        num.textContent = '-' + dmg;
        num.style.left = '72%'; num.style.top = '36%';
        host?.appendChild(num);
      }
      hpUpdate();
      d.round += 1;
      const roundEl = el.querySelector('.duel-round b'); if (roundEl) roundEl.textContent = String(d.round);
      // 敵方反擊
      setTimeout(() => {
        if (d.defenderHp <= 0) { finish('attacker'); busy = false; return; }
        const counter = Math.random() < clamp(b.stats.might / 220, .15, .7);
        if (counter) {
          const dmg = Math.round(6 + b.stats.might * .09 + Math.random() * 8);
          d.attackerHp = Math.max(0, d.attackerHp - dmg);
          addLog(`${b.name} 反擊！${a.name} 體力 -${dmg}。`);
          animate('hurt', 'left');
          hpUpdate();
          if (d.attackerHp <= 0) { finish('defender'); busy = false; return; }
        }
        if (d.round > 12) { finish(d.attackerHp >= d.defenderHp ? 'attacker' : 'defender'); }
        busy = false;
      }, 320);
    }, 260);
  }

  function guard(): void {
    const d = getDuel();
    if (!d || finished) return;
    addLog('我將採取守勢，靜待敵將露出破綻。');
    animate('guard', 'left');
    d.round += 1;
    const heal = 2 + Math.round(Math.random() * 4);
    d.attackerHp = Math.min(maxA, d.attackerHp + heal);
    hpUpdate();
  }

  function autoDuel(): void {
    const d = getDuel();
    if (!d || finished) return;
    if (engineMode) {
      addLog('自動對決開始。');
      playView({ type: 'clash' });
      setTimeout(() => {
        try { duelApi(app).auto(); } catch (err) { console.warn(err); }
        const dd = getDuel();
        if (!dd) return;
        (dd.log || []).slice(-8).forEach((l: string) => { if (log[log.length - 1] !== l) addLog(l); });
        dd.round += 1;
        hpUpdate();
        const winner = dd.winner === dd.attackerOfficer ? 'attacker' : 'defender';
        if (!dd.finished) { dd.finished = true; dd.winner = dd.attackerHp >= dd.defenderHp ? dd.attackerOfficer : dd.defenderOfficer; }
        finish(winner, 'ko');
      }, 350);
      return;
    }
    let guardCount = 0;
    const tick = () => {
      if (finished) return;
      if (guardCount++ > 20) { finish(d.attackerHp >= d.defenderHp ? 'attacker' : 'defender'); return; }
      const a = s()!.officers[d.attackerOfficer], b = s()!.officers[d.defenderOfficer];
      const roll = (a.stats.might + a.stamina * .3 + Math.random() * 30) - (b.stats.might + b.stamina * .3 + Math.random() * 30);
      const dmg = Math.max(3, Math.round(Math.abs(roll) * .45));
      if (roll > 0) {
        d.defenderHp = Math.max(0, d.defenderHp - dmg);
        addLog(`${a.name} 抓住破綻，${b.name} 體力 -${dmg}。`);
        animate('lunge', 'left'); animate('hurt', 'right');
      } else {
        d.attackerHp = Math.max(0, d.attackerHp - dmg);
        addLog(`${b.name} 反守為攻，${a.name} 體力 -${dmg}。`);
        animate('lunge', 'right'); animate('hurt', 'left');
      }
      d.round += 1;
      hpUpdate();
      if (d.defenderHp <= 0) { finish('attacker'); return; }
      if (d.attackerHp <= 0) { finish('defender'); return; }
      if (d.round > 10) { finish(d.attackerHp >= d.defenderHp ? 'attacker' : 'defender'); return; }
      setTimeout(tick, 620);
    };
    addLog('自動對決開始。');
    setTimeout(tick, 400);
  }

  function persuade(): void {
    const d = getDuel(); const st = s();
    if (!d || !st || finished) return;
    const a = st.officers[d.attackerOfficer], b = st.officers[d.defenderOfficer];
    const success = Math.random() < clamp(a.stats.intellect / 260 + a.stats.virtue / 400, .05, .5);
    if (success) {
      addLog(`${a.name} 以言語動之，${b.name} 心神動搖，願降！`);
      d.defenderHp = 0;
      finish('attacker', 'capture');
    } else {
      addLog(`${b.name} 大喝：「休想！」説得失敗。`);
      d.attackerHp = Math.max(0, d.attackerHp - 4);
      hpUpdate();
    }
  }

  function taunt(): void {
    const d = getDuel(); const st = s();
    if (!d || !st || finished) return;
    const b = st.officers[d.defenderOfficer];
    addLog(`${b.name} 被激怒，攻勢更急！`);
    animate('rage', 'right');
  }

  function surrender(): void {
    confirmDialog(app, { title: '投降', text: '確定向敵將投降？我將成為俘虜。', yes: '投降', onYes: () => finish('defender', 'capture') });
  }

  function retreat(): void {
    confirmDialog(app, { title: '退卻', text: '脫離一騎討，返回部隊戰？（士氣將下降）', yes: '退卻', onYes: () => {
      addLog('我將撥馬回陣，退出單挑。');
      app.nav.returnTo = app.nav.returnTo === 'battle' ? 'battle' : 'main';
      app.go(app.nav.returnTo || 'main');
    } });
  }

  function finish(winner: 'attacker' | 'defender', mode = 'ko'): void {
    const d = getDuel();
    const st = s();
    if (!d || !st) return;
    finished = true;
    d.finished = true;
    if (engineMode) {
      try { duelApi(app).settle(); } catch (err) { console.warn(err); }
    }
    if (!d.winner) d.winner = winner === 'attacker' ? d.attackerOfficer : d.defenderOfficer;
    const win = d.winner === d.attackerOfficer || winner === 'attacker';
    playView({ type: 'result', data: { winner: d.winner } });
    const a = st.officers[d.attackerOfficer], b = st.officers[d.defenderOfficer];
    addLog(win ? `${a.name} 一擊定勝負，${b.name} 落敗！` : `${a.name} 力竭敗北……`);
    showResult(win, mode, a, b);
  }

  function showResult(win: boolean, mode: string, a: any, b: any): void {
    const host = el.querySelector('#duel-result');
    if (!host) return;
    host.innerHTML = `
      <div class="duel-result-panel gold-frame ${win ? 'win' : 'lose'}">
        <div class="dr-seal serif">${win ? '勝' : '敗'}</div>
        <h2 class="serif">${win ? '單 挑 勝 利' : '單 挑 敗 北'}</h2>
        <p class="dr-msg serif">${win ? (mode === 'capture' ? `${esc(b.name)} 願降，成為我軍俘虜。` : `${esc(a.name)} 力挫 ${esc(b.name)}，敵軍士氣大挫。`) : `${esc(a.name)} 為 ${esc(b.name)} 所敗，我軍士氣低落。`}</p>
        <div class="dr-stats">
          <div><span>我方</span><b class="serif">${esc(a.name)} 體力 ${Math.round(getDuel()!.attackerHp)}</b></div>
          <div><span>敵方</span><b class="serif">${esc(b.name)} 體力 ${Math.round(getDuel()!.defenderHp)}</b></div>
          <div><span>結果</span><b class="serif">${win ? (mode === 'capture' ? '俘虜敵將' : '敵將負傷') : '我方負傷'}</b></div>
        </div>
        <div class="dr-actions"><button class="btn primary" data-dr="back" type="button">返回</button></div>
      </div>`;
    host.classList.add('show');
    host.querySelector('[data-dr="back"]')?.addEventListener('click', () => {
      app.nav.duel = undefined;
      app.go(app.nav.returnTo === 'battle' ? 'battle' : 'main');
    });
  }

  window.addEventListener('keydown', (ev) => {
    if (!active || app.modal.depth > 0) return;
    if (ev.key === 'Escape') { app.go(app.nav.returnTo === 'battle' ? 'battle' : 'main'); }
    else if (!manual || finished) return;
    else if (ev.key === 'ArrowUp') strike('high');
    else if (ev.key === 'ArrowDown') strike('low');
    else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') strike('mid');
  });

  return {
    el,
    show() { active = true; finished = false; setup(); },
    hide() { active = false; try { duelView?.destroy(); } catch { /* ignore */ } duelView = null; viewCanvas = null; },
  };
}
