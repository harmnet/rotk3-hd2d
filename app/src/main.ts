import { GAME_DATA } from './data';
import { loadAssets, setGameDataRef } from './assets';
import { Store } from './store';
import { mountUi } from './ui';
import { createWorldRenderer } from './render';
import * as engine from './engine';
import { initI18n, applyI18n, getLocale, setLocale } from './i18n';
import { initAudio, setTheme, audio, playSfx } from './audio';
import { planRoute } from './ui/route';

async function boot(): Promise<void> {
  initI18n();
  const bootScreen = document.getElementById('boot-screen');
  const bar = bootScreen?.querySelector('.boot-bar i') as HTMLElement | null;
  const tip = document.getElementById('boot-tip');
  const setTip = (t: string) => { if (tip) tip.textContent = t; };
  try {
    setTip('正在裝載天下大勢…');
    setGameDataRef(GAME_DATA);
    const assets = await loadAssets(p => { if (bar) bar.style.width = Math.round(p * 100) + '%'; });
    setTip('正在繪製山河…');
    const store = new Store(GAME_DATA, assets);
    const canvas = document.getElementById('world-canvas') as HTMLCanvasElement;
    const renderer = createWorldRenderer(canvas, store);
    (window as any).__ROTK = { store, renderer, GAME_DATA, audio, engine, locale: getLocale(), setLocale, planRoute };
    const kickoff = () => {
      initAudio();
      setTheme(store.screen === 'title' ? 'title' : store.screen === 'scenario' ? 'select' : 'map');
      window.removeEventListener('pointerdown', kickoff); window.removeEventListener('keydown', kickoff);
    };
    const screenTheme = (screen: string) => {
      if (screen === 'title') setTheme('title');
      else if (screen === 'scenario') setTheme('select');
      else if (screen === 'battle') setTheme('battle');
      else if (screen === 'duel') setTheme('duel');
      else if (screen === 'ending') setTheme('victory');
      else setTheme('map');
    };
    store.on('screen', screenTheme);
    store.on('event', (ev: any) => {
      if (!ev) return;
      if (ev.type === 'monthChange') playSfx('march');
      else if (ev.type === 'cityCapture') playSfx('capture');
      else if (ev.type === 'officerDeath') playSfx('badnews');
      else if (ev.type === 'officerJoin') playSfx('hiring');
    });
    window.addEventListener('pointerdown', kickoff, { once: true });
    window.addEventListener('keydown', kickoff, { once: true });
    mountUi(store, renderer);
    applyI18n();
    store.on('screen', () => setTimeout(applyI18n, 0));
    bootScreen?.classList.add('hide');
  } catch (err) {
    console.error(err);
    setTip('載入失敗：' + (err as Error).message);
  }
}
boot();