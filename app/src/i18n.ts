// ===== 繁簡顯示轉換（遊戲資料與介面文字以繁體為來源，預設顯示簡體） =====
import zhHansMap from './data/zh-hans.json';

export type Locale = 'zh-Hans' | 'zh-Hant';
const KEY = 'rotk3hd2d.locale';
const MAP = zhHansMap as Record<string, string>;

export function getLocale(): Locale {
  try {
    const q = new URLSearchParams(location.search);
    const forced = q.get('lang');
    if (forced === 'zh-Hant' || forced === 'zh-Hans') return forced;
    const v = localStorage.getItem(KEY);
    return v === 'zh-Hant' ? 'zh-Hant' : 'zh-Hans';
  } catch { return 'zh-Hans'; }
}

export function setLocale(loc: Locale): void {
  try { localStorage.setItem(KEY, loc); } catch { /* ignore */ }
  location.reload();
}

export function toHans(text: string): string {
  if (!text) return text;
  if (getLocale() !== 'zh-Hans') return text;
  let out = '';
  for (const ch of text) out += MAP[ch] || ch;
  return out;
}

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

function convertNode(node: Node): void {
  if (getLocale() !== 'zh-Hans') return;
  if (node.nodeType === Node.TEXT_NODE) {
    const parent = node.parentElement;
    if (parent && /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(parent.tagName)) return;
    const src = node.nodeValue || '';
    const dst = toHans(src);
    if (dst !== src) node.nodeValue = dst;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  const el = node as Element;
  for (const a of ATTRS) {
    const v = el.getAttribute(a);
    if (v) {
      const dst = toHans(v);
      if (dst !== v) el.setAttribute(a, dst);
    }
  }
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let t: Node | null;
  while ((t = walker.nextNode())) {
    const parent = t.parentElement;
    if (parent && /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(parent.tagName)) continue;
    const src = t.nodeValue || '';
    const dst = toHans(src);
    if (dst !== src) t.nodeValue = dst;
  }
}

export function applyI18n(root: Node = document.body): void {
  if (getLocale() !== 'zh-Hans') return;
  convertNode(root);
}

export function initI18n(): void {
  if (getLocale() !== 'zh-Hans') return;
  convertNode(document.body);
  const obs = new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === 'characterData') convertNode(m.target);
      else m.addedNodes.forEach(n => convertNode(n));
    }
  });
  obs.observe(document.body, { childList: true, subtree: true, characterData: true });
}