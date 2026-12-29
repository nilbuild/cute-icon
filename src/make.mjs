import * as lib from './lib.mjs';
import * as kit from './kit.mjs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { CALM, direct } from './motion.mjs';
import { glow } from './glow.mjs';
import { restyle } from './styles.mjs';

const number = (s) => {
  const now = {};
  let next = 0;
  return s.replace(/( id="|url\(#)([^")]+)/g, (all, lead, id) => {
    if (lead !== 'url(#') {
      now[id] = `${id.replace(/\d+$/, '')}${next}`;
      next += 1;
    }
    return now[id] ? lead + now[id] : all;
  });
};
const short = (s) => s.replace(/\d*\.\d{4,}/g, (n) => `${+(+n).toFixed(3)}`);

const tidy = (s, name) => number(short(s.replaceAll('gd-~', `gd-${name}`))).replace(/(\d\.\d*?)0+(?=[^\d.])/g, '$1').replace(/(\d)\.(?=[^\d])/g, '$1').replace(/ \/>/g, '/>').replace(/ >/g, '>');

const still = (css, hidden) => css.split(';').filter((rule) => {
  const [what, value = ''] = rule.split(':');
  if (what === 'transform') {
    return value.replace(/translate\(0px,0px\)|rotate\(0deg\)|scale\(1,1\)|skewX\(0deg\)/g, '').trim();
  }
  if (what === 'opacity') {
    return value !== (hidden ? '0' : '1');
  }
  return what === 'stroke-dashoffset' && value !== '0';
}).join(';');
const settle = ({ css: moves, svg }) => {
  const first = Object.fromEntries([...moves.matchAll(/@keyframes ([\w-]+)\{0%\{([^}]*)\}/g)].map((m) => [m[1], m[2]]));
  return svg.replace(/<(\w+) class="([^"]+)"([^>]*)>/g, (all, tag, part, rest) => {
    const hidden = rest.includes('opacity="0"');
    const css = first[part] ?? '';
    const at = hidden && !/opacity:(?!0(?:;|$))/.test(css) ? '' : still(css, hidden);
    if (!at) {
      return all;
    }
    return rest.includes('style="') ? `<${tag} class="${part}"${rest.replace('style="', `style="${at};`)}>` : `<${tag} class="${part}" style="${at}"${rest}>`;
  });
};

export const make = (name, [dur, acts, drawn], style = 'colour') => {
  const body = tidy(Array.isArray(drawn) ? drawn.flat(9).join('') : drawn, name);
  if (/undefined|NaN|\[object|rotate\([^-\d.]/.test(body)) {
    throw new Error(`${name}: undefined, NaN or an object in the drawing`);
  }
  const made = direct(name, dur, acts, body);
  made.svg = settle(made);
  return { name, ...made, raw: made.svg, svg: restyle(name, made.svg, style) };
};

export const read = async (file) => {
  const mod = await import(`${pathToFileURL(resolve(file)).href}?t=${Date.now()}`);
  const set = typeof mod.default === 'function' ? mod.default({ ...lib, ...kit }) : mod;
  return [...Object.entries(set.cute ?? {}), ...Object.entries(set.simple ?? {}).map(([n, v]) => [`${n}-simple`, v])];
};

export const wrap = (i, when = ':is(svg:hover,.cute:hover,.cute-play) .') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" overflow="visible"><style>${i.css.replaceAll('& .', when)}${CALM}</style>${i.svg}</svg>\n`;

const FACE = new Set(['body', 'blink', 'look', 'shut']);
const step = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) + Math.abs(a.r - b.r) * 0.35 + (Math.abs(a.w - b.w) + Math.abs(a.h - b.h)) * 12 + Math.abs(a.o - b.o) * 8 + Math.abs(a.d - b.d) * 0.2;

export const motion = (i) => {
  const parts = {};
  for (const m of i.css.matchAll(/@keyframes gd-(.+?)\{((?:\d+%\{[^}]*\})+)\}/g)) {
    const frames = [...m[2].matchAll(/\d+%\{([^}]*)\}/g)].map((f) => {
      const get = (re, d) => {
        const hit = f[1].match(re);
        return hit ? hit.slice(1).map(Number) : d;
      };
      const [x, y] = get(/translate\((-?[\d.]+)px,(-?[\d.]+)px/, [0, 0]);
      const [w, h] = get(/scale\((-?[\d.]+),(-?[\d.]+)/, [1, 1]);
      return { x, y, w, h, r: get(/rotate\((-?[\d.]+)/, [0])[0], o: get(/opacity:([\d.]+)/, [1])[0], d: get(/dashoffset:(-?[\d.]+)/, [0])[0] };
    });
    parts[m[1].slice(i.name.length + 1)] = Math.max(...frames.map((f) => step(f, frames[0])));
  }
  return parts;
};

export const doubts = (i) => {
  const parts = motion(i);
  const own = Object.entries(parts).filter(([p]) => !FACE.has(p)).map(([, v]) => v);
  const most = Math.max(0, ...own);
  const said = [];
  if (!own.length && (parts.body ?? 0) < 9) {
    said.push('nothing happens: only the whole thing shifts a little');
  }
  if (own.length && most < 5 && (parts.body ?? 0) < 7) {
    said.push('motion too small to notice');
  }
  const busy = Object.entries(parts).filter(([p, v]) => !['blink', 'look', 'shut'].includes(p) && v >= 2).length;
  if (busy < 2) {
    said.push('thin: only one part acts, add a second beat and a payoff');
  }
  for (const m of i.css.matchAll(/@keyframes gd-(.+?)\{((?:\d+%\{[^}]*\})+)\}/g)) {
    const thin = [...m[2].matchAll(/scale\((-?[\d.]+),(-?[\d.]+)\)(?:;opacity:([\d.]+))?/g)].some((f) => +f[1] < 0.35 && Math.abs(f[2]) > 0.75 && f[3] !== '0');
    const mirrored = /scale\(-/.test(m[2]);
    if (thin || mirrored) {
      said.push(`"${m[1].slice(i.name.length + 1)}" goes thin like a flip: fine for a bar that grows, not for a coin, card or page`);
    }
  }
  if (i.end > 2.1) {
    said.push(`long: ${i.end}s, fine if it was asked to be slow`);
  }
  return said;
};

const outlines = (i) => new Set([...i.svg.replace(/<defs>.*?<\/defs>/gs, '').matchAll(/<(?:path|circle|ellipse|rect) [^>]*>/g)].map((m) => m[0].replace(/ (?:fill|stroke|class|opacity)="[^"]*"/g, '')));

export const twins = (list) => {
  const by = new Map(list.map((i) => [i.name, i]));
  return list.filter((i) => {
    const cute = i.name.endsWith('-simple') && by.get(i.name.slice(0, -7));
    if (!cute) {
      return false;
    }
    const mine = [...outlines(i)];
    const theirs = outlines(cute);
    return mine.length > 0 && mine.filter((d) => theirs.has(d)).length / mine.length >= 0.5;
  }).map((i) => i.name);
};
