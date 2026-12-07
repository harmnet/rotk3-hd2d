// ===== 自訂武將 / 自訂君主 / 自訂難度 =====
import type { UiApp } from './core';
import { esc, clamp, portraitHtml } from './core';
import type { CustomOfficerDef, PortraitAppearance, OfficerStats, AiConfig } from '../types';
import { portraitDataURL } from '../portraits';
import officerPortraitMapRaw from '../data/officer-portraits.json';

const PORTRAIT_MAP = officerPortraitMapRaw as Record<string, string>;
const PORTRAIT_GALLERY: { name: string; path: string }[] = Object.entries(PORTRAIT_MAP)
  .filter(([, p]) => !!p)
  .map(([name, path]) => ({ name, path }));
const PORTRAIT_NAME_BY_PATH: Record<string, string> = Object.fromEntries(Object.entries(PORTRAIT_MAP).map(([n, p]) => [p, n]));

export const CUSTOM_KEY = 'rotk3hd2d.customOfficers.v1';
export const AI_CONFIG_KEY = 'rotk3hd2d.aiConfig.v1';

export interface CustomOfficerRecord extends CustomOfficerDef {
  desc?: string;
  createdAt: number;
  asRuler?: boolean;
  joinGame?: boolean;
}

export const FACE_LABELS = ['剛毅', '儒雅', '陰鷙', '豪邁', '清秀'];
export const BEARD_LABELS = ['無', '短鬚', '長鬚', '虯髯', '山羊鬚'];
export const HAT_LABELS = ['進賢冠', '頭盔', '綸巾', '冕冠', '道冠', '巾幘'];
export const ARMOR_LABELS = ['布袍', '皮甲', '重鎧', '華服'];
export const SCAR_LABELS = ['無', '刀疤', '眼罩'];
export const AGE_LABELS = ['少年', '壯年', '老成'];
export const HUE_PALETTE = ['#7a2f27', '#2f5d45', '#2b3f63', '#6b5524', '#4a2f5c', '#1f4f5c', '#5c3a22', '#1f5c52', '#5c2323', '#323a44', '#5c4a10', '#3f2a5c'];

export interface StatRange { key: keyof OfficerStats; label: string; min: number; max: number; }
export const STAT_RANGES: StatRange[] = [
  { key: 'stamina', label: '體力', min: 40, max: 135 },
  { key: 'might', label: '武力', min: 20, max: 140 },
  { key: 'intellect', label: '知力', min: 20, max: 140 },
  { key: 'virtue', label: '徳', min: 20, max: 100 },
];

export function defaultAppearance(): PortraitAppearance {
  return { age: 1, face: 0, beard: 1, hat: 0, armor: 1, robeHue: 2, scar: 0, female: false };
}
export function defaultStats(): OfficerStats {
  return { stamina: 80, might: 70, intellect: 70, virtue: 60 };
}
export function createEmptyRecord(): CustomOfficerRecord {
  return {
    key: 'custom_' + Date.now().toString(36) + '_' + Math.floor(Math.random() * 999),
    name: '',
    stats: defaultStats(),
    appearance: defaultAppearance(),
    desc: '',
    createdAt: Date.now(),
    asRuler: false,
    joinGame: true,
  };
}

export function loadCustomRecords(): CustomOfficerRecord[] {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.filter((x: any) => x && typeof x.name === 'string').map((x: any) => normalizeRecord(x));
  } catch { return []; }
}
function normalizeRecord(x: any): CustomOfficerRecord {
  const ap = { ...defaultAppearance(), ...(x.appearance || {}) };
  const st = { ...defaultStats(), ...(x.stats || {}) };
  for (const r of STAT_RANGES) (st as any)[r.key] = clamp(Number((st as any)[r.key]) || r.min, r.min, r.max);
  return {
    key: String(x.key || 'custom_' + x.name),
    name: String(x.name || '').slice(0, 4),
    stats: st,
    appearance: {
      age: clamp(Number(ap.age) || 0, 0, 2),
      face: clamp(Number(ap.face) || 0, 0, 4),
      beard: clamp(Number(ap.beard) || 0, 0, 4),
      hat: clamp(Number(ap.hat) || 0, 0, 5),
      armor: clamp(Number(ap.armor) || 0, 0, 3),
      robeHue: clamp(Number(ap.robeHue) || 0, 0, 11),
      scar: clamp(Number(ap.scar) || 0, 0, 2),
      female: !!ap.female,
    },
    desc: typeof x.desc === 'string' ? x.desc : '',
    portraitPath: typeof x.portraitPath === 'string' && PORTRAIT_NAME_BY_PATH[x.portraitPath] ? x.portraitPath : undefined,
    createdAt: Number(x.createdAt) || Date.now(),
    asRuler: !!x.asRuler,
    joinGame: x.joinGame !== false,
  };
}
export function saveCustomRecords(list: CustomOfficerRecord[]): void {
  try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(list)); } catch (e) { console.warn('save custom failed', e); }
}
export function upsertCustomRecord(rec: CustomOfficerRecord): CustomOfficerRecord[] {
  const list = loadCustomRecords();
  const i = list.findIndex(x => x.key === rec.key);
  if (i >= 0) list[i] = rec; else list.unshift(rec);
  saveCustomRecords(list);
  return list;
}
export function deleteCustomRecord(key: string): CustomOfficerRecord[] {
  const list = loadCustomRecords().filter(x => x.key !== key);
  saveCustomRecords(list);
  return list;
}

/* ---------------- 自訂難度 ---------------- */
export const DEFAULT_AI: AiConfig = { aggression: 0.75, economy: 1, combat: 1, schemeResist: 1, startGold: 1 };
export const AI_PRESET_BY_DIFFICULTY: Record<number, AiConfig> = {
  1: { aggression: 0.55, economy: 0.9, combat: 0.9, schemeResist: 0.85, startGold: 0.9 },
  2: { aggression: 0.75, economy: 1, combat: 1, schemeResist: 1, startGold: 1 },
  3: { aggression: 0.95, economy: 1.15, combat: 1.12, schemeResist: 1.2, startGold: 1.15 },
};
export function loadAiConfig(): AiConfig {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (!raw) return { ...DEFAULT_AI };
    const x = JSON.parse(raw);
    return clampAiConfig({ ...DEFAULT_AI, ...x });
  } catch { return { ...DEFAULT_AI }; }
}
export function saveAiConfig(cfg: AiConfig): void {
  try { localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(cfg)); } catch { /* ignore */ }
}
export function clampAiConfig(c: Partial<AiConfig>): AiConfig {
  return {
    aggression: clamp(Number(c.aggression ?? DEFAULT_AI.aggression), 0, 1),
    economy: clamp(Number(c.economy ?? 1), 0.6, 1.8),
    combat: clamp(Number(c.combat ?? 1), 0.8, 1.3),
    schemeResist: clamp(Number(c.schemeResist ?? 1), 0.5, 2),
    startGold: clamp(Number(c.startGold ?? 1), 0.5, 2),
  };
}
export function aiSummary(cfg: AiConfig): string {
  return `侵略${Math.round(cfg.aggression * 100)}／經濟${Math.round(cfg.economy * 100)}%／戰力${Math.round(cfg.combat * 100)}%／計抗${Math.round(cfg.schemeResist * 100)}%／資源${Math.round(cfg.startGold * 100)}%`;
}

/* ---------------- 頭像預覽 ---------------- */
export function customPortraitDataURL(def: Partial<CustomOfficerDef> & { name?: string }): string {
  return portraitDataURL(def.name || '自訂武將', def.stats || defaultStats(), def.appearance || defaultAppearance());
}

/** 自訂武將頭像：若已選擇遊戲內立繪則用立繪，否則用程序化剪影 */
export function customPortraitImage(def: Partial<CustomOfficerDef> & { name?: string }): string {
  return def.portraitPath || customPortraitDataURL(def);
}

function portraitNameOf(path?: string): string {
  return path ? (PORTRAIT_NAME_BY_PATH[path] || '已選擇立繪') : '程序化剪影';
}

/* ---------------- 編輯器 ---------------- */
function segButtons(kind: string, labels: string[], value: number, cls = ''): string {
  return `<div class="ce-seg ${cls}" data-seg="${kind}">${labels.map((l, i) => `<button type="button" class="ce-seg-btn ${i === value ? 'active' : ''}" data-seg-kind="${kind}" data-seg-val="${i}">${esc(l)}</button>`).join('')}</div>`;
}

export function openCustomOfficerEditor(app: UiApp, record: CustomOfficerRecord | null, onSaved?: (rec: CustomOfficerRecord) => void): void {
  const draft: CustomOfficerRecord = record ? JSON.parse(JSON.stringify(record)) : createEmptyRecord();
  const isNew = !record;
  let previewUrl = customPortraitImage(draft);

  const modal = app.modal.open({
    title: isNew ? '新 建 自 訂 武 將' : '編 輯 自 訂 武 將',
    subtitle: '外觀即時預覽 · 儲存後可作為君主或部下加入本局',
    width: 900,
    className: 'custom-editor-modal',
    body: '',
    actions: [
      { label: '取消', cls: 'ghost' },
      { label: '儲存武將', primary: true, onClick: () => { if (saveDraft()) modal.close(); } },
    ],
  });

  function updatePreview(): void {
    previewUrl = customPortraitImage(draft);
    const img = modal.body.querySelector<HTMLImageElement>('#ce-preview-img');
    if (img) img.src = previewUrl;
    const nameEl = modal.body.querySelector('.ce-preview-name');
    if (nameEl) nameEl.textContent = draft.name || '姓 名';
    const statsEl = modal.body.querySelector('.ce-preview-stats');
    if (statsEl) statsEl.innerHTML = STAT_RANGES.map(r => `<span>${r.label}<b>${draft.stats[r.key]}</b></span>`).join('');
  }

  function validateName(): string | null {
    const n = draft.name.trim();
    if (n.length < 2) return '姓名至少 2 字';
    if (n.length > 4) return '姓名最多 4 字';
    return null;
  }
  function saveDraft(): boolean {
    const err = validateName();
    if (err) { app.store.toast(err, 'bad'); return false; }
    draft.name = draft.name.trim();
    draft.stats = { ...draft.stats };
    for (const r of STAT_RANGES) draft.stats[r.key] = clamp(Math.round(draft.stats[r.key]), r.min, r.max);
    upsertCustomRecord(draft);
    app.store.toast(`已儲存「${draft.name}」`, 'good');
    onSaved?.(draft);
    return true;
  }

  function openPortraitGallery(onPick: (path: string) => void): void {
    let query = '';
    let page = 0;
    const PAGE = 24;
    const gallery = app.modal.open({
      title: '選 擇 武 將 立 繪',
      subtitle: `共 ${PORTRAIT_GALLERY.length} 張 · 可選用遊戲內任何武將立繪作為自訂頭像`,
      width: 1000,
      className: 'portrait-gallery-modal',
      body: '',
      actions: [{ label: '返回編輯', cls: 'ghost', onClick: () => gallery.close() }],
    });
    const paintGallery = (): void => {
      const list = PORTRAIT_GALLERY.filter(e => !query || e.name.includes(query));
      const pages = Math.max(1, Math.ceil(list.length / PAGE));
      page = Math.min(Math.max(0, page), pages - 1);
      const slice = list.slice(page * PAGE, (page + 1) * PAGE);
      gallery.setBody(`
        <div class="pg-bar">
          <input class="pg-search" id="pg-search" placeholder="搜尋武將姓名…" value="${esc(query)}"/>
          <span class="pg-count">共 ${list.length} 張 · 第 ${page + 1} / ${pages} 頁</span>
        </div>
        <div class="pg-grid">
          ${slice.map(e => `<button type="button" class="pg-card ${draft.portraitPath === e.path ? 'active' : ''}" data-pg-path="${esc(e.path)}" title="${esc(e.name)}">
            <img src="${esc(e.path)}" alt="${esc(e.name)}" loading="lazy" draggable="false"/>
            <span>${esc(e.name)}</span>
          </button>`).join('')}
        </div>
        <div class="pg-pager">
          <button type="button" class="btn small ghost" data-pg-page="prev" ${page <= 0 ? 'disabled' : ''}>◀ 上一頁</button>
          <button type="button" class="btn small ghost" data-pg-page="next" ${page >= pages - 1 ? 'disabled' : ''}>下一頁 ▶</button>
        </div>
      `);
      const input = gallery.body.querySelector<HTMLInputElement>('#pg-search');
      if (input) {
        input.addEventListener('input', () => {
          query = input.value.trim();
          page = 0;
          paintGallery();
          const again = gallery.body.querySelector<HTMLInputElement>('#pg-search');
          if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
        });
      }
      gallery.body.querySelectorAll<HTMLButtonElement>('[data-pg-page]').forEach(b => b.addEventListener('click', () => {
        page += b.dataset.pgPage === 'next' ? 1 : -1;
        paintGallery();
      }));
      gallery.body.querySelectorAll<HTMLButtonElement>('[data-pg-path]').forEach(b => b.addEventListener('click', () => {
        const path = b.dataset.pgPath || '';
        gallery.close();
        onPick(path);
      }));
    };
    paintGallery();
  }

  function paint(): void {
    previewUrl = customPortraitImage(draft);
    const err = validateName();
    modal.setBody(`
      <div class="ce-layout">
        <aside class="ce-left">
          <div class="ce-preview">
            <img id="ce-preview-img" src="${previewUrl}" alt="預覽" draggable="false"/>
            <div class="ce-preview-shade"></div>
            <b class="ce-preview-name serif">${esc(draft.name || '姓 名')}</b>
            <span class="ce-preview-badge">自訂武將</span>
            <button type="button" class="ce-preview-pick" id="ce-pick-portrait-top">更換立繪</button>
          </div>
          <div class="ce-preview-stats">${STAT_RANGES.map(r => `<span>${r.label}<b>${draft.stats[r.key]}</b></span>`).join('')}</div>
          <label class="ce-check"><input type="checkbox" id="ce-as-ruler" ${draft.asRuler ? 'checked' : ''}/><span>可作為君主</span></label>
          <label class="ce-check"><input type="checkbox" id="ce-join" ${draft.joinGame !== false ? 'checked' : ''}/><span>加入本局（部下）</span></label>
        </aside>
        <div class="ce-right">
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">基本</h3><span>姓名 2–4 字</span></div>
            <div class="ce-row"><label>姓名</label><input class="ce-input" id="ce-name" maxlength="4" value="${esc(draft.name)}" placeholder="例：測試將軍"/></div>
            <div class="ce-row"><label>性別</label><div class="ce-seg ce-gender"><button type="button" class="ce-seg-btn ${!draft.appearance.female ? 'active' : ''}" data-gender="m">男</button><button type="button" class="ce-seg-btn ${draft.appearance.female ? 'active' : ''}" data-gender="f">女</button></div></div>
            <div class="ce-row"><label>年齡段</label>${segButtons('age', AGE_LABELS, draft.appearance.age)}</div>
            <div class="ce-row ce-row-top"><label>描述</label><textarea class="ce-textarea" id="ce-desc" maxlength="120" placeholder="選填：一句生平或評語">${esc(draft.desc || '')}</textarea></div>
          </section>
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">能力</h3><span>滑桿調整</span></div>
            <div class="ce-stats">
              ${STAT_RANGES.map(r => `<div class="ce-stat-row"><span>${r.label}</span><input type="range" min="${r.min}" max="${r.max}" value="${draft.stats[r.key]}" data-stat="${r.key}"/><b class="serif" data-stat-v="${r.key}">${draft.stats[r.key]}</b></div>`).join('')}
            </div>
          </section>
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">容貌</h3><span>即時反映於頭像</span></div>
            <div class="ce-row"><label>臉型</label>${segButtons('face', FACE_LABELS, draft.appearance.face)}</div>
            <div class="ce-row"><label>鬍型</label>${segButtons('beard', BEARD_LABELS, draft.appearance.beard)}</div>
            <div class="ce-row"><label>冠帽</label>${segButtons('hat', HAT_LABELS, draft.appearance.hat)}</div>
            <div class="ce-row"><label>甲冑</label>${segButtons('armor', ARMOR_LABELS, draft.appearance.armor)}</div>
            <div class="ce-row"><label>袍色</label><div class="ce-hues">${HUE_PALETTE.map((c, i) => `<button type="button" class="ce-hue ${draft.appearance.robeHue === i ? 'active' : ''}" data-hue="${i}" style="--c:${c}" title="袍色 ${i + 1}"></button>`).join('')}</div></div>
            <div class="ce-row"><label>傷痕</label>${segButtons('scar', SCAR_LABELS, draft.appearance.scar)}</div>
          </section>
          <section class="ce-sec">
            <div class="ce-sec-head"><h3 class="serif">頭像</h3><span>可選用遊戲內任何武將立繪</span></div>
            <div class="ce-row"><label>立繪</label>
              <div class="ce-portrait-row">
                <img class="ce-portrait-thumb" src="${previewUrl}" alt="頭像預覽" draggable="false"/>
                <div class="ce-portrait-actions">
                  <button type="button" class="btn small" id="ce-pick-portrait">選擇立繪</button>
                  <button type="button" class="btn small ghost" id="ce-clear-portrait">使用程序化剪影</button>
                  <span class="ce-portrait-name">${esc(portraitNameOf(draft.portraitPath))}</span>
                </div>
              </div>
            </div>
          </section>
          <div class="ce-error ${err ? '' : 'hidden'}">${esc(err || '')}</div>
        </div>
      </div>
    `);

    const nameInput = modal.body.querySelector<HTMLInputElement>('#ce-name')!;
    nameInput.addEventListener('input', () => { draft.name = nameInput.value; updatePreview(); const e = validateName(); const errEl = modal.body.querySelector('.ce-error'); if (errEl) { errEl.textContent = e || ''; errEl.classList.toggle('hidden', !e); } const save = modal.el.querySelector('.modal-btn.primary') as HTMLButtonElement | null; if (save) save.disabled = !!e; });
    modal.body.querySelector<HTMLTextAreaElement>('#ce-desc')?.addEventListener('input', (ev) => { draft.desc = (ev.target as HTMLTextAreaElement).value; });
    modal.body.querySelector<HTMLInputElement>('#ce-as-ruler')?.addEventListener('change', (ev) => { draft.asRuler = (ev.target as HTMLInputElement).checked; });
    modal.body.querySelector<HTMLInputElement>('#ce-join')?.addEventListener('change', (ev) => { draft.joinGame = (ev.target as HTMLInputElement).checked; });
    modal.body.querySelectorAll<HTMLInputElement>('[data-stat]').forEach(inp => inp.addEventListener('input', () => {
      const k = inp.dataset.stat as keyof OfficerStats;
      draft.stats[k] = Number(inp.value);
      const label = modal.body.querySelector(`[data-stat-v="${k}"]`); if (label) label.textContent = inp.value;
      updatePreview();
    }));
    modal.body.querySelectorAll<HTMLButtonElement>('.ce-seg-btn[data-seg-kind]').forEach(b => b.addEventListener('click', () => {
      const kind = b.dataset.segKind as keyof PortraitAppearance;
      const val = Number(b.dataset.segVal);
      (draft.appearance as any)[kind] = val;
      const group = b.closest('.ce-seg');
      group?.querySelectorAll('.ce-seg-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updatePreview();
    }));
    modal.body.querySelectorAll<HTMLButtonElement>('[data-gender]').forEach(b => b.addEventListener('click', () => {
      draft.appearance.female = b.dataset.gender === 'f';
      modal.body.querySelectorAll('[data-gender]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updatePreview();
    }));
    modal.body.querySelectorAll<HTMLButtonElement>('[data-hue]').forEach(b => b.addEventListener('click', () => {
      draft.appearance.robeHue = Number(b.dataset.hue);
      modal.body.querySelectorAll('[data-hue]').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updatePreview();
    }));
    const pickPortrait = (): void => {
      openPortraitGallery((path: string) => {
        draft.portraitPath = path;
        paint();
        app.store.toast(`已選用「${portraitNameOf(path)}」立繪`, 'good');
      });
    };
    modal.body.querySelector<HTMLButtonElement>('#ce-pick-portrait')?.addEventListener('click', pickPortrait);
    modal.body.querySelector<HTMLButtonElement>('#ce-pick-portrait-top')?.addEventListener('click', pickPortrait);
    modal.body.querySelector<HTMLButtonElement>('#ce-clear-portrait')?.addEventListener('click', () => {
      draft.portraitPath = undefined;
      paint();
      app.store.toast('已改回程序化剪影', 'info');
    });
    const save = modal.el.querySelector('.modal-btn.primary') as HTMLButtonElement | null;
    if (save) save.disabled = !!err;
    updatePreview();
  }
  paint();
}

/* ---------------- 管理 ---------------- */
export function openCustomOfficerManager(app: UiApp, opts: { onChange?: (list: CustomOfficerRecord[]) => void } = {}): void {
  let list = loadCustomRecords();
  const modal = app.modal.open({
    title: '自 訂 武 將',
    subtitle: '自訂君主與部下 · 儲存於瀏覽器',
    width: 880,
    className: 'custom-manager-modal',
    body: '',
    actions: [{ label: '關閉', cls: 'ghost' }],
  });
  function paint(): void {
    list = loadCustomRecords();
    modal.setBody(`
      <div class="cm-toolbar">
        <button class="btn primary small" data-cm="new" type="button">＋ 新建武將</button>
        <span class="cm-hint">可設為君主或勾選「加入本局」作為部下（上限 9 名）</span>
      </div>
      <div class="cm-grid">
        ${list.length ? list.map(rec => `
          <div class="cm-card">
            <div class="cm-portrait"><img src="${customPortraitDataURL(rec)}" alt="${esc(rec.name)}"/></div>
            <div class="cm-main">
              <b class="serif">${esc(rec.name)}</b>
              <span class="cm-stats">體${rec.stats.stamina} 武${rec.stats.might} 知${rec.stats.intellect} 徳${rec.stats.virtue}</span>
              <span class="cm-badges">${rec.asRuler ? '<i>可為君主</i>' : ''}${rec.joinGame !== false ? '<i>加入本局</i>' : ''}</span>
              ${rec.desc ? `<p>${esc(rec.desc)}</p>` : ''}
            </div>
            <div class="cm-actions">
              <button class="mini-btn" data-cm="edit" data-key="${esc(rec.key)}" type="button">編輯</button>
              <button class="mini-btn danger" data-cm="del" data-key="${esc(rec.key)}" type="button">刪除</button>
            </div>
          </div>`).join('') : '<div class="cm-empty serif">尚未建立自訂武將。<br/>點擊左上「新建武將」開始。</div>'}
      </div>
    `);
    modal.body.querySelectorAll<HTMLButtonElement>('[data-cm]').forEach(b => b.addEventListener('click', () => {
      const act = b.dataset.cm;
      if (act === 'new') openCustomOfficerEditor(app, null, () => { paint(); opts.onChange?.(loadCustomRecords()); });
      else if (act === 'edit') {
        const rec = list.find(x => x.key === b.dataset.key);
        if (rec) openCustomOfficerEditor(app, rec, () => { paint(); opts.onChange?.(loadCustomRecords()); });
      } else if (act === 'del') {
        const rec = list.find(x => x.key === b.dataset.key);
        if (!rec) return;
        app.modal.open({
          title: '刪除自訂武將', width: 420,
          body: `<div class="confirm-body"><p class="confirm-text serif">確定刪除「${esc(rec.name)}」？</p></div>`,
          actions: [{ label: '取消', cls: 'ghost' }, { label: '刪除', cls: 'danger', primary: true, onClick: () => { deleteCustomRecord(rec.key); paint(); opts.onChange?.(loadCustomRecords()); } }],
        });
      }
    }));
  }
  paint();
}

/* ---------------- 自訂難度編輯 ---------------- */
export function openAiConfigEditor(app: UiApp, initial: AiConfig, onSave: (cfg: AiConfig) => void): void {
  const draft: AiConfig = clampAiConfig({ ...initial });
  const modal = app.modal.open({
    title: '自 訂 難 度',
    subtitle: '調整電腦勢力的行為參數 · 儲存後套用於新遊戲',
    width: 640,
    className: 'ai-modal',
    body: '',
    actions: [
      { label: '重設為預設', cls: 'ghost', close: false, onClick: () => { Object.assign(draft, DEFAULT_AI); paint(); } },
      { label: '取消', cls: 'ghost' },
      { label: '儲存難度', primary: true, onClick: () => { const c = clampAiConfig(draft); saveAiConfig(c); onSave(c); modal.close(); app.store.toast('已儲存自訂難度', 'good'); } },
    ],
  });
  const ROWS = [
    { key: 'aggression', label: 'AI 侵略性', min: 0, max: 100, unit: '', conv: (v: number) => v / 100, show: (v: number) => String(v) },
    { key: 'economy', label: 'AI 經濟', min: 60, max: 180, unit: '%', conv: (v: number) => v / 100, show: (v: number) => String(v) },
    { key: 'combat', label: 'AI 戰力', min: 80, max: 130, unit: '%', conv: (v: number) => v / 100, show: (v: number) => String(v) },
    { key: 'schemeResist', label: '計略抗性', min: 50, max: 200, unit: '%', conv: (v: number) => v / 100, show: (v: number) => String(v) },
    { key: 'startGold', label: 'AI 初始資源', min: 50, max: 200, unit: '%', conv: (v: number) => v / 100, show: (v: number) => String(v) },
  ] as const;
  function paint(): void {
    modal.setBody(`
      <div class="ai-form">
        ${ROWS.map(r => {
          const raw = Math.round((draft as any)[r.key] * 100);
          return `<div class="ai-row"><div class="ai-row-head"><span>${r.label}</span><b class="serif" data-ai-v="${r.key}">${r.show(raw)}${r.unit}</b></div>
            <input type="range" min="${r.min}" max="${r.max}" value="${raw}" data-ai="${r.key}" data-min="${r.min}" data-max="${r.max}"/>
            <div class="ai-scale"><span>${r.min}${r.unit}</span><span>${r.max}${r.unit}</span></div></div>`;
        }).join('')}
        <p class="ai-note">數值越高，電腦勢力越具侵略性與效率。自訂難度會覆蓋初級/中級/高級的預設。</p>
      </div>
    `);
    modal.body.querySelectorAll<HTMLInputElement>('[data-ai]').forEach(inp => inp.addEventListener('input', () => {
      const key = inp.dataset.ai as keyof AiConfig;
      const row = ROWS.find(r => r.key === key)!;
      const value = row.conv(Number(inp.value));
      (draft as any)[key] = value;
      const label = modal.body.querySelector(`[data-ai-v="${key}"]`); if (label) label.textContent = row.show(Number(inp.value)) + row.unit;
    }));
  }
  paint();
}
