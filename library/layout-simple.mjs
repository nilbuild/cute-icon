export default ({ A, B, C, DL, H, L, P, R, flat, k, n, own, poly }) => {
  const swell = (a, b, c, d, w = 's') => {
    const e = Math.min(d, 98);
    return `0 ${w}.1|${a} ${w}.1 ~s|${n(a + 1)} ${w}.1 o1 ~o|${b} o1|${c} o1 ~i|${e} ${w}.1 o1|${e + 1} ${w}.1|100 ${w}.1`;
  };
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
  const win = (f, ...inner) => B(R(4, 8, 56, 48, 11, f), ...inner);
  const join = (...sets) => Object.assign({}, ...sets.map((s) => s[0]));
  const art = (...sets) => sets.map((s) => s[1]);

  return {
    cute: {
    
    },
    simple: {
      grid: (() => {
        const [a, b] = [5, 34.5];
        const spots = [[a, a, 'x29.500', k.sun], [b, a, 'y29.500', k.mint], [b, b, 'x-29.500', k.sky], [a, b, 'y-29.500', k.grape]];
        return [1.5, { ...Object.fromEntries(spots.map(([, , go], i) => [['one', 'two', 'three', 'four'][i], `0|14 s.86 ~i|44 ${go} s.94|56 ${go} s1.06|72 ${go}|100 ${go}`])), ...Object.fromEntries(spots.map((s, i) => [`lit${i}`, `0|${36 + i * 6}|${44 + i * 6} o1|${62 + i * 6} o1|${76 + i * 6}|100`])) }, spots.map(([x, y, , f], i) => A(['one', 'two', 'three', 'four'][i], x + 12.25, y + 12.25, R(x, y, 24.5, 24.5, 8, own(k.berry)), H(`lit${i}`, x + 12, y + 12, R(x, y, 24.5, 24.5, 8, own(f)))))];
      })(),
      apps: [1.7, { big: '0|12 s.88 ~i|36 s1.78 ~o|46 s1.7|66 s1.7 ~i|86 s.94|100', rest: '0|14|36 s.94 x-1.500 y-1.500|66 s.94 x-1.500 y-1.500|86 s1.03|100', play: swell(38, 50, 62, 76) }, [
        A('rest', 5, 5, R(5, 5, 24.5, 24.5, 8, k.blue), R(34.5, 5, 24.5, 24.5, 8, k.blue), R(5, 34.5, 24.5, 24.5, 8, k.blue)), A('big', 59, 59, R(34.5, 34.5, 24.5, 24.5, 8, k.sun), H('play', 47, 46.5, C(46.75, 46.75, 7.5, '#FFF3C9'), P(poly('44.5,42.600 51.5,46.750 44.5,50.900', 1.3), k.orangeD)))]],
      list: (() => {
        const row = (y, f = k.blueD, g = k.blue) => C(9.5, y, 5.5, own(f)) + R(20.5, y - 4.5, 38.5, 9, 4.5, own(g));
        return [1.5, { pack: '0|12 y-2 ~i|38 y21 ~o|52 y18|100 y18', gone: '0|12 y-2 ~i|32 y14 o0|100 y14 o0', fresh: '0 x-14|34 x-14|54 x3 o1 ~o|66 o1|100 o1', lit: '0 o1|66 o1|90|100', pip: '0 s.4|50 s.4|62 s1.5 o1|74 s1 o1|90|100' }, [
          A('gone', 32, 50, row(50)), A('pack', 32, 32, row(14), row(32)), H('fresh', 9, 14, row(14)), H('lit', 9, 14, ''), H('pip', 9.5, 14, C(9.5, 14, 5.5, k.sun))]];
      })(),
      checklist: [1.7, { box: '0+1.1: 0|14 s.82|26 s1.08|40|100', tick: '0+1.1: 0|8 ~s|9 o0 d100 ~s|26 d100 ~i|50 ~o|100', line: '0+1.1: 0|30|48 x4|66 x-1|80|100', jump: '0|66|78 y-4 ~o|90 y1|100', lit: '0+1.1: 0|30|48 o1|78 o1|100' }, [A('jump', 32, 32, ...[16, 48].flatMap((y, i) => [
          A(`box@${i * 0.28}`, 16, y, R(4, y - 12, 24, 24, 8, k.mint), A(`tick@${i * 0.28}`, 16, y, DL(`M10.500 ${y + 0.5}L14.500 ${y + 4.5}L21.800 ${y - 4.5}`, k.white, 4.4))),
          A(`line@${i * 0.28}`, 47, y, R(34, y - 4.5, i ? 19 : 26, 9, 4.5, '#A6EBD6'), H(`lit@${i * 0.28}`, 47, y, R(34, y - 4.5, i ? 19 : 26, 9, 4.5, i ? k.berry : k.sun)))]))]],
      table: [1.6, { band: '0 y-14|10 y-14|18 y-14 o1|32 y-14 o1 ~o|46 o1|58 o1 ~o|72 y14 o1|82 y14|100 y14', head: '0|10 y-2|24 y1|36|100', vala: '0+1.2: 0|14 w.2|34 w1.12|50|100', lit: '0+1.2: 0|18|34 o1|56 o1|76|100' }, [
        B(R(4, 7, 56, 50, 11, '#C9DBFF'), H('band', 32, 35.5, R(0, 29, 64, 13.5, 0, '#FFE9A6')), A('head', 32, 14, R(0, 1, 64, 20.5, 0, k.blueD))), ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => {
          const [x, y, w] = [10.5 + c * 16, 28.6 + r * 9.4 - 1, [11, 9, 11][(r + c) % 3]];
          return A(`vala@${n(r * 0.16 + c * 0.05)}`, x, y, flat(x, y - 2.4 + 0.5, w, 4.8, 2.4, k.blue), H(`lit@${n(r * 0.16 + c * 0.05)}`, x, y, flat(x, y - 1.9, w, 4.8, 2.4, [k.berry, k.mintD, k.orangeD][r])));
        })), L('M12 14.300H18M28 14.300H34M44 14.300H50', '#BFD0FF', 4.4)]],
      browser: [1.7, { dot: '0+.9: 0|22 s.5|50 s1.35|74|100', load: '0 x-52|8 x-52 ~s|9 x-52 o1 ~i|36 x-14 o1|46 x-8 o1 ~i|60 x0 o1|70 o1|80|100', hero: '0|8 s.96|16 s.5 o0|58 s.5 o0 ~o|74 s1.08|88|100', text: '0|10|18 w.2 o0|64 w.2 o0 ~o|82 w1.05|94|100', lit: '0|60|74 o1|86 o1|100' }, [
        win('#DDE7FF', R(0, 0, 64, 23, 0, k.blue), H('load', 32, 23, flat(4, 20.5, 56, 4.6, 0, k.sun))), ...[12.5, 20.5, 28.5].map((x, i) => A(`dot@${n(i * 0.07)}`, x, 14.5, C(x, 14.5, 2.7, '#CFDCFF'))),
        A('hero', 20, 38.5, R(11, 30, 17.5, 17.5, 5, k.sky), H('lit', 20, 38.5, R(11, 30, 17.5, 17.5, 5, k.berry))), A('text', 33.5, 33, flat(33.5, 31, 19, 5.4, 2.7, '#9DB6FF')), A('text@.06', 33.5, 43, flat(33.5, 41, 12, 5.4, 2.7, '#9DB6FF'))]],
      dashboard: (() => {
        const s = [box('ta', 6, k.blue, '0 5 5 24.5 32|14 5 5 24.5 34 ~i|40 5 5 24.5 16 ~o|58 5 5 24.5 18|64 5 5 24.5 18 ~i|86 5 5 24.5 33|100 5 5 24.5 32'), box('tb', 6, k.sky, '0 5 41.5 24.5 17.5|14 5 43.5 24.5 15.5 ~i|40 5 25.5 24.5 33.5 ~o|58 5 27.5 24.5 31.5|64 5 27.5 24.5 31.5 ~i|86 5 42.5 24.5 16.5|100 5 41.5 24.5 17.5'), box('tc', 6, k.sky, '0 34.5 5 24.5 17.5|20 34.5 5 24.5 15.5 ~i|46 34.5 5 24.5 33.5 ~o|60 34.5 5 24.5 31.5|66 34.5 5 24.5 31.5 ~i|90 34.5 5 24.5 16.5|100 34.5 5 24.5 17.5'), box('td', 6, k.blue, '0 34.5 27 24.5 32|20 34.5 25 24.5 34 ~i|46 34.5 43 24.5 16 ~o|60 34.5 41 24.5 18|66 34.5 41 24.5 18 ~i|90 34.5 26 24.5 33|100 34.5 27 24.5 32')];
        return [1.7, { ...join(...s), rod: '0 h.1|42 h.1|54 h1.12 o1|66 h1 o1|78 h.1|100 h.1', dial: '0 d100 r-20|48 d100 r-20 ~s|49 d100 r-20 o1 ~o|66 d0 o1|72 o1|82|100' }, [...art(...s), ...[[12, 9, k.sun], [17.3, 16, '#FF9CC6'], [22.6, 12, '#8BE8CC']].map(([x, h, f], i) => H(`rod@${n(i * 0.05)}`, x, 54, flat(x - 2, 54 - h, 4, h, 2, f))), H('dial', 47, 23, DL('M39 26A8 8 0 1 1 55 26', k.sun, 4.4))]];
      })(),
    },
  };
};
