import { A, C, E, H, L, P, T, flat, k, n, poly } from './lib.mjs';

export const skins = { fair: ['#FFE0C2', '#F3BE94'], tan: ['#F2BE8C', '#DB9760'], brown: ['#C98A5B', '#A66A40'], deep: ['#99603C', '#7B4829'] };
export const pinks = { cheek: '#FFC2D6', glow: 0.7 };
export const mints = { cheek: '#FF9DBE', glow: 0.85 };

export const own = (f) => f.toLowerCase();

export const shoulders = (f, x = 32, y = 62, w = 48, h = 19) => {
  const [a, b, t] = [x - w / 2, x + w / 2, y - h];
  const q = Math.min(3.6, h / 4);
  return P(`M${n(a)} ${n(y - q)}C${n(a)} ${n(t + h * 0.32)} ${n(a + w * 0.2)} ${n(t)} ${n(x)} ${n(t)}S${n(b)} ${n(t + h * 0.32)} ${n(b)} ${n(y - q)}Q${n(b)} ${n(y)} ${n(b - q)} ${n(y)}H${n(a + q)}Q${n(a)} ${n(y)} ${n(a)} ${n(y - q)}Z`, f);
};

export const HAND = 'M8.500 42V22.600a3.900 3.900 0 0 1 7.800 0V29.500a.7.7 0 0 0 1.400 0V12.900a3.900 3.900 0 0 1 7.800 0V28a.7.7 0 0 0 1.400 0V9a3.900 3.900 0 0 1 7.800 0V28a.7.7 0 0 0 1.400 0V13.400a3.900 3.900 0 0 1 7.800 0V34.500C43.900 37.600 46.300 38 47.900 35.400L52 28.700C54.700 24.400 60.900 27.600 58.900 32.300L52.500 46.500C48.500 55.500 41 61 29.500 61C16 61 8.500 53.500 8.500 42Z';

export const hand = (main, x, y, s = 1, rot = 0, flip = 1) => T(`translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${n(s * flip)} ${n(s)}) translate(-29 -61)`, P(HAND, main));

export const pointer = (main, x, y, s = 1, rot = 0) => {
  const d = 'M19 34V11.500C19 4 30 4 30 11.500V27C32 24 38 24 39.500 27.500C42 25.500 47 26 48 30C51 28.500 56 30 56 35V44C56 55 49 61.500 38 61.500H35C28.500 61.500 24.500 59 21.500 55L8.500 40C5 35 11.500 29.500 16 33.200Z';
  return T(`translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s}) translate(-24.500 -6)`, P(d, main), L('M30 28.500V36M39.500 31V37M48 33.500V38.500', main === k.sun ? k.sunD : '#E9A878', 2.6));
};

const teeth = (x, y, m, size, off) => {
  const mid = (m * size) / 2;
  const [out, low] = [mid + size * 0.56, mid - size * 0.6];
  return poly(Array.from({ length: m }, (_, i) => [[-0.29, low], [-0.165, out], [0.165, out], [0.29, low]].map(([a, d]) => {
    const t = ((i + a + off) / m) * Math.PI * 2 - Math.PI / 2;
    return `${(x + Math.cos(t) * d).toFixed(2)},${(y + Math.sin(t) * d).toFixed(2)}`;
  }).join(' ')).join(' '), size * 0.5);
};

export const cogs = (x1, y1, m1, x2, y2, m2) => {
  const size = (2 * Math.hypot(x2 - x1, y2 - y1)) / (m1 + m2);
  const turn = Math.atan2(y2 - y1, x2 - x1) / (Math.PI * 2) + 0.25;
  return [teeth(x1, y1, m1, size, m1 * turn), teeth(x2, y2, m2, size, m2 * (turn + 0.5) + 0.5)];
};

export const cuff = (f, x, y, s = 1, rot = 0) => T(`translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})`, flat(-9.5, 15, 19, 9, 3.5, f));

export const wheel = (x, y, r, tyre = '#4B5080', hub = '#DCE2F4') => C(x, y, r, tyre) + C(x, y, r * 0.48, hub);

export const leaf = (x, y, s, rot, f = k.leaf, vein = k.leafD) => T(`translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})`, P('M0 0C-8-4-9-15 0-22 9-15 8-4 0 0Z', f), L('M0-3V-13', vein, 1.6));

export const puff = (x, y, s, f) => T(`translate(${n(x)} ${n(y)}) scale(${s})`, P('M-12 8C-18 8-20 0-14-3-15-11-5-14-1-9 3-14 13-11 12-3 19-1 18 8 12 8Z', f));

export const ground = (f = k.fog, x = 32, y = 61, w = 40) => E(x, y, w / 2, 2.4, f);

export const hole = (x, y, r) => `<path clip-rule="evenodd" d="M-20-20H84V84H-20zM${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z"/>`;

export const jaw = (x, y, o = {}) => {
  const { s = 1, smile = true } = o;
  const grin = smile ? A('grin', x, y, L(`M${x - 2.6 * s} ${y}q${2.6 * s} ${3 * s} ${5.2 * s} 0`, k.ink, 2 * s)) : '';
  return grin + H('maw', x, y - 1.500 * s, E(x, y + 1.500 * s, 4 * s, 4 * s, '#5A2340'), E(x, y + 3.700 * s, 2.300 * s, 1.400 * s, k.coral)) + H('munch', x, y, L(`M${x - 2.8 * s} ${y + 0.800 * s}q${2.8 * s} ${1.300 * s} ${5.6 * s} 0`, k.ink, 2 * s));
};
export const eat = (bites, end) => {
  const maw = ['0 h.2'];
  const munch = ['0'];
  bites.forEach((t, i) => {
    maw.push(`${t - 8} h.2 ~s`, `${t - 7} o1 h.2 ~o`, `${t - 2} o1 h1.150`, `${t} o1 h1.150`, `${t + 2} o1 h.2 ~s`, `${t + 3} h.2`);
    const stop = (bites[i + 1] ?? end + 8) - 8;
    munch.push(`${t + 2} ~s`, `${t + 3} o1`);
    for (let at = t + 6, side = 1; at < stop - 1; at += 4, side = -side) {
      munch.push(`${at} o1 x${side * 1.400} y${side > 0 ? 0.900 : -0.500}`);
    }
    munch.push(`${stop} o1 ~s`, `${stop + 1}`);
  });
  return { maw: [...maw, '100 h.2'].join('|'), munch: [...munch, '100'].join('|'), grin: `0|${bites[0] - 8} ~s|${bites[0] - 7} o0|${end} o0 ~s|${end + 1}|100` };
};
