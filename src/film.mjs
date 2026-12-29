import { existsSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';

const BROWSERS = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];

export const film = (list, out, o = {}) => new Promise((done, fail) => {
  const { bg = '#ffffff', frames = 8, zoom = 1.3, rest = false, cols = 12, across = 8 } = o;
  if (!list.length) {
    fail(new Error('nothing to draw: check the names and the file'));
    return;
  }
  const browser = BROWSERS.find((b) => b && existsSync(b));
  if (!browser) {
    fail(new Error('No Chrome found. Set CHROME_PATH.'));
    return;
  }
  const cell = rest ? Math.max(104 * zoom, 84) : 104 * zoom;
  const lines = Math.ceil(frames / across);
  const tall = cell + 16;
  let turn = 0;
  const uniq = (v) => { turn += 1; const at = turn; return v.replace(/ id="([^"]+)"/g, ` id="$1-t${at}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-t${at})`); };
  const shot = (i, t) => `<svg class="go" data-t="${t}" viewBox="0 0 64 64">${uniq(i.svg)}</svg>`;
  const rows = rest
    ? `<div class="wall">${list.map((i) => `<div>${shot(i, 0)}<b>${i.name}</b></div>`).join('')}</div>`
    : list.map((i) => `<div class="row"><b>${i.name}</b><div class="film">${Array.from({ length: frames }, (_, f) => `<div>${shot(i, (i.end * 0.999 * f) / (frames - 1))}<i>${Math.round((100 * f) / (frames - 1))}%</i></div>`).join('')}</div></div>`).join('');
  const css = `body{margin:0;background:${bg};color:#999;font:11px sans-serif}b{font-weight:400;overflow-wrap:anywhere}.row{display:flex;align-items:center;border-bottom:1px solid #8883}.row b{width:74px;padding-left:6px}.film{display:grid;grid-template-columns:repeat(${Math.min(frames, across)},${cell}px)}.film div{height:${tall}px;text-align:center}.film svg{display:block;margin-top:${18 * zoom}px}i{font-style:normal;opacity:.7}svg{width:${68 * zoom}px;height:${68 * zoom}px;margin:0 ${18 * zoom}px;overflow:visible}.wall{display:grid;grid-template-columns:repeat(${cols},${cell}px)}.wall div{height:${cell}px;text-align:center}.wall svg{display:block;margin:${Math.max(8 * zoom, 14)}px auto 4px}`;
  const html = `<!DOCTYPE html><style>${css}${list.map((i) => i.css.replaceAll('& .', '.go .')).join('')}</style>${rows}<script>document.getAnimations().forEach((a)=>{a.pause();a.currentTime=1000*a.effect.target.closest('svg').dataset.t})</script>`;
  const dir = mkdtempSync(`${tmpdir()}/film-`);
  writeFileSync(`${dir}/s.html`, html);
  rmSync(out, { force: true });
  const size = rest ? [cols * cell, Math.ceil(list.length / cols) * cell] : [80 + Math.min(frames, across) * cell, list.length * (lines * tall + 1)];
  const run = spawn(browser, ['--headless=new', `--user-data-dir=${dir}/c`, '--hide-scrollbars', '--force-device-scale-factor=1.5', `--window-size=${Math.ceil(size[0])},${Math.ceil(size[1])}`, `--screenshot=${out}`, `file://${dir}/s.html`], { stdio: 'ignore' });
  const began = Date.now();
  let last = -1;
  const timer = setInterval(() => {
    const now = existsSync(out) ? statSync(out).size : 0;
    if (now > 0 && now === last) {
      clearInterval(timer);
      run.kill('SIGKILL');
      setTimeout(() => {
        rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
        done(out);
      }, 200);
      return;
    }
    if (Date.now() - began > 60000) {
      clearInterval(timer);
      run.kill('SIGKILL');
      fail(new Error(`no picture: ${out}`));
      return;
    }
    last = now;
  }, 250);
});
