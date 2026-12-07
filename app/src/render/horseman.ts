// ===== 騎將剪影（戰鬥主將 / 一騎討共用）=====
// 側面剪影：以「馬頸—馬頭—四腿—鬃尾」的明確輪廓 + 騎手，逆光暖邊緣光。
// 座標原點：地面兩蹄之間；x 朝面向；y 向上為負；s = 馬肩高。

import { rgba } from './gfx';
import { clamp } from './rand';

type Ctx = CanvasRenderingContext2D;

export interface HorsemanOpts {
  facing: 1 | -1;
  s: number;
  t: number;
  /** 0 = 站定，1 = 全速 */
  gallop: number;
  color: string;
  accent: string;
  dark?: string;
  alpha?: number;
  weapon?: 'spear' | 'glaive';
  rim?: number;
}

export function drawHorseman(ctx: Ctx, x: number, y: number, o: HorsemanOpts): void {
  const s = o.s;
  const t = o.t;
  const g = clamp(o.gallop, 0, 1);
  const dark = o.dark ?? '#17120e';
  const bodyDark = mixHex(dark, o.color, 0.10);
  const farDark = mixHex(dark, '#000000', 0.38);
  const legCol = mixHex(dark, o.color, 0.05);

  ctx.save();
  ctx.globalAlpha *= o.alpha ?? 1;
  ctx.translate(x, y);
  ctx.scale(o.facing, 1);

  // ---------- 地面陰影 ----------
  const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.82);
  shadow.addColorStop(0, 'rgba(6,5,3,0.65)');
  shadow.addColorStop(1, 'rgba(6,5,3,0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(-s * 0.05, 2, s * 0.80, s * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();

  const bob = Math.sin(t * (3 + g * 13)) * s * (0.004 + g * 0.012);
  ctx.translate(0, bob);

  const swing = g > 0.05 ? Math.sin(t * (3 + g * 13)) : 0.05;
  const swing2 = g > 0.05 ? Math.sin(t * (3 + g * 13) + 2.1) : -0.05;

  const leg = (x0: number, y0: number, kneeX: number, kneeY: number, hoofX: number, hoofY: number, w: number, col: string) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(kneeX, kneeY, hoofX, hoofY);
    ctx.stroke();
    // 蹄
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(hoofX, hoofY - w * 0.10, w * 0.72, w * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  const legW = s * 0.040;

  // ---------- 遠側腿 ----------
  leg(-s * 0.30, -s * 0.60, -s * (0.40 + swing2 * 0.08), -s * 0.30, -s * (0.36 + swing2 * 0.24), -s * 0.01, legW, farDark);
  leg(s * 0.20, -s * 0.60, s * (0.28 + swing * 0.08), -s * 0.30, s * (0.26 + swing * 0.24) + s * 0.06, -s * 0.01, legW, farDark);

  // ---------- 尾 ----------
  const tailSway = Math.sin(t * 5.2) * s * 0.04;
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = mixHex(dark, o.color, 0.20 + i * 0.02);
    ctx.lineWidth = s * (0.028 - i * 0.0045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.47, -s * 0.78);
    ctx.quadraticCurveTo(-s * (0.64 + i * 0.02), -s * (0.76 - i * 0.03) + tailSway, -s * (0.78 + i * 0.05), -s * (0.48 - i * 0.10) + tailSway * 1.6);
    ctx.stroke();
  }

  // ---------- 軀幹 ----------
  const bodyGrad = ctx.createLinearGradient(0, -s * 0.98, 0, -s * 0.40);
  bodyGrad.addColorStop(0, mixHex(dark, o.color, 0.18));
  bodyGrad.addColorStop(0.5, bodyDark);
  bodyGrad.addColorStop(1, mixHex(dark, '#000000', 0.32));
  ctx.beginPath();
  ctx.moveTo(-s * 0.50, -s * 0.62);
  ctx.bezierCurveTo(-s * 0.55, -s * 0.80, -s * 0.46, -s * 0.92, -s * 0.30, -s * 0.94);
  ctx.bezierCurveTo(-s * 0.10, -s * 0.97, s * 0.10, -s * 0.95, s * 0.24, -s * 0.88);
  ctx.bezierCurveTo(s * 0.33, -s * 0.83, s * 0.37, -s * 0.72, s * 0.34, -s * 0.60);
  ctx.bezierCurveTo(s * 0.29, -s * 0.47, s * 0.10, -s * 0.43, -s * 0.06, -s * 0.45);
  ctx.bezierCurveTo(-s * 0.26, -s * 0.47, -s * 0.44, -s * 0.51, -s * 0.50, -s * 0.62);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // ---------- 頸 ----------
  ctx.beginPath();
  ctx.moveTo(s * 0.14, -s * 0.84);
  ctx.bezierCurveTo(s * 0.30, -s * 0.98, s * 0.40, -s * 1.15, s * 0.47, -s * 1.30);
  ctx.lineTo(s * 0.60, -s * 1.27);
  ctx.bezierCurveTo(s * 0.56, -s * 1.09, s * 0.46, -s * 0.90, s * 0.33, -s * 0.73);
  ctx.lineTo(s * 0.24, -s * 0.70);
  ctx.closePath();
  ctx.fillStyle = mixHex(dark, o.color, 0.08);
  ctx.fill();

  // ---------- 頭 ----------
  ctx.beginPath();
  ctx.moveTo(s * 0.46, -s * 1.32);
  ctx.bezierCurveTo(s * 0.56, -s * 1.36, s * 0.70, -s * 1.30, s * 0.79, -s * 1.17);
  ctx.lineTo(s * 0.75, -s * 1.09);
  ctx.bezierCurveTo(s * 0.67, -s * 1.09, s * 0.58, -s * 1.14, s * 0.52, -s * 1.19);
  ctx.lineTo(s * 0.44, -s * 1.24);
  ctx.closePath();
  ctx.fillStyle = mixHex(dark, o.color, 0.06);
  ctx.fill();
  // 耳
  ctx.beginPath();
  ctx.moveTo(s * 0.46, -s * 1.32);
  ctx.lineTo(s * 0.45, -s * 1.43);
  ctx.lineTo(s * 0.53, -s * 1.32);
  ctx.closePath();
  ctx.fillStyle = mixHex(dark, o.color, 0.12);
  ctx.fill();
  // 眼
  ctx.fillStyle = 'rgba(255, 204, 126, 0.55)';
  ctx.beginPath();
  ctx.arc(s * 0.605, -s * 1.245, s * 0.014, 0, Math.PI * 2);
  ctx.fill();

  // ---------- 鬃毛 ----------
  for (let i = 0; i < 7; i++) {
    const k = i / 6;
    const bx = s * (0.17 + k * 0.32);
    const by = -s * (0.88 + k * 0.40);
    ctx.strokeStyle = mixHex(dark, o.color, 0.24 + (i % 2) * 0.06);
    ctx.lineWidth = s * 0.017;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx - s * 0.055, by - s * 0.035 + Math.sin(t * 8 + i) * s * 0.010, bx - s * 0.10, by + s * 0.045);
    ctx.stroke();
  }

  // ---------- 近側腿 ----------
  leg(-s * 0.34, -s * 0.60, -s * (0.44 + swing * 0.08), -s * 0.30, -s * (0.40 + swing * 0.26), -s * 0.01, legW * 1.15, legCol);
  leg(s * 0.24, -s * 0.60, s * (0.32 + swing2 * 0.08), -s * 0.30, s * (0.30 + swing2 * 0.26) + s * 0.05, -s * 0.01, legW * 1.15, legCol);

  // ---------- 鞍毯 ----------
  ctx.beginPath();
  ctx.moveTo(s * 0.10, -s * 0.93);
  ctx.quadraticCurveTo(-s * 0.10, -s * 0.98, -s * 0.30, -s * 0.92);
  ctx.lineTo(-s * 0.29, -s * 0.63);
  ctx.quadraticCurveTo(-s * 0.06, -s * 0.58, s * 0.12, -s * 0.64);
  ctx.closePath();
  const saddle = ctx.createLinearGradient(0, -s * 0.96, 0, -s * 0.60);
  saddle.addColorStop(0, rgba(o.color, 0.88));
  saddle.addColorStop(1, rgba(o.color, 0.38));
  ctx.fillStyle = saddle;
  ctx.fill();
  ctx.strokeStyle = rgba(o.accent, 0.5);
  ctx.lineWidth = s * 0.007;
  ctx.stroke();

  // ---------- 騎手 ----------
  const lean = 0.08 + g * 0.26;
  ctx.save();
  ctx.translate(-s * 0.02, -s * 0.90);
  ctx.rotate(-lean);

  // 遠側腿
  ctx.strokeStyle = mixHex(dark, '#000', 0.2);
  ctx.lineWidth = s * 0.042;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-s * 0.01, 0);
  ctx.quadraticCurveTo(s * 0.10, -s * 0.06, s * 0.14, s * 0.20);
  ctx.stroke();
  // 近側腿（屈膝踩馬鐙）
  ctx.strokeStyle = dark;
  ctx.lineWidth = s * 0.052;
  ctx.beginPath();
  ctx.moveTo(s * 0.0, s * 0.01);
  ctx.quadraticCurveTo(s * 0.14, -s * 0.06, s * 0.19, s * 0.20);
  ctx.stroke();
  // 馬靴
  ctx.fillStyle = mixHex(dark, o.color, 0.3);
  ctx.beginPath();
  ctx.ellipse(s * 0.21, s * 0.21, s * 0.033, s * 0.022, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // 軀幹（略微前傾）
  ctx.beginPath();
  ctx.moveTo(-s * 0.10, s * 0.01);
  ctx.lineTo(s * 0.09, s * 0.01);
  ctx.lineTo(s * 0.12, -s * 0.34);
  ctx.lineTo(-s * 0.03, -s * 0.38);
  ctx.closePath();
  ctx.fillStyle = mixHex(dark, o.color, 0.12);
  ctx.fill();
  // 甲片高光
  ctx.strokeStyle = rgba(o.accent, 0.42);
  ctx.lineWidth = s * 0.012;
  ctx.beginPath();
  ctx.moveTo(s * 0.08, -s * 0.32);
  ctx.lineTo(s * 0.05, -s * 0.08);
  ctx.stroke();

  // 頭 + 頭盔
  ctx.beginPath();
  ctx.arc(s * 0.035, -s * 0.45, s * 0.062, 0, Math.PI * 2);
  ctx.fillStyle = dark;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(s * 0.035, -s * 0.49, s * 0.082, s * 0.052, 0, Math.PI, Math.PI * 2);
  ctx.fillStyle = mixHex(dark, o.color, 0.3);
  ctx.fill();
  // 盔頂小尖
  ctx.beginPath();
  ctx.moveTo(s * 0.035, -s * 0.55);
  ctx.lineTo(s * 0.02, -s * 0.62);
  ctx.lineTo(s * 0.05, -s * 0.55);
  ctx.closePath();
  ctx.fillStyle = rgba(o.accent, 0.85);
  ctx.fill();
  // 盔纓
  ctx.strokeStyle = rgba(o.accent, 0.92);
  ctx.lineWidth = s * 0.015;
  ctx.beginPath();
  ctx.moveTo(s * 0.02, -s * 0.53);
  ctx.quadraticCurveTo(-s * 0.06, -s * 0.60, -s * (0.15 + g * 0.08), -s * (0.60 + Math.sin(t * 9) * 0.02));
  ctx.stroke();

  // 持韁手臂 + 韁繩
  ctx.strokeStyle = dark;
  ctx.lineWidth = s * 0.030;
  ctx.beginPath();
  ctx.moveTo(s * 0.10, -s * 0.28);
  ctx.lineTo(s * 0.22, -s * 0.34);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(28,20,14,0.8)';
  ctx.lineWidth = s * 0.006;
  ctx.beginPath();
  ctx.moveTo(s * 0.22, -s * 0.34);
  ctx.quadraticCurveTo(s * 0.40, -s * 0.46, s * 0.50, -s * 0.40);
  ctx.stroke();

  // 披風
  const flap = Math.sin(t * 7) * 0.08 + 0.16 + g * 0.36;
  ctx.beginPath();
  ctx.moveTo(-s * 0.04, -s * 0.36);
  ctx.quadraticCurveTo(-s * (0.18 + flap * 0.06), -s * 0.32, -s * (0.30 + flap * 0.16), -s * (0.02 - g * 0.06));
  ctx.quadraticCurveTo(-s * 0.18, s * 0.05, -s * 0.04, s * 0.01);
  ctx.closePath();
  const cape = ctx.createLinearGradient(-s * 0.3, -s * 0.3, 0, 0);
  cape.addColorStop(0, mixHex(dark, o.color, 0.38));
  cape.addColorStop(1, mixHex(dark, o.color, 0.68));
  ctx.fillStyle = cape;
  ctx.fill();
  ctx.strokeStyle = rgba(o.accent, 0.26);
  ctx.lineWidth = s * 0.008;
  ctx.stroke();

  // 兵器
  const weapon = o.weapon ?? 'spear';
  ctx.save();
  ctx.translate(s * 0.20, -s * 0.36);
  ctx.rotate(-(0.62 + g * 0.42));
  ctx.strokeStyle = 'rgba(30,22,15,0.96)';
  ctx.lineWidth = s * 0.020;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-s * 0.05, s * 0.22);
  ctx.lineTo(s * 0.02, -s * 1.05);
  ctx.stroke();
  if (weapon === 'glaive') {
    ctx.beginPath();
    ctx.moveTo(s * 0.02, -s * 1.03);
    ctx.quadraticCurveTo(s * 0.16, -s * 1.10, s * 0.12, -s * 1.32);
    ctx.quadraticCurveTo(s * 0.05, -s * 1.18, -s * 0.02, -s * 1.14);
    ctx.closePath();
    ctx.fillStyle = 'rgba(212,206,188,0.92)';
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(s * 0.02, -s * 1.07);
    ctx.lineTo(s * 0.065, -s * 1.24);
    ctx.lineTo(s * 0.015, -s * 0.97);
    ctx.lineTo(-s * 0.025, -s * 1.19);
    ctx.closePath();
    ctx.fillStyle = 'rgba(218,212,194,0.92)';
    ctx.fill();
    ctx.strokeStyle = rgba(o.accent, 0.9);
    ctx.lineWidth = s * 0.013;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.06);
    ctx.quadraticCurveTo(s * 0.05, -s * 1.0, s * 0.085, -s * 0.94);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();

  // ---------- 暖色邊緣光 ----------
  const rim = o.rim ?? 0.8;
  if (rim > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.strokeStyle = rgba('#ffd9a4', 0.28 * rim);
    ctx.lineWidth = s * 0.010;
    // 背線
    ctx.beginPath();
    ctx.moveTo(-s * 0.48, -s * 0.72);
    ctx.bezierCurveTo(-s * 0.46, -s * 0.90, -s * 0.30, -s * 0.945, -s * 0.05, -s * 0.955);
    ctx.bezierCurveTo(s * 0.12, -s * 0.95, s * 0.22, -s * 0.92, s * 0.28, -s * 0.88);
    ctx.stroke();
    // 頸與頭頂
    ctx.beginPath();
    ctx.moveTo(s * 0.20, -s * 0.86);
    ctx.bezierCurveTo(s * 0.32, -s * 1.0, s * 0.40, -s * 1.16, s * 0.47, -s * 1.31);
    ctx.bezierCurveTo(s * 0.56, -s * 1.35, s * 0.67, -s * 1.31, s * 0.77, -s * 1.19);
    ctx.stroke();
    // 騎手肩線
    ctx.beginPath();
    ctx.moveTo(-s * 0.02, -s * 1.24);
    ctx.quadraticCurveTo(s * 0.06, -s * 1.36, s * 0.10, -s * 1.40);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/** 十六進位混色 */
export function mixHex(a: string, b: string, k: number): string {
  const pa = parseHex(a), pb = parseHex(b);
  const r = Math.round(pa[0] + (pb[0] - pa[0]) * k);
  const g = Math.round(pa[1] + (pb[1] - pa[1]) * k);
  const bl = Math.round(pa[2] + (pb[2] - pa[2]) * k);
  return 'rgb(' + r + ',' + g + ',' + bl + ')';
}

function parseHex(h: string): [number, number, number] {
  let s = h.replace('#', '');
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  const n = parseInt(s, 16);
  if (isNaN(n)) return [23, 18, 14];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
