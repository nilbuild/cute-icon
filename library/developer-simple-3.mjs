export default ({ A, C, DL, H, L, R, box, clip, flat, k, n, own, spark }) => {
  const spot = (s, t) => {
    if (s.length === 4) {
      return [s[0] + (s[2] - s[0]) * t, s[1] + (s[3] - s[1]) * t];
    }
    const u = 1 - t;
    return [0, 1].map((i) => u * u * u * s[i] + 3 * u * u * t * s[2 + i] + 3 * u * t * t * s[4 + i] + t * t * t * s[6 + i]);
  };
  const ride = (segs, ax, ay, t0, t1, on = 'o1') => {
    const points = [];
    segs.forEach((s, i) => {
      const steps = s.length === 4 ? 4 : 10;
      for (let q = i ? 1 : 0; q <= steps; q += 1) {
        points.push(spot(s, q / steps));
      }
    });
    const run = [0];
    points.slice(1).forEach(([x, y], i) => run.push(run[i] + Math.hypot(x - points[i][0], y - points[i][1])));
    const total = run.at(-1);
    const out = [];
    points.forEach(([x, y], i) => {
      const at = Math.round(t0 + ((t1 - t0) * run[i]) / total);
      if (out.length && at <= out.at(-1)[0]) {
        return;
      }
      out.push([at, `${at} x${n(x - ax)} y${n(y - ay)} ${on} ~l`]);
    });
    return out.map((o) => o[1]).join('|');
  };
  const tint = (t, hold = 10) => `0 s.05|${t} s.05 ~s|${t + 1} s.05 o1 ~o|${t + 8} o1|${t + 8 + hold} o1 ~i|${t + 14 + hold} s.05 o1 ~s|${t + 15 + hold} s.05|100 s.05`;
  const node = (name, x, y, f, r = 7.5) => A(name, x, y, C(x, y, r, f));
  const pale = '#EEF2FC';
  const bit = (d, x, y, f) => (d ? L(`M${n(x - 4.5)} ${n(y - 5)}L${n(x + 1)} ${n(y - 8)}V${n(y + 8)}`, f, 6) : `<ellipse cx="${n(x)}" cy="${n(y)}" rx="6.5" ry="8" fill="none" stroke="${f}" stroke-width="6"/>`);
  const reel = (name, d, x, y, f, g) => clip(flat(x - 13, y - 13, 26, 26, 0, '#fff'), A(name, x, y, bit(d, x, y, f), bit(1 - d, x, y - 26, g), bit(d, x, y - 52, f)));
  const snap = (t, hold = 10) => `0|${t} ~s|${t + 1} o1|${t + 8 + hold} o1 ~s|${t + 9 + hold}|100`;

  return {
    cute: {
    
    },
    simple: {
      'git-fork': [1.7, { stem: `0|6 o1|${ride([[32, 51, 32, 31]], 32, 51, 10, 28)}|29 y-20|100 y-20`, one: `0 y-20|${ride([[32, 31, 30, 27, 14, 30, 14, 14]], 32, 51, 28, 50)}|52 x-18 y-37|100 x-18 y-37`, two: `0 y-20|${ride([[32, 31, 34, 27, 50, 30, 50, 14]], 32, 51, 28, 50)}|52 x18 y-37|100 x18 y-37`, base: '0|8 s1.25|22|100', a: '0|48|58 s1.4 ~o|74 s.94|86|100', b: '0|52|62 s1.4 ~o|78 s.94|90|100', ta: tint(48), tb: tint(52) }, [
        L('M32 50V36C32 26 14 30 14 14M32 36C32 26 50 30 50 14', '#A9C4FF', 6.5), H('stem', 32, 51, C(32, 51, 5, own(k.sun))), H('one', 32, 51, C(32, 51, 5, own(k.sun))), H('two', 32, 51, C(32, 51, 5, own(k.sun))), node('base', 32, 52, k.blue), node('a', 14, 13, k.blue), node('b', 50, 13, k.blue), H('ta', 14, 13, C(14, 13, 8.6, k.mint)), H('tb', 50, 13, C(50, 13, 8.6, k.berry))]],
      function: [1.7, { ask: '0 x-20 r-90|5 x-18 r-80 o1 ~i|24 x6 o1|28 x10|100 x10', box: '0|22|30 h.92 w1.06|40 h1.06 w.95|50 h.92 w1.06|60 h1.04 w.97|72|100', ef: '0|24 ~s|25 o0 d100 ~s|28 d100 ~o|56|100', out: '0 x-14 s.5|56 x-14 s.5 ~s|57 x-12 s.6 o1 ~o|80 x8 s1.2 r90 o1|90 x11 s1 r100|100 x11 s1 r100', hot: tint(48, 8) }, [
        H('ask', 8, 32, flat(1, 27, 10, 10, 3, k.sun)), H('out', 56, 32, spark(56, 32, 1.4, k.berry)), A('box', 32, 58, R(7, 7, 50, 50, 13, k.blue), H('hot', 32, 32, flat(7, 7, 50, 50, 14, k.grape)), A('ef', 32, 32, DL('M41 17.500C35 13.500 31.500 17 30.500 23L27 42C26 47.500 23 49 19 46.500', pale, 5.5), DL('M23.500 28.500H37.500', pale, 5.5)))]],
      variable: [1.7, { left: '0|10 x2|26 x-5 ~o|44 x-3|62 x2|74|100', right: '0|10 x-2|26 x5 ~o|44 x3|62 x-2|74|100', ex: '0|10 s1.05|24 s0 r-120 ~s|58 s0 r120 ~o|76 s1.2 r-8|88|100', one: '0 s0|22 s0 ~s|23 s0 o1 ~o|34 s1.15 o1|44 o1|56 s0 o1|100 s0', }, [
        A('left', 10, 32, L('M17 8C6 20 6 44 17 56', k.orange, 7)), A('right', 54, 32, L('M47 8C58 20 58 44 47 56', k.orange, 7)), A('ex', 32, 32, L('M23 22.500L41 41.500M41 22.500L23 41.500', k.orangeD, 7.5)), H('one', 32, 32, L('M26.500 25L33 21V43M26.500 43H39.500', k.mint, 6.5))]],
      binary: [1.7, { a: '0|8 y-3|34 y27|48 y26|74 y54|84 y52|100 y52', b: '0|6|14 y-3|40 y27|54 y26|80 y54|90 y52|100 y52', c: '0|4|10 y-3|44 y27|52 y26|78 y54|88 y52|100 y52', d: '0|10|18 y-3|48 y27|58 y26|84 y54|94 y52|100 y52' }, [
        reel('a', 0, 18, 18, own(k.mint), own(k.sun)), reel('b', 1, 46, 18, own(k.mintD), own(k.berry)), reel('c', 1, 18, 46, own(k.mintD), own(k.sky)), reel('d', 0, 46, 46, own(k.mint), own(k.orange))]],
      circuit: [1.7, { a: `0|10 o1|${ride([[32, 32, 32, 8]], 32, 32, 12, 34)}|36 y-24|100 y-24`, b: `0|14 o1|${ride([[32, 32, 44, 32], [44, 32, 54, 20]], 32, 32, 16, 40)}|42 x22 y-12|100 x22 y-12`, c: `0|18 o1|${ride([[32, 32, 20, 32], [20, 32, 10, 44]], 32, 32, 20, 44)}|46 x-22 y12|100 x-22 y12`, d: `0|22 o1|${ride([[32, 32, 32, 56]], 32, 32, 24, 46)}|48 y24|100 y24`, core: '0|10 s.85|22 s1.1|36|56|66 s1.1|80|100', la: tint(32, 22), lb: tint(38, 18), lc: tint(42, 16), ld: tint(44, 16) }, [
        L('M32 8V56M44 32L54 20M20 32L10 44M32 32H20M32 32H44M42 40L54 50M22 24L10 14', '#8CE3CA', 5), [['a', k.sun], ['b', k.berry], ['c', k.orange], ['d', k.sky]].map(([q, f]) => H(q, 32, 32, C(32, 32, 3.8, own(f)))), [[32, 8], [54, 20], [10, 44], [32, 56], [54, 50], [10, 14]].map(([x, y]) => C(x, y, 5.4, k.mintD)), [['la', 32, 8, k.sun], ['lb', 54, 20, k.berry], ['lc', 10, 44, k.orange], ['ld', 32, 56, k.sky]].map(([q, x, y, f]) => H(q, x, y, C(x, y, 6.4, f))), A('core', 32, 32, R(19, 19, 26, 26, 7.5, k.mint), C(32, 32, 5.5, k.mintD))]],
      json: [1.7, { left: '0|12 x-3 ~o|34 x-2|64 x2|78|100', right: '0|12 x3 ~o|34 x2|64 x-2|78|100', ka: '0|10 s0 ~s|14 s0 ~o|28 s1.4|40|100', va: '0|10 w0 ~s|26 w0 ~o|42 w1.1|52|100', kb: '0|10 s0 ~s|38 s0 ~o|50 s1.4|60|100', vb: '0|10 w0 ~s|48 w0 ~o|64 w1.15|76|100', ta: snap(40), tb: snap(60) }, [
        A('left', 10, 32, L('M17.500 9C11 9 11.500 13 11.500 18V25Q11.500 32 5.500 32Q11.500 32 11.500 39V46C11.500 51 11 55 17.500 55', k.skyD, 6.5)), A('right', 54, 32, L('M46.500 9C53 9 52.500 13 52.500 18V25Q52.500 32 58.500 32Q52.500 32 52.500 39V46C52.500 51 53 55 46.500 55', k.skyD, 6.5)), A('ka', 23, 24, C(22.5, 24, 3.6, k.sky)), A('va', 29, 24, L('M31.500 24H41.500', k.sky, 5.5), H('ta', 36, 24, L('M31.500 24H41.500', k.sun, 5.5))), A('kb', 23, 40, C(22.5, 40, 3.6, k.sky)), A('vb', 29, 40, L('M31.500 40H38', k.sky, 5.5), H('tb', 36, 40, L('M31.500 40H38', k.berry, 5.5)))]],
    },
  };
};
