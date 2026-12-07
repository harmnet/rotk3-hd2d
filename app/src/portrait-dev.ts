import { portraitCanvas } from './portraits';
import { GAME_DATA } from './data';

const names = ['呂蒙','陸遜','黃忠','許褚','郭嘉','貂蟬','王平','張郃','太史慈','孫尚香','賈詡','龐統'];
const root = document.getElementById('root')!;
root.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:12px;background:#0b0908';
for (const name of names) {
  const o = GAME_DATA.officers.find(x => x.name === name);
  const cv = portraitCanvas(name, o?.stats);
  const box = document.createElement('div');
  box.style.cssText = 'position:relative;color:#eee;font:14px serif';
  const c2 = document.createElement('canvas');
  c2.width = 220; c2.height = 275;
  c2.getContext('2d')!.drawImage(cv, 0, 0, 220, 275);
  c2.style.cssText = 'width:100%;display:block;border:1px solid #543e22';
  box.appendChild(c2);
  const label = document.createElement('div');
  label.textContent = name + (o ? ` 武${o.stats.might} 智${o.stats.intellect} 德${o.stats.virtue}` : '');
  label.style.cssText = 'padding:4px 2px;font-size:12px;color:#d8c9a4;white-space:nowrap;overflow:hidden';
  box.appendChild(label);
  root.appendChild(box);
}
export {};
