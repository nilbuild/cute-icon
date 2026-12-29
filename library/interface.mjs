export default ({ A, B, C, DL, H, L, P, R, T, box, clip, face, flat, k, n, own, pinks, poly, puff, ring, spark, star, wheel }) => {
  const line = (x, y, w, f, h = 5) => flat(x, y, w, h, h / 2, f);
  const pale = '#EEF2FC';
  const lensOf = (sign) => [L('M43 43L55 55', k.blueD, 10), C(27, 27, 22, k.blue), B(C(27, 27, 15.5, '#E3EBFF'), sign)];
  const fly = (t, len = 34) => `0 s.5|${t} s.5|${t + 2} s.6 o1|${Math.round(t + len * 0.55)} s1.02 o1 ~o|${t + len} s1.2|100 s1.2`.replace(/\|100 s1.2\|100 s1.2/, '|100 s1.2');
  const bits = (...list) => list.map(([x, y, s, f, kind]) => (kind === 'o' ? C(x, y, s * 3, f) : kind === '+' ? L(`M${x - 3 * s} ${y}h${6 * s}M${x} ${y - 3 * s}v${6 * s}`, f, 3 * s) : spark(x, y, s, f))).join('');
  const redraw = (off, a, b) => `0|${off} ~s|${off + 1} o0 d100 ~s|${a} d100|${b} ~o|100`;
  const drawn = (a, b, out = 0) => `0|${a - 1} ~s|${a} o1 d100|${b} o1 ~o${out ? `|${out - 8} o1|${out}` : ''}|100`;
  const eye = 'M4.500 29.500C11 18 20.500 12 32 12S53 18 59.500 29.500Q61 32 59.500 34.500C53 46 43.500 52 32 52S11 46 4.500 34.500Q3 32 4.500 29.500Z';
  const lidded = (f, dark, ball) => B(P(eye, f), ball, A('lid', 32, 0, P('M-6-30H70V31Q32 58-6 31Z', f), L('M-6 31Q32 58 70 31', dark, 5)));
  const go = (f) => L('M25 32H54M43 20.500L54.500 32L43 43.500', f, 8.5);
  const bin = (f, w = 8) => L('M27 9H18Q9 9 9 18V46Q9 55 18 55H27', f, w);
  const corner = (r) => T(`rotate(${r} 32 32)`, L('M8.500 21V17Q8.500 8.500 17 8.500H21', k.blue, 7.5));
  const finder = (x, y) => R(x, y, 24, 24, 7, k.blueD) + flat(x + 5.500, y + 5.500, 13, 13, 3, pale) + A('core', x + 12, y + 12, flat(x + 8.500, y + 8.500, 7, 7, 2, k.blueD));
  const wire = 'M25 24V42a6.750 6.750 0 0 0 13.500 0V15.500a10.500 10.500 0 0 0-21 0V43.500a14.500 14.500 0 0 0 29 0V22';
  const sweep = (a, b, c, d) => {
    const e = Math.min(d, 98);
    return `0 d100|${a} d100 ~s|${n(a + 1)} d100 o1 ~o|${b} d0 o1|${c} d0 o1 ~i|${e} d-100 o1|${e + 1} d-100|100 d-100`;
  };
  const nibPen = (f, d) => [P('M-5-17H5L8-10C8-5 4-1 0 5C-4-1-8-5-8-10Z', k.sun), L('M0-9V-2', k.orangeD, 2.200), R(-8.500, -48, 17, 32, 6, f), flat(-8.500, -23, 17, 6, 1.500, d), L('M-3-42V-30', pale, 2.600, 'opacity=".5"')];
  const hbar = 'M13 9V55M51 9V55M13 32H51';
  const capA = (x, y, w, h, f, t) => L(`M${n(x - w / 2)} ${y}L${n(x)} ${n(y - h)}L${n(x + w / 2)} ${y}M${n(x - w * 0.31)} ${n(y - h * 0.36)}H${n(x + w * 0.31)}`, f, t);
  const ell = 'M18 8.500H33.500A11.500 11.500 0 0 1 33.500 31.500H18ZM18 31.500H36.500A12 12 0 0 1 36.500 55.500H18Z';
  const pop = (a, b, c) => `0 s.5|${a} s.5|${b} s1 o1 ~o|${c} s1.22 o1|${Math.min(99, c + 9)} s1.26|100 s1.26`;
  const steel = '#6C7AA8';
  const redraw2 = (a, b, back = 99) => `0|${a} ~s|${a + 1} d100 ~o|${b}|${back}|100`;
  const tint = (t, hold = 10) => `0 s.05|${t} s.05 ~s|${t + 1} s.05 o1 ~o|${t + 8} o1|${t + 8 + hold} o1 ~i|${t + 14 + hold} s.05 o1 ~s|${t + 15 + hold} s.05|100 s.05`;
  const wipe = (a, b, c) => `0 d100|${a} d100 ~s|${a + 1} d100 o1 ~o|${b} d0 o1|${c} d0 o1|${c + 6} d0|100 d100`;
  const ringOf = (x, y, r, f, w) => C(x, y, r, 'none', `stroke="${f}" stroke-width="${w}"`);
  const box2 = (id, r, hue, frames) => {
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
  const win = (f, ...inner) => B(R(4, 8, 56, 48, 11, f), ...inner);
  const quarter = (fn) => [0, 90, 180, 270].map((t, i) => T(`rotate(${t} 32 32)`, fn(i))).join('');
  const four = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const angle = (cx, cy, sx, sy, reach, bend, f, w = 7.5) => L(`M${cx} ${cy + sy * reach}V${cy + sy * bend}Q${cx} ${cy} ${cx + sx * bend} ${cy}H${cx + sx * reach}`, f, w);
  const dot = (x, y) => C(x, y, 7, own(k.blue));
  const arm = (r) => `<g transform="rotate(${r} 32 32)">${L('M32 19.500V8M23.500 14.500L32 6l8.500 8.500', k.berry, 7)}</g>`;
  const grow = (from) => `0|${from}|${from + 14} w.3 ~o|${from + 34} w1.12|${from + 46}|100`;
  const redraw3 = (from, to) => `0|${from} ~s|${from + 1} o0 d100 ~s|${from + 4} o1 d100 ~o|${to}|100`;

  return {
    cute: {
      trash: [2, { at: '32 60', lid: '0|10 r-38 ~o|38 r-40 ~i|50 r2|60 r-7|70|100', core: '0 x30 y-6|10 x30 y-6|13 x27 y-10 o1|27 x12 y-10 r60 o1 ~i|41 x2 y24 r140 o1|44 y28|100', can: '0|10 h.96|36|43 h1.05 w.98|49|54 h.88 w1.06|68 h1.03|82|100', burp: '0 s.4|56 s.4|60 s.8 o1|76 y-9 s1.2 o1|88 y-13 s1.3|100', blink: '0|12 h1.15 y-1.5|38 h1.15 y-1.5|50 h.2|56|66 h.5|88 h.5|96|100' }, [
        H('burp', 58, 22, C(57, 21, 3.4, k.fog), C(62, 16, 2.4, k.fog)), H('core', 32, 14, P('M26 8.500C29 6.500 35 6.500 38 8.500C35 12 35 16 38 19.500C35 21.500 29 21.500 26 19.500C29 16 29 12 26 8.500Z', '#FFE6C4'), L('M27 8Q32 5.500 37 8M27 20.500Q32 22.500 37 20.500', k.coral, 4), L('M33 5L35.500 1.500', k.leafD, 3)),
        A('can', 32, 60, B(P('M11 20H53L50 51.500C49.500 57 46 60 41 60H23C18 60 14.500 57 14 51.500Z', k.grey), P('M8 18H56V25Q32 29 8 25Z', '#8E9BC0')), L('M22 48.500L22.500 54M32 49V55M42 48.500L41.500 54', '#8391B3', 4), face(32, 37, { ...pinks, gap: 8.4, s: 1.05, bx: 4.6 })),
        A('lid', 9, 19, P('M25 11V9.500C25 6 27 4.500 30 4.500H34C37 4.500 39 6 39 9.500V11', 'none', `stroke="${k.greyD}" stroke-width="5"`), P('M5 17.500C5 12 14 10 32 10S59 12 59 17.500C59 21 57 22.500 54 22.500H10C7 22.500 5 21 5 17.500Z', k.greyD))]],
    },
    simple: {
      cut: [1.700, { sc: '0|8 x-22|16 x-22 ~l|52 x14 ~o|66 x-1|78|100', ba: '0|8 r16|18 r-10|26 r14|34 r-10|42 r14|52 r-10|64 r0|100', bb: '0|8 r-16|18 r10|26 r-14|34 r10|42 r-14|52 r10|64 r0|100', up: '0|46|60 y-4 r-3 ~o|78 y-4 r-3|92|100', dn: '0|46|60 y4 r3 ~o|78 y4 r3|92|100' }, [
        A('up', 4, 26, P('M8 5H46Q50 5 50 9V29H4V9Q4 5 8 5Z', '#FFB9D2'), line(11, 13, 24, k.pinkD), line(11, 21, 15, '#F58CB6')), A('dn', 4, 38, P('M4 35H50V55Q50 59 46 59H8Q4 59 4 55Z', '#FFB9D2'), line(11, 42, 30, '#F58CB6'), line(11, 50, 19, k.pinkD)), L('M6 32H20', k.berryD, 2.600, 'stroke-dasharray="3 5"'), A('sc', 44, 32, A('ba', 40, 32, L('M40 32L22 25', '#8391B3', 5.500), L('M40 32L49 38', k.blueD, 5), C(54, 42, 6, 'none', `stroke="${k.blueD}" stroke-width="4.500"`)), A('bb', 40, 32, L('M40 32L22 39', '#A9B5D0', 5.500), L('M40 32L49 26', k.blue, 5), C(54, 22, 6, 'none', `stroke="${k.blue}" stroke-width="4.500"`)), C(40, 32, 2.200, pale))]],
      merge: [1.7, { da: '0|10 y-2|38 y20 x9 ~s|39 o0 y20 x9 ~s|80 o0 s.4 ~s|81 s.5 ~o|94|100', db: '0|10 y-2|38 y20 x-9 ~s|39 o0 y20 x-9 ~s|80 o0 s.4 ~s|81 s.5 ~o|94|100', head: '0|38|50 y7 ~o|64 y-1|76|100', join: '0 s.3|36 s.3 ~s|37 s.6 o1 ~o|50 s1.3 o1|62 s1 o1|80 o1|90 s.3 o1 ~s|91|100' }, [
        L('M14 12C14 28 32 26 32 40M50 12C50 28 32 26 32 40', '#C3B5FF', 6.4), A('head', 32, 50, L('M32 38V57M22 48.500L32 58.500L42 48.500', k.grape, 6.4)), H('join', 32, 36, C(32, 36, 6.5, k.sun)), A('da', 14, 10, C(14, 10, 7, k.grape)), A('db', 50, 10, C(50, 10, 7, k.grape))]],
      split: [1.7, { dot: '0|10 y2|32 y-20 ~i|33 o0 y-20 ~s|82 o0 s.4 ~s|83 s.5 ~o|95|100', ha: '0|30|46 x-5 y-5 ~o|60 x1 y1|74|100', hb: '0|30|46 x5 y-5 ~o|60 x-1 y1|74|100', pop: '0 s.3|30 s.3 ~s|31 s.6 o1 ~o|44 s1.3 o1|56 s1 o1|80 o1|90 s.3 o1 ~s|91|100' }, [
        L('M32 54V40', '#A9C1FF', 6.4), A('ha', 24, 28, L('M32 40C32 26 14 28 14 9M5 18L14 8L23 18', k.blue, 6.4)), A('hb', 40, 28, L('M32 40C32 26 50 28 50 9M41 18L50 8L59 18', k.blue, 6.4)), H('pop', 32, 38, C(32, 38, 6.500, k.sun)), A('dot', 32, 54, C(32, 54, 7, k.blue))]],
      'zoom-out': [1.5, { at: '58 58', body: '0|12 s1.06|38 s.78 ~o|54 s.8|74 s1.03|88|100', sign: '0|12 w1.2|38 w.4 ~o|54 w.45|74 w1.2|88|100', wave: '0 s1.1|12 s1.1|18 s1 o1|42 s.25 o1 ~i|52 s.1|100' }, [T('matrix(-1 0 0 1 64 0)', ...lensOf(H('wave', 27, 27, C(27, 27, 14, '#FFB9D3')) + A('sign', 27, 27, L('M19.500 27H34.500', k.blueD, 5.5))))]],
      fullscreen: [1.6, { at: '32 32', screen: '0|14 s.82 ~i|36 s1.06|52 s.98|68|100', up: '0|14 x-5 y5 s.8 ~i|36 x3 y-3 s1.12|54 x-.5 y.5|100', down: '0|14 x5 y-5 s.8 ~i|36 x-3 y3 s1.12|54 x.5 y-.5|100', lit: '0 s.1|30 s.1 ~s|31 s.15 o1 ~o|46 o1|60 o1 ~i|84 s.1 o1 ~s|85 s.1|100', edge: '0 s.82|32 s.82|36 s.94 o1|58 s1.07 o1 ~o|74 s1.1|100' }, [
        H('edge', 32, 32, [0, 180].map((r) => T(`rotate(${r} 32 32)`, L('M2 14Q2 7 9 7M55 7Q62 7 62 14', k.sun, 4)))), A('screen', 32, 32, R(5, 9, 54, 46, 11, k.blue), H('lit', 32, 32, R(5, 9, 54, 46, 11, k.grape))),
        A('up', 42, 24, L('M35 29L45.500 20M36.500 19H46.500V28.500', pale, 5.5)), A('down', 22, 40, L('M29 35L18.500 44M27.500 45H17.500V35.500', pale, 5.5))]],
      plus: [1.5, { at: '32 32', sign: '0|14 r-18 s.84 ~i|40 r100 s1.08|54 r84|70 r92|99 r90 ~s|100', one: fly(34), two: fly(42) }, [
        H('one', 32, 32, bits([12, 12, 0.9, k.sun, '+'], [52, 52, 0.9, k.pink, '+'])), H('two', 32, 32, bits([52, 12, 1, k.mint, 'o'], [12, 52, 1, k.sky, 'o'])),
        A('sign', 32, 32, P(poly('24.500,5 39.500,5 39.500,24.500,4 59,24.500 59,39.500 39.500,39.500,4 39.500,59 24.500,59 24.500,39.500,4 5,39.500 5,24.500 24.500,24.500,4', 7), k.blue))]],
      close: [1.5, { disc: '0|12 s.86|26 s.9|30 r-7|38 r5|44 s1.02 r-6|52 s1.07 r3|68 s.98|100', one: redraw(8, 16, 30), two: redraw(8, 32, 46), ring: '0 s.8|42 s.8|45 s.94 o1|60 s1.12 o1 ~o|72 s1.17|100' }, [
        H('ring', 32, 32, C(32, 32, 28, 'none', `stroke="${k.pink}" stroke-width="3.6"`)),
        A('disc', 32, 32, C(32, 32, 27.5, k.coral), A('one', 32, 32, DL('M23 23L41 41', pale, 7.5)), A('two', 32, 32, DL('M41 23L23 41', pale, 7.5)))]],
      check: [1.5, { sign: '0|12 s.8 r-8 ~i|26 s1.12 r5 ~o|40 s.96|52|100', ink: '0 d100|10 d100 ~s|11 o1 d100|40 o1 ~o|74 o1|90|100', halo: '0 s.2|34 s.2 ~s|35 s.3 o1 ~o|54 s1.02 o1|76 s1 o1 ~i|92 s.2 o1 ~s|93 s.2|100', ring: '0 s.8|50 s.8 ~s|51 s.95 o1 ~o|68 s1.12 o1|78 s1.16|100' }, [
        H('ring', 32, 32, C(32, 32, 28, 'none', `stroke="${k.sun}" stroke-width="3.6"`)), H('halo', 32, 32, C(32, 32, 28, '#C9F5E7')), A('sign', 32, 34, L('M12 34L26 48L52 17', k.mint, 11.5), H('ink', 32, 34, DL('M12 34L26 48L52 17', k.mintD, 11.5)))]],
      copy: [1.6, { back: '0|16 x-15 y15 ~i|24 x-15 y15|46 x3 y-3 ~o|62 x-1 y1|100', front: '0|16 s.9|26 s.92|40 s1.05|56|100', one: redraw(8, 44, 60), two: redraw(8, 54, 72) }, [
        A('back', 41, 23, R(23, 5, 36, 38, 9.5, '#BBA6FF')),
        A('front', 24, 40, R(5, 18, 38, 41, 9.5, k.grape), A('one', 24, 32, DL('M15 32H33', '#E9E2FF', 4.6)), A('two', 24, 43, DL('M15 43H26', '#E9E2FF', 4.6)))]],
      refresh: [1.6, { spin: '0|12 r-30 ~i|54 r384|68 r354|80 r360|99 r360 ~s|100', core: drawn(46, 62, 90), arc: '0 d100|14 d100 ~s|15 o1 d100|52 o1 ~o|64 o1|80|100' }, [
        A('spin', 32, 32, L('M53 38A22 22 0 1 1 47 16', k.blue, 8.5), H('arc', 32, 32, DL('M53 38A22 22 0 1 1 47 16', k.sky, 8.5)), P(poly('40,20 55,24 55.500,7.500', 3), k.blue)), H('core', 32, 32, DL('M23 32.500L29.500 39L41 26', k.sun, 6.4))]],
      eye: [1.7, { lid: '0 y-50|7 y-50 ~i|15 y-1|19 ~o|27 y-50|74 y-50 ~i|81 y-1|84 ~o|93 y-50|100 y-50', ball: '0|24|36 x-10|46 x-10|57 x9|70 x9|80|100', pupil: '0|48|60 s1.3 ~o|70 s1.25|84|100', glow: '0 s.3|48 s.3|60 s1.1 o1|72 o1|82 s.4 o1|84 s.4|100' }, [
        lidded(k.blue, '#2341A8', A('ball', 32, 32, C(32, 32, 13, pale), H('glow', 32, 32, C(32, 32, 13, k.sun)), A('pupil', 32, 32, C(32, 32, 7, k.ink), C(35, 29, 2.3, k.white))))]],
      logout: [1.6, { arrow: '0|12 x-5 ~i|34 x52 ~s|35 x-48 ~s|46 x-48 ~o|68 x4|82 x-1|100', door: '0|12 x-1 w.95|26 w1.06|40|60 x1.500|76|100', gust: '0 x-10 w.4|14 x-10 w.4|20 x-4 o1|34 x14 w1.2 o1|46 x26 w.6|100' }, [
        H('gust', 30, 32, L('M20 21H33M20 43H33M24 32H42', '#FFB9AE', 5)), clip(flat(13, 0, 57, 64, 0, '#fff'), A('arrow', 40, 32, go(k.coral))), A('door', 9, 32, bin(k.coralD))]],
      minus: [1.4, { bar: '0|18 w.45 h1 ~i|40 w1.08 h.84|56 w.96 h1.05|74 w1.02|100', left: '0 x20|22 x20 ~s|23 x18 o1|52 x-4 y-13 s.9 o1 ~o|66 x-9 y-7 s.4|100', right: '0 x-20|22 x-20 ~s|23 x-18 o1|52 x4 y13 s.9 o1 ~o|66 x9 y7 s.4|100' }, [
        H('left', 12, 32, C(12, 32, 4.5, k.sun)), H('right', 52, 32, C(52, 32, 4.5, k.pink)), A('bar', 32, 32, P('M12.500 24.500H51.500a7.500 7.500 0 0 1 0 15H12.500a7.500 7.500 0 0 1 0-15Z', k.coral))]],
      save: [1.7, { at: '32 60', body: '0|36|46 h.95|60 h1.02|74|100', gate: '0|10 x-3|22 x10 ~o|34 x10 ~i|44 x-1|56|100', reel: '0|10 r-20 ~i|50 r400|62 r352|74 r360|99 r360 ~s|100', lit: '0 s.1|46 s.1 ~s|47 s.2 o1 ~o|60 s1.08 o1|68 o1|82 o1 ~i|94 s.1 o1 ~s|95 s.1|100', tick: drawn(56, 70, 82) }, [
        A('body', 32, 60, B(P('M12 4H52Q60 4 60 12V52Q60 60 52 60H12Q4 60 4 52V12Q4 4 12 4Z', k.grape), flat(15, -4, 34, 24, 4.5, '#DCD2FF'), A('gate', 32, 11, flat(20, -2, 9, 17, 2.6, k.grapeD))), C(32, 41, 13, pale), A('reel', 32, 41, C(32, 41, 5, k.grape), C(32, 33.500, 1.8, '#A28BEF')), H('lit', 32, 41, C(32, 41, 13, k.sun)), H('tick', 32, 41, DL('M25.500 41.500L30.500 46L39 36', k.grapeD, 5)))]],
      archive: [1.7, { at: '32 60', arrow: '0|10 y-3 ~i|28 y25 ~s|29 o0 y25 ~s|30 o0 y-20 ~s|70 o0 y-20|84 y1.500|92|100', flapL: '0|28|42 r118 ~i|50 r110|72 r110 ~i|86 r-6|94|100', flapR: '0|28|42 r-118 ~i|50 r-110|72 r-110 ~i|86 r6|94|100', box: '0|26|32 y1 h.94|42|46 h.95|56|100', tag: '0 w.1|48 w.1 ~s|49 w.2 o1 ~o|62 w1.1 o1|74 o1 ~i|86 w.1 o1 ~s|87|100' }, [
        clip(flat(-10, -20, 84, 53, 0, '#fff'), A('arrow', 32, 16, L('M32 5V25M23 17L32 26L41 17', k.sun, 7.5))), A('box', 32, 60, P('M10 30H54V52Q54 60 46 60H18Q10 60 10 52Z', k.blue), H('tag', 32, 46, L('M24 46H40', pale, 6))), A('flapL', 11, 31, L('M11 31L3 22', k.blueD, 7)), A('flapR', 53, 31, L('M53 31L61 22', k.blueD, 7))]],
      attach: [1.6, { clip: '0|16 y-14 r-8 ~o|28 y-14 r-8 ~i|42 y3|56 y-1|100', page: '0|38|46 y3 r3|60 r-2|74|100', ray: '0 s.7|42 s.7|44 o1|58 s1.12 o1 ~o|70 s1.18|100', line: redraw(10, 48, 74) }, [
        H('ray', 23, 14, L('M8 8L3.500 3.500M23 0V-5M38 8L42.500 3.500', k.sun, 4)), A('clip', 24, 20, L('M15 32V13.500a8.500 8.500 0 0 1 17 0', k.grapeD, 5.2)), A('page', 32, 59, R(9, 15, 47, 45, 9, '#D5CBFF'), L('M41 31H46', '#A28BEF', 5), A('line', 32, 48, DL('M20 48H46', '#A28BEF', 5))),
        A('clip', 24, 20, L('M32 13V33a5.500 5.500 0 0 1-11 0V21', k.grapeD, 5.2))]],
      power: [1.6, { disc: '0|14 s.88|22 s.9|40 s1.06 ~o|54 s.98|68|100', on: '0 s.1|24 s.1 ~s|25 s.2 o1 ~o|46 o1|76 o1 ~i|92 s.1 o1 ~s|93|100', bar: '0|14 y4 ~i|24 y5|40 y-2 ~o|54|100', wave: '0 s.8|34 s.8 ~s|35 s.95 o1 ~o|56 s1.16 o1|66 s1.2|100' }, [
        H('wave', 32, 32, C(32, 32, 27.500, 'none', 'stroke="#9BEBD2" stroke-width="4"')), A('disc', 32, 32, C(32, 32, 28, k.coral), H('on', 32, 32, C(32, 32, 28, k.mint)), L('M23 24.500A13.500 13.500 0 1 0 41 24.500', pale, 6), A('bar', 32, 22, L('M32 16V30', pale, 6)))]],
      'zoom-in': [1.5, { at: '58 58', body: '0|12 s.92|40 s1.13 ~o|58 s1.1|78 s.98|100', sign: '0|12 s.8 r-20 ~i|42 s1.25 r100|60 s1.15 r88|78 r90|99 r90 ~s|100', wave: '0 s.2|26 s.2|28 s.3 o1|50 s1 o.8 ~o|62 s1.1|100' }, [T('matrix(-1 0 0 1 64 0)', ...lensOf(H('wave', 27, 27, C(27, 27, 14, k.sun)) + A('sign', 27, 27, L('M27 19.500V34.500M19.500 27H34.500', k.blueD, 5.5))))]],
      scan: [1.7, { frame: '0|10 s.88|22 s1.04|34|66|74 s.92|86 s1.03|100', beam: '0|14 y0|28 y-15|58 y15|80 y-1|100', bar: '0 h.1|30 h.1|36 h1.15 o1|46 o1|74 o1|88 h.3|100' }, [
        A('frame', 32, 32, [0, 90, 180, 270].map(corner)), [[18, k.blue], [25, k.mint], [32, k.sun], [39, k.orange], [46, k.grape]].map(([x, f], i) => H(`bar@${i * 0.05}`, x, 32, L(`M${x} 21V43`, f, 4))), A('beam', 32, 32, L('M13 32H51', k.berry, 6.5))]],
      'qr-code': [1.6, { core: '0|10 s.7 ~i|34 r180 s1.25|50 r180|99 r180 ~s|100', px: '0|12 s.2|30 s.2|44 s1.25|58 s.95|72|100', beam: '0 y-26|22 y-26|28 y-24 o1|66 y24 o1|72 y26|100', lit: '0 s.1|40 s.1 ~s|41 s.15 o1 ~o|54 o1|62 o1 ~i|80 s.1 o1 ~s|81 s.1|100' }, [
        finder(5, 5), finder(35, 5), finder(5, 35), [[40.5, 40.5, k.sky, k.sun], [53.5, 40.5, k.blueD, k.pink], [40.5, 53.5, k.blueD, k.mint], [53.5, 53.5, k.sky, k.orange]].map(([x, y, f, g], i) => A(`px@${i * 0.06}`, x, y, flat(x - 5.3, y - 5.3, 10.6, 10.6, 3.6, f), H(`lit@${i * 0.06}`, x, y, flat(x - 5.3, y - 5.3, 10.6, 10.6, 3.6, g)))), H('beam', 32, 32, L('M4 32H60', k.berry, 5))]],
      crop: [1.6, { one: '0|14 x-5 y5 ~o|26 x-5 y5 ~i|42 x2.500 y-2.500|56 x-.5 y.5|100', two: '0|14 x5 y-5 ~o|26 x5 y-5 ~i|42 x-2.500 y2.500|56 x.5 y-.5|100', pic: '0 s.7|12 s.8 o1|26 s1 o1|42 s.86 o1 ~o|74 s.9 o1|88 s.7|100', chip: fly(42, 30) }, [
        H('pic', 32, 32, B(flat(18, 18, 28, 28, 4, '#A6DBFF'), P('M10 50L25 32Q28 29 31 32L36 37L38 35Q40 33 42 35L54 50Z', k.sun))), H('chip', 32, 32, flat(54, 5, 8, 6, 2, k.sun, 20), flat(3, 54, 8, 6, 2, k.pink, -25)),
        A('one', 32, 32, L('M17 6V39Q17 47 25 47H58', k.mintD, 8)), A('two', 32, 32, L('M6 17H39Q47 17 47 25V58', k.mint, 8))]],
      paste: [1.7, { at: '32 60', sheet: '0|9 o0 x14 y-10 ~s|18 o0 x18 y-34 r24|24 x15 y-28 r20 ~i|42 y2 r-2|56 y-1|100', board: '0|40|47 y1.500 h.95|62 h1.02|78|100', clamp: '0|14 y-5 ~o|38 y-5 ~i|46 y1|60|100', one: redraw(8, 48, 62), two: redraw(8, 58, 76), pop: '0 s.7|42 s.7|45 o1|58 s1.12 o1 ~o|72 s1.16|100' }, [
        H('pop', 40, 42, L('M60 24L64 20M63.500 38H68', k.sun, 4)), A('board', 26, 60, R(6, 9, 40, 49, 10, k.orange), A('clamp', 26, 10, R(15, 4, 22, 12, 5, k.brownD))),
        A('sheet', 40, 42, R(24, 25, 35, 35, 8, '#E3E9F8'), A('one', 41, 38, DL('M33 38.500H50', '#8E9CC4', 4.6)), A('two', 41, 48, DL('M33 48.500H43', '#8E9CC4', 4.6)))]],
      paperclip: [1.6, { wire: '0|12 s.88 r-12 ~i|28 s1.05 r5 ~o|40 r-2|50|100', ink: '0 d100|14 d100 ~s|15 o1 d100|60 o1 ~o|78 o1|94|100', swing: '0|54|64 r-9 s1.05|74 r6|84 r-2|100' }, [
        A('swing', 32, 32, T('rotate(45 32 32)', A('wire', 32, 32, DL(wire, k.blue, 5.6)), H('ink', 32, 32, DL(wire, k.sky, 5.6))))]],
      contrast: [1.5, { disc: '0|12 r-18 ~i|50 r374 ~o|64 r355|78 r360|100 r360', dark: '0|12 s1.050|46 s.95|60 s1.030|100', ring: '0 s.8|40 s.8|48 o1 s1|64 s1.120|100 s.8' }, [
        H('ring', 32, 32, C(32, 32, 28, 'none', `stroke="${k.sun}" stroke-width="3.500"`)), A('dark', 32, 32, C(32, 32, 27, '#3D3A72'), A('disc', 32, 32, P('M32 10.500V53.500A21.500 21.500 0 0 0 32 10.500Z', '#EEF2FC'), P('M32 21.500V42.500A10.500 10.500 0 0 1 32 21.500Z', '#EEF2FC'), P('M32 21.500V42.500A10.500 10.500 0 0 0 32 21.500Z', '#3D3A72')))]],
      'spray-can': [1.6, { can: '0|14 x12 r-4|24 x12 r3|64 x14 r-4|78 x12 r1|90 x12|100', top: '0|16 y3 ~s|60 y3|68 y-1|78|100', wash: '0 s.1|20 s.1 ~s|21 s.1 o1 ~l|56 s1 o1|78 s1 o1|90 s1|100 s.1', mist: '0 s.4|18 s.4|24 o1 s1|34 o.6 s1.1|44 o1 s1|54 o.6 s1.1|64 s1.2|100 s.4', leak: '0 h.1|50 h.1 ~s|51 h.1 o1|74 h1.050 o1|82 h1 o1|92 h1|100 h.1' }, [
        H('leak', 13, 26, L('M6 28V38M13 28V46M20 28V34', k.orange, 4)), H('wash', 13, 20, P('M2 14C1 6 9 3 14 5C21 3 26 9 24 15C28 21 24 29 17 28C11 32 3 29 3 23C0 20 0 17 2 14Z', k.orange)), H('mist', 28, 14, C(29, 14, 1.900, k.sun), C(25, 9, 1.900, k.sun), C(24, 18, 2.200, k.sun)),
        T('translate(-12 0)', A('can', 45, 60, A('top', 45, 16, R(39.500, 8, 11, 12, 3.500, k.blueD), C(41.500, 12.500, 1.600, pale)), B(P('M31 31C31 24 36 21 39 19.500H51C54 21 59 24 59 31V55Q59 61 53 61H37Q31 61 31 55Z', k.blue), flat(28, 15, 36, 14, 0, '#BFD0FF'), flat(28, 37, 36, 15, 0, k.sun))))]],
      'glue-stick': [1.6, { stick: '0|12 x-4 y-3|22 x-26 y2 r-4|40 x-6 y-1 r3|54 x5 y2 r-3|68 x3 y-7 r5 ~o|86|100', smear: sweep(20, 54, 80, 94), bit: '0 y-12 r-25|58 y-12 r-25|64 o1 y-8 r-14 ~i|74 o1 y0 r0|80 o1 y-1|90 o1|97 y-4|100 y-12 r-25' }, [
        L('M4 59H60', '#D9E2F6', 5), H('smear', 24, 56, DL('M7 56.500H46', '#FFB3D1', 5)), H('bit', 16, 50, R(6, 41, 20, 15, 3.500, k.mint)), A('stick', 34, 54, T('translate(34 56) rotate(34)', P('M-7-13H7V-4Q7 0 0 0T-7-4Z', '#FFC2DA'), R(-11, -40, 22, 29, 5, k.berry), flat(-11, -31, 22, 11, 0, '#FFE3EC'), R(-11.500, -50, 23, 12, 4, k.berryD)))]],
      tape: [1.6, { ring: '0|12 r-20|46 r200 ~o|60 r180|99 r180 ~s|100', wheel: '0|12 x-1.500|46 x-6 ~o|66 x-5|88|100', strip: '0|12 w.8|46 w1.500 ~o|64 w1.400|88|100', cut: '0 y-14|50 y-14|58 o1 y-5 ~i|66 o1 y2|74 o1 y-6|82 y-14|100 y-14' }, [
        A('strip', 26, 56, P('M26 49.500H55L52 53L55 56L52 59.500H26Z', '#FFD98A')), H('cut', 56, 46, L('M57 36V48', k.greyD, 5), L('M52 36H62', k.slate, 5)), A('wheel', 27, 34, A('ring', 27, 34, C(27, 34, 22.500, 'none', `stroke="${k.sun}" stroke-width="6"`), C(27, 34, 17, 'none', `stroke="${k.sunD}" stroke-width="7"`), C(27, 34, 12, 'none', `stroke="${k.brown}" stroke-width="4.600"`), L('M27 14V18M9.500 44L13 42M44.500 44L41 42', '#FFF0BF', 3)))]],
      'fountain-pen': [1.6, { pen: '0|12 x-3 y-2|22 x-24 y2 r3|34 x-15 y-3 r-5|46 x-6 y2 r4|60 x4 y-1 r-4|74 x4 y-8 r8 ~o|88 y1|100', line: sweep(20, 60, 78, 94), rest: '0|20 w.4|60 w1.1|78|100' }, [
        A('rest', 6, 59, L('M6 59.500H58', '#D5DEF6', 4)), H('line', 26, 51, DL('M6 51Q11 41 16 50T27 50T38 50', k.blue, 4.600)), A('pen', 30, 52, T('translate(29 53) rotate(42)', nibPen('#38407A', k.sun), R(-9, -58, 18, 18, 6, '#5461A8')))]],
      strikethrough: (() => {
        const s = 'M46 18Q43.500 8.500 32 8.500 18.500 8.500 18.500 19 18.500 28 32 32 45.500 36 45.500 45 45.500 55.500 32 55.500 20.500 55.500 18 46';
        return [1.5, { ess: '0|14 y-1 s1.04|40|48 x3 r5 ~o|62 x-1.500 r-3|76|100', rule: '0|10 x3|20 x8 o0 ~s|21 o0 d100 ~s|28 d100 ~i|46 ~o|100', lit: '0|40|50 o1|72 o1|90|100', chip: '0 x-4 s.5|42 x-4 s.5|52 x2 s1 o1 ~o|72 x7 y4 o1|84 x9 y10|100 x9 y10' }, [
          A('ess', 32, 32, L(s, k.blue, 8.5)), A('rule', 32, 32, DL('M6 32H58', k.coral, 7.5), H('lit', 32, 32, L('M6 32H58', k.sun, 7.5))), H('chip', 58, 32, C(62, 24, 2.8, k.sun), C(65, 33, 2.4, k.berry), C(61, 41, 2.8, k.sky))]];
      })(),
      heading: [1.6, { aitch: '0|10 s1.04|28 s.42 ~o|42 s.42 ~i|60 s1.1 ~o|74 s.97|86|100', copy: '0 x8 w.4|18 x8 w.4|32 o1|44 o1|56 x10|100 x10', lit: '0|50|60 o1|74 o1|90|100' }, [
        H('copy', 32, 45, flat(33, 35, 26, 6, 3, '#A9BFFF'), flat(33, 47, 17, 6, 3, '#A9BFFF')), A('aitch', 9, 59, L(hbar, k.blueD, 9), H('lit', 32, 32, L(hbar, k.berry, 9)))]],
      'font-size': [1.6, { big: '0|12 s1.05 ~i|36 s.56 ~o|52 s.6 ~i|74 s1.07|86 s.98|100', tiny: '0|12 s.94 ~i|36 s1.86 ~o|52 s1.78 ~i|74 s.88|86 s1.04|100', lit: '0|26|38 o1|54 o1|70|100', lot: '0|62|74 o1|84 o1|97|100' }, [
        A('big', 4, 55, capA(21, 53, 31, 42, k.blue, 8.5), H('lot', 23, 32, capA(21, 53, 31, 42, k.berry, 8.5))), A('tiny', 60, 55, capA(53, 53.8, 12, 17, k.sky, 5.4), H('lit', 52, 45, capA(53, 53.8, 12, 17, k.sunD, 5.4)))]],
      'pen-tool': [1.8, { nib: '0|12 x-18 y3 r-8 ~i|30 x-10 y-4 r2|50 x10 y-1 r9|64 x18 y3 r12 ~o|78 y-4 r-2|90|100', path: '0 d100|11 d100 ~s|12 d100 o1 ~l|64 d0 o1|82 o1|94|100', posta: '0 s.3|6 s.3|14 s1.35 o1|24 s1 o1|82 o1|94 s.3|100 s.3', postb: '0 s.3|58 s.3|68 s1.4 o1|78 s1 o1|86 o1|97 s.3|100 s.3' }, [
        H('path', 32, 56, DL('M9 57Q20 48.500 31 53.500T54 57', k.sky, 5.5)), H('posta', 9, 57, R(4.5, 52.5, 9, 9, 3, k.berry)), H('postb', 54, 57, R(49.5, 52.5, 9, 9, 3, k.sunD)), A('nib', 32, 53, R(20.5, 3, 23, 10.5, 4.5, k.grapeD), P('M22.500 15.500H41.500Q43.500 15.500 44.200 17.500 48 28.500 43.500 37.500L34.300 52.500Q32 55.500 29.700 52.500L20.500 37.500Q16 28.500 19.800 17.500 20.500 15.500 22.500 15.500Z', k.grape), L('M32 50V33', '#EEE8FF', 3.2), C(32, 29.5, 4.4, '#EEE8FF'))]],
      opacity: [1.7, { fade: '0|12 x2 ~i|38 x-26 ~o|50 x-25 ~i|74 x26 ~o|84 x-2|100', line: '0|12 x2 ~i|38 x-26 ~o|50 x-25 ~i|74 x26 ~o|84 x-2|100', hue: '0|42|60 o1|78 o1|94|100', ringer: '0 s.94|70 s.94|78 s1.04 o1|90 s1.12|100 s1.12' }, [
        H('ringer', 32, 32, '<circle cx="32" cy="32" r="28" fill="none" stroke="#FF9CC6" stroke-width="3.500"/>'), B(C(32, 32, 27, '#EEF2FC'), ...[0, 1, 2, 3, 4, 5, 6].flatMap((r) => [0, 1, 2, 3, 4, 5, 6].filter((c) => (r + c) % 2).map((c) => flat(4 + c * 8, 4 + r * 8, 8, 8, 0, '#B9C5E6'))), A('fade', 32, 32, flat(-24, 0, 56, 64, 0, k.blue), H('hue', 32, 32, flat(-24, 0, 56, 64, 0, k.berry)))), A('line', 32, 32, flat(30.2, 1, 3.6, 62, 1.8, k.slate), C(32, 32, 6, k.slate), C(32, 32, 2.4, pale))]],
      gradient: [1.7, { bands: '0|10 x-4 ~i|44 x67 ~o|54 x64|62 x64 ~i|88 x-3|100', rail: '0 w.2|10 w.2|26 w1 o1|74 w1 o1|88 w.2|100 w.2', knoba: '0 x18 s.3|12 x18 s.3|28 x0 s1.2 o1|38 o1|74 o1|88 x18 s.3|100 s.3', knobb: '0 x-18 s.3|12 x-18 s.3|28 x0 s1.2 o1|38 o1|74 s1.3 o1|88 x-18 s.3|100 s.3', body: '0|10 s.97|64 s1.03|80|100', at: '32 32' }, [
        B(R(4, 4, 56, 56, 13, k.grape), A('bands', 32, 32, P('M-90-2H10V66H-90Z', k.berry), ...[-1, 0].map((r) => [k.grapeD, k.grape, '#8C9BFF', k.sky].map((f, i) => P(`M${r * 64 + i * 16 - 2} 66L${r * 64 + i * 16 + 6}-2H${r * 64 + i * 16 + 72}V66Z`, r ? [k.berry, k.pinkD, k.orange, k.sun][i] : f)).join('')), P('M62 66L70-2H140V66Z', k.sky))), H('rail', 32, 32, flat(14, 30.2, 36, 3.6, 1.8, '#F4F6FF')), H('knoba', 14, 32, C(14, 32, 5.5, '#F4F6FF'), C(14, 32, 3, k.grapeD)), H('knobb', 50, 32, C(50, 32, 5.5, '#F4F6FF'), C(50, 32, 3, k.sky))]],
      frame: [1.6, { left: '0|14 x-9 ~i|34 x3 ~o|50 x-1|64|100', right: '0|18 x9 ~i|38 x-3 ~o|54 x1|68|100', top: '0|22 y-9 ~i|42 y3 ~o|58 y-1|72|100', low: '0|26 y9 ~i|46 y-3 ~o|62 y1|76|100', fill: '0 s.2|44 s.2|58 s1.1 o1|68 s1 o1|80 o1|96 s.5|100 s.2', peak: '0 y14|54 y14|66 y-1.500 o1|76 o1|88 y6|100 y6' }, [
        H('fill', 32, 32, clip(R(15, 15, 34, 34, 2, '#fff'), flat(14, 14, 36, 36, 0, '#FFE08A'), C(40, 24, 3.8, k.orange), H('peak', 32, 48, P('M12 52L24 34Q27 30 30 34L35 41 37 39Q40 36 43 39L54 52Z', k.berry)))), A('left', 16, 32, R(12.5, 3, 7, 58, 3.5, '#C5B4FF')), A('right', 48, 32, R(44.5, 3, 7, 58, 3.5, '#C5B4FF')), A('top', 32, 16, R(3, 12.5, 58, 7, 3.5, k.grape)), A('low', 32, 48, R(3, 44.5, 58, 7, 3.5, k.grape))]],
      stamp: [1.7, { tool: '0|10 y-5 r4|24 x-29 y-15 r-10 ~i|32 x-29 y-7 r-10|40 x-29 y-26 r-6|50 x-29 y-32 r-10 ~i|56 x-29 y-26 r-10 h.920|64 x-27 y-33 r-6 ~o|80 y-3 r3|90 y1|100', print: '0|14|24 o0 ~s|54 o0 ~s|55 o1 s.950|66 s1.140 ~o|76|100', ink: '0|30 ~s|32 h.700|42|100' }, [
        A('print', 17, 17, C(17, 17, 13.500, 'none', `stroke="${k.berry}" stroke-width="4"`), P(star(17, 17, 7.600, 3.700, 5, -90, 1.200), k.berry)), R(0, 45, 36, 16, 5, '#4F5D94'), A('ink', 18, 53, R(4, 42, 28, 10, 4, k.berry), L('M9 46H18', '#FFB3CB', 2.600)), A('tool', 49, 58, T('translate(48.500 59) rotate(10)', P('M-4.500-14C-3-22-8.500-25-8.500-32A8.500 8.500 0 0 1 8.500-32C8.500-25 3-22 4.500-14Z', k.sun), L('M-4-34Q-3-37 0-37.500', '#FFF0B8', 2.800), P('M-14-9Q-14-15-8-15H8Q14-15 14-9V-4H-14Z', k.sunD), R(-14.500, -5.500, 29, 6.500, 2.600, '#3B3563')))]],
      circle: [1.5, { ball: '0|12 h.9 w1.08|34 y-13 h1.06 w.96 ~i|52 y1 h.78 w1.18|66 y-4 h1.05|78 h.95 w1.03|90|100', wave: '0 w.6|50 w.6 ~s|51 w.7 o1 ~o|74 w1.15 o.6|82 w1.2|100 w1.2', huea: '0|20|30 o1|46 o1|58|100', hueb: '0|44|54 o1|66 o1|82|100', dots: '0 y3 s.6|50 y3 s.6|60 y-3 s1 o1 ~o|72 y1 s1.1 o1|82 y4 s1.1|100 y4' }, [
        H('wave', 32, 60, R(6, 58.500, 52, 4, 2, '#FFC1B8')), H('dots', 32, 56, C(1.5, 52, 2.8, k.sun), C(62.5, 52, 2.8, k.sky)), A('ball', 32, 59.5, C(32, 32, 27.5, k.coral), H('huea', 32, 32, C(32, 32, 27.5, k.sunD)), H('hueb', 32, 32, C(32, 32, 27.5, k.berry)))]],
      square: [1.6, { one: '0|14 x1 y1 ~i|38 x-6 y-6 r-360 ~o|52 x-5 y-5 r-360 ~i|70 x1 y1 r-360|80 r-360|100 r-360', two: '0|14 x-1 y1 ~i|38 x6 y-6 r360 ~o|52 x5 y-5 r360 ~i|70 x-1 y1 r360|80 r360|100 r360', three: '0|14 x1 y-1 ~i|38 x-6 y6 r360 ~o|52 x-5 y5 r360 ~i|70 x1 y-1 r360|80 r360|100 r360', four: '0|14 x-1 y-1 ~i|38 x6 y6 r-360 ~o|52 x5 y5 r-360 ~i|70 x-1 y-1 r-360|80 r-360|100 r-360', huea: '0|20|32 o1|52 o1|68|100', core: '0 s.3|24 s.3|38 s1.3 o1|50 s1 o1|62 s.3|100 s.3', full: '0|12|14 o0|72 o0|76|100' }, [
        H('core', 32, 32, spark(32, 32, 0.9, k.sun)), ...[['one', 5, 5, k.sky], ['two', 32, 5, k.sun], ['three', 5, 32, k.mint], ['four', 32, 32, k.berry]].map(([a, x, y, f], i) => { const pts = [[x, y], [x + 27, y], [x + 27, y + 27], [x, y + 27]].map(([px, py]) => `${px},${py},${(px === 5 || px === 59) && (py === 5 || py === 59) ? 13 : 1.5}`).join(' '); return A(a, x + 13.5, y + 13.5, P(poly(pts), own(k.blue)), H('huea', x + 13, y + 13, P(poly(pts), own(f)))); }), A('full', 32, 32, R(5, 5, 54, 54, 12, k.blue))]],
      triangle: [1.6, { turn: '0|14 r-14 ~i|44 r374 ~o|58 r356|70 r360|100 r360', line: '0 d100|14 d100 ~s|15 d100 o1 ~o|50 d0 o1|72 o1|88|100', core: '0 s.2|40 s.2|54 s1.15 o1|66 s1 o1|80 s.2|100 s.2' }, (() => {
        const pts = '32,6 60.500,55.500 3.500,55.500';
        return [A('turn', 32, 39, P(poly(pts, 8), k.sun), H('line', 32, 39, DL('M32 13.500L53 50.300H11L32 13.500', k.orange, 4.6))), H('core', 32, 38, C(32, 39, 6, k.coral))];
      })()],
      hexagon: [1.7, { ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => { const a = ((i * 60 - 60) * Math.PI) / 180; const [x, y] = [Math.cos(a), Math.sin(a)]; const t = 14 + i; return [`w${'abcdef'[i]}`, `0|${t} ~i|${t + 24} x${n(x * 6)} y${n(y * 6)} ~o|${t + 38} x${n(x * 5)} y${n(y * 5)} ~i|82 x${n(-x)} y${n(-y)}|90|100`]; })), hue: '0+1.3: 0|20|38 o1|68 o1|92|100', core: '0 s.3|30 s.3|46 s1.2 o1|62 s1 o1|76 s.3|100 s.3', full: '0|14 ~s|15 o0|80 o0 ~s|81|100' }, (() => {
        const v = (i, r = 28.5) => { const a = ((i * 60 - 90) * Math.PI) / 180; return [32 + Math.cos(a) * r, 32 + Math.sin(a) * r]; };
        return [H('core', 32, 32, C(32, 32, 4.6, k.sun)), ...[0, 1, 2, 3, 4, 5].map((i) => { const [[ax, ay], [bx, by]] = [v(i), v(i + 1)]; const d = poly(`32,32,1 ${n(ax)},${n(ay)},4 ${n(bx)},${n(by)},4`); return A(`w${'abcdef'[i]}`, 32, 32, P(d, k.grape), H(`hue@${n(i * 0.05)}`, 32, 32, P(d, [k.sun, k.coral, k.berry, k.grapeD, k.sky, k.mint][i]))); }), A('full', 32, 32, P(poly([0, 1, 2, 3, 4, 5].map((i) => v(i).map(n).join(',')).join(' '), 6), k.grape))];
      })()],
      bold: [1.5, { puff: '0|18 w.66 h.95 ~i|38 w1.16 h1.06 ~o|56 w.96|72|100', lit: '0|24|38 o1|56 o1|78|100', aura: '0 s.8|30 s.8 ~s|31 s.85 o1 ~o|48 s1 o1|62 s1 o1 ~i|78 s.85 o1|79 s.8|100 s.8', side: '0|18 x4|38 x-1|100' }, [
        H('aura', 32, 32, L(ell, '#CFDCFF', 19)), A('side', 32, 32, A('puff', 14, 58, L(ell, k.blue, 10), H('lit', 32, 32, L(ell, k.grape, 10))))]],
      italic: [1.5, { lean: '0|22 k17 ~i|42 k-13 ~o|58 k5|74 k-1.500|100', zip: '0 x8|28 x8|42 x-2 o1|58 x-6 o1|70 x-9|100 x-9', lit: '0|30|42 o1|60 o1|80|100' }, [
        H('zip', 20, 28, L('M4 18H15', k.sun, 4.4), L('M1 30H11', '#FF9CC6', 4.4), L('M4 42H9', k.mint, 4.4)), A('lean', 32, 57, L('M27 9H49M15 55H37M38 9L26 55', k.blue, 8.5), H('lit', 32, 32, L('M27 9H49M15 55H37M38 9L26 55', k.sky, 8.5)))]],
      underline: [1.5, { cup: '0|14 y2 h.94|34 y-8 h1.05 ~i|52 y3 h.86 w1.05|66 y-2.500|80|100', rule: '0|8 ~s|9 o0 d100 ~s|14 d100 ~i|40|52 y3|66 y-1|78|100', lit: '0|40|52 o1|70 o1|88|100', tada: pop(50, 60, 76) }, [
        H('tada', 32, 50, L('M4 47L0 43.500', k.sun, 4), L('M60 47L64 43.500', k.berry, 4)), A('rule', 32, 57, DL('M11 57.500H53', k.sky, 7.5), H('lit', 32, 57, L('M11 57.500H53', k.sun, 7.5))), A('cup', 32, 46, L('M15.500 9V27.500A16.500 16.500 0 0 0 48.500 27.500V9', k.blue, 8.5))]],
      eraser: [1.7, { rub: '0|10 y-5 x-10 ~i|22 x-14 y1|36 x8 y1|48 x-10 y1|62 x9 y1|76 y-3|88|100', mark: '0 d100|4 d100 ~s|5 d100 o1 ~o|18 d0 o1|24 o1 ~i|60 d-100 o1|62 d-100|100 d-100', crumba: '0 s.4|28 s.4|38 x-3 y-8 s1 o1 ~i|52 x-7 y2 o1|60 x-8|100 x-8', crumbb: '0 s.4|42 s.4|52 x4 y-9 s1 o1 ~i|66 x8 y2 o1|74 x9|100 x9' }, [
        H('mark', 32, 56, DL('M7 56Q12 50 17 56T27 56T37 56T47 56T57 56', k.slate, 5)), H('crumba', 12, 56, C(12, 56, 2.8, k.pinkD), C(7, 53, 2.2, k.pink)), H('crumbb', 50, 56, C(50, 56, 2.8, k.pinkD), C(55, 52, 2.2, k.pink)),
        A('rub', 30, 56, T('rotate(-40 32 33)', B(R(5, 20.5, 54, 26, 9.5, k.blue), flat(-2, 10, 25, 50, 0, k.pinkD), flat(21, 10, 4, 50, 0, '#DCE6FF')), L('M33 27.500H48', '#9DB6FF', 3.4)))]],
      'color-picker': [1.7, { tool: '0|14 x3 y-4|30 x-1 y2 ~o|44 y1|58 x3 y-6 r5 ~o|72 x1 y-1|86|100', fluid: '0|10 d100|30 d100 ~o|52 d20|66 d26|80|100', huea: '0|30|42 o1|66 o1|88|100', drip: '0 s.2|64 s.2|72 s1 o1 ~i|84 y8 o1|88 y9 w1.5 h.5|100 y9', spot: '0 s.3|12 s.8 o1|30 s1 o1|50 s.3 o1|56 s.1|100 s.1' }, [
        H('spot', 9, 57, C(9, 57, 6, k.berry)), H('drip', 10, 50, P('M10 47C12.500 50.500 14 52 14 54.200A4 4 0 0 1 6 54.200C6 52 7.500 50.500 10 47Z', k.berry)),
        A('tool', 10, 54, T('translate(8.5 55.5) rotate(45) scale(1.18)', P('M-4.800-38H4.800V-12Q4.800-8 2.500-4L1.500-1.500Q0 1-1.500-1.500L-2.500-4Q-4.800-8-4.800-12Z', '#BFE0FF'), clip(P('M-4.800-38H4.800V-12Q4.800-8 2.500-4L1.500-1.500Q0 1-1.500-1.500L-2.500-4Q-4.800-8-4.800-12Z', '#fff'), A('fluid', 0, 0, L('M0 1V-22', k.sky, 10, 'pathLength="100" stroke-dasharray="100 200" style="stroke-linecap:butt"'), H('huea', 0, 0, L('M0 1V-22', k.berry, 10, 'style="stroke-linecap:butt"')))), P('M-6.500-41V-49A6.500 7.500 0 0 1 6.500-49V-41Z', k.blueD), R(-10.5, -43, 21, 8.5, 4, k.blueD))) ]],
      'paint-bucket': [1.8, { pail: '0|10 r-7 ~o|28 r15 y-1 ~o|58 r13 y-1 ~i|76 r-4|88 r1|100', grip: '0|12 r10|30 r-16|44 r-10|60 r-14|78 r8|90 r-3|100', pour: '0 d100|22 d100 ~s|23 d100 o1 ~i|38 d0 o1|52 o1 ~i|66 d-100 o1|67 d-100|100 d-100', pool: '0 w.1 h.3|36 w.1 h.3 ~s|37 w.1 h.3 o1 ~o|62 w1 o1|84 w1.05 o1|94 w1|100', tada: '0 s.4|60 s.4|70 s1.1 o1|82 s.9 o1|92 s.4|100 s.4' }, [
        H('pool', 51, 58, P('M38 58Q38 54.500 44 55 46 51.500 51 52.500 57 51.500 58.500 55 64 54.500 64 58T58 61.500H44Q38 61.500 38 58Z', k.berry)), H('pour', 54, 40, DL('M51.500 28Q55 31 55 40V55', k.berry, 7)), H('tada', 52, 44, spark(42, 46, 0.6, k.sun), spark(63, 44, 0.7, k.sun)),
        A('pail', 27, 40, A('grip', 27, 14, L('M13.500 24C10 6 28-1 38.500 16', steel, 4.6)), P('M28.300 9.800Q31 7.200 33.800 9.900L52 28Q54.700 30.800 51.900 33.500L32.500 52.200Q27 57.300 21.700 52.200L7.600 38.300Q2.500 33 7.600 27.900Z', k.coral), P('M9 34H51.500L32.500 52.200Q27 57.300 21.700 52.200L7.600 38.300Q5.700 36.300 5.500 34Q7 33.800 9 34Z', k.coralD), L('M14 27L24.500 17.500', '#FFB9AE', 3.4))]],
      ruler: [1.7, { rule: '0|10 r-4 y2|30 r2|50|100', tickle: '0+1: 0|14 h.4|36 h1.5 ~o|60 h.94|100', lit: '0+1: 0|20|36 o1|60 o1|100', probe: '0 x-24 y-8|10 x-24 y-8|18 x-24 y0 o1 ~l|60 x24 o1 ~o|70 x24 y-3 o1|82 x24 y-8|100 x24 y-8', tada: '0 s.3|58 s.3|70 s1.2 o1|82 s1 o1|92 s.3|100 s.3' }, [
        T('rotate(-45 32 32)', A('rule', 32, 32, R(-3, 20.5, 70, 25, 7, k.sun), ...[5.5, 14.3, 23.1, 32, 40.9, 49.7, 58.5].map((x, i) => A(`tickle@${n(0.12 + i * 0.07)}`, x, 20.5, flat(x - 1.8, 20.5, 3.6, i % 2 ? 8 : 12, 1.6, '#C27C10'), H(`lit@${n(0.12 + i * 0.07)}`, x, 21, flat(x - 1.8, 20.5, 3.6, i % 2 ? 8 : 12, 1.6, k.berry))))), H('probe', 32, 12, P(poly('32,18 25,7 39,7', 2.4), k.berry)), H('tada', 60, 6, spark(60, 6, 0.9, k.sky)))]],
      "chevron-left": [
      1.2,
      {
        "lead": "0|18 x8 y0 ~i|42 x-10 y0 ~o|72 x1.5 y0|100",
        "trail": "0 x8 y0|24 x8 y0|38 x6 y0 o.9|54 x9 y0 o.7|72 x4 y0|100 x4 y0",
        "far": "0 x8 y0|28 x8 y0|42 x16 y0 o.8|58 x20 y0 o.5|72 x10 y0|100 x10 y0"
      },
      "<g class=\"gd-far\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M43 53L21 32L43 11\" fill=\"none\" stroke=\"#FFC1D9\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-trail\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M43 53L21 32L43 11\" fill=\"none\" stroke=\"#FF9CC6\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-lead\" style=\"transform-origin:32px 32px\"><path d=\"M43 53L21 32L43 11\" fill=\"none\" stroke=\"#9D7DFF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g>"
    ],
      "chevron-right": [
      1.2,
      {
        "lead": "0|18 x-8 y0 ~i|42 x10 y0 ~o|72 x-1.5 y0|100",
        "trail": "0 x-8 y0|24 x-8 y0|38 x-6 y0 o.9|54 x-9 y0 o.7|72 x-4 y0|100 x-4 y0",
        "far": "0 x-8 y0|28 x-8 y0|42 x-16 y0 o.8|58 x-20 y0 o.5|72 x-10 y0|100 x-10 y0"
      },
      "<g class=\"gd-far\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M21 11L43 32L21 53\" fill=\"none\" stroke=\"#FFC1D9\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-trail\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M21 11L43 32L21 53\" fill=\"none\" stroke=\"#FF9CC6\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-lead\" style=\"transform-origin:32px 32px\"><path d=\"M21 11L43 32L21 53\" fill=\"none\" stroke=\"#9D7DFF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g>"
    ],
      "arrow-up-right": [
      1.4,
      {
        "all": "0|14 x-4.95 y4.95 ~i|36 x3.54 y-3.54 ~o|56 x-0.71 y0.71|72|100",
        "arma": "0|14 r-40|32 r-40 ~o|48 r11|64 r-3|80|100",
        "armb": "0|14 r40|32 r40 ~o|48 r-11|64 r3|80|100",
        "echo": "0 x-2.83 y2.83|34 x-2.83 y2.83 ~s|35 x-2.12 y2.12 o1 ~o|56 x-7.78 y7.78 o1|68 x-7.78 y7.78 o1 ~i|84 x0 y0 o1|85|100",
        "echob": "0 x-2.83 y2.83|40 x-2.83 y2.83 ~s|41 x-4.24 y4.24 o1 ~o|60 x-14.14 y14.14 o1|72 x-14.14 y14.14 o1 ~i|88 x0 y0 o1|89|100"
      },
      "<g class=\"gd-echob\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M23.6 13.67L50.33 13.67L50.33 40.4\" fill=\"none\" stroke=\"#FFD9E8\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-echo\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M23.6 13.67L50.33 13.67L50.33 40.4\" fill=\"none\" stroke=\"#FF9CC6\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-all\" style=\"transform-origin:32px 32px\"><path d=\"M13.62 50.38L50.33 13.67\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"gd-arma\" style=\"transform-origin:50.33px 13.67px\"><path d=\"M50.33 13.67L23.6 13.67\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-armb\" style=\"transform-origin:50.33px 13.67px\"><path d=\"M50.33 13.67L50.33 40.4\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></g>"
    ],
      "circle-arrow-right": [
      1.4,
      {
        "ride": "0|12 x-5 y0 ~i|36 x46 y0 ~s|38 x-46 y0 ~o|64 x5 y0|80 x-1 y0|100",
        "glow": "0 s.1|32 s.1 ~s|33 s.1 o1 ~o|56 s1 o1|60 s1 o1|92 s1 x118 y0 o1|93 x118 y0|100 x118 y0",
        "body": "0|12 x-1.5 y0|36 x6 y0 ~o|60 x-1.5 y0|80|100",
        "at": "32 32"
      },
      "<circle cx=\"32\" cy=\"32\" r=\"28\" fill=\"#3AD0A2\" /><clipPath id=\"gd-~-1295\"><circle cx=\"32\" cy=\"32\" r=\"28\" fill=\"#3AD0A2\" /></clipPath><g clip-path=\"url(#gd-~-1295)\"><g class=\"gd-glow\" style=\"transform-origin:4px 32px\" opacity=\"0\"><circle cx=\"4\" cy=\"32\" r=\"58\" fill=\"#FFB52E\" /></g><g class=\"gd-ride\" style=\"transform-origin:32px 32px\"><path d=\"M18.5 32L45 32\" fill=\"none\" stroke=\"#EEF2FC\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M34.5 21L45.5 32L34.5 43\" fill=\"none\" stroke=\"#EEF2FC\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></g>"
    ],
      "align-center": [
      1.6,
      {
        "one": "0|12 w.94|30|40|60 w1.03|74|100",
        "two": "0|14 x-12 ~o|33 x-12 ~i|49 x3 ~o|63 x0|77|100",
        "three": "0|14 x6 ~o|40 x6 ~i|56 x-3 ~o|70 x0|84|100",
        "four": "0|14 x15 ~o|47 x15 ~i|63 x-3 ~o|77 x0|91|100",
        "guide": "0 h.2|12 h.2|28 h1 o1|72 h1 o1|86 h.2|100 h.2",
        "lit": "0+1.2: 0 s.1|30 s.1 ~s|31 s.1 o1 ~o|46 o1|66 o1 ~i|96 s.1 o1|97 s.1|100 s.1"
      },
      "<g class=\"gd-one\" style=\"transform-origin:32px 9px\"><rect x=\"5\" y=\"4.5\" width=\"54\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:32px 9px;animation-delay:0s\" opacity=\"0\"><rect x=\"5\" y=\"4.5\" width=\"54\" height=\"9\" rx=\"4.5\" fill=\"#F5477F\" /></g></g><g class=\"gd-two\" style=\"transform-origin:32px 24.3px\"><rect x=\"14.5\" y=\"19.8\" width=\"35\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:32px 24.3px;animation-delay:0.1s\" opacity=\"0\"><rect x=\"14.5\" y=\"19.8\" width=\"35\" height=\"9\" rx=\"4.5\" fill=\"#3AD0A2\" /></g></g><g class=\"gd-three\" style=\"transform-origin:32px 39.6px\"><rect x=\"9\" y=\"35.1\" width=\"46\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:32px 39.6px;animation-delay:0.2s\" opacity=\"0\"><rect x=\"9\" y=\"35.1\" width=\"46\" height=\"9\" rx=\"4.5\" fill=\"#F5A623\" /></g></g><g class=\"gd-four\" style=\"transform-origin:32px 54.9px\"><rect x=\"19\" y=\"50.4\" width=\"26\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:32px 54.9px;animation-delay:0.3s\" opacity=\"0\"><rect x=\"19\" y=\"50.4\" width=\"26\" height=\"9\" rx=\"4.5\" fill=\"#9D7DFF\" /></g></g><g class=\"gd-guide\" style=\"transform-origin:32px 32px\" opacity=\"0\"><rect x=\"30.2\" y=\"-1\" width=\"3.6\" height=\"66\" rx=\"1.8\" fill=\"#FFCB3D\" /></g>"
    ],
      "align-right": [
      1.6,
      {
        "one": "0|12 w.94|30|40|60 w1.03|74|100",
        "two": "0|14 x-19 ~o|33 x-19 ~i|49 x3 ~o|63 x-1.5|77|100",
        "three": "0|14 x-8 ~o|40 x-8 ~i|56 x3 ~o|70 x-1.5|84|100",
        "four": "0|14 x-28 ~o|47 x-28 ~i|63 x3 ~o|77 x-1.5|91|100",
        "guide": "0 h.2|12 h.2|28 h1 o1|72 h1 o1|86 h.2|100 h.2",
        "lit": "0+1.2: 0 s.1|30 s.1 ~s|31 s.1 o1 ~o|46 o1|66 o1 ~i|96 s.1 o1|97 s.1|100 s.1"
      },
      "<g class=\"gd-one\" style=\"transform-origin:59px 9px\"><rect x=\"5\" y=\"4.5\" width=\"54\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:32px 9px;animation-delay:0s\" opacity=\"0\"><rect x=\"5\" y=\"4.5\" width=\"54\" height=\"9\" rx=\"4.5\" fill=\"#F5477F\" /></g></g><g class=\"gd-two\" style=\"transform-origin:59px 24.3px\"><rect x=\"24\" y=\"19.8\" width=\"35\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:41.5px 24.3px;animation-delay:0.1s\" opacity=\"0\"><rect x=\"24\" y=\"19.8\" width=\"35\" height=\"9\" rx=\"4.5\" fill=\"#3AD0A2\" /></g></g><g class=\"gd-three\" style=\"transform-origin:59px 39.6px\"><rect x=\"13\" y=\"35.1\" width=\"46\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:36px 39.6px;animation-delay:0.2s\" opacity=\"0\"><rect x=\"13\" y=\"35.1\" width=\"46\" height=\"9\" rx=\"4.5\" fill=\"#F5A623\" /></g></g><g class=\"gd-four\" style=\"transform-origin:59px 54.9px\"><rect x=\"33\" y=\"50.4\" width=\"26\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:46px 54.9px;animation-delay:0.3s\" opacity=\"0\"><rect x=\"33\" y=\"50.4\" width=\"26\" height=\"9\" rx=\"4.5\" fill=\"#9D7DFF\" /></g></g><g class=\"gd-guide\" style=\"transform-origin:59px 32px\" opacity=\"0\"><rect x=\"62.8\" y=\"-1\" width=\"3.6\" height=\"66\" rx=\"1.8\" fill=\"#FFCB3D\" /></g>"
    ],
      timeline: [1.7, { spine: redraw2(6, 56), a: '0|6 s.6|10 s.6 ~o|22 s1.250|32|100', b: '0|6 s.6|24 s.6 ~o|36 s1.250|46|100', c: '0|6 s.6|38 s.6 ~o|50 s1.250|60|100', ta: '0|8 w.5|14 w.5 ~o|28 w1.060|38|100', tb: '0|8 w.5|28 w.5 ~o|42 w1.060|52|100', tc: '0|8 w.5|42 w.5 ~o|56 w1.060|66|100', hue: tint(56, 18) }, [
        L('M16 9V55', '#CFF3E6', 5), A('spine', 16, 32, DL('M16 9V55', '#8CE3C8', 5)), [[11, 'a', k.mintD, 29], [32, 'b', k.mint, 22], [53, 'c', k.mintD, 26]].map(([y, m, f, w]) => A(m, 16, y, C(16, y, 8, own(f)), C(16, y, 3, pale)) + A(`t${m}`, 30, y, R(30, y - 7.500, w, 15, 5, own(m === 'b' ? '#8CE3C8' : k.mint)))), A('c', 16, 53, H('hue', 16, 53, C(16, 53, 8, k.sun)))]],
      'progress-ring': [1.6, { arc: '0|6 ~s|7 d100|12 d100 ~i|36 d45 ~o|44 d42 ~i|64 d0 ~o|100', pc: '0|10 s.8|64 s1.150 ~o|76|100', hue: wipe(58, 76, 86) }, [
        ringOf(32, 32, 24.500, '#FFDDB5', 10), A('arc', 32, 32, DL('M32 7.500A24.500 24.500 0 1 1 8.700 24.430', k.orange, 10)), H('hue', 32, 32, DL('M32 7.500A24.500 24.500 0 1 1 8.700 24.430', k.berry, 10)), A('pc', 32, 32, C(25.800, 27, 3, 'none', `stroke="${k.orangeD}" stroke-width="3"`), C(38.200, 37, 3, 'none', `stroke="${k.orangeD}" stroke-width="3"`), L('M38 24.500L26 39.500', k.orangeD, 3.600))]],
      columns: (() => {
        const [a, b, c] = [box2('ca', 5, k.grape, '0 5 5 15 54|14 5 7 15 50 ~i|38 5 5 10.6 54 ~o|62 5 5 10.6 54 ~i|82 5 5 16 54|100 5 5 15 54'), box2('cb', 5, k.grape, '0 24.5 5 15 54|16 24.5 7 15 50 ~i|38 20 5 24 54 ~o|62 20 5 24 54 ~i|82 25.5 5 13 54|100 24.5 5 15 54'), box2('cc', 5, k.grape, '0 44 5 15 54|18 44 7 15 50 ~i|38 48.4 5 10.6 54 ~o|62 48.4 5 10.6 54 ~i|82 43 5 16 54|100 44 5 15 54')];
        return [1.6, { ...join(a, b, c), linea: '0 w.2|36 w.2|46 w1.1 o1|62 w1 o1|72 w.4|100 w.2', lineb: '0 w.2|42 w.2|52 w1.1 o1|64 w1 o1|74 w.4|100 w.2', linec: '0 w.2|48 w.2|58 w1.1 o1|66 w1 o1|76 w.4|100 w.2' }, [...art(a, b, c), H('linea', 23, 17, flat(24, 14, 16, 6, 3, k.sun)), H('lineb', 23, 28, flat(24, 25, 16, 6, 3, '#FF9CC6')), H('linec', 23, 39, flat(24, 36, 11, 6, 3, '#8BE8CC'))]];
      })(),
      rows: [1.6, { lift: '0|16 x7 s1.04 ~i|46 x7 y39 s1.04 ~o|62 y39 s.98|74 y39|100 y39', rise: '0|18 ~b|46 y-19.500|100 y-19.500', last: '0|26 ~b|54 y-19.500|100 y-19.500', lit: swell(3, 13, 66, 88) }, [
        A('rise', 32, 32, R(5, 24.5, 54, 15, 5.5, own(k.grape))), A('last', 32, 51.5, R(5, 44, 54, 15, 5.5, own(k.grape))), A('lift', 32, 12.5, R(5, 5, 54, 15, 5.5, own(k.grape)), H('lit', 32, 12.5, R(5, 5, 54, 15, 5.5, own(k.sunD))))]],
      kanban: [1.7, { card: '0|10 y-3 r-5|30 x19.500 y-6 r5 ~o|38 x19.500 y2|46 x19.500 y-3 r-5|66 x39 y6 r5 ~o|74 x39 y17|84 x39 y17 o0 ~s|86 x-6 o0|100', done: '0 s.1|58 s.1 ~s|59 s.1 o1 ~o|70 s1.15 o1|77 s1 o1|84 o1 ~s|85 s.1|100 s.1', wait: '0|24|38 y3|50|100' }, [
        ...[4, 23.5, 43].map((x) => R(x, 5, 17, 54, 6.5, '#FFE3A3')), R(7, 24, 11, 9.5, 3.6, k.sunD), A('wait', 32, 46, R(26.5, 41, 11, 13, 3.6, k.sunD)), A('card', 12.5, 14, R(7, 8, 11, 13, 3.6, own(k.orangeD)), H('done', 12.5, 14, R(7, 8, 11, 13, 3.6, own(k.mint)), L('M9.900 14.800L11.800 16.700L15.200 12.600', k.white, 2.2)))]],
      carousel: (() => {
        const [w1, w2, w3] = ['1 15 13 28', '16.5 6 31 42', '50 15 13 28'];
        const s = [box2('sb', 6, k.grape, `0 ${w2}|10 18.5 6 31 42 ~i|34 ${w1} ~o|52 ${w1} ~i|78 18 6 31 42|100 ${w2}`), box2('sc', 6, '#D3C6FF', `0 ${w3}|10 52 15 13 28 ~i|34 15.5 5 33 44 ~o|44 ${w2}|52 ${w2} ~i|78 ${w3}|100 ${w3}`)];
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
        const s = [box2('ta', 6, k.blue, '0 5 5 24.5 32|14 5 5 24.5 34 ~i|40 5 5 24.5 16 ~o|58 5 5 24.5 18|64 5 5 24.5 18 ~i|86 5 5 24.5 33|100 5 5 24.5 32'), box2('tb', 6, k.sky, '0 5 41.5 24.5 17.5|14 5 43.5 24.5 15.5 ~i|40 5 25.5 24.5 33.5 ~o|58 5 27.5 24.5 31.5|64 5 27.5 24.5 31.5 ~i|86 5 42.5 24.5 16.5|100 5 41.5 24.5 17.5'), box2('tc', 6, k.sky, '0 34.5 5 24.5 17.5|20 34.5 5 24.5 15.5 ~i|46 34.5 5 24.5 33.5 ~o|60 34.5 5 24.5 31.5|66 34.5 5 24.5 31.5 ~i|90 34.5 5 24.5 16.5|100 34.5 5 24.5 17.5'), box2('td', 6, k.blue, '0 34.5 27 24.5 32|20 34.5 25 24.5 34 ~i|46 34.5 43 24.5 16 ~o|60 34.5 41 24.5 18|66 34.5 41 24.5 18 ~i|90 34.5 26 24.5 33|100 34.5 27 24.5 32')];
        return [1.7, { ...join(...s), rod: '0 h.1|42 h.1|54 h1.12 o1|66 h1 o1|78 h.1|100 h.1', dial: '0 d100 r-20|48 d100 r-20 ~s|49 d100 r-20 o1 ~o|66 d0 o1|72 o1|82|100' }, [...art(...s), ...[[12, 9, k.sun], [17.3, 16, '#FF9CC6'], [22.6, 12, '#8BE8CC']].map(([x, h, f], i) => H(`rod@${n(i * 0.05)}`, x, 54, flat(x - 2, 54 - h, 4, h, 2, f))), H('dial', 47, 23, DL('M39 26A8 8 0 1 1 55 26', k.sun, 4.4))]];
      })(),
      "filter": [
      1.6,
      {
        "al": "0 x0|12 x0|26 x0 ~i|46 x3 ~o|62 x-1|78 x0|100 x0",
        "ar": "0 x0|12 x0|26 x0 ~i|46 x-3 ~o|62 x1|78 x0|100 x0",
        "am": "0 x0 w1|12 x0 w1|26 x0 w1 ~i|46 x3 w0.8537 ~o|62 x-1 w1.0488|78 x0 w1|100 x0 w1",
        "bl": "0 x0|19 x-9|33 x-9 ~i|54 x3 ~o|70 x-1|86 x0|100 x0",
        "br": "0 x0|19 x9|33 x9 ~i|54 x-3 ~o|70 x1|86 x0|100 x0",
        "bm": "0 x0 w1|19 x-9 w1.7826|33 x-9 w1.7826 ~i|54 x3 w0.7391 ~o|70 x-1 w1.087|86 x0 w1|100 x0 w1",
        "cl": "0 x0|26 x-18|40 x-18 ~i|62 x3 ~o|78 x-1|94 x0|100 x0",
        "cr": "0 x0|26 x18|40 x18 ~i|62 x-3 ~o|78 x1|94 x0|100 x0",
        "cm": "0 x0 w1|26 x-18 w8.2|40 x-18 w8.2 ~i|62 x3 w-0.2 ~o|78 x-1 w1.4|94 x0 w1|100 x0 w1",
        "dropa": "0 y0|58 y0 ~s|60 y0 o1 ~i|84 y12 o1|92 y14|100 y14",
        "dropb": "0 y0|66 y0 ~s|68 y0 o1 ~i|90 y12 o1|97 y14|100 y14"
      },
      "<g class=\"gd-dropa\" style=\"transform-origin:27px 54px\" opacity=\"0\"><circle cx=\"27\" cy=\"53\" r=\"3.6\" fill=\"#FFCB3D\" /></g><g class=\"gd-dropb\" style=\"transform-origin:37px 54px\" opacity=\"0\"><circle cx=\"37\" cy=\"53\" r=\"3.6\" fill=\"#F5477F\" /></g><g class=\"gd-am\" style=\"transform-origin:11.5px 14px\"><rect x=\"11.5\" y=\"8.5\" width=\"41\" height=\"11\" rx=\"0\" fill=\"#2F97EA\" /></g><g class=\"gd-al\" style=\"transform-origin:11.5px 14px\"><circle cx=\"11.5\" cy=\"14\" r=\"5.5\" fill=\"#2F97EA\" /></g><g class=\"gd-ar\" style=\"transform-origin:52.5px 14px\"><circle cx=\"52.5\" cy=\"14\" r=\"5.5\" fill=\"#2F97EA\" /></g><g class=\"gd-bm\" style=\"transform-origin:20.5px 32px\"><rect x=\"20.5\" y=\"26.5\" width=\"23\" height=\"11\" rx=\"0\" fill=\"#2F97EA\" /></g><g class=\"gd-bl\" style=\"transform-origin:20.5px 32px\"><circle cx=\"20.5\" cy=\"32\" r=\"5.5\" fill=\"#2F97EA\" /></g><g class=\"gd-br\" style=\"transform-origin:43.5px 32px\"><circle cx=\"43.5\" cy=\"32\" r=\"5.5\" fill=\"#2F97EA\" /></g><g class=\"gd-cm\" style=\"transform-origin:29.5px 50px\"><rect x=\"29.5\" y=\"44.5\" width=\"5\" height=\"11\" rx=\"0\" fill=\"#2F97EA\" /></g><g class=\"gd-cl\" style=\"transform-origin:29.5px 50px\"><circle cx=\"29.5\" cy=\"50\" r=\"5.5\" fill=\"#2F97EA\" /></g><g class=\"gd-cr\" style=\"transform-origin:34.5px 50px\"><circle cx=\"34.5\" cy=\"50\" r=\"5.5\" fill=\"#2F97EA\" /></g>"
    ],
      "menu": [
      1.6,
      {
        "top": "0|12 y-2|36 y17 r45 ~b|46 y17 r45 ~b|66 y17 r135|88 y-1.500 r180|100 r180",
        "mid": "0|12 w1.04|30 w.2 o0|72 w.2 o0|88 w1.04|100",
        "low": "0|12 y2|36 y-17 r-45 ~b|46 y-17 r-45 ~b|66 y-17 r45|88 y1.500|100",
        "loop": "0 d100|26 d100 ~s|27 d100 o1 ~o|48 d0 o1|62 d0 o1 ~i|80 d-100 o1|81 d-100|100 d-100"
      },
      "<g class=\"gd-loop\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M32 2.500A29.500 29.500 0 1 1 31.900 2.500\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g><g class=\"gd-mid\" style=\"transform-origin:32px 32px\"><rect x=\"6\" y=\"27\" width=\"52\" height=\"10\" rx=\"5\" fill=\"#5280FF\" /></g><g class=\"gd-top\" style=\"transform-origin:32px 15px\"><rect x=\"6\" y=\"10\" width=\"52\" height=\"10\" rx=\"5\" fill=\"#5280FF\" /></g><g class=\"gd-low\" style=\"transform-origin:32px 49px\"><rect x=\"6\" y=\"44\" width=\"52\" height=\"10\" rx=\"5\" fill=\"#5280FF\" /></g>"
    ],
      "share": [
      1.6,
      {
        "hub": "0|12 s.8|26 s1.2 ~o|42|100",
        "runup": "0|18 ~s|19 o1|46 x32 y-17 o1 ~s|47|100",
        "rundown": "0|24 ~s|25 o1|54 x32 y17 o1 ~s|55|100",
        "up": "0|42 s.92|52 s1.32 ~o|72 s.96|86|100",
        "down": "0|50 s.92|60 s1.32 ~o|80 s.96|92|100",
        "gota": "0 s.1|42 s.1 ~s|43 s.1 o1 ~o|50 o1|66 o1 ~i|84 s.1 o1|85 s.1|100 s.1",
        "gotb": "0 s.1|50 s.1 ~s|51 s.1 o1 ~o|58 o1|74 o1 ~i|92 s.1 o1|93 s.1|100 s.1"
      },
      "<path d=\"M15 32L49 14M15 32L49 50\" fill=\"none\" stroke=\"#D5C9FF\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"gd-runup\" style=\"transform-origin:15px 32px\" opacity=\"0\"><circle cx=\"15\" cy=\"32\" r=\"4.6\" fill=\"#FFCB3D\" /></g><g class=\"gd-rundown\" style=\"transform-origin:15px 32px\" opacity=\"0\"><circle cx=\"15\" cy=\"32\" r=\"4.6\" fill=\"#FFCB3D\" /></g><g class=\"gd-hub\" style=\"transform-origin:15px 32px\"><circle cx=\"15\" cy=\"32\" r=\"10.5\" fill=\"#7A55E8\" /></g><g class=\"gd-up\" style=\"transform-origin:49px 14px\"><circle cx=\"49\" cy=\"14\" r=\"9.5\" fill=\"#9D7DFF\" /><g class=\"gd-gota\" style=\"transform-origin:49px 14px\" opacity=\"0\"><circle cx=\"49\" cy=\"14\" r=\"9.5\" fill=\"#3AD0A2\" /></g></g><g class=\"gd-down\" style=\"transform-origin:49px 50px\"><circle cx=\"49\" cy=\"50\" r=\"9.5\" fill=\"#9D7DFF\" /><g class=\"gd-gotb\" style=\"transform-origin:49px 50px\" opacity=\"0\"><circle cx=\"49\" cy=\"50\" r=\"9.5\" fill=\"#F5477F\" /></g></g>"
    ],
      "sliders": [
      1.6,
      {
        "one": "0|14 x3|38 x-26 ~b|62 x-26|88 x1.500|100",
        "two": "0|18 x-3|44 x26 ~b|66 x26|92 x-1.500|100",
        "three": "0|22 x3|50 x-16 ~b|70 x-16|96|100",
        "hota": "0 s.1|34 s.1 ~s|35 s.1 o1 ~o|44 o1|60 o1 ~i|76 s.1 o1|77 s.1|100 s.1",
        "hotb": "0 s.1|40 s.1 ~s|41 s.1 o1 ~o|50 o1|64 o1 ~i|82 s.1 o1|83 s.1|100 s.1",
        "hotc": "0 s.1|46 s.1 ~s|47 s.1 o1 ~o|56 o1|70 o1 ~i|88 s.1 o1|89 s.1|100 s.1"
      },
      "<rect x=\"4\" y=\"9.75\" width=\"56\" height=\"6.5\" rx=\"3.25\" fill=\"#FFC1D3\" /><rect x=\"4\" y=\"28.75\" width=\"56\" height=\"6.5\" rx=\"3.25\" fill=\"#FFC1D3\" /><rect x=\"4\" y=\"47.75\" width=\"56\" height=\"6.5\" rx=\"3.25\" fill=\"#FFC1D3\" /><g class=\"gd-one\" style=\"transform-origin:46px 13px\"><circle cx=\"46\" cy=\"13\" r=\"8.2\" fill=\"#F5477F\" /><g class=\"gd-hota\" style=\"transform-origin:46px 13px\" opacity=\"0\"><circle cx=\"46\" cy=\"13\" r=\"8.2\" fill=\"#FFCB3D\" /></g><circle cx=\"46\" cy=\"13\" r=\"3.2\" fill=\"#FFE3EC\" /></g><g class=\"gd-two\" style=\"transform-origin:18px 32px\"><circle cx=\"18\" cy=\"32\" r=\"8.2\" fill=\"#F5477F\" /><g class=\"gd-hotb\" style=\"transform-origin:18px 32px\" opacity=\"0\"><circle cx=\"18\" cy=\"32\" r=\"8.2\" fill=\"#3AD0A2\" /></g><circle cx=\"18\" cy=\"32\" r=\"3.2\" fill=\"#FFE3EC\" /></g><g class=\"gd-three\" style=\"transform-origin:40px 51px\"><circle cx=\"40\" cy=\"51\" r=\"8.2\" fill=\"#F5477F\" /><g class=\"gd-hotc\" style=\"transform-origin:40px 51px\" opacity=\"0\"><circle cx=\"40\" cy=\"51\" r=\"8.2\" fill=\"#5ABEFF\" /></g><circle cx=\"40\" cy=\"51\" r=\"3.2\" fill=\"#FFE3EC\" /></g>"
    ],
      "arrow-left": [
      1.4,
      {
        "lead": "0|16 x11 y0 ~i|36 x-4 y0 ~o|52 x-4 y0|72 x1 y0|100",
        "tail": "0|16 x3 y0 w.833 ~i|36 x2 y0 w1.125 ~o|52 x-4 y0|72 x1 y0|100",
        "wind": "0 x-6 y0|30 x-6 y0 ~s|31 x-6 y0 o1|56 x7 y0 o1|68 x12 y0|100 x12 y0",
        "fuel": "0 d100|30 d100 ~s|31 d100 o1 ~o|46 d0 o1|58 d0 o1 ~i|78 d-100 o1|79 d-100|100 d-100"
      },
      "<g class=\"gd-wind\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M46 46L56 46\" fill=\"none\" stroke=\"#5ABEFF\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M42 18L52 18\" fill=\"none\" stroke=\"#5ABEFF\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-tail\" style=\"transform-origin:56px 32px\"><path d=\"M56 32L8 32\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-lead\" style=\"transform-origin:32px 32px\"><path d=\"M25.5 49.5L8 32L25.5 14.5\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"gd-fuel\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M48 32L8 32\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M8 32L25.5 49.5\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M8 32L25.5 14.5\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g></g>"
    ],
      "arrow-right": [
      1.4,
      {
        "lead": "0|16 x-11 y0 ~i|36 x4 y0 ~o|52 x4 y0|72 x-1 y0|100",
        "tail": "0|16 x-3 y0 w.833 ~i|36 x-2 y0 w1.125 ~o|52 x4 y0|72 x-1 y0|100",
        "wind": "0 x6 y0|30 x6 y0 ~s|31 x6 y0 o1|56 x-7 y0 o1|68 x-12 y0|100 x-12 y0",
        "fuel": "0 d100|30 d100 ~s|31 d100 o1 ~o|46 d0 o1|58 d0 o1 ~i|78 d-100 o1|79 d-100|100 d-100"
      },
      "<g class=\"gd-wind\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M18 18L8 18\" fill=\"none\" stroke=\"#5ABEFF\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><path d=\"M22 46L12 46\" fill=\"none\" stroke=\"#5ABEFF\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-tail\" style=\"transform-origin:8px 32px\"><path d=\"M8 32L56 32\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-lead\" style=\"transform-origin:32px 32px\"><path d=\"M38.5 14.5L56 32L38.5 49.5\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"gd-fuel\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M16 32L56 32\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M56 32L38.5 14.5\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M56 32L38.5 49.5\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g></g>"
    ],
      "expand": [
      1.4,
      {
        "ne": "0|18 x-9 y9 ~i|40 x5 y-5 ~o|60 x-1 y1|78|100",
        "sw": "0|22 x9 y-9 ~i|44 x-5 y5 ~o|64 x1 y-1|82|100",
        "fuel": "0 d100|34 d100 ~s|35 d100 o1 ~o|48 d0 o1|60 d0 o1 ~i|80 d-100 o1|81 d-100|100 d-100",
        "core": "0 s.3|14 s1 o1|24 s1.1 o1|44 s2.2|100 s2.2"
      },
      "<g class=\"gd-core\" style=\"transform-origin:32px 32px\" opacity=\"0\"><circle cx=\"32\" cy=\"32\" r=\"5.5\" fill=\"#FFCB3D\" /></g><g class=\"gd-sw\" style=\"transform-origin:18px 46px\"><path d=\"M27 37L9 55M9 39V55H25\" fill=\"none\" stroke=\"#3AD0A2\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"gd-fuel\" style=\"transform-origin:18px 46px\" opacity=\"0\"><path d=\"M27 37L9 55\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M9 55V39\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M9 55H25\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g></g><g class=\"gd-ne\" style=\"transform-origin:46px 18px\"><path d=\"M37 27L55 9M39 9H55V25\" fill=\"none\" stroke=\"#3AD0A2\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><g class=\"gd-fuel\" style=\"transform-origin:46px 18px\" opacity=\"0\"><path d=\"M37 27L55 9\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M55 9V25\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/><path d=\"M55 9H39\" fill=\"none\" stroke=\"#FFCB3D\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g></g>"
    ],
      "undo": [
      1.5,
      {
        "lead": "0|18 x-9 ~i|40 x5 ~o|58 x-1.500|78|100",
        "neck": "0|18 w.705 ~i|40 w1.164 ~o|58 w.951|78|100",
        "tail": "0|18 d0|40 d-46 ~o|64 d0|100",
        "ghost": "0 x-16|30 x-16|42 x-10 o1|58 x-20 o.8|72 x-24|100 x-24"
      },
      "<g transform=\"matrix(-1 0 0 1 64 0)\"><g class=\"gd-ghost\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M30 10H40\" fill=\"none\" stroke=\"#FFD08A\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-tail\" style=\"transform-origin:32px 32px\"><path d=\"M42 54H24.500a16 16 0 0 1 0-32\" fill=\"none\" stroke=\"#FF9A3C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g><g class=\"gd-neck\" style=\"transform-origin:24.5px 22px\"><path d=\"M24.500 22H55\" fill=\"none\" stroke=\"#FF9A3C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-lead\" style=\"transform-origin:32px 22px\"><path d=\"M41.500 8.500L55 22L41.500 35.500\" fill=\"none\" stroke=\"#FF9A3C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g></g>"
    ],
      "redo": [
      1.5,
      {
        "lead": "0|18 x-9 ~i|40 x5 ~o|58 x-1.500|78|100",
        "neck": "0|18 w.705 ~i|40 w1.164 ~o|58 w.951|78|100",
        "tail": "0|18 d0|40 d-46 ~o|64 d0|100",
        "ghost": "0 x-16|30 x-16|42 x-10 o1|58 x-20 o.8|72 x-24|100 x-24"
      },
      "<g class=\"gd-ghost\" style=\"transform-origin:32px 32px\" opacity=\"0\"><path d=\"M30 10H40\" fill=\"none\" stroke=\"#FFD08A\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-tail\" style=\"transform-origin:32px 32px\"><path d=\"M42 54H24.500a16 16 0 0 1 0-32\" fill=\"none\" stroke=\"#FF9A3C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" pathLength=\"100\" stroke-dasharray=\"100 200\"/></g><g class=\"gd-neck\" style=\"transform-origin:24.5px 22px\"><path d=\"M24.500 22H55\" fill=\"none\" stroke=\"#FF9A3C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g><g class=\"gd-lead\" style=\"transform-origin:32px 22px\"><path d=\"M41.500 8.500L55 22L41.500 35.500\" fill=\"none\" stroke=\"#FF9A3C\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /></g>"
    ],
      "locate": [
      1.6,
      {
        "cross": "0|12 r-16 s1.1 ~i|44 r96 s.86 ~o|60 r86 s1.04|74 r90|100 r90",
        "dot": "0|30 s.6|48 s1.5 ~o|64 s.92|78|100",
        "hot": "0 s.1|40 s.1 ~s|41 s.1 o1 ~o|50 o1|70 o1 ~i|86 s.1 o1|87 s.1|100 s.1",
        "wave": "0 s.5|42 s.5 ~s|43 s.6 o1 ~o|76 s1.45 o.5|86 s1.5|100 s1.5"
      },
      "<g class=\"gd-wave\" style=\"transform-origin:32px 32px\" opacity=\"0\"><circle cx=\"32\" cy=\"32\" r=\"20\" fill=\"none\" stroke=\"#FFD36B\" stroke-width=\"4\"/></g><g class=\"gd-cross\" style=\"transform-origin:32px 32px\"><path d=\"M32 5V14.500M32 49.500V59M5 32H14.500M49.500 32H59\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" /><circle cx=\"32\" cy=\"32\" r=\"16\" fill=\"none\" stroke=\"#5280FF\" stroke-width=\"7.500\"/></g><g class=\"gd-dot\" style=\"transform-origin:32px 32px\"><circle cx=\"32\" cy=\"32\" r=\"6\" fill=\"#5ABEFF\" /><g class=\"gd-hot\" style=\"transform-origin:32px 32px\" opacity=\"0\"><circle cx=\"32\" cy=\"32\" r=\"6\" fill=\"#FF6B5E\" /></g></g>"
    ],
      "like": [
      1.6,
      {
        "coin": "0|12 y3 h.94|28 y-4 ~o|42 y1|54|100",
        "th": "0|12 r-18 s.9|30 r14 s1.140 ~o|46 r-5|60|100",
        "hue": "0 s.05|28 s.05 ~s|29 s.05 o1 ~o|36 o1|62 o1 ~i|68 s.05 o1 ~s|69 s.05|100 s.05",
        "ra": "0 s.8|28 s.8|34 o1 s.95 ~o|48 o1 s1.150|56 s1.220|100 s.8"
      },
      "<g class=\"gd-ra\" style=\"transform-origin:32px 32px\" opacity=\"0\"><circle cx=\"32\" cy=\"32\" r=\"28\" fill=\"none\" stroke=\"#8FAEFF\" stroke-width=\"3.400\"/></g><g class=\"gd-coin\" style=\"transform-origin:32px 32px\"><circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#5280FF\" /><g class=\"gd-hue\" style=\"transform-origin:32px 32px\" opacity=\"0\"><circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"#F5477F\" /></g><g class=\"gd-th\" style=\"transform-origin:32px 34px\"><g transform=\"translate(32 32.5) scale(1.25)\"><path d=\"M-4 11V-1.500C-1-4 .5-7 1-10.500C1.500-13 6.500-12 6.500-8C6.500-6 6-4.500 5.300-3H10.500C13-3 14 -1 13.400 1.200L11.400 8.500C10.900 10.200 9.700 11 8 11Z\" fill=\"#F2F6FF\" stroke=\"#F2F6FF\" stroke-width=\"1.600\" stroke-linejoin=\"round\"/><rect x=\"-13\" y=\"-3\" width=\"7\" height=\"15\" rx=\"2.6\" fill=\"#BFD0FF\" /></g></g></g>"
    ],
      "sidebar": [
      1.6,
      {
        "sheet": "0|14 x1.5 ~i|34 x-22 ~o|46 x-22 ~b|68|100",
        "item": "0+1.35: 0|34 x-10 o0|56 x-10 o0 ~o|74 x1.5|88|100",
        "lit": "0+1.35: 0 s.1|58 s.1 ~s|59 s.1 o1 ~o|72 o1|84 o1 ~i|98 s.1 o1|99 s.1|100 s.1",
        "page": "0|14|34 x-9 w1.14|46 x-9 w1.14|68|100"
      },
      "<path d=\"M20.5 8H43.5C53.95 8 60 14.05 60 24.5V39.5C60 49.95 53.95 56 43.5 56H20.5C10.05 56 4 49.95 4 39.5V24.5C4 14.05 10.05 8 20.5 8Z\" fill=\"#5280FF\" /><clipPath id=\"gd-~-1054\"><path d=\"M20.5 8H43.5C53.95 8 60 14.05 60 24.5V39.5C60 49.95 53.95 56 43.5 56H20.5C10.05 56 4 49.95 4 39.5V24.5C4 14.05 10.05 8 20.5 8Z\" fill=\"#5280FF\" /></clipPath><g clip-path=\"url(#gd-~-1054)\"><g class=\"gd-page\" style=\"transform-origin:40px 32px\"><rect x=\"31\" y=\"19\" width=\"22\" height=\"5.6\" rx=\"2.8\" fill=\"#A9BFFF\" /><rect x=\"31\" y=\"29.2\" width=\"22\" height=\"5.6\" rx=\"2.8\" fill=\"#A9BFFF\" /><rect x=\"31\" y=\"39.4\" width=\"13\" height=\"5.6\" rx=\"2.8\" fill=\"#A9BFFF\" /></g><g class=\"gd-sheet\" style=\"transform-origin:4px 32px\"><rect x=\"-10\" y=\"0\" width=\"34\" height=\"64\" rx=\"0\" fill=\"#355EDD\" /><g class=\"gd-item\" style=\"transform-origin:9.5px 21px;animation-delay:0s\"><rect x=\"9.5\" y=\"18.4\" width=\"9\" height=\"5.2\" rx=\"2.6\" fill=\"#DCE6FF\" /><g class=\"gd-lit\" style=\"transform-origin:14px 21px;animation-delay:0s\" opacity=\"0\"><rect x=\"9.5\" y=\"18.4\" width=\"9\" height=\"5.2\" rx=\"2.6\" fill=\"#FFCB3D\" /></g></g>,<g class=\"gd-item\" style=\"transform-origin:9.5px 32px;animation-delay:0.07s\"><rect x=\"9.5\" y=\"29.4\" width=\"9\" height=\"5.2\" rx=\"2.6\" fill=\"#DCE6FF\" /><g class=\"gd-lit\" style=\"transform-origin:14px 32px;animation-delay:0.07s\" opacity=\"0\"><rect x=\"9.5\" y=\"29.4\" width=\"9\" height=\"5.2\" rx=\"2.6\" fill=\"#FF9CC6\" /></g></g>,<g class=\"gd-item\" style=\"transform-origin:9.5px 43px;animation-delay:0.14s\"><rect x=\"9.5\" y=\"40.4\" width=\"9\" height=\"5.2\" rx=\"2.6\" fill=\"#DCE6FF\" /><g class=\"gd-lit\" style=\"transform-origin:14px 43px;animation-delay:0.14s\" opacity=\"0\"><rect x=\"9.5\" y=\"40.4\" width=\"9\" height=\"5.2\" rx=\"2.6\" fill=\"#8BE8CC\" /></g></g></g></g>"
    ],
      "align-left": [
      1.6,
      {
        "one": "0|12 w.94|30|40|60 w1.03|74|100",
        "two": "0|14 x19 ~o|33 x19 ~i|49 x-3 ~o|63 x1.5|77|100",
        "three": "0|14 x8 ~o|40 x8 ~i|56 x-3 ~o|70 x1.5|84|100",
        "four": "0|14 x28 ~o|47 x28 ~i|63 x-3 ~o|77 x1.5|91|100",
        "guide": "0 h.2|12 h.2|28 h1 o1|72 h1 o1|86 h.2|100 h.2",
        "lit": "0+1.2: 0 s.1|30 s.1 ~s|31 s.1 o1 ~o|46 o1|66 o1 ~i|96 s.1 o1|97 s.1|100 s.1"
      },
      "<g class=\"gd-one\" style=\"transform-origin:5px 9px\"><rect x=\"5\" y=\"4.5\" width=\"54\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:32px 9px;animation-delay:0s\" opacity=\"0\"><rect x=\"5\" y=\"4.5\" width=\"54\" height=\"9\" rx=\"4.5\" fill=\"#F5477F\" /></g></g><g class=\"gd-two\" style=\"transform-origin:5px 24.3px\"><rect x=\"5\" y=\"19.8\" width=\"35\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:22.5px 24.3px;animation-delay:0.1s\" opacity=\"0\"><rect x=\"5\" y=\"19.8\" width=\"35\" height=\"9\" rx=\"4.5\" fill=\"#3AD0A2\" /></g></g><g class=\"gd-three\" style=\"transform-origin:5px 39.6px\"><rect x=\"5\" y=\"35.1\" width=\"46\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:28px 39.6px;animation-delay:0.2s\" opacity=\"0\"><rect x=\"5\" y=\"35.1\" width=\"46\" height=\"9\" rx=\"4.5\" fill=\"#F5A623\" /></g></g><g class=\"gd-four\" style=\"transform-origin:5px 54.9px\"><rect x=\"5\" y=\"50.4\" width=\"26\" height=\"9\" rx=\"4.5\" fill=\"#5ABEFF\" /><g class=\"gd-lit\" style=\"transform-origin:18px 54.9px;animation-delay:0.3s\" opacity=\"0\"><rect x=\"5\" y=\"50.4\" width=\"26\" height=\"9\" rx=\"4.5\" fill=\"#9D7DFF\" /></g></g><g class=\"gd-guide\" style=\"transform-origin:5px 32px\" opacity=\"0\"><rect x=\"-2.4\" y=\"-1\" width=\"3.6\" height=\"66\" rx=\"1.8\" fill=\"#FFCB3D\" /></g>"
    ],
      crosshair: [1.5, { aim: '0|14 x-7 y4|28 x6 y5|42 x4 y-6 ~i|54 ~o|100', tight: '0|42 x-2|56 x5 ~o|72 x3|88|100', dot: '0|44 s.7|58 s1.700 ~o|74 s.95|100', turn: '0|42|58 r90 ~o|99 r90 ~s|100' }, [
        A('aim', 32, 32, A('turn', 32, 32, C(32, 32, 20, 'none', `stroke="${k.coral}" stroke-width="6"`), quarter(() => A('tight', 8, 32, L('M4.500 32H20', k.berryD, 6)))), A('dot', 32, 32, C(32, 32, 3.800, k.berryD)))]],
      swap: [1.5, { over: '0|14 x-6 ~i|34 x14 o1|42 x24 o0 ~s|44 x-24 o0 ~o|66 x4|82 x-1|100', under: '0|18 x6 ~i|38 x-14 o1|46 x-24 o0 ~s|48 x24 o0 ~o|70 x-4|86 x1|100', spin: '0 s.3|34 s.3|46 s1.2 o1|58 s1 o1|72 s.3|100 s.3' }, [
        H('spin', 32, 32, C(20, 32, 3.8, k.sun), C(32, 32, 3.8, k.berry), C(44, 32, 3.8, k.mint)), A('over', 32, 19, L('M7 19H57M45 7L57 19L45 31', k.blue, 8)), A('under', 32, 45, L('M57 45H7M19 33L7 45L19 57', k.sky, 8))]],
      sitemap: [1.6, { root: '0|12 y-1|28 s1.14 ~o|38 h.86 w1.08|56 h1.05|74|100', wires: '0|12 ~i|28 d100 ~s|29 d100 o0 ~s|36 d100 ~o|58|100', kid: '0+1.4: 0|14 s.25|15 s.25 o0|50 s.25 o0 ~s|51 s.25 ~o|66 s1.2|80 s.96|100', lit: '0+1.4: 0|50|58 o1|74 o1|90|100' }, [
        A('wires', 32, 32, ...['M32 20V48', 'M32 20V34H19Q12 34 12 40V48', 'M32 20V34H45Q52 34 52 40V48'].map((d) => DL(d, k.fogD, 5))), ...[12, 32, 52].map((x, i) => A(`kid@${i * 0.09}`, x, 52, R(x - 8, 43.5, 16, 16, 5, k.sky), H(`lit@${i * 0.09}`, x, 52, R(x - 8, 43.5, 16, 16, 5, [k.mint, k.sun, k.berry][i])))),
        A('root', 32, 24, R(20, 4, 24, 21, 7, k.blue))]],
      maximize: [1.4, { ...Object.fromEntries(four.map(([sx, sy], i) => [`c${'abcd'[i]}`, `0|18 x${sx * 9} y${sy * 9} ~i|38 x${-sx * 4} y${-sy * 4} ~o|58 x${sx * 1.2} y${sy * 1.2}|76|100`])), play: swell(42, 56, 70, 86), pane: '0 s.3|12 s.45 o1|20 s.45 o1 ~i|38 s1.12 o1 ~o|56 s1 o.8|74 s1|100 s1' }, [
        H('pane', 32, 32, R(17, 17, 30, 30, 7, '#FFDD7A')), H('play', 32, 32, P(poly('27,23.500 41,32 27,40.500', 2.5), k.orangeD)), ...four.map(([sx, sy], i) => A(`c${'abcd'[i]}`, 32, 32, angle(32 - sx * 23, 32 - sy * 23, sx, sy, 15, 8, k.blue, 8)))]],
      minimize: [1.4, { ...Object.fromEntries(four.map(([sx, sy], i) => [`c${'abcd'[i]}`, `0|18 x${-sx * 5} y${-sy * 5} ~i|38 x${sx * 4.5} y${sy * 4.5} ~o|58 x${-sx * 1.5} y${-sy * 1.5}|76|100`])), pane: '0 s.6|6 s.6|18 s1.04 o1 ~i|38 s.16 o1|39 s.16|100 s.16', core: '0 s.3|36 s.3 ~s|37 s.8 o1 ~o|52 s1.5 o1|66 s1.2 o1 ~i|82 s.2 o1|83 s.2|100 s.2' }, [
        H('pane', 32, 32, R(6, 6, 52, 52, 12, '#FFDD7A')), H('core', 32, 32, C(32, 32, 4.4, k.sun)), ...four.map(([sx, sy], i) => A(`c${'abcd'[i]}`, 32, 32, angle(32 - sx * 9, 32 - sy * 9, -sx, -sy, 16, 7, k.blue, 8)))]],
      unlink: [1.5, { near: '0|18 x9 y-9|26 x7.500 y-7.500|32 x9.500 y-9.500 ~i|46 x-3 y3 ~o|64 x1 y-1|82|100', far: '0|18 x-9 y9|26 x-7.500 y7.500|32 x-9.500 y9.500 ~i|46 x3 y-3 ~o|64 x-1 y1|82|100', snapa: '0|20 s.3 o0|38 s.3 o0 ~o|54 s1.25|74 s.97|100', snapb: '0|24 s.3 o0|42 s.3 o0 ~o|58 s1.25|78 s.97|100', flash: '0 s.3|38 s.3|46 s1.3 o1|62 s.3|100 s.3' }, [
        H('flash', 32, 32, spark(32, 32, 1.5, k.sun)), A('near', 18, 46, L('M20.500 31.500L10.800 41.200A8.500 8.500 0 0 0 22.800 53.200L32.500 43.500', k.blueD, 8)), A('far', 46, 18, L('M43.500 32.500L53.200 22.800A8.500 8.500 0 0 0 41.200 10.800L31.500 20.500', k.sky, 8)),
        A('snapa', 21, 21, L('M17.500 17.500L11 11M23.500 14L21.500 6.500M14 23.500L6.500 21.500', k.coral, 4.5)), A('snapb', 43, 43, L('M46.500 46.500L53 53M40.500 50L42.500 57.500M50 40.500L57.500 42.500', k.coral, 4.5))]],
      more: [1.3, { hop: '0|14 h.82 w1.12 ~o|40 x21 y-19 h1.08 ~i|66 x42 h.8 w1.14|80 x42 h1.06|100 x42', slide: '0|26|62 x-23|78 x-21|100 x-21' }, A('hop', 11, 39, dot(11, 32)) + A('slide', 32, 39, dot(32, 32)) + A('slide@.06', 53, 39, dot(53, 32))],
      move: [1.5, { up: '0|10 y3|24 y-5 ~o|40|100', right: '0|22|32 x-3|46 x5 ~o|62|100', down: '0|44|54 y-3|68 y5 ~o|84|100', left: '0|62|72 x3|86 x-5 ~o|100', hub: '0|10 s.8|24 s1.15|44 s.9|68 s1.15|86 s1.08|100' }, A('up', 32, 32, arm(0)) + A('right', 32, 32, arm(90)) + A('down', 32, 32, arm(180)) + A('left', 32, 32, arm(270)) + A('hub', 32, 32, C(32, 32, 5, k.berryD))],
      upload: [1.6, { arrow: '0|12 y5 h.94 ~i|30 y-14 o0 ~s|31 o0 y44 ~s|40 o0 y44 ~s|41 y44 ~o|66 y-3|80 y1|100', tray: '0|12 h.86 w1.04|26 h1.1|42 h1|52 h.94|66 h1.04|80|100' }, [
        clip(flat(-4, -12, 72, 61, 0, '#fff'), A('arrow', 32, 24, L('M32 38V8.500M20 20.500L32 8.500L44 20.500', k.mint, 8.5))), A('tray', 32, 59, L('M8.500 43V47Q8.500 55 16.500 55H47.500Q55.500 55 55.500 47V43', k.mintD, 8.5))]],
      sort: [1.5, { dart: '0|14 y-6 ~i|32 y4 ~o|48 y-1|62|100', one: grow(12), two: grow(22), three: grow(32) }, [
        A('dart', 17, 32, L('M17 10V53M5.500 41.500L17 53L28.500 41.500', k.grapeD, 8)), A('one', 35, 15, R(35, 10, 25, 10, 5, own(k.grape))), A('two', 35, 32, R(35, 27, 18, 10, 5, own(k.grape))), A('three', 35, 49, R(35, 44, 12, 10, 5, own(k.grape)))]],
      percent: [1.5, { bar: redraw3(8, 40), a: '0|8|18 s.5 ~o|40 s.5 ~o|56 s1.2|70 s.96|82|100', b: '0|8|18 s.5 ~o|28 s.5 ~o|44 s1.2|58 s.96|72|100' }, [
        A('bar', 32, 32, DL('M14 54L50 10', k.orange, 7.500)), A('a', 17, 17, C(17, 17, 8.200, 'none', `stroke="${own(k.orangeD)}" stroke-width="7"`)), A('b', 47, 47, C(47, 47, 8.200, 'none', `stroke="${own(k.orangeD)}" stroke-width="7"`))]],
      shapes: [1.7, { tri: '0|10 y2 h.9|24 y-9 h1.05 ~o|38 y1 h.9|48|100', ball: '0|20|30 h.88 w1.05|44 y-10 h1.05 ~o|58 h.88 w1.05|68|100', cube: '0|40|50 h.88 w1.04|64 y-9 r12 ~o|78 h.9|88|100' }, [
        A('tri', 32, 29, P(poly('32,3.500 47,28.500 17,28.500', 5), k.sun)), A('ball', 17, 60, C(17, 46.500, 13, k.berry)), A('cube', 47, 60, R(34, 34, 25.500, 25.500, 7, k.blue))]],
      text: [1.6, { top: redraw3(8, 30), stem: redraw3(20, 48), foot: redraw3(40, 60), caret: '0|7 ~s|8 x-26 y0 ~l|18 x-26 ~o|50 x0|58 ~s|59 o0 ~s|68 o0 ~s|69 o1|80 ~s|81 o0 ~s|90 o0 ~s|91 o1|100' }, [
        A('top', 27, 13, DL('M10 21V13H44V21', k.grape, 7.500)), A('stem', 27, 32, DL('M27 14V52', k.grape, 7.500)), A('foot', 27, 52, DL('M20 52H34', k.grape, 7.500)), A('caret', 56, 32, L('M56 11V53', k.berry, 4.500))]],
    },
  };
};
