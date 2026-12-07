// ===== 主地圖的 DOM 疊加層：城池圖釘、村落、地名、缺渲染器時的國土底圖 =====
import type { UiApp } from './core';
import { esc, factionColor } from './core';
import { getState } from './state';

const FALLBACK_PAD = { left: 5, right: 5, top: 8, bottom: 9 };

function chinaOutline(): string {
  return 'M 30 40 C 150 18 300 8 470 14 C 600 18 730 8 850 42 C 900 62 922 140 905 210 C 892 262 930 306 946 352 C 962 400 930 448 890 476 C 862 496 866 540 840 566 C 806 602 790 648 748 678 C 708 708 666 748 610 770 C 556 790 512 830 456 844 C 404 858 352 838 310 860 C 268 880 214 862 178 826 C 142 790 132 740 104 700 C 76 660 46 618 34 566 C 22 512 8 456 12 392 C 16 328 22 264 24 200 C 26 140 18 96 30 40 Z';
}

function riverPaths(): string[] {
  return [
    'M 58 330 C 150 318 230 352 306 332 C 372 314 418 286 480 300 C 548 316 588 348 652 330 C 708 314 748 286 806 292',
    'M 92 520 C 180 548 244 512 320 536 C 386 558 428 596 500 590 C 566 584 618 546 690 552 C 748 558 790 528 842 520',
    'M 380 690 C 420 630 426 574 470 528 C 500 496 508 452 546 428',
  ];
}

function mountainGroup(): string {
  const pts: [number, number, number][] = [
    [90, 150, 1.1], [150, 105, .8], [215, 170, 1], [300, 80, .7], [360, 140, 1.25], [430, 95, .9],
    [80, 240, .9], [130, 300, 1.15], [200, 250, .7], [260, 320, 1], [330, 260, .85], [390, 200, 1.1],
    [60, 400, 1], [120, 460, .8], [70, 540, 1.15], [140, 600, .9], [210, 560, 1], [180, 680, 1.1],
    [120, 760, .8], [250, 740, 1.05], [60, 820, .7], [300, 660, .85], [350, 760, 1.1],
    [600, 190, .8], [700, 150, .7], [760, 240, .9], [820, 300, .7], [650, 300, .75], [720, 360, .9],
    [780, 440, .8], [700, 500, .7], [760, 570, .85], [650, 620, .7],
    [360, 450, .7], [430, 460, .8], [300, 430, .65], [500, 380, .7],
    [230, 880, .8], [330, 900, .7], [420, 860, .8], [500, 900, .6], [620, 850, .7],
  ];
  return pts.map(([x, y, s], i) => {
    const w = 26 * s, h = 34 * s;
    return `<g class="mnt mnt-${i % 3}" transform="translate(${x} ${y}) scale(${s})">
      <path d="M 0 0 L ${-w * .5} ${h * .7} L ${w * .5} ${h * .7} Z"/>
      <path d="M ${w * .25} 0 L ${-w * .1} ${h * .85} L ${w * .55} ${h * .85} Z" class="mnt-2"/>
      <path d="M 0 0 L ${-w * .16} ${h * .3} L ${w * .16} ${h * .3} Z" class="snow"/>
    </g>`;
  }).join('');
}

function mapSvg(app: UiApp): string {
  const villages = app.data.map?.villages || app.data.villages || [];
  const villageDots = villages.map(v => `<g class="village" transform="translate(${v.x * 1000} ${v.y * 1000})"><circle r="7"/><path d="M -11 4 L 0 -7 L 11 4"/><text y="26">村</text></g>`).join('');
  return `<svg class="map-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <radialGradient id="landGrad" cx="42%" cy="40%" r="75%">
        <stop offset="0%" stop-color="#3a2f1f"/><stop offset="55%" stop-color="#2a2115"/><stop offset="100%" stop-color="#181209"/>
      </radialGradient>
      <linearGradient id="riverGrad" x1="0" x2="1"><stop offset="0%" stop-color="#4b6a72" stop-opacity=".12"/><stop offset="50%" stop-color="#6d99a2" stop-opacity=".55"/><stop offset="100%" stop-color="#4b6a72" stop-opacity=".18"/></linearGradient>
      <filter id="softBlur"><feGaussianBlur stdDeviation="2"/></filter>
    </defs>
    <rect width="1000" height="1000" fill="url(#landGrad)"/>
    <path class="sea-line" d="${chinaOutline()}" fill="rgba(8,7,5,.6)" transform="translate(14 18) scale(.986)"/>
    <path class="china-shape" d="${chinaOutline()}"/>
    <g class="province-lines">
      <path d="M 140 240 C 260 230 360 260 470 240"/>
      <path d="M 120 430 C 250 420 380 450 500 430 C 620 410 720 440 880 420"/>
      <path d="M 220 120 C 250 260 240 380 260 520 C 276 640 260 740 250 850"/>
      <path d="M 470 120 C 470 240 500 340 500 460 C 500 580 520 680 540 780"/>
      <path d="M 700 140 C 680 260 700 360 690 480"/>
    </g>
    <g class="rivers">${riverPaths().map(d => `<path d="${d}"/>`).join('')}</g>
    <g class="mountains">${mountainGroup()}</g>
    <g class="villages">${villageDots}</g>
    <path class="map-border" d="${chinaOutline()}"/>
  </svg>`;
}

export class MapLayer {
  el: HTMLElement;
  field: HTMLElement;
  skin: HTMLElement;
  pins: Map<number, HTMLButtonElement> = new Map();
  villages: HTMLElement;
  mode: 'fallback' | 'renderer' = 'fallback';
  private app: UiApp;
  private raf = 0;
  private active = false;
  private onSelect: (id: number) => void;
  private onOpen: (id: number) => void;
  private lastPos = new Map<number, string>();

  constructor(app: UiApp, onSelect: (id: number) => void, onOpen: (id: number) => void) {
    this.app = app;
    this.onSelect = onSelect;
    this.onOpen = onOpen;
    this.el = document.createElement('div');
    this.el.className = 'map-layer';
    this.field = document.createElement('div');
    this.field.className = 'map-field';
    this.skin = document.createElement('div');
    this.skin.className = 'map-skin';
    this.skin.innerHTML = mapSvg(app) + '<div class="map-fog fog-a"></div><div class="map-fog fog-b"></div><div class="map-grid"></div><div class="map-compass serif"><span>北</span><i></i></div>';
    this.field.appendChild(this.skin);
    this.el.appendChild(this.field);
    this.app.root.querySelector('.main-screen')?.appendChild(this.el);
    this.buildPins();
    this.detectMode();
  }

  private detectMode(): void {
    try {
      const a = this.app.renderer.worldToScreen(0.3, 0.4);
      const b = this.app.renderer.worldToScreen(0.7, 0.6);
      if (!a || !b || !isFinite(a.x) || !isFinite(b.x)) { this.mode = 'fallback'; }
      else {
        const identity = Math.abs(a.x - 0.3) < 0.01 && Math.abs(a.y - 0.4) < 0.01 && Math.abs(b.x - 0.7) < 0.01 && Math.abs(b.y - 0.6) < 0.01;
        const zero = Math.abs(a.x) < 0.01 && Math.abs(a.y) < 0.01 && Math.abs(b.x) < 0.01 && Math.abs(b.y) < 0.01;
        this.mode = identity || zero ? 'fallback' : 'renderer';
      }
    } catch { this.mode = 'fallback'; }
    this.el.dataset.mode = this.mode;
    this.skin.style.display = this.mode === 'fallback' ? '' : 'none';
    this.el.classList.toggle('is-fallback', this.mode === 'fallback');
    const main = this.app.root.querySelector('.main-screen');
    main?.classList.toggle('renderer-live', this.mode === 'renderer');
    main?.classList.toggle('map-fallback', this.mode === 'fallback');
  }

  private buildPins(): void {
    const state = getState(this.app);
    if (!state) return;
    for (const idStr of Object.keys(state.cities)) {
      const id = Number(idStr);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-pin';
      btn.dataset.city = String(id);
      btn.innerHTML = `<span class="pin-body"><i class="pin-dot"></i><span class="pin-txt"><b class="pin-name"></b><em class="pin-sub"></em></span></span>`;
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.onSelect(id);
        if (window.innerWidth <= 900 || window.innerHeight <= 520) {
          const panel = this.app.root.querySelector('.city-panel');
          if (panel) panel.classList.add('open');
        }
      });
      btn.addEventListener('dblclick', (ev) => { ev.stopPropagation(); this.onOpen(id); });
      this.pins.set(id, btn);
      this.field.appendChild(btn);
    }
    const villageWrap = document.createElement('div');
    villageWrap.className = 'map-villages';
    this.villages = villageWrap;
    this.field.appendChild(villageWrap);
  }

  refresh(): void {
    const state = getState(this.app);
    if (!state) return;
    const selected = state.selectedCity;
    for (const [id, pin] of this.pins) {
      const city = state.cities[id];
      if (!city) continue;
      const color = factionColor(this.app, city.faction);
      pin.style.setProperty('--fc', color);
      pin.classList.toggle('selected', id === selected);
      pin.classList.toggle('own', !!city.faction && city.faction === state.playerFaction);
      pin.classList.toggle('empty', !city.faction);
      pin.classList.toggle('enemy', !!city.faction && city.faction !== state.playerFaction);
      pin.querySelector('.pin-name')!.textContent = city.name;
      const sub = pin.querySelector('.pin-sub') as HTMLElement;
      sub.textContent = city.faction ? (city.faction === state.playerFaction ? '我軍' : city.faction) : '空城';
      pin.title = `${city.name} · ${city.faction || '空城'} · 兵 ${city.troops}`;
    }
    this.updatePositions();
    this.updateVillages();
  }

  private updateVillages(): void {
    const villages = this.app.data.map?.villages || this.app.data.villages || [];
    if (!this.villages || this.villages.childElementCount === villages.length) return;
    this.villages.innerHTML = villages.map((v, i) => `<span class="map-village" style="left:${FALLBACK_PAD.left + v.x * (100 - FALLBACK_PAD.left - FALLBACK_PAD.right)}%;top:${FALLBACK_PAD.top + v.y * (100 - FALLBACK_PAD.top - FALLBACK_PAD.bottom)}%"><i></i><b>村</b></span>`).join('');
  }

  updatePositions(): void {
    const state = getState(this.app);
    if (!state) return;
    const rect = this.field.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (this.mode === 'fallback') {
      for (const [id, pin] of this.pins) {
        const city = state.cities[id];
        if (!city) continue;
        const left = FALLBACK_PAD.left + city.x * (100 - FALLBACK_PAD.left - FALLBACK_PAD.right);
        const top = FALLBACK_PAD.top + city.y * (100 - FALLBACK_PAD.top - FALLBACK_PAD.bottom);
        const key = left.toFixed(2) + ',' + top.toFixed(2);
        if (this.lastPos.get(id) !== key) {
          pin.style.left = left + '%';
          pin.style.top = top + '%';
          this.lastPos.set(id, key);
        }
      }
    } else {
      for (const [id, pin] of this.pins) {
        const city = state.cities[id];
        if (!city) continue;
        const sp = this.app.renderer.worldToScreen(city.x, city.y);
        if (!sp || !isFinite(sp.x) || !isFinite(sp.y)) continue;
        const left = sp.x - rect.left;
        const top = sp.y - rect.top;
        if (left < -80 || top < -80 || left > rect.width + 80 || top > rect.height + 80) { pin.style.display = 'none'; continue; }
        pin.style.display = '';
        const key = left.toFixed(1) + ',' + top.toFixed(1);
        if (this.lastPos.get(id) !== key) {
          pin.style.left = left + 'px';
          pin.style.top = top + 'px';
          this.lastPos.set(id, key);
        }
      }
    }
  }

  setActive(active: boolean): void {
    this.active = active;
    this.el.classList.toggle('is-active', active);
    if (active) {
      this.detectMode();
      this.refresh();
      if (this.mode === 'fallback') this.startLoop();
    } else {
      this.stopLoop();
    }
  }

  private startLoop(): void {
    if (this.raf) return;
    const tick = () => {
      if (!this.active) { this.raf = 0; return; }
      if (this.mode === 'renderer') this.updatePositions();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  setVisible(v: boolean): void {
    this.el.style.display = v ? '' : 'none';
  }
}
