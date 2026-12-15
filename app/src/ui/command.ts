// ===== 內政／外交／軍事命令流程（19 條命令的完整巫師流程） =====
import type { UiApp, ModalHandle } from './core';
import { esc, fmt, fmtWan, portraitHtml, flagHtml, factionColor, clamp, monthLabel, confirmDialog, assetUrl } from './core';
import { getState, availableOfficers, cityOfficers, officerData, cityData, WEAPONS, derivedCommand } from './state';
import { commandSpecs, applyCommand, CATEGORY_META, weaponOptions, type UiCommandRequest } from './engineBridge';

type Cat = 'domestic' | 'diplomacy' | 'military';

interface Draft {
  commandId: string | null;
  schemeType?: string;
  schemeMethod?: string;
  allianceMethod?: string;
  talentType?: string;
  talentMethod?: string;
  appointRole?: string;
  weaponName?: string;
  transportKind?: string;
  officerId?: number;
  targetCity?: number;
  targetOfficer?: number;
  amount?: number;
}

interface Step { kind: 'command' | 'option' | 'officer' | 'target' | 'amount' | 'confirm'; key?: string; }

interface OptionStep { key: string; title: string; hint?: string; choices: { value: string; label: string; desc?: string; cost?: number }[]; }

interface AmountCfg {
  label: string; unit: string; min: number; max: number; step: number; default: number;
  presets: number[]; hint?: string; value?: number; fixedCostLabel?: string; fixedCost?: number;
}

const CMD_ICONS: Record<string, string> = {
  develop: '墾', transfer: '調', intel: '偵', welfare: '恤', appoint: '命', tax: '稅', educate: '教', transport: '運',
  alliance: '盟', scheme: '計', diplomacyIntel: '偵', borrow: '借', repay: '還',
  recruit: '徵', weapons: '兵', militaryIntel: '偵', talent: '材', defend: '防', train: '訓',
};

const INTEL_CMDS = ['intel', 'diplomacyIntel', 'militaryIntel'];

export function openCommandFlow(app: UiApp, category: Cat, cityId: number): void {
  const state = getState(app);
  if (!state) return;
  const city = state.cities[cityId];
  if (!city) return;
  const specs = commandSpecs().filter(c => c.category === category);
  const draft: Draft = { commandId: null };
  let stepIndex = 0;
  let steps: Step[] = [{ kind: 'command' }];
  const before = snapshotCity(state, cityId);

  const modal = app.modal.open({
    title: CATEGORY_META[category].name + ' 命 令',
    subtitle: city.name,
    width: 1000,
    className: 'cmd-modal',
    body: '',
  });

  function snapshotCity(s: any, id: number) {
    const c = s.cities[id];
    return c ? { gold: c.gold, rice: c.rice, population: c.population, production: c.production, publicOrder: c.publicOrder, taxRate: c.taxRate, defense: c.defense, troops: c.troops, weapons: c.weapons, morale: c.morale } : null;
  }

  // ----- 流程定義 -----
  function needsOfficer(cmd: string): boolean { return !INTEL_CMDS.includes(cmd) && cmd !== 'educate'; }

  function optionSteps(d: Draft): OptionStep[] {
    if (!d.commandId) return [];
    const list: OptionStep[] = [];
    if (d.commandId === 'scheme') {
      list.push({ key: 'schemeType', title: '選擇計策', choices: [
        { value: '離間', label: '離間', desc: '降低敵將忠誠，甚至使其離反。成功率最高。' },
        { value: '暗殺', label: '暗殺', desc: '奪取敵將性命，失敗則徳望受損。' },
        { value: '火計', label: '火計', desc: '焚燒敵城米糧、金與產業。' },
      ] });

    }
    if (d.commandId === 'alliance') {
      list.push({ key: 'allianceMethod', title: '同盟方法', choices: [
        { value: '貢物', label: '貢物', desc: '贈送金錢，金額越高越易成功。' },
        { value: '説得', label: '説得', desc: '以知力與君主徳説服對方。' },
      ] });
    }
    if (d.commandId === 'talent') {
      list.push({ key: 'talentType', title: '人材命令', choices: [
        { value: '探索', label: '探索', desc: '本城或他城在野武將（他城較難，德高者較易）' },
        { value: '拉攏', label: '拉攏', desc: '敵方武將倒戈' },
      ] });

    }

    if (d.commandId === 'weapons') {
      list.push({ key: 'weaponName', title: '選購武器', choices: weaponOptions().map(w => ({ value: w.value, label: w.label, desc: w.desc, cost: w.cost })) });
    }
    if (d.commandId === 'transport') {
      list.push({ key: 'transportKind', title: '輸送內容', choices: [
        { value: '金', label: '金一萬', desc: '運送金 10,000。' },
        { value: '米', label: '米一萬', desc: '運送米 10,000。' },
        { value: '金米', label: '金米各萬', desc: '同時運送金與米各 10,000，行軍距離縮短最多。' },
      ] });
    }
    return list;
  }

  function targetKind(d: Draft): 'ownCity' | 'enemyCity' | 'city' | 'ownOfficer' | 'enemyOfficer' | null {
    if (!d.commandId) return null;
    switch (d.commandId) {
      case 'transfer': case 'transport': return 'ownCity';
      case 'appoint': case 'educate': case 'weapons': return 'ownOfficer';
      case 'recruit': case 'train': return null;
      case 'intel': return 'city';
      case 'diplomacyIntel': case 'militaryIntel': return 'enemyCity';
      case 'alliance': return 'enemyCity';
      case 'scheme': return 'enemyCity';
      case 'talent': return d.talentType === '拉攏' ? 'enemyCity' : 'city';
      case 'borrow': case 'repay': return null;
      case 'develop': case 'welfare': case 'defend': case 'tax': return null;
      default: return null;
    }
  }

  function amountCfg(d: Draft): AmountCfg | null {
    const s = getState(app)!;
    const c = s.cities[cityId];
    switch (d.commandId) {
      case 'develop': case 'welfare': case 'defend': {
        const max = Math.max(100, Math.min(c.gold, 30000));
        return { label: '預算', unit: '金', min: 100, max, step: 100, default: Math.min(1000, max), presets: [500, 1000, 2000, 5000], hint: `城中可動用金 ${fmt(c.gold)}` };
      }
      case 'educate': {
        const max = Math.max(10, Math.min(c.gold, 20000));
        return { label: '教育費', unit: '金', min: 10, max, step: 10, default: Math.min(300, max), presets: [100, 300, 500, 1000], hint: `忠誠度提升量受知力與費用影響；城中金 ${fmt(c.gold)}` };
      }
      case 'tax': return { label: '稅率', unit: '%', min: 0, max: 99, step: 1, default: c.taxRate, presets: [20, 40, 60, 80], hint: '稅率超過 45 時，收稅會降低統治度。' };
      case 'recruit': {
        const max = Math.max(300, Math.min(Math.floor(c.gold), 30000));
        return { label: '徵兵預算', unit: '金', min: 300, max, step: 100, default: Math.min(3000, max), presets: [1000, 3000, 5000, 10000], hint: `每 100 兵需 300 金 · 可動用金 ${fmt(c.gold)}` };
      }


      case 'borrow': {
        const allies = s.factions[state.playerFaction].alliances;
        return { label: '借款金額', unit: '金', min: 100, max: 30000, step: 100, default: 1000, presets: [1000, 3000, 5000, 10000], hint: allies.length ? `向同盟國 ${esc(allies[0])} 借款，每月計息` : '尚無同盟國，無法借款' };
      }
      case 'repay': {
        const loan = s.flags['loan'] as { faction: string; amount: number } | undefined;
        const max = Math.max(100, Math.min(c.gold, Math.round(loan?.amount || 0)));
        return { label: '還款金額', unit: '金', min: 0, max, step: 100, default: Math.min(max, Math.round(loan?.amount || 0)), presets: [1000, 3000, 5000], hint: loan ? `欠 ${loan.faction} ${fmt(loan.amount)} 金（含息）` : '目前沒有借款' };
      }
      default: return null;
    }
  }

  function fixedCost(d: Draft): { label: string; value: number } | null {
    const s = getState(app)!;
    const c = s.cities[cityId];
    switch (d.commandId) {
      case 'transport': return { label: '輸送物資', value: 10000 };
      case 'weapons': return { label: '武器價格', value: WEAPONS.find(w => w.name === d.weaponName)?.price || 0 };
      case 'scheme': return d.schemeType === '暗殺' ? { label: '暗殺費用', value: d.schemeMethod === '埋伏之毒' ? 800 : 1500 } : { label: '計策費用', value: 0 };
      case 'train': return { label: '訓練費用', value: Math.round((s.officers[d.officerId!]?.troops || 0) * 0.1) };
      default: return null;
    }
  }

  function computeSteps(): Step[] {
    const out: Step[] = [{ kind: 'command' }];
    for (const opt of optionSteps(draft)) out.push({ kind: 'option', key: opt.key });
    if (draft.commandId && needsOfficer(draft.commandId)) out.push({ kind: 'officer' });
    if (draft.commandId && targetKind(draft)) out.push({ kind: 'target' });
    if (draft.commandId && amountCfg(draft)) out.push({ kind: 'amount' });
    out.push({ kind: 'confirm' });
    return out;
  }

  function syncSteps(): void {
    const prev = steps[stepIndex];
    steps = computeSteps();
    if (stepIndex >= steps.length) stepIndex = steps.length - 1;
    // 若上一步是 option 而選項改變流程，交由呼叫端控制步進
  }

  // ----- 渲染 -----
  function render(): void {
    const s = getState(app);
    if (!s) { modal.close(); return; }
    const c = s.cities[cityId];
    const step = steps[stepIndex];
        const groupOf: Record<string, number> = { command: 0, option: 1, target: 1, officer: 2, amount: 2, confirm: 3 };
    const activeGroup = groupOf[step.kind] ?? 0;
    const stepLabels = ['命令', '對象', '執行', '確認'];
    let stepsHtml = '';
    stepLabels.forEach((label, i) => { stepsHtml += '<span class="cf-step ' + (i === activeGroup ? 'active' : '') + (i < activeGroup ? ' done' : '') + '"><i></i><b>' + label + '</b></span>'; });
const body = `
      <div class="cf-shell">
        <div class="cf-top">
          <div class="cf-city">${flagHtml(app, c.faction)}<b class="serif">${esc(c.name)}</b><span>${esc(c.region)}</span></div>
          <div class="cf-steps">${stepsHtml}</div>

          <div class="cf-resource"><span>金</span><b>${fmt(c.gold)}</b><span>米</span><b>${fmt(c.rice)}</b></div>
        </div>
        <div class="cf-body">${renderStep(step, s)}</div>
        <div class="cf-actions">
          <button class="btn ghost" data-cf="back" type="button">${stepIndex === 0 ? '取 消' : '◀ 上一步'}</button>
          <div class="cf-action-mid">${hintText(step, s)}</div>
          ${step.kind === 'command' ? '' : step.kind === 'confirm'
            ? `<button class="btn primary modal-btn" data-cf="exec" type="button">執 行</button>`
            : `<button class="btn primary modal-btn" data-cf="next" type="button" ${canNext(step) ? '' : 'disabled'}>下一步 ▶</button>`}
        </div>
      </div>`;
    modal.setBody(body);
    bindBody();
  }

  function renderStep(step: Step, s: any): string {
    if (step.kind === 'command') return renderCommandList(s);
    if (step.kind === 'option') return renderOption(step.key!, s);
    if (step.kind === 'officer') return renderOfficerPick(s);
    if (step.kind === 'target') return renderTargetPick(s);
    if (step.kind === 'amount') return renderAmount(s);
    return renderConfirm(s);
  }

  function renderCommandList(s: any): string {
    const available = INTEL_CMDS.includes(draft.commandId || '') ? cityOfficers(s, cityId).length : availableOfficers(s, cityId).length;
    return `
      <div class="cf-cmd-wrap">
        <div class="cf-cmd-list">
          ${specs.map(sp => `<button class="cf-cmd ${draft.commandId === sp.id ? 'active' : ''}" data-cmd="${sp.id}" type="button">
            <span class="cf-cmd-ico serif">${esc(CMD_ICONS[sp.id] || sp.name.slice(0, 1))}</span>
            <span class="cf-cmd-name serif">${esc(sp.name)}</span>
            <span class="cf-cmd-cost">${esc(sp.costLabel || '')}</span>
          </button>`).join('')}
        </div>
        <div class="cf-cmd-detail">
          ${draft.commandId ? `
            <div class="cfd-head"><h3 class="serif">${esc(specs.find(x => x.id === draft.commandId)?.name || '')}</h3>
              <span class="cfd-cost">${esc(specs.find(x => x.id === draft.commandId)?.costLabel || '')}</span></div>
            <p class="cfd-desc">${esc(specs.find(x => x.id === draft.commandId)?.description || '')}</p>
            ${specs.find(x => x.id === draft.commandId)?.detail ? `<p class="cfd-detail">${esc(specs.find(x => x.id === draft.commandId)?.detail || '')}</p>` : ''}
            <dl class="cfd-meta">
              <div><dt>目標</dt><dd>${targetLabel(draft.commandId!)}</dd></div>
              <div><dt>可派武將</dt><dd>${INTEL_CMDS.includes(draft.commandId) ? '情報不消耗行動' : available + ' 名'}</dd></div>
              <div><dt>本月已行動</dt><dd>${s.spentOfficers.length} 名</dd></div>
            </dl>
` :
            ''}
        </div>
      </div>`;
  }

  function targetLabel(cmd: string): string {
    switch (cmd) {
      case 'transfer': case 'transport': return '本國城池';
      case 'appoint': case 'educate': return '本城武將';
      case 'weapons': return '本城武將';
      case 'intel': return '任意城池';
      case 'diplomacyIntel': case 'militaryIntel': return '他國城池';
      case 'alliance': return '他國城池（其君主）';
      case 'scheme': return '敵方城池';
      case 'talent': return draft.talentType === '拉攏' ? '敵方城池' : '探索城池（本城或他城）';
      case 'recruit': case 'train': return '執行武將本人';
      case 'borrow': case 'repay': return '同盟國';
      default: return '本城';
    }
  }

  function renderOption(key: string, s: any): string {
    const opts = optionSteps(draft);
    const opt = opts.find(o => o.key === key);
    if (!opt) return '';
    const cur = (draft as any)[key];
    return `
      <div class="cf-pick-head"><h3 class="serif">${esc(opt.title)}</h3></div>
      <div class="cf-options">
        ${opt.choices.map(ch => `<button class="cf-option ${cur === ch.value ? 'active' : ''}" data-opt="${key}" data-val="${esc(ch.value)}" type="button">
          <div class="co-head"><b class="serif">${esc(ch.label)}</b>${ch.cost ? `<span class="co-cost">${fmt(ch.cost)} 金</span>` : ''}</div>
          ${ch.desc ? `<p>${esc(ch.desc)}</p>` : ''}
          ${cur === ch.value ? '<span class="co-check">◆ 已選</span>' : ''}
        </button>`).join('')}
      </div>`;
  }

  // 統一的武將屬性顯示：智、武、德、體、忠
  function officerChips(o: any): string {
    return '<span class="cf-chips">'
      + '<span class="cf-chip"><i>智</i><b>' + o.stats.intellect + '</b></span>'
      + '<span class="cf-chip"><i>武</i><b>' + o.stats.might + '</b></span>'
      + '<span class="cf-chip"><i>德</i><b>' + o.stats.virtue + '</b></span>'
      + '<span class="cf-chip"><i>體</i><b>' + Math.round(o.stamina) + '</b><em>/' + o.maxStamina + '</em></span>'
      + '<span class="cf-chip"><i>忠</i><b>' + o.loyalty + '</b></span>'
      + '</span>';
  }

  type OfficerSortKey = '' | 'intellect' | 'might' | 'virtue' | 'stamina' | 'loyalty';
  let officerSortKey: OfficerSortKey = '';

  function sortedOfficers(list: any[]): any[] {
    if (!officerSortKey) return list;
    const key = officerSortKey;
    return [...list].sort((a, b) => {
      if (key === 'stamina') return (b.stamina / Math.max(1, b.maxStamina)) - (a.stamina / Math.max(1, a.maxStamina));
      if (key === 'loyalty') return b.loyalty - a.loyalty;
      return ((b.stats as any)[key] ?? 0) - ((a.stats as any)[key] ?? 0);
    });
  }

  function sortBar(): string {
    const items: { key: OfficerSortKey; label: string }[] = [
      { key: '', label: '默認' }, { key: 'intellect', label: '智' }, { key: 'might', label: '武' },
      { key: 'virtue', label: '德' }, { key: 'stamina', label: '體' }, { key: 'loyalty', label: '忠' },
    ];
    let html = '<div class="cf-sort"><span class="cf-sort-label">排序</span>';
    for (const i of items) html += '<button class="cf-sort-btn ' + (officerSortKey === i.key ? 'active' : '') + '" data-sort="' + i.key + '" type="button">' + i.label + '</button>';
    return html + '</div>';
  }

  function renderOfficerPick(s: any): string {
    const list = draft.commandId && needsOfficer(draft.commandId) ? availableOfficers(s, cityId) : [];
    const cmd = draft.commandId || '';
    let html = '<div class="cf-pick-head"><h3 class="serif">選擇執行武將</h3></div>' + sortBar();
    if (!list.length) {
      return html + '<div class="cf-empty-block serif">此城已無可執行命令的武將。<p>所有武將本月皆已行動，或請使用情報命令。</p></div>';
    }
    html += '<div class="cf-officers">';
    for (const o of sortedOfficers(list)) {
      const rel = relevantStat(cmd, o);
      html += '<button class="cf-officer ' + (draft.officerId === o.id ? 'active' : '') + '" data-officer="' + o.id + '" type="button">'
        + portraitHtml(app, o.name, 46)
        + '<div class="cfo-id"><b class="serif">' + esc(o.name) + '</b><small>Lv' + o.level + ' · 適性 ' + rel.label + ' ' + rel.value + '</small></div>'
        + '<div class="cfo-stats">' + officerChips(o) + '</div>'
        + '<div class="cfo-bar"><i style="width:' + clamp(o.stamina / Math.max(1, o.maxStamina) * 100, 0, 100) + '%"></i></div>'
        + '</button>';
    }
    html += '</div>';
    return html;
  }

  function relevantStat(cmd: string, o: any): { label: string; value: number } {
    if (['develop', 'welfare', 'educate', 'talent', 'scheme', 'alliance', 'intel', 'defend'].includes(cmd)) return { label: '知力', value: o.stats.intellect };
    if (['recruit', 'train', 'weapons', 'transfer'].includes(cmd)) return { label: '武力', value: o.stats.might };
    return { label: '徳', value: o.stats.virtue };
  }

  function renderTargetPick(s: any): string {
    const kind = targetKind(draft);
    if (!kind) return '';
    if (kind === 'ownCity' || kind === 'city' || kind === 'enemyCity') {
      let cities = Object.values(s.cities) as any[];
      if (kind === 'ownCity') cities = cities.filter(c => c.faction === s.playerFaction && c.id !== cityId);
      if (kind === 'enemyCity') cities = cities.filter(c => c.faction && c.faction !== s.playerFaction);
      cities = cities.sort((a, b) => a.id - b.id);
      const isTalentExplore = draft.commandId === 'talent' && draft.talentType !== '拉攏';
      const wildCount: Record<number, number> = {};
      if (isTalentExplore) {
        for (const o of Object.values(s.officers) as any[]) {
          if (!o.faction && o.status === 'active' && o.city != null) wildCount[o.city] = (wildCount[o.city] || 0) + 1;
        }
      }
      return `
        <div class="cf-pick-head"><h3 class="serif">${kind === 'ownCity' ? '選擇目的地城池' : kind === 'enemyCity' ? '選擇目標城池（敵國）' : isTalentExplore ? '選擇探索城池' : '選擇查看城池'}</h3>
          <p>${kind === 'ownCity' ? '僅能調往本國城池。' : kind === 'enemyCity' ? '選擇敵方城池作為目標。' : isTalentExplore ? '可在本城或他城尋找在野武將；他城較難，德望越高越易成功。' : '情報不消耗武將行動，次數不限。'}</p></div>
        ${cities.length ? `<div class="cf-cities">${cities.map(c => `
          <button class="cf-city ${draft.targetCity === c.id ? 'active' : ''} ${isTalentExplore && !wildCount[c.id] ? 'disabled' : ''}" data-target-city="${c.id}" type="button" ${isTalentExplore && !wildCount[c.id] ? 'disabled' : ''}>
            ${flagHtml(app, c.faction)}
            <span class="cfc-name serif">${String(c.id).padStart(2, '0')} ${esc(c.name)}</span>
            <span class="cfc-region">${esc(c.region)}</span>
            <span class="cfc-faction" style="color:${factionColor(app, c.faction)}">${esc(c.faction || '空城')}</span>
            <span class="cfc-stats">兵 ${fmt(c.troops)} · 金 ${fmtWan(c.gold)} · 米 ${fmtWan(c.rice)} · 防 ${c.defense}%${isTalentExplore ? ' · 在野 ' + (wildCount[c.id] || 0) : ''}</span>
          </button>`).join('')}</div>` : '<div class="cf-empty-block serif">沒有可選擇的城池。</div>'}`;
    }
    if (kind === 'ownOfficer') {
      const officers = cityOfficers(s, cityId);
      const cmdId = draft.commandId || '';
      const head = cmdId === 'educate' ? '選擇教育對象' : cmdId === 'appoint' ? '選擇任命對象' : cmdId === 'weapons' ? '選擇配備武將' : '選擇對象武將';
      const sub = cmdId === 'educate'
        ? '提升該武將忠誠（自動由城中最具德望者教導），不需另選執行武將。'
        : '可選擇本城任一武將（包含本月已行動者）。';
      let html = '<div class="cf-pick-head"><h3 class="serif">' + head + '</h3><p>' + sub + '</p></div>' + sortBar();
      if (!officers.length) return html + '<div class="cf-empty-block serif">此城暫無武將。</div>';
      html += '<div class="cf-officers">';
      for (const o of sortedOfficers(officers)) {
        html += '<button class="cf-officer ' + (draft.targetOfficer === o.id ? 'active' : '') + '" data-target-officer="' + o.id + '" type="button">'
          + portraitHtml(app, o.name, 42)
          + '<div class="cfo-id"><b class="serif">' + esc(o.name) + '</b><small>Lv' + o.level + ' · ' + (o.faction ? '忠 ' + o.loyalty : '在野') + ' · 兵 ' + fmt(o.troops) + '</small></div>'
          + '<div class="cfo-stats">' + officerChips(o) + '</div>'
          + '</button>';
      }
      return html + '</div>';
    }
    // 敵方武將
    let enemy = Object.values(s.officers).filter((o: any) => o.faction && o.faction !== s.playerFaction && o.status !== 'dead') as any[];
    enemy = sortedOfficers(enemy);
    let html = '<div class="cf-pick-head"><h3 class="serif">選擇目標敵將</h3><p>依敵將忠誠、智力與武力判定成敗；智力 90 以上之敵將難以計取。</p></div>' + sortBar();
    if (!enemy.length) return html + '<div class="cf-empty-block serif">目前沒有可作為目標的敵方武將。</div>';
    html += '<div class="cf-officers cf-enemy-officers">';
    for (const o of enemy) {
      const ec = o.city != null ? s.cities[o.city] : null;
      html += '<button class="cf-officer ' + (draft.targetOfficer === o.id ? 'active' : '') + '" data-target-officer="' + o.id + '" type="button">'
        + portraitHtml(app, o.name, 40)
        + '<div class="cfo-id"><b class="serif">' + esc(o.name) + '</b><small>' + esc(o.faction) + '軍' + (ec ? ' · ' + esc(ec.name) : '') + '</small></div>'
        + '<div class="cfo-stats">' + officerChips(o) + '</div>'
        + '</button>';
    }
    return html + '</div>';
  }

  function renderAmount(s: any): string {
    const cfg = amountCfg(draft)!;
    if (draft.amount == null) draft.amount = cfg.default;
    const v = clamp(Math.round(draft.amount), cfg.min, cfg.max);
    draft.amount = v;
    const cost = fixedCost(draft);
    const goldCost = ['develop', 'welfare', 'defend', 'educate', 'alliance', 'talent'].includes(draft.commandId || '') ? v : draft.commandId === 'recruit' ? v : (cost?.value || 0);
    return `
      <div class="cf-pick-head"><h3 class="serif">${esc(cfg.label)}</h3><p>${esc(cfg.hint || '')}</p></div>
      <div class="cf-amount">
        <button class="amt-btn" data-amt="-10" type="button">−10</button>
        <button class="amt-btn" data-amt="-1" type="button">−</button>
        <div class="amt-display serif"><b>${fmt(v)}</b><span>${esc(cfg.unit)}</span></div>
        <button class="amt-btn" data-amt="1" type="button">＋</button>
        <button class="amt-btn" data-amt="10" type="button">＋10</button>
      </div>
      <input class="amt-range" type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" value="${v}" data-amt-range />
      <div class="amt-presets">
        ${cfg.presets.filter(p => p >= cfg.min && p <= cfg.max).map(p => `<button class="amt-preset ${v === p ? 'active' : ''}" data-amt-set="${p}" type="button">${fmt(p)}</button>`).join('')}
        <button class="amt-preset" data-amt-set="${cfg.max}" type="button">最大 ${fmt(cfg.max)}</button>
      </div>
      <div class="amt-summary">
        <div><span>所需金</span><b class="serif ${goldCost > s.cities[cityId].gold ? 'bad' : ''}">${fmt(goldCost)}</b></div>
        <div><span>城中金</span><b class="serif">${fmt(s.cities[cityId].gold)}</b></div>
        ${draft.commandId === 'recruit' ? `<div><span>可徵兵數</span><b class="serif">${fmt(Math.floor(v / 3 / 100) * 100)}</b></div>` : ''}
        ${draft.commandId === 'tax' ? `<div><span>收入影響</span><b class="serif">${v > 45 ? '統治度下降' : '平穩'}</b></div>` : ''}
      </div>`;
  }

  function renderConfirm(s: any): string {
    const sp = specs.find(x => x.id === draft.commandId);
    const paperImg = assetUrl(app, 'paper_texture');
    const paperStyle = paperImg ? 'style="background-image:linear-gradient(180deg,rgba(10,8,6,.55),rgba(10,8,6,.72)),url(\'' + paperImg + '\')"' : '';
    const officer = draft.officerId != null ? s.officers[draft.officerId] : null;
    const targetCity = draft.targetCity != null ? s.cities[draft.targetCity] : null;
    const targetOfficer = draft.targetOfficer != null ? s.officers[draft.targetOfficer] : null;
    const cfg = amountCfg(draft);
    const cost = fixedCost(draft);
    let costValue = 0; let costLabel = '費用';
    if (cfg) { costLabel = cfg.label; costValue = draft.amount || 0; }
    if (cost) { costLabel = cost.label; costValue = cost.value; }
    if (draft.commandId === 'recruit') { costLabel = '徵兵預算'; costValue = draft.amount || 0; }
    const gold = s.cities[cityId].gold;
    const notEnough = costValue > gold;
    return `
      <div class="cf-confirm cf-paper" ${paperStyle}>
        <div class="cf-confirm-seal serif">命</div>
        <h3 class="serif">確認命令</h3>
        <div class="cf-summary">
          <div><span>命令</span><b class="serif">${esc(sp?.name || '')}${optionSummary() ? ' · ' + esc(optionSummary()) : ''}</b></div>
          <div><span>城池</span><b class="serif">${esc(s.cities[cityId].name)}</b></div>
          ${officer ? `<div><span>執行武將</span><b class="serif">${esc(officer.name)} <em>Lv${officer.level} · 體力 ${Math.round(officer.stamina)}</em></b></div>` : ''}
          ${targetCity ? `<div><span>目標城池</span><b class="serif">${esc(targetCity.name)}（${esc(targetCity.faction || '空城')}）</b></div>` : ''}
          ${targetOfficer ? `<div><span>目標武將</span><b class="serif">${esc(targetOfficer.name)}（${esc(targetOfficer.faction || '在野')}軍）</b></div>` : ''}
          ${cfg ? `<div><span>${esc(cfg.label)}</span><b class="serif">${fmt(draft.amount)} ${cfg.unit}</b></div>` : ''}
          ${(cost || draft.commandId === 'recruit') && costValue ? `<div><span>${esc(costLabel)}</span><b class="serif ${notEnough ? 'bad' : ''}">${fmt(costValue)} 金${notEnough ? '（不足）' : ''}</b></div>` : ''}
        </div>
        ${notEnough ? '<p class="cf-warn serif">城中金不足</p>' : ''}
      </div>`;
  }

  function optionSummary(): string {
    if (draft.commandId === 'scheme') return draft.schemeType + (draft.schemeMethod ? ' · ' + draft.schemeMethod : '');
    if (draft.commandId === 'alliance') return draft.allianceMethod || '';
    if (draft.commandId === 'talent') return draft.talentType + (draft.talentMethod ? ' · ' + draft.talentMethod : '');
    if (draft.commandId === 'appoint') return draft.appointRole || '';
    if (draft.commandId === 'weapons') return draft.weaponName || '';
    if (draft.commandId === 'transport') return draft.transportKind || '';
    return '';
  }

  function hintText(step: Step, s: any): string {
    if (step.kind === 'command') return '';
    if (step.kind === 'option') return '請選擇一項';
    if (step.kind === 'officer') return draft.officerId ? '已選擇武將' : '請選擇執行武將';
    if (step.kind === 'target') return (draft.targetCity || draft.targetOfficer) ? '已選擇目標' : '請選擇目標';
    if (step.kind === 'amount') return '方向鍵可微調數額';
    return '確認無誤後執行';
  }

  function canNext(step: Step): boolean {
    if (step.kind === 'option') return !!(draft as any)[step.key!];
    if (step.kind === 'officer') return draft.officerId != null;
    if (step.kind === 'target') return draft.targetCity != null || draft.targetOfficer != null;
    if (step.kind === 'amount') {
      const cfg = amountCfg(draft);
      if (!cfg) return true;
      return draft.amount != null && draft.amount >= cfg.min && draft.amount <= cfg.max;
    }
    return true;
  }

  // ----- 互動 -----
  function bindBody(): void {
    const root = modal.body;
    root.querySelectorAll<HTMLButtonElement>('[data-cmd]').forEach(b => {
      b.addEventListener('click', () => {
        draft.commandId = b.dataset.cmd!;
        draft.schemeType = draft.schemeMethod = draft.allianceMethod = draft.talentType = draft.talentMethod = draft.appointRole = draft.weaponName = draft.transportKind = undefined;
        draft.officerId = draft.targetCity = draft.targetOfficer = undefined;
        draft.amount = undefined;
        steps = computeSteps();
        stepIndex = 1;
        if (steps.length === 1) stepIndex = 0;
        render();
      });
      b.addEventListener('mouseenter', () => {
        if (draft.commandId !== b.dataset.cmd) { draft.commandId = b.dataset.cmd!; const list = root.querySelector('.cf-cmd-detail'); if (list && stepIndex === 0) { list.outerHTML = renderCommandDetailOnly(); } }
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-opt]').forEach(b => {
      b.addEventListener('click', () => {
        const key = b.dataset.opt as keyof Draft;
        (draft as any)[key] = b.dataset.val;
        if (key === 'schemeType') { draft.schemeMethod = undefined; draft.targetOfficer = undefined; draft.targetCity = undefined; }
        if (key === 'talentType') { draft.talentMethod = undefined; draft.targetOfficer = undefined; }
        if (key === 'allianceMethod' || key === 'talentMethod') draft.amount = undefined;
        steps = computeSteps();
        stepIndex = Math.min(stepIndex + 1, steps.length - 1);
        render();
      });
    });
    root.querySelectorAll<HTMLButtonElement>('[data-sort]').forEach(b => b.addEventListener('click', () => {
      officerSortKey = (b.dataset.sort || '') as OfficerSortKey;
      render();
    }));
    root.querySelectorAll<HTMLButtonElement>('[data-officer]').forEach(b => b.addEventListener('click', () => {
      draft.officerId = Number(b.dataset.officer);
      // 重新標記選中
      root.querySelectorAll('[data-officer]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updateActionEnabled();
    }));
    root.querySelectorAll<HTMLButtonElement>('[data-target-city]').forEach(b => b.addEventListener('click', () => {
      draft.targetCity = Number(b.dataset.targetCity);
      draft.targetOfficer = undefined;
      root.querySelectorAll('[data-target-city]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updateActionEnabled();
    }));
    root.querySelectorAll<HTMLButtonElement>('[data-target-officer]').forEach(b => b.addEventListener('click', () => {
      draft.targetOfficer = Number(b.dataset.targetOfficer);
      draft.targetCity = undefined;
      root.querySelectorAll('[data-target-officer]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updateActionEnabled();
    }));
    root.querySelectorAll<HTMLButtonElement>('[data-amt]').forEach(b => b.addEventListener('click', () => {
      const cfg = amountCfg(draft);
      if (!cfg) return;
      const delta = Number(b.dataset.amt);
      draft.amount = clamp((draft.amount || cfg.default) + (delta >= 10 ? Math.round(cfg.step * 10) : cfg.step) * Math.sign(delta), cfg.min, cfg.max);
      render();
    }));
    root.querySelectorAll<HTMLButtonElement>('[data-amt-set]').forEach(b => b.addEventListener('click', () => {
      draft.amount = Number(b.dataset.amtSet); render();
    }));
    const range = root.querySelector<HTMLInputElement>('[data-amt-range]');
    range?.addEventListener('input', () => { draft.amount = Number(range.value); render(); });
    root.querySelectorAll<HTMLButtonElement>('[data-cf]').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.cf;
      if (act === 'back') {
        if (stepIndex === 0) modal.close();
        else { stepIndex--; syncSteps(); render(); }
      } else if (act === 'next') {
        if (!canNext(steps[stepIndex])) return;
        stepIndex = Math.min(stepIndex + 1, steps.length - 1);
        render();
      } else if (act === 'exec') {
        execute();
      }
    }));
    const actButtons = modal.body.querySelectorAll('.cf-actions .btn');
    modal.setFooter('');
  }

  function renderCommandDetailOnly(): string {
    const sp = specs.find(x => x.id === draft.commandId);
    if (!sp) return '<div class="cf-cmd-detail"></div>';
    return `<div class="cf-cmd-detail">
      <div class="cfd-head"><h3 class="serif">${esc(sp.name)}</h3><span class="cfd-cost">${esc(sp.costLabel || '')}</span></div>
      <p class="cfd-desc">${esc(sp.description)}</p>
      ${sp.detail ? `<p class="cfd-detail">${esc(sp.detail)}</p>` : ''}
      <dl class="cfd-meta"><div><dt>目標</dt><dd>${targetLabel(sp.id)}</dd></div><div><dt>可派武將</dt><dd>${INTEL_CMDS.includes(sp.id) ? '情報不消耗行動' : availableOfficers(getState(app)!, cityId).length + ' 名'}</dd></div></dl>
      <div class="cfd-hint">點擊命令即進入下一步；情報命令不消耗武將行動。</div></div>`;
  }

  function updateActionEnabled(): void {
    const nextBtn = modal.body.querySelector<HTMLButtonElement>('[data-cf="next"]');
    if (nextBtn) nextBtn.disabled = !canNext(steps[stepIndex]);
    const hint = modal.body.querySelector('.cf-action-mid');
    if (hint) hint.textContent = hintText(steps[stepIndex], getState(app));
  }

  // ----- 執行 -----
  function execute(): void {
    const s = getState(app);
    if (!s) return;
    const cmd = draft.commandId!;
    const sp = specs.find(x => x.id === cmd);
    const isIntel = INTEL_CMDS.includes(cmd);
    let officerId = draft.officerId;
    if (cmd === 'educate') {
      const c = s.cities[cityId];
      const avail = availableOfficers(s, cityId).filter(o => o.id !== draft.targetOfficer);
      avail.sort((a, b) => b.stats.virtue - a.stats.virtue);
      if (avail.length) officerId = avail[0].id;
      else {
        const pool = cityOfficers(s, cityId).filter(o => o.id !== draft.targetOfficer);
        pool.sort((a, b) => b.stats.virtue - a.stats.virtue);
        officerId = pool[0]?.id ?? c.governor ?? null;
      }
      if (officerId == null) {
        modal.setBody('<div class="cf-result fail"><div class="result-seal serif red">敗</div><h3 class="serif">教育執行失敗</h3><p class="result-msg serif">本城已無可執行教育的武將（皆已行動）。</p><div class="result-actions"><button class="btn primary modal-btn" data-res="back" type="button">返回修改</button></div></div>');
        return;
      }
    }
    if (officerId == null) {
      const c = s.cities[cityId];
      officerId = c.governor ?? cityOfficers(s, cityId)[0]?.id ?? rulerFallback(s);
    }
    const req: UiCommandRequest = {
      command: cmd, cityId, officerId: officerId!,
      targetCity: draft.targetCity, targetOfficer: draft.targetOfficer,
      amount: draft.amount,
    };
    // 把子選項併入 request（引擎可選擇使用；UI 兜底會讀取）
    if (draft.schemeType) { req.option = draft.schemeType; req.scheme = draft.schemeType as any; }
    if (draft.appointRole) req.option = draft.appointRole;
    if (draft.weaponName) req.option = draft.weaponName;
    if (draft.transportKind) req.option = draft.transportKind;
    if (draft.talentType) req.option = draft.talentType;
    if (draft.allianceMethod) req.option = draft.allianceMethod;

    if (cmd === 'weapons') req.amount = weaponOptions().find(w => w.value === draft.weaponName)?.cost || 500;
    if (cmd === 'recruit' || cmd === 'train') req.targetOfficer = officerId;

    // 執行前快照
    const beforeCity = snapshotCity(s, cityId);
    const targetCityBefore = draft.targetCity ? snapshotCity(s, draft.targetCity) : null;
    const targetOfficerBefore = draft.targetOfficer ? JSON.parse(JSON.stringify(s.officers[draft.targetOfficer])) : null;
    const beforeOfficers = JSON.stringify(Object.fromEntries(Object.values(s.officers).map((o: any) => [o.id, { l: o.loyalty, s: o.stamina, t: o.troops, st: o.status, f: o.faction, c: o.city }])));

    const { result, fallback } = applyCommand(app, req);
    app.store.setState(s);

    if (!result.ok) {
      renderResult({
        ok: false, message: result.message, cmdName: sp?.name || cmd, officerName: s.officers[officerId!]?.name || '',
        officerId: result.officerId,
        executorId: officerId!,
        beforeCity, afterCity: snapshotCity(s, cityId),
      });
      return;
    }
    // 事件處理
    for (const ev of result.events || []) {
      if (ev.type === 'log' && ev.text) {
        if (!s.log.some(l => l.text === ev.text)) {
          s.log.unshift({ id: (s.log[0]?.id || 0) + 1, year: s.year, month: s.month, text: ev.text!, tone: ev.tone || 'info' });
        }
      }
      if (ev.type === 'toast' && ev.text) app.store.toast(ev.text, ev.tone as any);
    }
    app.store.setState(s);
    renderResult({
      ok: true, message: result.message, cmdName: sp?.name || cmd, officerName: s.officers[officerId!]?.name || '',
      beforeCity, afterCity: snapshotCity(s, cityId), targetCityBefore, targetCityAfter: draft.targetCity ? snapshotCity(s, draft.targetCity) : null,
      targetOfficerBefore, targetOfficerAfter: draft.targetOfficer ? s.officers[draft.targetOfficer] : null,
      isIntel, fallback, officerId: result.officerId, executorId: officerId!,
    });
  }

  function rulerFallback(s: any): number {
    return s.factions[s.playerFaction]?.rulerId ?? Object.keys(s.officers).map(Number)[0];
  }

  function resultOfficerCard(o: any, label: string, note: string): string {
    if (!o) return '';
    const st = getState(app);
    const fac = st && o.faction ? (st.factions[o.faction]?.name || o.faction) : '在野';
    return '<div class="res-officer-item">'
      + '<div class="roi-head"><span class="roi-tag">' + label + '</span>' + (note ? '<em>' + note + '</em>' : '') + '</div>'
      + '<div class="roi-body">' + portraitHtml(app, o.name, 62)
      + '<div class="roi-info"><b class="serif">' + esc(o.name) + '</b>'
      + '<span>Lv' + o.level + ' · ' + esc(fac) + ' · 忠 ' + o.loyalty + '</span>'
      + '<div class="roi-chips">' + officerChips(o) + '</div>'
      + '</div></div></div>';
  }

  function renderResult(r: any): void {
    const diffs: string[] = [];
    const stNow = getState(app)!;
    const cardList: string[] = [];
    const execId = r.executorId != null ? r.executorId : draft.officerId;
    if (execId != null && stNow.officers[execId]) {
      cardList.push(resultOfficerCard(stNow.officers[execId], draft.commandId === 'educate' ? '教導（自動）' : '執行武將', ''));
    }
    if (draft.targetOfficer != null && stNow.officers[draft.targetOfficer]) {
      let tnote = '';
      if (r.targetOfficerBefore && r.targetOfficerAfter && r.targetOfficerBefore.loyalty !== r.targetOfficerAfter.loyalty) {
        tnote = '忠誠 ' + r.targetOfficerBefore.loyalty + ' → ' + r.targetOfficerAfter.loyalty;
      }
      cardList.push(resultOfficerCard(stNow.officers[draft.targetOfficer], '對象武將', tnote));
    }
    if (r.officerId != null && stNow.officers[r.officerId] && r.officerId !== execId && r.officerId !== draft.targetOfficer) {
      cardList.push(resultOfficerCard(stNow.officers[r.officerId], '登用／加入', ''));
    }
    const cardsHtml = cardList.length ? '<div class="res-officers">' + cardList.join('') + '</div>' : '';
    const pushDiff = (label: string, a: any, b: any, suffix = '', isPercent = false) => {
      if (a == null || b == null) return;
      const d = b - a;
      if (!d) return;
      diffs.push(`<div class="res-diff"><span>${label}</span><b class="${d > 0 ? 'up' : 'down'}">${d > 0 ? '+' : ''}${isPercent ? d.toFixed(0) : fmt(d)}${suffix}</b></div>`);
    };
    if (r.beforeCity && r.afterCity) {
      pushDiff('金', r.beforeCity.gold, r.afterCity.gold);
      pushDiff('米', r.beforeCity.rice, r.afterCity.rice);
      pushDiff('民', r.beforeCity.population, r.afterCity.population);
      pushDiff('產業值', r.beforeCity.production, r.afterCity.production);
      pushDiff('統治度', r.beforeCity.publicOrder, r.afterCity.publicOrder);
      pushDiff('防禦率', r.beforeCity.defense, r.afterCity.defense);
      pushDiff('兵力', r.beforeCity.troops, r.afterCity.troops);
      pushDiff('士氣', r.beforeCity.morale, r.afterCity.morale);
      pushDiff('武器', r.beforeCity.weapons, r.afterCity.weapons);
      pushDiff('稅率', r.beforeCity.taxRate, r.afterCity.taxRate, '%');
    }
    if (r.targetCityBefore && r.targetCityAfter) {
      pushDiff('目標金', r.targetCityBefore.gold, r.targetCityAfter.gold);
      pushDiff('目標米', r.targetCityBefore.rice, r.targetCityAfter.rice);
      pushDiff('目標產業', r.targetCityBefore.production, r.targetCityAfter.production);
      pushDiff('目標士氣', r.targetCityBefore.morale, r.targetCityAfter.morale);
    }
    if (r.targetOfficerBefore && r.targetOfficerAfter) {
      pushDiff('目標忠誠', r.targetOfficerBefore.loyalty, r.targetOfficerAfter.loyalty);
      pushDiff('目標體力', r.targetOfficerBefore.stamina, r.targetOfficerAfter.stamina);
    }
    const intelCity = r.isIntel && draft.targetCity ? getState(app)!.cities[draft.targetCity] : null;
    const found = null as any; // 由下方武將卡取代
    const foundFaction = found ? (getState(app)!.factions[found.faction || '']?.name || '在野') : '';
    modal.setBody(`
      <div class="cf-result ${r.ok ? 'ok' : 'fail'}">
        <div class="result-seal serif ${r.ok ? 'gold' : 'red'}">${r.ok ? '成' : '敗'}</div>
        <h3 class="serif">${r.cmdName}執行${r.ok ? '成功' : '失敗'}</h3>
        <p class="result-msg serif">${esc(r.message)}</p>
        ${found ? `<div class="res-officer">
          ${portraitHtml(app, found.name, 72)}
          <div class="res-officer-info">
            <b class="serif">${esc(found.name)}</b>
            <span>Lv${found.level} · ${esc(foundFaction)} · 忠誠 ${found.loyalty}</span>
            <div class="res-officer-stats">
              <span>武 <b>${found.stats.might}</b></span>
              <span>知 <b>${found.stats.intellect}</b></span>
              <span>徳 <b>${found.stats.virtue}</b></span>
              <span>體 <b>${found.stamina}</b></span>
            </div>
          </div>
        </div>` : ''}
        ${diffs.length ? `<div class="res-diffs">${diffs.join('')}</div>` : ''}
        ${intelCity ? `<div class="res-intel">
          <div class="ri-head">${flagHtml(app, intelCity.faction)}<b class="serif">${esc(intelCity.name)}</b><span>${esc(intelCity.region)} · ${esc(intelCity.faction || '空城')}</span></div>
          <div class="ri-grid">
            <div><span>金</span><b>${fmt(intelCity.gold)}</b></div><div><span>米</span><b>${fmt(intelCity.rice)}</b></div>
            <div><span>民</span><b>${fmtWan(intelCity.population)}</b></div><div><span>產業值</span><b>${fmt(intelCity.production)}</b></div>
            <div><span>統治度</span><b>${fmt(intelCity.publicOrder)}</b></div><div><span>稅率</span><b>${fmt(intelCity.taxRate)}%</b></div>
            <div><span>防禦率</span><b>${fmt(intelCity.defense)}%</b></div><div><span>兵力</span><b>${fmt(intelCity.troops)}</b></div>
            <div><span>士氣</span><b>${fmt(intelCity.morale)}</b></div><div><span>武將</span><b>${cityOfficers(getState(app)!, intelCity.id).length} 名</b></div>
          </div>
          <div class="ri-officers">${cityOfficers(getState(app)!, intelCity.id).slice(0, 6).map(o => `<span>${esc(o.name)} <em>Lv${o.level}</em></span>`).join('')}</div>
        </div>` : ''}
        ${cardsHtml}
        <div class="result-actions">
          ${r.ok ? `<button class="btn ghost" data-res="done" type="button">完成</button>
          <button class="btn primary modal-btn" data-res="again" type="button">再下一令</button>` : `<button class="btn primary modal-btn" data-res="back" type="button">返回修改</button>`}
        </div>
        ${r.fallback ? '<p class="res-fallback">（引擎尚未接線，以上為 UI 示範結算）</p>' : ''}
      </div>`);
    modal.body.querySelectorAll<HTMLButtonElement>('[data-res]').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.res;
      if (act === 'again') {
        draft.commandId = draft.schemeType = draft.schemeMethod = draft.allianceMethod = draft.talentType = draft.talentMethod = draft.appointRole = draft.weaponName = draft.transportKind = undefined;
        draft.officerId = draft.targetCity = draft.targetOfficer = undefined;
        draft.amount = undefined;
        steps = [{ kind: 'command' }]; stepIndex = 0;
        render();
      } else if (act === 'back') {
        stepIndex = Math.max(0, steps.length - 2); render();
      } else modal.close();
    }));
  }

  steps = computeSteps();
  render();
}

export function openCategoryChooser(app: UiApp, cityId: number): void {
  app.modal.open({
    title: '基本命令', subtitle: '本月擇一類下達', width: 560,
    body: `<div class="demo-grid">
      <button class="demo-card" data-cat="domestic" type="button"><b class="serif">內 政</b><span>開發・福利・稅率・教育</span></button>
      <button class="demo-card" data-cat="diplomacy" type="button"><b class="serif">外 交</b><span>同盟・計策・借款・還款</span></button>
      <button class="demo-card" data-cat="military" type="button"><b class="serif">軍 事</b><span>徵兵・武器・防衛・人材・訓練</span></button>
    </div>`,
  });
  app.modal.layer.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach(b => b.addEventListener('click', () => {
    const cat = b.dataset.cat as Cat;
    app.modal.closeAll();
    openCommandFlow(app, cat, cityId);
  }));
}