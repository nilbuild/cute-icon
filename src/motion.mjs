const REST = { x: 0, y: 0, r: 0, s: 1, w: 1, h: 1, k: 0, o: 1, d: 0 };
const EASE = {
  o: 'cubic-bezier(.2,.7,.3,1)', i: 'cubic-bezier(.6,0,.9,.4)', l: 'linear', b: 'cubic-bezier(.3,1.6,.5,1)', s: 'step-end',
};
const BLINK = '0|44|52 h.1|60|100';

const shape = (now, used) => {
  const t = [];
  if (used.has('x') || used.has('y')) {
    t.push(`translate(${now.x}px,${now.y}px)`);
  }
  if (used.has('r')) {
    t.push(`rotate(${now.r}deg)`);
  }
  if (used.has('k')) {
    t.push(`skewX(${now.k}deg)`);
  }
  if (used.has('s') || used.has('w') || used.has('h')) {
    t.push(`scale(${+(now.s * now.w).toFixed(3)},${+(now.s * now.h).toFixed(3)})`);
  }
  const css = t.length ? [`transform:${t.join(' ')}`] : [];
  if (used.has('o')) {
    css.push(`opacity:${now.o}`);
  }
  if (used.has('d')) {
    css.push(`stroke-dashoffset:${now.d}`);
  }
  return css;
};

const compile = (id, spec, dur, hidden) => {
  const head = spec.match(/^([\d.]+)\+([\d.]+)(?:\*(\d+))?:\s*/);
  const [wait, len, times] = head ? [+(head[1] * TEMPO).toFixed(3), +(head[2] * TEMPO).toFixed(3), +(head[3] || 1)] : [0, +(dur * TEMPO).toFixed(3), 1];
  const rest = { ...REST, o: hidden ? 0 : 1 };
  const used = new Set(hidden ? ['o'] : []);
  const frames = spec.slice(head ? head[0].length : 0).split('|').map((f) => {
    const [at, ...props] = f.trim().split(/\s+/);
    if (!/^\d+$/.test(at)) {
      throw new Error(`${id}: bad frame "${f}"`);
    }
    const now = { ...rest };
    let ease = '';
    props.forEach((p) => {
      if (p[0] === '~') {
        ease = EASE[p.slice(1)];
        return;
      }
      const v = +p.slice(1);
      if (!(p[0] in REST) || Number.isNaN(v)) {
        throw new Error(`${id}: bad value "${p}"`);
      }
      now[p[0]] = v;
      used.add(p[0]);
    });
    return { at: +at, now, ease };
  });
  frames.reduce((a, f) => {
    if (f.at <= a) {
      throw new Error(`${id}: frames out of order at ${f.at}`);
    }
    return f.at;
  }, -1);
  if (frames[0].at !== 0 || frames.at(-1).at !== 100) {
    throw new Error(`${id}: needs 0 and 100`);
  }
  const body = frames.map(({ at, now, ease }) => `${at}%{${[...shape(now, used), ...(ease ? [`animation-timing-function:${ease}`] : [])].join(';')}}`).join('');
  return {
    end: wait + len * times,
    wait,
    css: `& .${id}{animation:${id} ${len}s ease-in-out ${wait}s ${times}}@keyframes ${id}{${body}}`,
  };
};

const NEAR = 0.8;
const TEMPO = 0.82;
const splitEyes = (spec, hasLook, hasShut) => {
  const frames = spec.split('|').map((f) => {
    const [at, ...props] = f.trim().split(/\s+/);
    const move = props.filter((p) => /^[xy]/.test(p));
    const h = props.find((p) => /^h/.test(p));
    return { at: +at, move, ease: props.filter((p) => p[0] === '~'), other: props.filter((p) => !/^[xyh~]/.test(p)), h: h ? +h.slice(1) : 1 };
  });
  const near = (p) => `${p[0]}${+(+p.slice(1) * NEAR).toFixed(2)}`;
  const look = hasLook && frames.some((f) => f.move.length) ? frames.map((f) => [f.at, ...f.move.map(near), ...f.ease].join(' ')).join('|') : '';
  const held = frames.map((f, i) => hasShut && f.h <= 0.5 && (frames[i - 1]?.h <= 0.5 || frames[i + 1]?.h <= 0.5));
  const eyes = [];
  const shut = [];
  frames.forEach((f, i) => {
    const size = held[i] ? ['h.1'] : f.h > 1 ? [`w${+(1 + (f.h - 1) * 0.6).toFixed(3)}`, `h${f.h}`] : f.h < 1 ? [`h${f.h}`] : [];
    const base = [...(look ? [] : f.move), ...size, ...f.other];
    const first = held[i] && !held[i - 1];
    const last = held[i] && !held[i + 1];
    if (first && !last) {
      eyes.push([f.at, ...base].join(' '), [f.at + 1, ...base, 'o0'].join(' '));
      shut.push(`${f.at}`, `${f.at + 1} o1`);
      return;
    }
    if (last) {
      eyes.push([f.at - 1, ...base, 'o0'].join(' '), [f.at, ...base].join(' '));
      shut.push(`${f.at - 1} o1`, `${f.at}`);
      return;
    }
    if (held[i]) {
      eyes.push([f.at, ...base, 'o0'].join(' '));
      return;
    }
    eyes.push([f.at, ...base, ...f.ease].join(' '));
  });
  return {
    blink: eyes.join('|'),
    ...(look ? { look } : {}),
    ...(shut.length ? { shut: [...(shut[0] === '0' ? [] : ['0']), ...shut, ...(shut.at(-1) === '100' ? [] : ['100'])].join('|') } : {}),
  };
};

export const direct = (name, dur, acts, inner) => {
  const { at = '32 56', nap, ...rest } = acts;
  const [ox, oy] = at.split(' ');
  const blinks = inner.includes('"gd-blink"');
  const eyes = blinks ? splitEyes(rest.blink || BLINK, inner.includes('"gd-look"'), inner.includes('"gd-shut"')) : {};
  if (nap && eyes.shut) {
    eyes.shut = eyes.shut.split('|').map((f) => `${f} h-1`).join('|');
  }
  const parts = { ...rest, ...eyes };
  const trimmed = parts.shut ? inner : inner.replace(/<g class="gd-shut"[^>]*>.*?<\/g>/g, '');
  const ready = parts.look ? trimmed : trimmed.replace(/<g class="gd-look"[^>]*>/g, '<g>');
  let svg = `<g class="gd-body" style="transform-origin:${ox}px ${oy}px">${ready}</g>`;
  let end = 0;
  let css = '';
  Object.entries(parts).forEach(([p, spec]) => {
    const tag = `class="gd-${p}"`;
    if (!svg.includes(tag)) {
      throw new Error(`${name}: no part "${p}"`);
    }
    if (!spec) {
      return;
    }
    const found = svg.match(new RegExp(`${tag}[^>]*>`))[0];
    const made = compile(`gd-${name}-${p}`, spec, dur, found.includes('opacity="0"'));
    const waits = [...svg.matchAll(new RegExp(`${tag} style="[^"]*animation-delay:([\\d.]+)s`, 'g'))].map((m) => +m[1]);
    end = Math.max(end, made.end + Math.max(0, ...waits));
    css += made.css;
    svg = svg.replace(new RegExp(`(${tag} style="[^"]*animation-delay:)([\\d.]+)s`, 'g'), (_, a, w) => `${a}${+(+w + made.wait).toFixed(2)}s`).replaceAll(tag, `class="gd-${name}-${p}"`);
  });
  const idle = [...svg.matchAll(/class="gd-([a-z]+\d?)"/g)].map((m) => m[1]).filter((p) => p !== 'body' && !(p in parts));
  if (idle.length) {
    throw new Error(`${name}: parts without motion: ${idle.join(', ')}`);
  }
  svg = svg.replace(/class="gd-body" /, '').replace(/<g style="transform-origin:[^"]*">/, '<g>');
  return { svg, css, end: +end.toFixed(2) };
};

export const CALM = '@media(prefers-reduced-motion:reduce){[class^=gd-]{animation:none!important}}';
