import type { GameData } from './types';
import { portraitCanvas, customPortraitOf } from './portraits';
import extraPortraitMapRaw from './data/officer-portraits.json';

export type AssetKey =
  | 'title_bg' | 'map_world' | 'map_clouds' | 'map_fog'
  | 'city_north' | 'city_center' | 'city_south' | 'city_west'
  | 'battle_siege' | 'battle_field' | 'duel_plain'
  | 'city_sprite_a' | 'city_sprite_b' | 'city_sprite_c'
  | 'army_sprite_a' | 'army_sprite_b'
  | 'paper_texture' | 'lacquer_texture' | 'gold_ornament' | 'seal_red' | 'ink_splash'
  | 'victory_bg' | 'defeat_bg'
  | 'unit_infantry_a' | 'unit_infantry_b' | 'unit_archer_a' | 'unit_cavalry_a' | 'unit_general_a'
  | 'unit_banner_a' | 'duel_rider_a';

export const ASSET_PATHS: Record<AssetKey, string> = {
  title_bg: 'assets/hd2d/title_bg.jpg',
  map_world: 'assets/hd2d/map_world.jpg',
  map_clouds: 'assets/hd2d/map_clouds.png',
  map_fog: 'assets/hd2d/map_fog.png',
  city_north: 'assets/hd2d/city_north.jpg',
  city_center: 'assets/hd2d/city_center.jpg',
  city_south: 'assets/hd2d/city_south.jpg',
  city_west: 'assets/hd2d/city_west.jpg',
  battle_siege: 'assets/hd2d/battle_siege.jpg',
  battle_field: 'assets/hd2d/battle_field.jpg',
  duel_plain: 'assets/hd2d/duel_plain.jpg',
  city_sprite_a: 'assets/hd2d/city_sprite_a.png',
  city_sprite_b: 'assets/hd2d/city_sprite_b.png',
  city_sprite_c: 'assets/hd2d/city_sprite_c.png',
  army_sprite_a: 'assets/hd2d/army_sprite_a.png',
  army_sprite_b: 'assets/hd2d/army_sprite_b.png',
  paper_texture: 'assets/hd2d/paper_texture.jpg',
  lacquer_texture: 'assets/hd2d/lacquer_texture.jpg',
  gold_ornament: 'assets/hd2d/gold_ornament.png',
  seal_red: 'assets/hd2d/seal_red.png',
  ink_splash: 'assets/hd2d/ink_splash.png',
  victory_bg: 'assets/hd2d/victory_bg.jpg',
  defeat_bg: 'assets/hd2d/defeat_bg.jpg',
  unit_infantry_a: 'assets/hd2d/unit_infantry_a.png',
  unit_infantry_b: 'assets/hd2d/unit_infantry_b.png',
  unit_archer_a: 'assets/hd2d/unit_archer_a.png',
  unit_cavalry_a: 'assets/hd2d/unit_cavalry_a.png',
  unit_general_a: 'assets/hd2d/unit_general_a.png',
  unit_banner_a: 'assets/hd2d/unit_banner_a.png',
  duel_rider_a: 'assets/hd2d/duel_rider_a.png',
};

export const PORTRAITS: Record<string, string> = {
  liubei: 'assets/hd2d/portrait_liubei.jpg', caocao: 'assets/hd2d/portrait_caocao.jpg',
  sunjian: 'assets/hd2d/portrait_sunjian.jpg', dongzhuo: 'assets/hd2d/portrait_dongzhuo.jpg',
  yuanshao: 'assets/hd2d/portrait_yuanshao.jpg', lvbu: 'assets/hd2d/portrait_lvbu.jpg',
  guanyu: 'assets/hd2d/portrait_guanyu.jpg', zhangfei: 'assets/hd2d/portrait_zhangfei.jpg',
  zhugeliang: 'assets/hd2d/portrait_zhugeliang.jpg', zhouyu: 'assets/hd2d/portrait_zhouyu.jpg',
  zhaoyun: 'assets/hd2d/portrait_zhaoyun.jpg', simayi: 'assets/hd2d/portrait_simayi.jpg',
  liubiao: 'assets/hd2d/portrait_liubiao.jpg', mateng: 'assets/hd2d/portrait_mateng.jpg',
  sunquan: 'assets/hd2d/portrait_sunquan.jpg', liuzhang: 'assets/hd2d/portrait_liuzhang.jpg',
};

export const PORTRAIT_BY_NAME: Record<string, string> = {
  '劉備':'liubei','曹操':'caocao','孫堅':'sunjian','孫權':'sunquan','董卓':'dongzhuo','袁紹':'yuanshao',
  '劉表':'liubiao','馬騰':'mateng','劉璋':'liuzhang',
  '呂布':'lvbu','關羽':'guanyu','張飛':'zhangfei','諸葛亮':'zhugeliang','周瑜':'zhouyu','趙雲':'zhaoyun','司馬懿':'simayi',
};

export interface AssetBank {
  images: Partial<Record<AssetKey, HTMLImageElement>>;
  portraits: Record<string, HTMLImageElement>;
  officerPortraits: Record<string, HTMLImageElement>;
  ready: boolean;
  get(key: AssetKey): HTMLImageElement | undefined;
  portrait(name: string): HTMLImageElement | HTMLCanvasElement | undefined;
}

// 避免 assets.ts 直接 import data.ts 造成循環：由 main 注入
let GAME_DATA_REF: { officers: { name: string; stats: any }[] } = { officers: [] };
export function setGameDataRef(d: any): void { GAME_DATA_REF = d; }

async function loadImagePool<T>(items: T[], limit: number, fn: (item: T) => Promise<void>): Promise<void> {
  let idx = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const i = idx++;
      try { await fn(items[i]); } catch { /* ignore */ }
    }
  });
  await Promise.all(workers);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function loadAssets(onProgress?: (p: number) => void): Promise<AssetBank> {
  const keys = Object.keys(ASSET_PATHS) as AssetKey[];
  const extraMap = extraPortraitMapRaw as Record<string, string>;
  // 啟動只等必要素材（背景/UI/既有 16 張立繪）；344 張武將立繪改為背景載入，避免拖慢開機
  const total = keys.length + Object.keys(PORTRAITS).length;
  let done = 0;
  const bank: AssetBank = {
    images: {}, portraits: {}, officerPortraits: {}, ready: false,
    get(key) { return this.images[key]; },
    portrait(name) {
      const custom = customPortraitOf(name);
      if (custom) return custom;
      const extra = this.officerPortraits[name];
      if (extra) return extra;
      const slug = PORTRAIT_BY_NAME[name];
      if (slug && this.portraits[slug]) return this.portraits[slug];
      // 保底：程序化漢風頭像（每名武將都有）
      try {
        const o = GAME_DATA_REF.officers.find(x => x.name === name);
        return portraitCanvas(name, o?.stats);
      } catch { return undefined; }
    },
  };
  await Promise.all(keys.map(async key => {
    const img = await loadImage(ASSET_PATHS[key]);
    if (img) bank.images[key] = img;
    done++; onProgress?.(done / total);
  }));
  await loadImagePool(Object.entries(PORTRAITS), 8, async ([slug, src]) => {
    const img = await loadImage(src);
    if (img) bank.portraits[slug] = img;
    done++; onProgress?.(done / total);
  });
  bank.ready = true;
  // 背景載入武將立繪（每 16 張通知 UI 重繪一次；全部完成再通知）
  const extraEntries = Object.entries(extraMap);
  if (extraEntries.length) {
    let bgDone = 0;
    const startBg = () => void loadImagePool(extraEntries, 8, async ([name, src]) => {
      const img = await loadImage(src);
      if (img) bank.officerPortraits[name] = img;
      bgDone++;
      if (bgDone % 16 === 0 || bgDone === extraEntries.length) {
        try { window.dispatchEvent(new Event('rotk:portraits')); } catch { /* ignore */ }
      }
    });
    setTimeout(startBg, 1800);
  }
  return bank;
}