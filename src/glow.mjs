import { toHex, toHsl, toward } from './colour.mjs';

const SKIP = new Set(['#FFFFFF', '#2A2140', '#FF4F86', '#FFA0BC', '#5B6BB5']);

const ends = (hex) => {
  const [h, s, l] = toHsl(hex);
  const pale = l > 0.88;
  const up = pale ? 0.03 : 0.07;
  const down = pale ? 0.045 : 0.055;
  const cool = h > 160 && h < 300;
  return [
    toHex(toward(h, cool ? 190 : 50, s ? 6 : 0), s, Math.min(0.985, l + up)),
    toHex(toward(h, cool ? 255 : 345, s ? 5 : 0), s, Math.max(0.05, l - down)),
  ];
};

export const glow = (name, svg) => {
  const seen = new Map();
  const painted = svg.replaceAll('fill="#D9DEEE"', 'fill="#5B6BB5" fill-opacity=".3"').replace(/(fill|stroke)="(#[0-9A-Fa-f]{6})"/g, (all, kind, raw) => {
    const hex = raw.toUpperCase();
    if (SKIP.has(hex)) {
      return all;
    }
    if (raw !== hex && /[a-f]/.test(raw)) {
      if (!seen.has(raw)) {
        seen.set(raw, `gd-${name}-g${seen.size}`);
      }
      return `${kind}="url(#${seen.get(raw)})"`;
    }
    if (!seen.has(hex)) {
      seen.set(hex, `gd-${name}-g${seen.size}`);
    }
    return `${kind}="url(#${seen.get(hex)})"`;
  });
  if (!seen.size) {
    return svg;
  }
  const defs = [...seen].map(([hex, id]) => {
    const [a, b] = ends(hex.toUpperCase());
    const span = hex === hex.toUpperCase() ? 'gradientUnits="userSpaceOnUse" x1="32" y1="4" x2="32" y2="60"' : 'x2="0" y2="1"';
    return `<linearGradient id="${id}" ${span}><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  }).join('');
  return `<defs>${defs}</defs>${painted}`;
};
