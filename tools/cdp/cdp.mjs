import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = Number(process.env.CDP_PORT || 9333);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function httpJSON(path, method='GET') {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: '127.0.0.1', port: PORT, path, method }, res => {
      let d = ''; res.on('data', c => d += c); res.on('end', () => { try { resolve(JSON.parse(d)); } catch(e) { resolve(d); } });
    });
    req.on('error', reject); req.end();
  });
}

async function launch() {
  let ver = null;
  try { ver = await httpJSON('/json/version'); } catch {}
  if (!ver) {
    const proc = spawn(CHROME, [
      '--headless=new', '--mute-audio', '--autoplay-policy=user-gesture-required', '--remote-debugging-port=' + PORT,
      `--user-data-dir=${process.env.CDP_PROFILE || '/tmp/dsh-chrome-rotk3'}`, '--no-first-run', '--no-default-browser-check',
      '--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-sandbox',
      `--window-size=${process.env.WINDOW_SIZE || '720,520'}`, '--force-device-scale-factor=1',
      '--allow-file-access-from-files', '--disable-web-security',
      'about:blank'
    ], { detached: true, stdio: 'ignore' });
    proc.unref();
    for (let i = 0; i < 60; i++) { await sleep(250); try { ver = await httpJSON('/json/version'); break; } catch {} }
  }
  if (!ver) throw new Error('chrome did not start');
  return ver;
}

class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); this.ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.method === 'Runtime.consoleAPICalled') { console.log('CONSOLE', msg.params.type, (msg.params.args||[]).map(a=>a.value ?? a.description ?? '').join(' ').slice(0,400)); }
    if (msg.method === 'Runtime.exceptionThrown') { console.log('EXC', JSON.stringify(msg.params.exceptionDetails).slice(0,600)); }
    if (msg.method === 'Log.entryAdded') { console.log('LOG', msg.params.entry.level, String(msg.params.entry.text).slice(0,400)); }
    if (msg.method === 'Network.loadingFailed') { console.log('NETFAIL', msg.params.errorText, msg.params.blockedReason||''); }

    if (msg.id && this.pending.has(msg.id)) { const p = this.pending.get(msg.id); this.pending.delete(msg.id); msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result); }
  };}
  send(method, params={}) { const id = ++this.id; return new Promise((res, rej) => { this.pending.set(id, {resolve: res, reject: rej}); this.ws.send(JSON.stringify({id, method, params})); }); }
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.onopen = () => resolve(new CDP(ws));
    ws.onerror = (e) => reject(new Error('ws error'));
  });
}

const planFile = process.argv[2];
const plan = JSON.parse(fs.readFileSync(planFile, 'utf8'));
await launch();
const pages = await httpJSON('/json/list');
let page = pages.find(p => p.type === 'page');
if (!page) { await httpJSON('/json/new?about:blank', 'PUT'); const ps = await httpJSON('/json/list'); page = ps.find(p => p.type === 'page'); }
const cdp = await connect(page.webSocketDebuggerUrl);
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');

for (const step of plan) {
  try {
    if (step.op === 'navigate') {
      await cdp.send('Page.navigate', { url: step.url });
      await sleep(step.wait ?? 1000);
    } else if (step.op === 'viewport') {
      if (process.env.SKIP_VIEWPORT) { console.log('VIEWPORT skipped'); } else {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: step.width, height: step.height, deviceScaleFactor: step.dpr ?? 1, mobile: !!step.mobile });
        console.log('VIEWPORT', step.width, step.height);
      }
    } else if (step.op === 'wait') {
      await sleep(step.ms ?? 1000);
    } else if (step.op === 'shot') {
      const r = await cdp.send('Page.captureScreenshot', { format: 'png', ...(step.clip ? {clip: step.clip} : {}) });
      fs.mkdirSync(step.path.split('/').slice(0, -1).join('/'), { recursive: true });
      fs.writeFileSync(step.path, Buffer.from(r.data, 'base64'));
      console.log('SHOT', step.path);
    } else if (step.op === 'shotcanvas') {
      const rect = await cdp.send('Runtime.evaluate', { expression: "(()=>{const c=document.querySelector('canvas'); if(!c) return null; const r=c.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height,w:c.width,h:c.height}})()", returnByValue: true });
      const rc = rect.result?.value;
      console.log('CANVAS', JSON.stringify(rc));
      if (rc && rc.width > 0) {
        const r = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { x: rc.x, y: rc.y, width: rc.width, height: rc.height, scale: 1 } });
        fs.mkdirSync(step.path.split('/').slice(0, -1).join('/'), { recursive: true });
        fs.writeFileSync(step.path, Buffer.from(r.data, 'base64'));
        console.log('SHOT', step.path);
      }
    } else if (step.op === 'evalfile') {
      const r = await cdp.send('Runtime.evaluate', { expression: step.expr, returnByValue: true, awaitPromise: true, timeout: 30000 });
      const val = r.result?.value;
      if (typeof val === 'string') {
        const buf = Buffer.from(val, 'base64');
        fs.mkdirSync(step.path.split('/').slice(0, -1).join('/'), { recursive: true });
        fs.writeFileSync(step.path, buf);
        console.log('WROTE', step.path, buf.length);
      } else { console.log('EVALFILE_BAD', JSON.stringify(val).slice(0,300)); }
    } else if (step.op === 'key') {
      const map = {
        Enter: { key: 'Enter', code: 'Enter', vk: 13, text: '\r' },
        ArrowUp: { key: 'ArrowUp', code: 'ArrowUp', vk: 38 },
        ArrowDown: { key: 'ArrowDown', code: 'ArrowDown', vk: 40 },
        ArrowLeft: { key: 'ArrowLeft', code: 'ArrowLeft', vk: 37 },
        ArrowRight: { key: 'ArrowRight', code: 'ArrowRight', vk: 39 },
        Escape: { key: 'Escape', code: 'Escape', vk: 27 },
        z: { key: 'z', code: 'KeyZ', vk: 90, text: 'z' },
        x: { key: 'x', code: 'KeyX', vk: 88, text: 'x' },
        c: { key: 'c', code: 'KeyC', vk: 67, text: 'c' },
        a: { key: 'a', code: 'KeyA', vk: 65, text: 'a' },
        s: { key: 's', code: 'KeyS', vk: 83, text: 's' },
        d: { key: 'd', code: 'KeyD', vk: 68, text: 'd' },
      };
      const k = map[step.key] || map.Enter;
      for (let i = 0; i < (step.count || 1); i++) {
        await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', ...k, windowsVirtualKeyCode: k.vk, nativeVirtualKeyCode: k.vk });
        await sleep(60);
        await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', ...k, windowsVirtualKeyCode: k.vk, nativeVirtualKeyCode: k.vk });
        await sleep(step.gap ?? 350);
      }
      console.log('KEY', step.key, step.count || 1);
    } else if (step.op === 'eval') {
      const r = await cdp.send('Runtime.evaluate', { expression: step.expr, returnByValue: true, awaitPromise: true });
      console.log('EVAL', JSON.stringify(r.result?.value ?? r.result).slice(0, 2000));
    } else if (step.op === 'click') {
      await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: step.x, y: step.y, button: 'left', clickCount: 1 });
      await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: step.x, y: step.y, button: 'left', clickCount: 1 });
      await sleep(300);
    }
  } catch (e) { console.log('STEP ERROR', JSON.stringify(step), String(e).slice(0, 300)); }
}
console.log('DONE');
process.exit(0);