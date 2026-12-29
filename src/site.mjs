import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const dist = `${root}dist/`;
const base = '/cute-icon/';

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);

const swaps = [['src="icons.js"', `src="${base}icons.js"`], ["'all.js'", `'${base}all.js'`], ['href="svg/headphones.svg"', `href="${base}icon.svg"`]];
const page = swaps.reduce((html, [from, to]) => {
  if (!html.includes(from)) {
    throw new Error(`index.html has no ${from}`);
  }
  return html.replace(from, to);
}, readFileSync(`${root}index.html`, 'utf8'));

writeFileSync(`${dist}index.html`, page);
copyFileSync(`${root}icons.js`, `${dist}icons.js`);
copyFileSync(`${root}all.js`, `${dist}all.js`);
copyFileSync(`${root}svg/headphones.svg`, `${dist}icon.svg`);
copyFileSync(`${root}.github/og.png`, `${dist}og.png`);
