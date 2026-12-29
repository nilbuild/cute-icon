export default ({ A, B, C, DL, H, L, P, R, T, flat, k, n, own, spark }) => {
  const box = (id, r, hue, frames) => {
    const f = `${hue}FF`;
    const list = frames.split('|').map((s) => {
      const [t, x, y, w, h, ...e] = s.trim().split(/\s+/);
      return { t, x: +x, y: +y, X: +x + +w, Y: +y + +h, w: +w, h: +h, e: e.join(' ') };
    });
    const o = list[0];
    const say = (fn) => list.map((s) => `${s.t} ${fn(s)} ${s.e}`.trim()).join('|');
    const spot = (kx, ky) => say((s) => `x${n(s[kx] - o[kx])} y${n(s[ky] - o[ky])}`);
    const sw = (s) => +((s.w - 2 * r) / (o.w - 2 * r)).toFixed(4);
    const sh = (s) => +((s.h - 2 * r) / (o.h - 2 * r)).toFixed(4);
    const [x1, x2, y1, y2] = [o.x + r, o.X - r, o.y + r, o.Y - r];
    return [
      {
        [`${id}z`]: `0|9 o0|${+list.at(-2).t} o0|100`,
        [`${id}a`]: spot('x', 'y'), [`${id}b`]: spot('X', 'y'), [`${id}c`]: spot('x', 'Y'), [`${id}d`]: spot('X', 'Y'),
        [`${id}h`]: say((s) => `x${n(s.x - o.x)} y${n(s.y - o.y)} w${n(s.w / o.w)} h${sh(s)}`),
        [`${id}v`]: say((s) => `x${n(s.x - o.x)} y${n(s.y - o.y)} w${sw(s)} h${n(s.h / o.h)}`),
      },
      A(`${id}v`, x1, o.y, flat(x1, o.y, x2 - x1, o.h, 0, f)) + A(`${id}h`, o.x, y1, flat(o.x, y1, o.w, y2 - y1, 0, f))
      + A(`${id}a`, x1, y1, C(x1, y1, r, f)) + A(`${id}b`, x2, y1, C(x2, y1, r, f)) + A(`${id}c`, x1, y2, C(x1, y2, r, f)) + A(`${id}d`, x2, y2, C(x2, y2, r, f)) + A(`${id}z`, x1, y1, R(o.x, o.y, o.w, o.h, r, hue)),
    ];
  };
  const join = (...sets) => Object.assign({}, ...sets.map((s) => s[0]));
  const art = (...sets) => sets.map((s) => s[1]);
  const swell = (a, b, c, d, w = 's') => {
    const e = Math.min(d, 98);
    return `0 ${w}.1|${a} ${w}.1 ~s|${n(a + 1)} ${w}.1 o1 ~o|${b} o1|${c} o1 ~i|${e} ${w}.1 o1|${e + 1} ${w}.1|100 ${w}.1`;
  };
  const groups = (svg, name) => {
    const found = [];
    const head = `<g class="gd-${name}"`;
    for (let i = svg.indexOf(head); i >= 0; i = svg.indexOf(head, i + 1)) {
      const start = svg.indexOf('>', i) + 1;
      let [depth, j] = [1, start];
      while (depth) {
        const [open, shut] = [svg.indexOf('<g', j), svg.indexOf('</g>', j)];
        const down = open >= 0 && open < shut;
        depth += down ? 1 : -1;
        j = (down ? open : shut) + 2;
      }
      found.push({ i, start, end: j - 2 });
    }
    return found;
  };
  const sweep = (a, b, c, d) => {
    const e = Math.min(d, 98);
    return `0 d100|${a} d100 ~s|${n(a + 1)} d100 o1 ~o|${b} d0 o1|${c} d0 o1 ~i|${e} d-100 o1|${e + 1} d-100|100 d-100`;
  };
  const middle = (svg) => {
    const [xs, ys] = [[], []];
    const add = (x, y) => { xs.push(+x); ys.push(+y); };
    const get = (t, a) => +(t.match(new RegExp(` ${a}="(-?[\\d.]+)`))?.[1] ?? 0);
    for (const [t] of svg.matchAll(/<rect[^>]*>/g)) {
      add(get(t, 'x'), get(t, 'y'));
      add(get(t, 'x') + get(t, 'width'), get(t, 'y') + get(t, 'height'));
    }
    for (const [t] of svg.matchAll(/<circle[^>]*>/g)) {
      add(get(t, 'cx') - get(t, 'r'), get(t, 'cy') - get(t, 'r'));
      add(get(t, 'cx') + get(t, 'r'), get(t, 'cy') + get(t, 'r'));
    }
    for (const [, d] of svg.matchAll(/<path[^>]* d="([^"]*)"/g)) {
      let [x, y] = [0, 0];
      for (const [, c, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
        const v = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
        const low = c === c.toLowerCase();
        const kind = c.toUpperCase();
        const size = { H: 1, V: 1, M: 2, L: 2, T: 2, Q: 4, S: 4, C: 6, A: 7 }[kind];
        if (!size) {
          continue;
        }
        for (let i = 0; i + size <= v.length; i += size) {
          const s = v.slice(i, i + size);
          const [ox, oy] = low ? [x, y] : [0, 0];
          if (kind === 'H') {
            x = ox + s[0];
          } else if (kind === 'V') {
            y = oy + s[0];
          } else {
            [x, y] = [ox + s.at(-2), oy + s.at(-1)];
          }
          add(x, y);
        }
      }
    }
    if (!xs.length) {
      return null;
    }
    return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2];
  };
  const covered = ([time, acts, art, ...rest]) => {
    let svg = [art].flat(Infinity).join('');
    const out = { ...acts };
    for (const [name, act] of Object.entries(acts)) {
      const m = String(act).match(/^(0\+[\d.]+: )?0\|([\d.]+)\|([\d.]+) o1\|([\d.]+) o1(?:\|([\d.]+))?\|100$/);
      const all = m ? groups(svg, name) : [];
      const inner = all.map((g) => svg.slice(g.start, g.end));
      if (!all.length || inner.some((s) => /transform=|stroke-dash/.test(s))) {
        continue;
      }
      const times = [m[2], m[3], m[4], m[5] ?? 98].map(Number);
      const strokes = inner.every((s) => (s.match(/<(path|rect|circle|ellipse)/g) ?? []).length === (s.match(/fill="none"/g) ?? []).length);
      out[name] = (m[1] ?? '') + (strokes ? sweep : swell)(...times);
      for (const g of all.reverse()) {
        const body = svg.slice(g.start, g.end);
        const spot = middle(body);
        const head = svg.slice(g.i, g.start);
        const next = spot ? head.replace(/transform-origin:[^;"]*/, `transform-origin:${n(spot[0])}px ${n(spot[1])}px`) : head;
        svg = svg.slice(0, g.i) + next + (strokes ? body.replace(/ fill="none"/g, ' fill="none" pathLength="100" stroke-dasharray="100 200"') : body) + svg.slice(g.end);
      }
    }
    return [time, out, [svg], ...rest];
  };
  const cover = (set, skip = []) => Object.fromEntries(Object.entries(set).map(([name, icon]) => [name, skip.includes(name) ? icon : covered(icon)]));
  const win = (f, ...inner) => B(R(4, 8, 56, 48, 11, f), ...inner);

  return {
    cute: {
    
    },
    simple: {
      columns: (() => {
        const [a, b, c] = [box('ca', 5, k.grape, '0 5 5 15 54|14 5 7 15 50 ~i|38 5 5 10.6 54 ~o|62 5 5 10.6 54 ~i|82 5 5 16 54|100 5 5 15 54'), box('cb', 5, k.grape, '0 24.5 5 15 54|16 24.5 7 15 50 ~i|38 20 5 24 54 ~o|62 20 5 24 54 ~i|82 25.5 5 13 54|100 24.5 5 15 54'), box('cc', 5, k.grape, '0 44 5 15 54|18 44 7 15 50 ~i|38 48.4 5 10.6 54 ~o|62 48.4 5 10.6 54 ~i|82 43 5 16 54|100 44 5 15 54')];
        return [1.6, { ...join(a, b, c), linea: '0 w.2|36 w.2|46 w1.1 o1|62 w1 o1|72 w.4|100 w.2', lineb: '0 w.2|42 w.2|52 w1.1 o1|64 w1 o1|74 w.4|100 w.2', linec: '0 w.2|48 w.2|58 w1.1 o1|66 w1 o1|76 w.4|100 w.2' }, [...art(a, b, c), H('linea', 23, 17, flat(24, 14, 16, 6, 3, k.sun)), H('lineb', 23, 28, flat(24, 25, 16, 6, 3, '#FF9CC6')), H('linec', 23, 39, flat(24, 36, 11, 6, 3, '#8BE8CC'))]];
      })(),
      rows: [1.6, { lift: '0|16 x7 s1.04 ~i|46 x7 y39 s1.04 ~o|62 y39 s.98|74 y39|100 y39', rise: '0|18 ~b|46 y-19.500|100 y-19.500', last: '0|26 ~b|54 y-19.500|100 y-19.500', lit: swell(3, 13, 66, 88) }, [
        A('rise', 32, 32, R(5, 24.5, 54, 15, 5.5, own(k.grape))), A('last', 32, 51.5, R(5, 44, 54, 15, 5.5, own(k.grape))), A('lift', 32, 12.5, R(5, 5, 54, 15, 5.5, own(k.grape)), H('lit', 32, 12.5, R(5, 5, 54, 15, 5.5, own(k.sunD))))]],
      kanban: [1.7, { card: '0|10 y-3 r-5|30 x19.500 y-6 r5 ~o|38 x19.500 y2|46 x19.500 y-3 r-5|66 x39 y6 r5 ~o|74 x39 y17|84 x39 y17 o0 ~s|86 x-6 o0|100', done: '0 s.1|58 s.1 ~s|59 s.1 o1 ~o|70 s1.15 o1|77 s1 o1|84 o1 ~s|85 s.1|100 s.1', wait: '0|24|38 y3|50|100' }, [
        ...[4, 23.5, 43].map((x) => R(x, 5, 17, 54, 6.5, '#FFE3A3')), R(7, 24, 11, 9.5, 3.6, k.sunD), A('wait', 32, 46, R(26.5, 41, 11, 13, 3.6, k.sunD)), A('card', 12.5, 14, R(7, 8, 11, 13, 3.6, own(k.orangeD)), H('done', 12.5, 14, R(7, 8, 11, 13, 3.6, own(k.mint)), L('M9.900 14.800L11.800 16.700L15.200 12.600', k.white, 2.2)))]],
      carousel: (() => {
        const [w1, w2, w3] = ['1 15 13 28', '16.5 6 31 42', '50 15 13 28'];
        const s = [box('sb', 6, k.grape, `0 ${w2}|10 18.5 6 31 42 ~i|34 ${w1} ~o|52 ${w1} ~i|78 18 6 31 42|100 ${w2}`), box('sc', 6, '#D3C6FF', `0 ${w3}|10 52 15 13 28 ~i|34 15.5 5 33 44 ~o|44 ${w2}|52 ${w2} ~i|78 ${w3}|100 ${w3}`)];
        const cover = (a, x, y, w, h) => H(a, x + w / 2, y + h / 2, R(x, y, w, h, 6, k.sun));
        return [1.7, { ...join(...s), far: '0|34 x-14 o0|52 x-14 o0|78|100', nip: '0 x14|10 x14|34 x0 o1|52 o1|74 x14|100 x14', lit: '0 s.96|34 s.96|44 o1|54 o1|68 s.7|100 s.7', dot: '0|10 x-1 ~i|34 x9.500 ~o|44 x8.500|52 x8.500 ~i|78 x-.500|100', glint: '0 s.3|38 s.3|48 s1.2 o1|56 s.9 o1|64 s.3|100 s.3' }, [A('far', 7, 29, R(1, 15, 13, 28, 6, '#D3C6FF')), H('nip', 56, 29, R(50, 15, 13, 28, 6, '#D3C6FF')), ...art(...s), cover('lit', 16.5, 6, 31, 42), H('glint', 32, 27, spark(32, 27, 1.3, '#FFF6D6')), C(23.5, 56.5, 3, '#D3C6FF'), C(32, 56.5, 3, '#D3C6FF'), C(40.5, 56.5, 3, '#D3C6FF'), A('dot', 32, 56.5, C(32, 56.5, 3.6, k.grapeD))]];
      })(),
      modal: [1.7, { dim: '0|10|22 o0|30 o0|46|100', box: '0|10 s1.05|24 y10 s.3 o0|34 y14 s.3 o0 ~o|50 y-1.500 s1.08|62 s.98|72|100', push: '0|66 ~o|72 s.8|80 s1.1|90|100', lit: '0|68|76 o1|88 o1|98|100', yes: '0 d100|74 d100 ~s|75 d100 o1 ~o|84 d0 o1|91 o1|98|100', say: '0|66|74 o0|91 o0|99|100' }, [
        win('#C9DBFF', flat(11, 15, 24, 5, 2.5, '#A9BFFF'), flat(11, 45, 34, 5, 2.5, '#A9BFFF'), A('dim', 32, 32, flat(0, 0, 64, 64, 0, '#8FA9F2'))), A('box', 32, 33, R(14, 17, 36, 30, 8, k.blueD), A('say', 30, 26, flat(20, 23.5, 19, 5.4, 2.7, '#D6E1FF')), H('yes', 26, 28, DL('M21.500 28.500L25.500 32.500L33 23.500', '#8BE8CC', 4.4)), A('push', 38, 38.5, flat(31.5, 34.5, 13, 7.5, 3.7, k.sky), H('lit', 38, 38.5, flat(31.5, 34.5, 13, 7.5, 3.7, k.mint))))]],
      tooltip: [1.6, { bub: '0|10 s1.04 ~i|22 s.24|32 s.24 ~o|50 y-1 s1.1|62 s.97|74|100', linea: '0|20 w.1 o0|50 w.1 o0 ~o|64 w1.05|74|100', lineb: '0|20 w.1 o0|58 w.1 o0 ~o|72 w1.05|82|100', dot: '0|10|24 s.75|34 s1.5 ~o|50 s.95|64|100', wave: '0 s.4|26 s.4 ~s|27 s.5 o1 ~o|52 s1.5|100 s1.5', lit: '0|50|64 o1|82 o1|96|100' }, [
        H('wave', 32, 55.5, '<circle cx="32" cy="55.500" r="7.500" fill="none" stroke="#FFD36B" stroke-width="3.400"/>'), A('dot', 32, 55.5, C(32, 55.5, 5, k.sunD)), A('bub', 32, 47, P('M14 4H50Q60 4 60 14V27Q60 37 50 37H40.500L34.600 44.200Q32 47 29.400 44.200L23.500 37H14Q4 37 4 27V14Q4 4 14 4Z', k.plum), A('linea', 13, 15.5, flat(13, 12.5, 38, 6, 3, '#D9D0F5'), H('lit', 32, 15, flat(13, 12.5, 38, 6, 3, k.sun))), A('lineb', 13, 26, flat(13, 23, 24, 6, 3, '#D9D0F5')))]],
      'command-menu': (() => {
        const d = 'M25.500 25.500H38.500V38.500H25.500ZM25.500 25.500H20.500A5 5 0 1 1 25.500 20.500ZM38.500 25.500V20.500A5 5 0 1 1 43.500 25.500ZM38.500 38.500H43.500A5 5 0 1 1 38.500 43.500ZM25.500 38.500V43.500A5 5 0 1 1 20.500 38.500Z';
        const run = 'M25.500 38.500V20.500A5 5 0 1 0 20.500 25.500H43.500A5 5 0 1 0 38.500 20.500V43.500A5 5 0 1 0 43.500 38.500H20.500A5 5 0 1 0 25.500 43.500V38.500';
        return [1.6, { cap: '0|14 y5 ~o|28 y-1.500|40|66|74 y4 ~o|84 y-1|94|100', mark: '0|14 y5 s.94 ~o|28 y-1.500 s1.05|40|66|74 y4 s.95 ~o|84 y-1 s1.05|94|100', run: '0 d100|16 d100 ~s|17 d100 o1 ~i|66 d0 o1|76 d0 o1 ~i|96 d-100 o1|97 d-100|100 d-100' }, [
          R(5, 8, 54, 52, 13, '#453B72'), A('cap', 32, 32, R(5, 4, 54, 50, 13, k.plum)), A('mark', 32, 29, T('translate(0 -3)', L(d, '#D9D0F5', 4.4), H('run', 32, 32, DL(run, k.sun, 4.4))))]];
      })(),
    },
  };
};
