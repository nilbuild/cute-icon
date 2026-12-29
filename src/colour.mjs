export const toHsl = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [top, low] = [Math.max(r, g, b), Math.min(r, g, b)];
  const l = (top + low) / 2;
  const d = top - low;
  if (!d) {
    return [0, 0, l];
  }
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = top === r ? ((g - b) / d + 6) % 6 : top === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
};

export const toHex = (h, s, l) => {
  const f = (n) => {
    const q = (n + h / 30) % 12;
    const v = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(q - 3, 9 - q, 1));
    return Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
};

export const toward = (h, goal, by) => {
  const d = ((goal - h + 540) % 360) - 180;
  return (h + Math.sign(d) * Math.min(Math.abs(d), by) + 360) % 360;
};

export const deep = (hex, by = 1) => {
  const [h, s, l] = toHsl(hex);
  const cool = h > 160 && h < 300;
  const light = l > 0.85;
  return toHex(s < 0.02 ? 225 : toward(h, cool ? 255 : 350, 9 * by), light ? Math.min(s, 0.6) : s * (s > 0.8 ? 0.8 : 0.94), l - (light ? 0.065 : 0.075 * Math.min(1, l / 0.45)) * by);
};
