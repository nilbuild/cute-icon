import { toHex, toHsl } from './colour.mjs';
import { glow } from './glow.mjs';

const INK = '#2A2140';
const SHAPES = new Set(['path', 'circle', 'ellipse', 'rect']);

const parse = (text) => {
  const root = { tag: '', at: {}, kids: [] };
  const line = [root];
  for (const m of text.matchAll(/<(\/?)([\w]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g)) {
    if (m[1]) {
      line.pop();
      continue;
    }
    const node = { tag: m[2], at: Object.fromEntries([...m[3].matchAll(/([\w:-]+)="([^"]*)"/g)].map((a) => [a[1], a[2]])), kids: [] };
    line.at(-1).kids.push(node);
    if (!m[4]) {
      line.push(node);
    }
  }
  return root;
};

const print = (node) => {
  const inner = node.kids.map(print).join('');
  if (!node.tag) {
    return inner;
  }
  const at = Object.entries(node.at).filter(([, v]) => v !== undefined).map(([a, v]) => ` ${a}="${v}"`).join('');
  return inner || node.tag === 'g' || node.tag === 'clipPath' ? `<${node.tag}${at}>${inner}</${node.tag}>` : `<${node.tag}${at}/>`;
};

const walk = (node, change) => {
  node.kids = node.kids.flatMap((kid, i) => {
    if (kid.tag === 'clipPath') {
      return [kid];
    }
    const now = change(kid, node, i);
    if (!now) {
      return [];
    }
    return (Array.isArray(now) ? now : [walk(now, change)]);
  });
  return node;
};

const bare = (svg) => print(walk(parse(svg), (n) => {
  delete n.at['data-face'];
  return n;
}));

const paint = (svg, fn) => svg.replace(/(fill|stroke)="(#[0-9A-Fa-f]{6})"/g, (all, kind, hex) => `${kind}="${fn(hex.toUpperCase(), kind)}"`);

const width = (n) => {
  if (n.tag === 'circle') {
    return +n.at.r * 2;
  }
  if (n.tag === 'ellipse') {
    return Math.min(+n.at.rx, +n.at.ry) * 2;
  }
  if (n.tag === 'rect') {
    return Math.min(+n.at.width, +n.at.height);
  }
  const all = [...(n.at.d ?? '').matchAll(/-?\d*\.?\d+/g)].map((m) => Math.abs(+m[0]));
  return Math.max(...all, 0) > 12 ? 20 : 4;
};

const GROUND = '#D9DEEE';
const lifted = (svg) => print(walk(parse(svg), (n) => (n.at.fill === GROUND ? null : n)));
const big = (n) => (n.at.fill === 'none' ? +n.at['stroke-width'] >= 4.4 : width(n) >= 5);

const same = (a, b) => a && b && a.tag === b.tag && ['d', 'cx', 'cy', 'r', 'x', 'y', 'width'].every((q) => a.at[q] === b.at[q]);

const line = (svg) => {
  const pen = (n, w = 2.4) => ({ tag: n.tag, at: { ...n.at, fill: 'none', stroke: INK, 'stroke-width': w, 'stroke-linejoin': 'round' }, kids: [] });
  const tree = walk(parse(svg), (n) => {
    if (n.at['data-face']) {
      return [n];
    }
    if (!SHAPES.has(n.tag)) {
      return n;
    }
    if (n.at.stroke && n.at.fill === 'none') {
      const w = +n.at['stroke-width'];
      if (n.at.opacity && n.at.stroke.toUpperCase() === '#FFFFFF') {
        return null;
      }
      if (w < 4.6 || n.at['stroke-dasharray']) {
        return [{ ...n, at: { ...n.at, stroke: INK, 'stroke-width': Math.min(w, 2.4) } }];
      }
      return [{ ...n, at: { ...n.at, stroke: INK, 'stroke-width': w + 1 } }, { ...n, at: { ...n.at, stroke: '#FFFFFF', 'stroke-width': w - 3.6 } }];
    }
    if (n.at.opacity && n.at.fill.toUpperCase() === '#FFFFFF') {
      return null;
    }
    const w = width(n);
    if (w < 4.4) {
      return [{ ...n, at: { ...n.at, fill: INK, stroke: undefined, 'stroke-width': undefined } }];
    }
    return [{ ...n, at: { ...n.at, fill: '#FFFFFF', stroke: INK, 'stroke-width': w < 9 ? 1.6 : 2.4, 'stroke-linejoin': 'round' } }];
  });
  const rim = (node) => {
    const next = [];
    node.kids.forEach((kid, i) => {
      rim(kid);
      next.push(kid);
      if (kid.at['clip-path'] && node.kids[i - 1]?.tag === 'clipPath' && same(node.kids[i - 1].kids[0], node.kids[i - 2])) {
        next.push(pen(node.kids[i - 1].kids[0]));
      }
    });
    node.kids = next;
  };
  rim(tree);
  return print(tree);
};

const TAKES = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
const room = (d) => {
  let [x, y] = [0, 0];
  const [xs, ys] = [[], []];
  for (const [, key, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const low = key.toLowerCase();
    const near = key === low;
    const v = [...rest.matchAll(/-?\d*\.?\d+/g)].map((m) => +m[0]);
    const size = TAKES[low] || 1;
    for (let at = 0; at + size <= v.length; at += size) {
      const end = v.slice(at, at + size);
      const [ox, oy] = near ? [x, y] : [0, 0];
      if (low === 'h') {
        x = ox + end[0];
      } else if (low === 'v') {
        y = oy + end[0];
      } else {
        x = ox + end.at(-2);
        y = oy + end.at(-1);
      }
      xs.push(x);
      ys.push(y);
    }
  }
  return xs.length ? (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) : 0;
};
const area = (n) => {
  if (n.tag === 'path') {
    return room(n.at.d ?? '');
  }
  if (n.tag === 'rect') {
    return +n.at.width > 100 ? 0 : n.at.width * n.at.height;
  }
  return 4 * (n.at.rx ?? n.at.r ?? 0) * (n.at.ry ?? n.at.r ?? 0);
};

const mainly = (svg) => {
  let [most, main] = [0, undefined];
  walk(parse(svg), (n) => {
    const c = String(n.at.fill ?? '').toUpperCase();
    if (!/^#[0-9A-F]{6}$/.test(c) || c === '#FF4F86') {
      return n;
    }
    const [, sat, l] = toHsl(c);
    const size = area(n);
    if (sat > 0.25 && l > 0.3 && l < 0.85 && size > most) {
      [most, main] = [size, c];
    }
    return n;
  });
  return main;
};

const mono = (name, svg, hex = '#5280FF') => {
  if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) {
    throw new Error(`mono needs a colour such as mono=#5280FF, not "${hex}"`);
  }
  const [h, s, goal] = toHsl(hex);
  const main = mainly(svg);
  const mid = main ? toHsl(main)[2] : 0.65;
  return paint(svg, (c) => {
    if (c === '#FFFFFF' || c === GROUND) {
      return c;
    }
    if (c === INK) {
      return toHex(h, Math.min(s, 0.6), Math.min(0.2, goal * 0.3));
    }
    if (c === main) {
      return hex.toUpperCase();
    }
    if (c === '#FF4F86') {
      return toHex(h, s * 0.9, Math.min(0.92, goal + 0.26));
    }
    const l = toHsl(c)[2];
    const at = l <= mid ? goal * (0.4 + 0.6 * (l / mid)) : goal + (0.97 - goal) * ((l - mid) / (1 - mid));
    const pale = Math.max(0, (at - goal) / (1 - goal));
    return toHex(h, s * (1 - pale * 0.4), at);
  });
};

const riso = (name, svg) => {
  const [red, blue, paper] = ['#FF5C48', '#1D4F91', '#FFF6E6'];
  const dots = (id, ink, r) => `<pattern id="gd-${name}-${id}" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="2.2" height="2.2" fill="${paper}"/><circle cx="1.1" cy="1.1" r="${r}" fill="${ink}"/></pattern>`;
  const mixed = `<pattern id="gd-${name}-rb" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="2.2" height="2.2" fill="${red}"/><circle cx="1.1" cy="1.1" r=".62" fill="${blue}"/></pattern>`;
  const body = paint(svg, (c) => {
    if (c === '#FFFFFF') {
      return paper;
    }
    if (c === INK) {
      return '#122B55';
    }
    if (c === '#FF4F86' || c === '#FFC2D6') {
      return red;
    }
    const [h, s, l] = toHsl(c);
    const warm = h < 75 || h > 318;
    if (l < 0.34) {
      return blue;
    }
    if (l > 0.88) {
      return paper;
    }
    if (l > 0.76) {
      return `url(#gd-${name}-${warm && s > 0.2 ? 'ra' : 'ba'})`;
    }
    if (warm) {
      return h > 34 && h < 90 ? `url(#gd-${name}-rc)` : l < 0.55 ? `url(#gd-${name}-rb)` : red;
    }
    return l < 0.5 ? blue : `url(#gd-${name}-${l < 0.72 ? 'bc' : 'bd'})`;
  });
  return `<defs>${dots('ra', red, 0.62)}${dots('ba', blue, 0.5)}${dots('rc', red, 0.96)}${dots('bc', blue, 0.98)}${dots('bd', blue, 0.62)}${mixed}</defs>${body}`;
};

const each = (svg, name, id) => print(walk(parse(svg), (n) => {
  if (n.at['data-face']) {
    return [n];
  }
  if (!SHAPES.has(n.tag) || +(n.at.opacity ?? 1) < 1 || !big(n)) {
    return n;
  }
  return [{ tag: 'g', at: { filter: `url(#gd-${name}-${id})` }, kids: [n] }];
}));

const puffy = (name, svg) => {
  const defs = `<defs><filter id="gd-${name}-puff" filterUnits="userSpaceOnUse" x="-30" y="-30" width="124" height="124" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="-2.6" dy="-3.4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out"/><feGaussianBlur stdDeviation="1.7" result="low"/><feFlood flood-color="#3B1A78" flood-opacity=".5"/><feComposite in2="low" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="shade"/><feOffset in="SourceAlpha" dx="1.6" dy="2.2" result="down"/><feComposite in="SourceAlpha" in2="down" operator="out"/><feGaussianBlur stdDeviation="1" result="top"/><feFlood flood-color="#fff" flood-opacity=".85"/><feComposite in2="top" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="light"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge></filter></defs>`;
  return defs + glow(name, bare(each(svg, name, 'puff')));
};

const paper = (name, svg) => {
  const defs = `<defs><filter id="gd-${name}-cut" filterUnits="userSpaceOnUse" x="-30" y="-30" width="124" height="124" color-interpolation-filters="sRGB"><feDropShadow dx=".5" dy="1.3" stdDeviation=".8" flood-color="#40210F" flood-opacity=".38"/></filter></defs>`;
  const soft = paint(each(lifted(svg), name, 'cut'), (c) => {
    if (c === '#FFFFFF' || c === INK || c === '#FF4F86') {
      return c;
    }
    const [h, s, l] = toHsl(c);
    return toHex(h, s * 0.84, l * 0.96 + 0.015);
  });
  return defs + bare(soft);
};

const sticker = (name, svg) => `<defs><filter id="gd-${name}-die" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="2.7"/><feGaussianBlur stdDeviation=".9"/><feComponentTransfer result="edge"><feFuncA type="linear" slope="9" intercept="-3.6"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="edge" operator="in" result="white"/><feDropShadow in="white" dx="0" dy="1.2" stdDeviation="1.1" flood-color="#2A2140" flood-opacity=".34" result="under"/><feMerge><feMergeNode in="under"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#gd-${name}-die)">${glow(name, bare(lifted(svg)))}</g>`;

const chalk = (svg, page) => {
  if (!page) {
    return svg;
  }
  if (!/^#[0-9a-f]{6}$/i.test(page)) {
    throw new Error('line takes the page colour as six digits, such as line=#17151D');
  }
  return svg.replace(/#2A2140|#FFFFFF/gi, (hex) => (hex.toUpperCase() === INK ? '#F4F1FB' : page));
};

export const STYLES = {
  colour: (name, svg) => glow(name, bare(svg)),
  puffy,
  line: (name, svg, page) => chalk(bare(line(lifted(svg))), page),
  riso: (name, svg) => riso(name, bare(svg)),
  paper,
  sticker,
  mono: (name, svg, hex) => glow(name, mono(name, bare(svg), hex)),
};

export const restyle = (name, svg, style) => {
  const [kind, value] = style.split('=');
  if (!STYLES[kind]) {
    throw new Error(`no style "${kind}": use ${Object.keys(STYLES).join(', ')}`);
  }
  return STYLES[kind](name, svg, value);
};
