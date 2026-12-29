export default ({ A, B, C, DL, H, L, P, R, T, clip, face, flat, hrt, k, own, poly, ring, star }) => {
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
  const shieldPath = 'M28.200 4.900Q30.500 3.200 32.800 4.900C38.500 9 44.500 10.800 51.800 11.200Q55.300 11.500 55.500 15C56.500 36 49.500 50.500 33.400 58.600Q30.500 60 27.600 58.600C11.500 50.500 4.500 36 5.500 15Q5.700 11.500 9.200 11.200C16.500 10.800 22.500 9 28.200 4.900Z';
  const inner = 'translate(30.5 31) scale(.76) translate(-30.5 -31)';
  const crest = (f, half, ...more) => B(P(shieldPath, f), T(inner, P(shieldPath, half)), ...more);
  const cool = { cheek: '#FFC2D6', glow: 0.72 };
  const guard = (key, acts, mouth = 'smile', more = '', over = '') => shieldIcon(key, 2.1, acts, crest(k.blue, '#7C9FFF', more) + face(26, 27, { mouth, gap: 7.2, bx: 3, ...cool }), over);

  return {
    cute: {
      shield: [2.1, { ball: '0 x-20 y-12|8 x-16 y-10 o1|24 x3 y0 o1 ~o|44 x-13 y10 o1|56 x-20 y26 o1|62 x-22 y32|100', two: '0 x20 y-12|34 x20 y-12|40 x16 y-10 o1|54 x-3 y0 o1 ~o|74 x13 y10 o1|86 x20 y26 o1|92 x22 y32|100', guard: '0|22|28 x4 r5 ~o|42|52|58 x-4 r-5 ~o|72|80 s1.04|92|100', hit: '0 s.5|23 s.5|29 s1 o1|42 s1.200|100', hot: '0 s.5|53 s.5|59 s1 o1|72 s1.200|100', blink: '0|10 x-1.500 h1.1|25 h.1|34 x1.500 h1.1|54 h.1|64 h1.1|72 h.5|90 h.5|97|100' }, [
        A('guard', 32, 58, T('translate(1.500 0)', crest(k.blue, '#7C9FFF', P('M30.500 0H64V64H30.500Z', k.blueD, 'opacity=".28"')), face(30.500, 27, { gap: 8.400, ...cool }))), H('hit', 5, 22, L('M7 13L3 8M5 22H-1M8 31l-5 4', k.sun, 3.800)), H('hot', 59, 22, L('M57 13l4-5M59 22h6M56 31l5 4', k.sun, 3.800)), H('ball', 3, 24, C(2, 24, 5, own(k.coral))), H('two', 61, 24, C(62, 24, 5, own(k.coral)))]],
      key: [2.1, { key: '0|12 r7 h.96|30 r-26 ~i|38 r-31|48 r-24|66 r-25|82 r3|92|100', lock: '0 s.3|8 s.3|20 s1.1 o1|28 s1 o1|38 y-2 o1|46 o1|78 s1 o1|90 s.4|100', bar: '0|38 ~o|48 y-3.500 r16|100 y-3.500 r16',  blink: '0|12 h1.15 x1 y-1|34 x1.500 y-1.500 h1.15|40 h.1|48 h.5|80 h.5|90|100' }, [
        H('lock', 55, 10, A('bar', 50, 5, L('M50.500 6V1A5 5 0 0 1 60.500 1V6', steel, 3.800)), R(46.500, 3, 18, 13.500, 4.500, own(k.mint)), C(55.500, 9.500, 2.200, k.mintD)), A('key', 20, 36, P('M20 17C28 17 33.500 21.500 36 27.500C36.800 29.500 38 30.500 40 30.500H56.500C60 30.500 62 32.500 62 35.500S60 40.500 57.500 40.500V45.500C57.500 47.500 56.500 48.500 54.500 48.500H53C51 48.500 50 47.500 50 45.500V40.500H47.500V43.500C47.500 45.500 46.500 46.500 44.500 46.500H43.500C41.500 46.500 40.500 45.500 40.500 43.500V41.500C38.200 41 36.800 42.500 36 44.500C33.500 50.500 28 55 20 55C9.500 55 1.500 46.500 1.500 36S9.500 17 20 17Z', k.sun), face(19.500, 35, { gap: 6.800, bx: 3 }))]],
    },
    simple: {
    
    },
  };
};
