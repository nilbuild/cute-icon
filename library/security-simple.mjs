export default ({ A, B, C, DL, H, L, P, R, T, clip, flat, hrt, k, n, poly, ring, star }) => {
  const pop = '0|14 s.86 ~o|34 s1.2|50 s.95|64|100';
  const [X, Y] = [49, 49];
  const disc = (f, ...s) => A('badge', X, Y, C(X, Y, 12, f), clip(C(X, Y, 12, '#fff'), ...s));
  const white = '#FFFFFF';
  const pale = '#EEF2FC';
  const steel = '#6C7AA8';
  const badges = {
    plus: [{ badge: pop, sign: '0|14 r-60|40 r100 ~o|54 r90|100 r90' }, disc(k.mint, A('sign', X, Y, L('M49 43.200v11.600M43.200 49h11.600', white, 4.8)))],
    minus: [{ badge: '0|18 s.88|38 w1.2 h.86 ~o|56 w.96 h1.06|72|100', sign: '0|18 w.3|40 w1.25|58|100' }, disc(k.coral, A('sign', X, Y, L('M43.200 49h11.600', white, 4.8)))],
    check: [{ badge: '0|26|40 s.88|56 s1.2 ~o|74 s.97|100', sign: '0|12 ~s|13 o0 d100 ~s|28 d100|50 ~o|100' }, disc(k.mint, A('sign', X, Y, DL('M43.300 49.400l4 4 7.200-8', white, 4.6)))],
    x: [{ badge: '0|14 s.86 r-90 ~o|34 s1.22 r12|46 r-10|58 r6|72|100' }, disc(k.coral, L('M45 45l8 8M53 45l-8 8', white, 4.6))],
    up: [{ badge: '0|18 s.92|34 s1.14 ~o|60|100', sign: '0|12 y2 ~i|32 y-24 ~s|33 y24|56 y-2 ~o|70|100' }, disc(k.blue, A('sign', X, Y, L('M49 55.200V43.500M44 47.800L49 43l5 4.800', white, 4.3)))],
    down: [{ badge: '0|18 s.92|34 s1.14 ~o|60|100', sign: '0|12 y-2 ~i|32 y24 ~s|33 y-24|56 y2 ~o|70|100' }, disc(k.blue, A('sign', X, Y, L('M49 42.800v11.700M44 50.200l5 4.800 5-4.800', white, 4.3)))],
    alert: [{ badge: '0|10 s.88|22 s1.2 r-18|34 r16 s1.2|46 r-12 s1.12|58 r8 s1.06|72|100' }, disc(k.sunD, L('M49 42.800v6.400', white, 4.6), C(49, 55.2, 2.5, white))],
    clock: [{ badge: '0|12 s.88|30 s1.1|80|100', sign: '0|10 r-14 ~i|74 r374 ~o|90 r360|100 r360' }, disc(k.grape, A('sign', X, Y, L('M49 49v-6', white, 4)), L('M49 49l4.200 2.600', white, 4))],
    search: [{ badge: '0|14 r-16 s.92|36 r20 s1.1 ~o|58 r-12 s1.14|78 r5 s1.02|100' }, A('badge', X, Y, L('M53.500 53.500l5.500 5.500', k.blueD, 6), C(47.5, 47.5, 9.8, k.blue), C(47.5, 47.5, 5.2, pale)), 14.5],
    lock: [{ bar: '0|12 y-6 ~o|40 y-6 ~i|50 y1|62|100', badge: '0|48|56 y1.500 h.86 w1.08|70 h1.05|84|100' }, A('badge', X, 60, A('bar', X, 46, L('M43.300 50v-6a5.700 5.700 0 0 1 11.400 0v6', k.sunD, 4.2)), R(38, 46, 22, 15, 5, k.sun), C(49, 52.6, 2.3, k.brownD), L('M49 53v3', k.brownD, 2.6)), 15],
    heart: [{ badge: '0|12 s.88|26 s1.24 ~o|40 s.92|54 s1.18|70 s.98|84|100' }, A('badge', X, 50, hrt(49, 50, 2.1, k.berry)), 15],
    star: [{ badge: '0|14 s.88 r-16|50 s1.12 r150 ~o|68 s.97 r143|80 r144|100 r144' }, A('badge', X, 49.5, P(star(49, 49.5, 14, 7.6, 5, -90, 4), k.sun)), 15.5],
    settings: [{ badge: '0|12 r-14|60 r142 ~o|74 r133|100 r135' }, A('badge', X, Y, ring(8, X, Y, 9.6, (x, y, r) => flat(x - 3.4, y - 3, 6.8, 6, 2, steel, r)), C(X, Y, 9.6, steel), C(X, Y, 4, pale)), 15.5],
    sync: [{ badge: '0|12 r-20|66 r378 ~o|80 r360|100 r360' }, A('badge', X, Y, C(X, Y, 12, k.sky), L('M43.200 48a6 6 0 0 1 10.300-3.200M54.800 50a6 6 0 0 1-10.300 3.200', white, 3.4), P(poly('56.4,41.4 56.2,48.200 50.200,46.200', 1.2), white), P(poly('41.6,56.6 41.8,49.800 47.800,51.800', 1.2), white))],
    question: [{ badge: '0|14 r-24|34 r22 s1.12|52 r-12|68 r6|82|100', sign: '0|14 y2|34 y-2.500|52 y1|68|100' }, disc(k.grape, A('sign', X, Y, L('M45.400 46.200q.3-3.600 3.600-3.600 3.500 0 3.500 3.200 0 1.800-1.800 2.800-1.700 1-1.700 2', white, 3.8), C(49, 55.300, 2.3, white)))],
    bolt: [{ badge: '0|22 s.9|32 s1.24 ~o|44 s.95|52 s1.12|68|100', sign: '0|8 ~s|9 y-26 ~i|28 y1|100' }, disc(k.sunD, A('sign', X, Y, P(poly('51.300,40.500 42.700,50.8 48.200,50.8 46.700,57.8 55.300,47.2 49.800,47.2', 1.2), white)))],
  };
  const cutAway = (key, r, ...inner) => {
    const [y, pivot] = { heart: [50, 50], lock: [49, 60], star: [49, 49.5] }[key] ?? [49, 49];
    return `<mask id="gd-~-cut" maskUnits="userSpaceOnUse" x="-40" y="-40" width="144" height="144"><path d="M-40-40H104V104H-40z" fill="#fff"/>${A('badge', X, pivot, `<circle cx="${X}" cy="${y}" r="${r}" fill="#000"/>`)}</mask><g mask="url(#gd-~-cut)">${inner.join('')}</g>`;
  };
  const shieldIcon = (key, dur, acts, body, over = '') => {
    const [moves, svg, r = 15] = badges[key];
    return [dur, { ...moves, ...acts }, [over, cutAway(key, r, A('base', 30.5, 58, body)), svg]];
  };
  const heater = 'M10 5.500H51Q56 5.500 56 10.500V27C56 41 46 52 33 58.600Q30.500 59.800 28 58.600C15 52 5 41 5 27V10.500Q5 5.500 10 5.500Z';
  const slope = 'M88 -20L-28 80';
  const crossed = (...more) => B(P(heater, k.grape), flat(30.500, -4, 40, 72, 0, k.grapeD, 0, 'opacity=".45"'), A('band', 30, 30, L(slope, '#E3DAFF', 11)), ...more);
  const guard = (key, acts, over = '', ...more) => shieldIcon(key, 1.7, acts, crossed(...more), over);
  const mid = (...s) => T('translate(1.500 0)', ...s);

  return {
    cute: {
    
    },
    simple: {
      key: [1.6, { key: '0|12 x-4 y4 ~i|28 x2 y-2|38 x2 y-2 r-6|52 x2 y-2 r34 ~o|66 x2 y-2 r34|84 r-3|94|100', tip: '0 s.4|26 s.4|33 s1 o1|46 s1.250|100', bow: '0 s.15|38 s.15|39 s.15 o1|50 o1 ~o|72 o1|84 s.15 o1|85 s.15|100 s.15' }, [
        H('tip', 56, 8, L('M55 2L57-3M62 8L67 6M61 1l4-4', k.orange, 4)), A('key', 22, 42, P('M21.500 24.500C24.500 24.500 27.500 25.300 30 26.700L50.500 6.200C54.500 2.200 61 8.500 57 12.700L54.500 15.200L57.500 18.200C60.500 21.200 55.800 26 52.700 23L49.700 20L46 23.700L49 26.700C52 29.700 47.300 34.500 44.200 31.500L41.200 28.500L36.500 33.200C38 35.800 39 38.900 39 42C39 51.700 31.200 59.500 21.500 59.500S4 51.700 4 42S11.800 24.500 21.500 24.500Z', k.sun), H('bow', 21, 42, C(21.500, 42, 17.500, k.orange)), C(21.500, 42, 7.800, '#FFF3CF'))]],
      shield: [1.6, { band: '0|10 x-5|32 x62 ~i|33 x-62 ~s|56 x4 ~o|68|100', guard: '0|14 y3 h.94|36 y-7 h1.03 ~o|50 y-6|60 y1 h.93 ~i|74 h1.02|86|100', dust: '0 s.5|59 s.5|68 s1 o1|84 s1.150|100' }, [
        H('dust', 32, 58, C(12, 58, 3.200, '#C9BBFF') + C(5, 55, 2.300, '#C9BBFF') + C(52, 58, 3.200, '#C9BBFF') + C(59, 55, 2.300, '#C9BBFF')), A('guard', 32, 59, mid(crossed()))]],
      fingerprint: [1.7, { a: '0|8 ~s|9 o0 d100 ~s|10 d100|34 ~o|100', b: '0|8 ~s|9 o0 d100 ~s|20 d100|44 ~o|100', c: '0|8 ~s|9 o0 d100 ~s|30 d100|52 ~o|100', good: '0 s.15|58 s.15|59 s.15 o1|66 o1 ~o|84 o1|95 s.15 o1|96 s.15|100 s.15', scan: '0 y-4|44 y-4|48 y0 o1|66 y48 o1|70 y50|100', corner: '0 s1.150|10 s1.150|24 s1 o1|82 s1 o1|94 s1.080|100' }, [
        H('corner', 32, 32, L('M3 12V9Q3 3 9 3H12M52 3H55Q61 3 61 9V12M61 52V55Q61 61 55 61H52M12 61H9Q3 61 3 55V52', k.sky, 4.200)), ...[['a', 'M12.500 41C11 35 11 31 12 27C14 17 22 10 32 10C43.500 10 52 19 52 30.500C52 36 51.500 41 50 46'], ['b', 'M20 49C18.500 43 18.500 37 19.500 31.500C21 24 26 19 32 19C39 19 43.500 24.500 43.500 31.500C43.500 39 42 46 39 53'], ['c', 'M28.500 54C32 46 34.500 40 34 32.500M26 45C27 41 27.500 37 27 32.500C27 29.500 29 27.500 31 27.500C33 27.500 34 29.500 34 32.500']].map(([n, d]) => L(d, '#FFDCE5', 4) + A(n, 32, 32, DL(d, k.berry, 5), H('good', 32, 32, L(d, k.mint, 5)))), H('scan', 32, 8, L('M8 8H56', k.sun, 4.200))]],
    },
  };
};
