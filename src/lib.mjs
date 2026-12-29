export { deep } from './colour.mjs';

export const n = (v) => +(+v).toFixed(2);
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(',').map(Number));

export const k = {
  coral: '#FF6B5E', coralD: '#E2473F', pink: '#FF9CC6', pinkD: '#F26BA5', berry: '#F5477F', berryD: '#CC2C64',
  sun: '#FFCB3D', sunD: '#F5A623', orange: '#FF9A3C', orangeD: '#EC7424', mint: '#3AD0A2', mintD: '#1DAE84',
  leaf: '#66C957', leafD: '#40A33E', sky: '#5ABEFF', skyD: '#2F97EA', blue: '#5280FF', blueD: '#355EDD',
  grape: '#9D7DFF', grapeD: '#7A55E8', brown: '#B97C50', brownD: '#925B37', cocoa: '#74452E',
  cream: '#FFE6C4', creamD: '#F6CB98', fog: '#DCE2F4', fogD: '#BCC6E2', grey: '#A9B5D0', greyD: '#8391B3',
  slate: '#56638C', ink: '#2A2140', plum: '#64549B', white: '#FFFFFF', blush: '#FF4F86',
};

export const C = (x, y, r, f, a = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" ${a}/>`;
export const E = (x, y, rx, ry, f, rot = 0, a = '') => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${rot ? ` transform="rotate(${rot} ${n(x)} ${n(y)})"` : ''} ${a}/>`;
export const round = (x, y, rx, ry = rx) => `M${n(x)} ${n(y - ry)}A${n(rx)} ${n(ry)} 0 0 1 ${n(x)} ${n(y + ry)}A${n(rx)} ${n(ry)} 0 0 1 ${n(x)} ${n(y - ry)}Z`;
export const flat = (x, y, w, h, r, f, rot = 0, a = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${f}"${rot ? ` transform="rotate(${rot} ${n(x + w / 2)} ${n(y + h / 2)})"` : ''} ${a}/>`;
export const box = (x, y, w, h, r) => {
  const most = Math.min(w, h) / 2;
  const q = Math.min(r, most);
  const e = Math.min(q * 1.5, most);
  const c = e - q * 0.96 > 0 ? (e - q) * 0.3 + q * 0.4 : q * 0.45;
  const [X, Y] = [x + w, y + h];
  const p = (...v) => v.map(n).join(' ');
  return `M${p(x + e, y)}H${n(X - e)}C${p(X - c, y, X, y + c, X, y + e)}V${n(Y - e)}C${p(X, Y - c, X - c, Y, X - e, Y)}H${n(x + e)}C${p(x + c, Y, x, Y - c, x, Y - e)}V${n(y + e)}C${p(x, y + c, x + c, y, x + e, y)}Z`;
};
export const R = (x, y, w, h, r, f, rot = 0, a = '') => {
  if (rot || a || r < 3 || r > Math.min(w, h) / 2 - 1) {
    return flat(x, y, w, h, r, f, rot, a);
  }
  return `<path d="${box(x, y, w, h, r)}" fill="${f}" />`;
};
export const P = (d, f, a = '') => `<path d="${d}" fill="${f}" ${a}/>`;
export const L = (d, s, w = 4, a = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${a.includes('stroke-linecap') ? '' : 'stroke-linecap="round" '}${a.includes('stroke-linejoin') ? '' : 'stroke-linejoin="round" '}${a}/>`;

export const poly = (s, r = 4) => {
  const p = pts(s);
  const m = p.length;
  let d = '';
  p.forEach(([x, y, own], i) => {
    const [ax, ay] = p[(i - 1 + m) % m];
    const [bx, by] = p[(i + 1) % m];
    const la = Math.hypot(ax - x, ay - y);
    const lb = Math.hypot(bx - x, by - y);
    const q = Math.min(own ?? r, la / 2, lb / 2);
    const s1 = [x + ((ax - x) / la) * q, y + ((ay - y) / la) * q];
    const s2 = [x + ((bx - x) / lb) * q, y + ((by - y) / lb) * q];
    const bend = (e) => `${n(e[0] + (x - e[0]) * 0.72)} ${n(e[1] + (y - e[1]) * 0.72)}`;
    d += `${i ? 'L' : 'M'}${n(s1[0])} ${n(s1[1])}C${bend(s1)} ${bend(s2)} ${n(s2[0])} ${n(s2[1])}`;
  });
  return `${d}Z`;
};

export const blob = (s, t = 1) => {
  const p = pts(s);
  const m = p.length;
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < m; i++) {
    const a = p[(i - 1 + m) % m];
    const b = p[i];
    const c = p[(i + 1) % m];
    const e = p[(i + 2) % m];
    d += `C${n(b[0] + ((c[0] - a[0]) / 6) * t)} ${n(b[1] + ((c[1] - a[1]) / 6) * t)} ${n(c[0] - ((e[0] - b[0]) / 6) * t)} ${n(c[1] - ((e[1] - b[1]) / 6) * t)} ${n(c[0])} ${n(c[1])}`;
  }
  return `${d}Z`;
};

export const star = (x, y, R1, r1, m, rot = -90, r = 3) => {
  const o = [];
  for (let i = 0; i < m * 2; i++) {
    const a = ((rot + (i * 180) / m) * Math.PI) / 180;
    const q = i % 2 ? r1 : R1;
    o.push(`${n(x + Math.cos(a) * q)},${n(y + Math.sin(a) * q)}`);
  }
  return poly(o.join(' '), r);
};

export const ring = (m, x, y, d, fn, rot = 0) => Array.from({ length: m }, (_, i) => {
  const a = ((rot + (i * 360) / m) * Math.PI) / 180;
  return fn(x + Math.cos(a) * d, y + Math.sin(a) * d, rot + (i * 360) / m, i);
}).join('');

export const mir = (s) => `${s}<g transform="matrix(-1 0 0 1 64 0)">${s.replace(/gd-~-(\d+)/g, 'gd-~-$1m')}</g>`;
export const T = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
const part = (kind, x, y, extra, inner) => {
  const [name, wait] = kind.split('@');
  return `<g class="gd-${name}" style="transform-origin:${n(x)}px ${n(y)}px${wait ? `;animation-delay:${+wait}s` : ''}"${extra}>${inner.join('')}</g>`;
};
export const A = (kind, x, y, ...s) => part(kind, x, y, '', s);
export const H = (kind, x, y, ...s) => part(kind, x, y, ' opacity="0"', s);
export const O = (o, ...s) => `<g opacity="${o}">${s.join('')}</g>`;

let id = 0;
export const clip = (shape, ...inner) => {
  id += 1;
  return `<clipPath id="gd-~-${id}">${shape}</clipPath><g clip-path="url(#gd-~-${id})">${inner.join('')}</g>`;
};
export const B = (shape, ...inner) => shape + clip(shape, ...inner);

export const face = (x, y, o = {}) => {
  const { gap = 8, s = 1, mouth = 'smile', eyes = 'dot', blush = true, ink = k.ink, my = 4.5, bx = 5.2, cheek = k.blush, glow = 0.42 } = o;
  const eye = (ex) => {
    if (eyes === 'happy') {
      return L(`M${n(ex - 2.6 * s)} ${n(y + 1.2 * s)}q${n(2.6 * s)} ${n(-3.8 * s)} ${n(5.2 * s)} 0`, ink, 2.5 * s);
    }
    if (eyes === 'sleep') {
      return L(`M${n(ex - 2.6 * s)} ${n(y - 0.4 * s)}q${n(2.6 * s)} ${n(3.4 * s)} ${n(5.2 * s)} 0`, ink, 2.4 * s);
    }
    return E(ex, y, 2.45 * s, 3.1 * s, ink) + C(ex + 0.8 * s, y - 1.15 * s, 0.95 * s, k.white) + C(ex - 0.85 * s, y + 1.35 * s, 0.45 * s, k.white);
  };
  const m = y + my * s;
  const mouths = {
    smile: L(`M${n(x - 2.6 * s)} ${n(m)}q${n(2.6 * s)} ${n(3 * s)} ${n(5.2 * s)} 0`, ink, 2 * s),
    cat: L(`M${n(x - 4 * s)} ${n(m)}q${n(2 * s)} ${n(3 * s)} ${n(4 * s)} 0q${n(2 * s)} ${n(3 * s)} ${n(4 * s)} 0`, ink, 2 * s),
    open: P(`M${n(x - 3.6 * s)} ${n(m - 0.6 * s)}h${n(7.2 * s)}a${n(3.6 * s)} ${n(4 * s)} 0 0 1 ${n(-7.2 * s)} 0z`, ink, `stroke="${ink}" stroke-width="${n(1.2 * s)}" stroke-linejoin="round"`) + E(x, m + 2.1 * s, 1.9 * s, 1.1 * s, k.coral),
    yawn: E(x, m + 2.6 * s, 3.4 * s, 4.1 * s, ink) + E(x, m + 4.7 * s, 2 * s, 1.4 * s, k.coral),
    oh: E(x, m + 1.2 * s, 1.7 * s, 2.1 * s, ink),
    sad: L(`M${n(x - 2.6 * s)} ${n(m + 1.8 * s)}q${n(2.6 * s)} ${n(-3 * s)} ${n(5.2 * s)} 0`, ink, 2 * s),
    none: '',
  };
  const cheeks = blush ? O(glow, E(x - gap - bx, y + 4.2 * s, 2.9 * s, 1.9 * s, cheek), E(x + gap + bx, y + 4.2 * s, 2.9 * s, 1.9 * s, cheek)) : '';
  const arc = (ex) => `<path d="M${n(ex - 2.6 * s)} ${n(y + s)}q${n(2.6 * s)} ${n(-3.6 * s)} ${n(5.2 * s)} 0" fill="none" stroke="${ink}" stroke-width="${n(2.2 * s)}" stroke-linecap="round"/>`;
  const shut = eyes === 'dot' ? H('shut', n(x), n(y), arc(x - gap), arc(x + gap)) : '';
  return `<g data-face="1">${A('look', n(x), n(y), cheeks + A('blink', n(x), n(y), eye(x - gap), eye(x + gap)) + shut + mouths[mouth])}</g>`;
};

export const shine = (d, w = 3.2, o = 0.55) => L(d, k.white, w, `opacity="${o}"`);
export const DL = (d, s, w = 4) => L(d, s, w, 'pathLength="100" stroke-dasharray="100 200"');
export const zed = (x, y, s = 1, f = k.skyD) => L(`M${n(x - 3 * s)} ${n(y - 3 * s)}h${n(6 * s)}l${n(-6 * s)} ${n(6 * s)}h${n(6 * s)}`, f, 2.4 * s);
export const spark = (x, y, s = 1, f = k.sun) => T(`translate(${n(x)} ${n(y)}) scale(${s})`, P('M0-7C.8-2 2-.8 7 0 2 .8.8 2 0 7-.8 2-2 .8-7 0-2-.8-.8-2 0-7z', f));
export const hrt = (x, y, s = 1, f = k.berry) => T(`translate(${n(x)} ${n(y)}) scale(${s})`, P('M0 5.2C-3.400 3-6 .8-6-2-6-4.200-4.500-5.400-3-5.400-1.700-5.400-.6-4.600 0-3.400.6-4.600 1.700-5.400 3-5.400 4.500-5.400 6-4.200 6-2 6 .8 3.400 3 0 5.2z', f));
export const note = (x, y, s = 1, f = k.grape) => T(`translate(${n(x)} ${n(y)}) scale(${s})`, L('M2.600 4V-6q3 0 4.500 3', f, 2.4), E(0, 4.2, 3.6, 2.8, f, -16));
