// ===== WebGL2 後期處理：bloom + 色調映射 + 暖金/青綠分色 + 暗角 + 膠片顆粒 + 色差 + 徑向景深 =====
// 場景先由 Canvas2D 畫到離屏 canvas，再上傳為紋理做全屏 shader；輸出畫到內部 gl canvas，
// 由世界渲染器 drawImage 到可見的 2D canvas（保證 Canvas2D 文字疊層仍銳利）。
// WebGL2 不可用 / shader 編譯失敗 / context lost 時自動降級，返回 false 由調用方畫 2D 版本。

import { createCanvas } from './procgen';

export interface PostSettings {
  bloom: number;
  exposure: number;
  grain: number;
  vignette: number;
  aberration: number;
  dof: number;
  saturation: number;
  warm: number;
}

export const DEFAULT_POST: PostSettings = {
  bloom: 0.34, exposure: 0.955, grain: 0.45, vignette: 0.66,
  aberration: 0.30, dof: 0.22, saturation: 1.08, warm: 0.0,
};

const VS = `#version 300 es
precision highp float;
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const BRIGHT_FS = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_texel;
uniform float u_threshold;
in vec2 v_uv;
out vec4 outColor;
void main() {
  vec3 c = texture(u_tex, v_uv).rgb;
  // 4-tap 降採樣，避開閃爍
  c += texture(u_tex, v_uv + vec2(u_texel.x, 0.0)).rgb;
  c += texture(u_tex, v_uv + vec2(0.0, u_texel.y)).rgb;
  c += texture(u_tex, v_uv + u_texel).rgb;
  c *= 0.25;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float k = smoothstep(u_threshold, u_threshold + 0.42, l);
  outColor = vec4(min(c * k, vec3(6.0)), 1.0);
}`;

const BLUR_FS = `#version 300 es
precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_dir;
in vec2 v_uv;
out vec4 outColor;
void main() {
  vec3 c = texture(u_tex, v_uv).rgb * 0.2270270270;
  c += (texture(u_tex, v_uv + u_dir * 1.3846153846).rgb + texture(u_tex, v_uv - u_dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture(u_tex, v_uv + u_dir * 3.2307692308).rgb + texture(u_tex, v_uv - u_dir * 3.2307692308).rgb) * 0.0702702703;
  outColor = vec4(c, 1.0);
}`;

const FINAL_FS = `#version 300 es
precision highp float;
uniform sampler2D u_scene;
uniform sampler2D u_bloom1;
uniform sampler2D u_bloom2;
uniform vec2 u_res;
uniform float u_time;
uniform float u_bloom;
uniform float u_exposure;
uniform float u_grain;
uniform float u_vignette;
uniform float u_aberration;
uniform float u_dof;
uniform float u_saturation;
uniform float u_warm;
in vec2 v_uv;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = v_uv;
  vec2 cc = uv - 0.5;
  float r2 = dot(cc, cc);

  // ---- 徑向景深（中心清晰，邊緣柔化） ----
  float radius = u_dof * smoothstep(0.075, 0.42, r2) * 5.0;
  vec2 px = vec2(radius) / u_res;
  vec3 col;
  if (radius > 0.01) {
    float ang = hash(gl_FragCoord.xy) * 6.2831853;
    float ca = cos(ang), sa = sin(ang);
    mat2 rot = mat2(ca, -sa, sa, ca);
    col = texture(u_scene, uv).rgb * 0.34;
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7853981634;
      vec2 o = rot * (vec2(cos(a), sin(a)) * px);
      col += texture(u_scene, uv + o).rgb * 0.0825;
    }
  } else {
    col = texture(u_scene, uv).rgb;
  }

  // ---- 輕微色差（邊緣更明顯） ----
  vec2 caOff = cc * u_aberration * (0.9 + 3.2 * r2) / u_res;
  if (u_aberration > 0.001) {
    col.r = mix(col.r, texture(u_scene, uv + caOff).r, 0.85);
    col.b = mix(col.b, texture(u_scene, uv - caOff).b, 0.85);
  }

  // ---- bloom ----
  vec3 b1 = texture(u_bloom1, uv).rgb;
  vec3 b2 = texture(u_bloom2, uv).rgb;
  col += (b1 * 0.62 + b2 * 0.95) * u_bloom;

  // ---- 曝光 + 電影色調映射 ----
  col *= u_exposure;
  col = aces(col);

  // ---- 暖金高光 / 青綠暗部 ----
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.79, 0.95, 1.20);
  vec3 highTint = vec3(1.045, 1.0, 0.872);
  col *= mix(shadowTint, highTint, smoothstep(0.03, 0.80, luma));
  col.r += u_warm * 0.02 * luma;
  col.b -= u_warm * 0.015 * luma;

  // 飽和度 & 對比（S 曲線）
  col = mix(vec3(luma), col, u_saturation);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.26);

  // ---- 暗角（依畫面比例歸一，避免上下黑邊過重） ----
  vec2 vc = vec2(cc.x * 1.0, cc.y * 0.82);
  float vig = 1.0 - u_vignette * smoothstep(0.16, 1.06, length(vc) * 1.38);
  // 底部近景再加一層暗角
  vig *= 1.0 - 0.30 * smoothstep(0.40, 1.0, uv.y) * (1.0 - smoothstep(0.0, 0.45, abs(cc.x)));
  col *= clamp(vig, 0.0, 1.0);

  // 極輕微暖色提升，避免死黑
  col += vec3(0.012, 0.008, 0.004) * (1.0 - luma);

  // ---- 膠片顆粒 ----
  float n = hash(uv * u_res + fract(u_time) * 137.0);
  float n2 = hash(uv * u_res * 1.7 + fract(u_time * 0.7) * 311.0);
  col += ((n - 0.5) * 0.75 + (n2 - 0.5) * 0.35) * u_grain * 0.075 * (1.0 - luma * 0.55);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

interface ProgramInfo { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null>; }

function compile(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string): WebGLProgram | null {
  const vs = gl.createShader(gl.VERTEX_SHADER)!;
  gl.shaderSource(vs, vsSrc);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    console.warn('[render] vertex shader error:', gl.getShaderInfoLog(vs));
    return null;
  }
  const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
  gl.shaderSource(fs, fsSrc);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    console.warn('[render] fragment shader error:', gl.getShaderInfoLog(fs));
    return null;
  }
  const p = gl.createProgram()!;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.bindAttribLocation(p, 0, 'a_pos');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.warn('[render] program link error:', gl.getProgramInfoLog(p));
    return null;
  }
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return p;
}

function makeProgram(gl: WebGL2RenderingContext, fsSrc: string): ProgramInfo | null {
  const program = compile(gl, VS, fsSrc);
  if (!program) return null;
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(program, i);
    if (!info) continue;
    uniforms[info.name] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
}

function makeTex(gl: WebGL2RenderingContext, w: number, h: number): WebGLTexture {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

function makeFbo(gl: WebGL2RenderingContext, tex: WebGLTexture): WebGLFramebuffer {
  const f = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return f;
}

export class PostFX {
  readonly canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext;
  private bright: ProgramInfo;
  private blur: ProgramInfo;
  private final: ProgramInfo;
  private vao: WebGLVertexArrayObject;
  private sceneTex: WebGLTexture;
  private b1a: WebGLTexture; private b1b: WebGLTexture;
  private b2a: WebGLTexture; private b2b: WebGLTexture;
  private f1a: WebGLFramebuffer; private f1b: WebGLFramebuffer;
  private f2a: WebGLFramebuffer; private f2b: WebGLFramebuffer;
  private w2 = 0; private h2 = 0; private w4 = 0; private h4 = 0;
  private sceneW = 0; private sceneH = 0;
  private sceneAllocated = false;
  private lost = false;
  private destroying = false;
  readonly enabled = true;

  private constructor(
    canvas: HTMLCanvasElement, gl: WebGL2RenderingContext,
    bright: ProgramInfo, blur: ProgramInfo, finalP: ProgramInfo,
    vao: WebGLVertexArrayObject,
    sceneTex: WebGLTexture,
    b1a: WebGLTexture, b1b: WebGLTexture, b2a: WebGLTexture, b2b: WebGLTexture,
    f1a: WebGLFramebuffer, f1b: WebGLFramebuffer, f2a: WebGLFramebuffer, f2b: WebGLFramebuffer,
  ) {
    this.canvas = canvas;
    this.gl = gl;
    this.bright = bright;
    this.blur = blur;
    this.final = finalP;
    this.vao = vao;
    this.sceneTex = sceneTex;
    this.b1a = b1a; this.b1b = b1b; this.b2a = b2a; this.b2b = b2b;
    this.f1a = f1a; this.f1b = f1b; this.f2a = f2a; this.f2b = f2b;
    const onLost = (e: Event) => {
      e.preventDefault();
      this.lost = true;
      if (!this.destroying) console.warn('[render] WebGL2 context lost，已降級 Canvas2D 後期');
    };
    gl.canvas.addEventListener('webglcontextlost', onLost);
    this.resize(gl.drawingBufferWidth, gl.drawingBufferHeight);
  }

  static create(): PostFX | null {
    if (typeof document === 'undefined') return null;
    // 除錯/兼容測試：window.__ROTK_FORCE_2D = true 可強制走 Canvas2D 後期
    if ((window as any).__ROTK_FORCE_2D) { console.warn('[render] 已強制 Canvas2D 後期（__ROTK_FORCE_2D）'); return null; }
    const probe = createCanvas(4, 4);
    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = probe.getContext('webgl2', {
        alpha: false, antialias: false, depth: false, stencil: false,
        preserveDrawingBuffer: true, premultipliedAlpha: false,
        powerPreference: 'high-performance',
      }) as WebGL2RenderingContext | null;
    } catch { gl = null; }
    if (!gl) { console.warn('[render] WebGL2 不可用，後期處理降級為 Canvas2D'); return null; }
    const bright = makeProgram(gl, BRIGHT_FS);
    const blur = makeProgram(gl, BLUR_FS);
    const fin = makeProgram(gl, FINAL_FS);
    if (!bright || !blur || !fin) {
      console.warn('[render] WebGL2 shader 建立失敗，後期處理降級為 Canvas2D');
      return null;
    }
    // 全屏三角形（覆蓋 NDC），用一個 vec2 attribute
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);

    // 必須沿用「同一個 canvas」上的 WebGL context，否則渲染結果不會出現在 drawImage 的 canvas 上
    const canvas = probe;
    const sceneTex = makeTex(gl, 4, 4);
    const b1a = makeTex(gl, 2, 2), b1b = makeTex(gl, 2, 2);
    const b2a = makeTex(gl, 1, 1), b2b = makeTex(gl, 1, 1);
    const f1a = makeFbo(gl, b1a), f1b = makeFbo(gl, b1b);
    const f2a = makeFbo(gl, b2a), f2b = makeFbo(gl, b2b);
    return new PostFX(canvas, gl, bright, blur, fin, vao, sceneTex, b1a, b1b, b2a, b2b, f1a, f1b, f2a, f2b);
  }

  resize(w: number, h: number): void {
    if (this.lost) return;
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    if (w === this.canvas.width && h === this.canvas.height) return;
    const gl = this.gl;
    this.canvas.width = w; this.canvas.height = h;
    const w2 = Math.max(1, Math.floor(w / 2)), h2 = Math.max(1, Math.floor(h / 2));
    const w4 = Math.max(1, Math.floor(w / 4)), h4 = Math.max(1, Math.floor(h / 4));
    this.w2 = w2; this.h2 = h2; this.w4 = w4; this.h4 = h4;
    const resizeTex = (tex: WebGLTexture, tw: number, th: number) => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    };
    resizeTex(this.b1a, w2, h2); resizeTex(this.b1b, w2, h2);
    resizeTex(this.b2a, w4, h4); resizeTex(this.b2b, w4, h4);
    this.sceneAllocated = false;
  }

  private uploadScene(scene: HTMLCanvasElement): void {
    const gl = this.gl;
    if (!this.sceneAllocated || this.sceneW !== scene.width || this.sceneH !== scene.height) {
      gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, scene);
      this.sceneW = scene.width; this.sceneH = scene.height;
      this.sceneAllocated = true;
    } else {
      gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, scene);
    }
  }

  /** 回傳 true 表示已將後期結果畫到 this.canvas（調用方仍須 drawImage） */
  render(scene: HTMLCanvasElement, time: number, s: PostSettings): boolean {
    if (this.lost) return false;
    const gl = this.gl;
    const W = this.canvas.width, H = this.canvas.height;
    if (scene.width !== W || scene.height !== H) return false;
    try {
      this.uploadScene(scene);
      gl.bindVertexArray(this.vao);
      gl.viewport(0, 0, W, H);

      // 1) bright pass -> b1a
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1a);
      gl.viewport(0, 0, this.w2, this.h2);
      gl.useProgram(this.bright.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
      gl.uniform1i(this.bright.uniforms.u_tex, 0);
      gl.uniform2f(this.bright.uniforms.u_texel, 1 / W, 1 / H);
      gl.uniform1f(this.bright.uniforms.u_threshold, 0.72);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.useProgram(this.blur.program);
      gl.uniform1i(this.blur.uniforms.u_tex, 0);
      // 2) blur H: b1a -> b1b
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1b);
      gl.bindTexture(gl.TEXTURE_2D, this.b1a);
      gl.uniform2f(this.blur.uniforms.u_dir, 1 / this.w2, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // 3) blur V: b1b -> b1a
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f1a);
      gl.bindTexture(gl.TEXTURE_2D, this.b1b);
      gl.uniform2f(this.blur.uniforms.u_dir, 0, 1 / this.h2);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // 4) downsample b1a -> b2a (再做一輪 1/4 模糊)
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f2a);
      gl.viewport(0, 0, this.w4, this.h4);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, this.b1a);
      gl.uniform1i(this.blur.uniforms.u_tex, 1);
      gl.uniform2f(this.blur.uniforms.u_dir, 0.9 / this.w4, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // 5) blur V b2a -> b2b
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f2b);
      gl.bindTexture(gl.TEXTURE_2D, this.b2a);
      gl.uniform2f(this.blur.uniforms.u_dir, 0, 1.0 / this.h4);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // 6) blur H b2b -> b2a
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f2a);
      gl.bindTexture(gl.TEXTURE_2D, this.b2b);
      gl.uniform2f(this.blur.uniforms.u_dir, 1.1 / this.w4, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // 7) final -> default framebuffer
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, W, H);
      gl.useProgram(this.final.program);
      const u = this.final.uniforms;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.sceneTex); gl.uniform1i(u.u_scene, 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.b1a); gl.uniform1i(u.u_bloom1, 1);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, this.b2a); gl.uniform1i(u.u_bloom2, 2);
      gl.uniform2f(u.u_res, W, H);
      gl.uniform1f(u.u_time, time % 1000);
      gl.uniform1f(u.u_bloom, s.bloom);
      gl.uniform1f(u.u_exposure, s.exposure);
      gl.uniform1f(u.u_grain, s.grain);
      gl.uniform1f(u.u_vignette, s.vignette);
      gl.uniform1f(u.u_aberration, s.aberration);
      gl.uniform1f(u.u_dof, s.dof);
      gl.uniform1f(u.u_saturation, s.saturation);
      gl.uniform1f(u.u_warm, s.warm);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
      gl.flush();
      return true;
    } catch (e) {
      console.warn('[render] WebGL2 後期失敗：', e);
      this.lost = true;
      return false;
    }
  }

  destroy(): void {
    this.destroying = true;
    this.lost = true;
    const gl = this.gl;
    try {
      gl.deleteProgram(this.bright.program);
      gl.deleteProgram(this.blur.program);
      gl.deleteProgram(this.final.program);
      gl.deleteTexture(this.sceneTex);
      gl.deleteTexture(this.b1a); gl.deleteTexture(this.b1b);
      gl.deleteTexture(this.b2a); gl.deleteTexture(this.b2b);
      gl.deleteFramebuffer(this.f1a); gl.deleteFramebuffer(this.f1b);
      gl.deleteFramebuffer(this.f2a); gl.deleteFramebuffer(this.f2b);
      gl.deleteVertexArray(this.vao);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch { /* ignore */ }
  }
}
