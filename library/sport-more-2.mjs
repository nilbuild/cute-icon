export default ({ A, B, C, E, H, L, O, P, R, T, k, poly, spark }) => {
  const suits = { heart: 'M0 6.500C-4.200 3.800-7.500 1-7.500-2.500C-7.500-5.200-5.600-6.800-3.800-6.800C-2.100-6.800-.8-5.800 0-4.300C.8-5.800 2.100-6.800 3.800-6.800C5.600-6.800 7.500-5.200 7.500-2.500C7.500 1 4.200 3.800 0 6.500Z', spade: 'M0-7.500C4-4 7.500-1.500 7.500 1.800C7.500 5 3.500 6 1.300 3.600L2.500 7.500H-2.500L-1.300 3.600C-3.500 6-7.500 5-7.500 1.800C-7.500-1.500-4-4 0-7.500Z' };
  const night = '#3D3566';
  const glyphs = {
    A: 'M-4.200 6L0-6L4.200 6M-2.700 2H2.700', B: 'M-3.500-6V6H.5A3.300 3.300 0 0 0 .5-.5H-3.500H0A2.800 2.800 0 0 0 0-6Z', C: 'M4-3.500A5 6 0 1 0 4 3.500', E: 'M3.500-6H-3.500V6H3.500M-3.500 0H2.500', H: 'M-4-6V6M4-6V6M-4 0H4', Z: 'M-3.800-6H3.800L-3.800 6H3.800', i: 'M0-1V6M0-5.500V-5.400', O: 'M0-6A4.300 6 0 1 0 0 6A4.300 6 0 1 0 0-6Z', X: 'M-3.800-6L3.800 6M3.800-6L-3.800 6',
    8: 'M0 0A3 3 0 1 0 0-6A3 3 0 1 0 0 0A3.300 3.200 0 1 0 0 6A3.300 3.200 0 1 0 0 0Z', 1: 'M-2.500-3.500L.8-6V6', 2: 'M-3.500-3A3.600 3.600 0 0 1 3.600-2.600C3.600 0-1 2.500-3.600 6H3.800', 3: 'M-3.300-4.800A3.200 3 0 1 1-.5 0A3.400 3.200 0 1 1-3.600 4.500', 4: 'M1.800 6V-6L-4 2.500H4.200', 5: 'M3.300-6H-2.500L-3-.8A3.700 3.700 0 1 1-3.500 4.800', 7: 'M-3.800-6H3.800L-1 6', 9: 'M3.300-2.500A3.300 3.500 0 1 1 3.300-2.700C3.500 2 2 5-1.500 6', 0: 'M0-6A3.900 6 0 1 0 0 6A3.900 6 0 1 0 0-6Z',
  };
  const glyph = (c, x, y, s, f, w = 3) => T(`translate(${x} ${y}) scale(${s})`, L(glyphs[c], f, w / s));
  const grow = (a, b, z, y) => `0 s.1|${a} s.1 ~s|${a + 1} s.2 o1 ~o|${b} s1.12 o1|${b + 7} o1|${z} o1 ~i|${y} s.1 o1 ~s|${y + 1} s.1|100`;
  const sticker = (side, colours, from, to = 3) => {
    const [ox, oy, ax, ay, bx, by] = { up: [32, 5, 8.1, 4.1, -8.1, 4.1], left: [7.6, 18.6, 7.8, 4.2, 0, 9.2], right: [32.9, 31.200, 7.8, -4.2, 0, 9.2] }[side];
    return colours.map((f, i) => {
      const [u, v] = [(i % 3) + 0.1, Math.floor(i / 3) + 0.1];
      if (v < from || v > to) {
        return '';
      }
      const p = (a, c) => `${(ox + ax * a + bx * c).toFixed(1)},${(oy + ay * a + by * c).toFixed(1)}`;
      return P(poly(`${p(u, v)} ${p(u + 0.8, v)} ${p(u + 0.8, v + 0.8)} ${p(u, v + 0.8)}`, 1.4), f);
    }).join('');
  };
  const LEFT = [k.coral, k.sky, k.coral, k.coral, k.coral, k.sun, k.mint, k.coral, k.coral];
  const RIGHT = [k.sky, k.sky, k.coral, k.sun, k.sky, k.sky, k.sky, k.mint, k.sky];
  const UP = [k.sun, k.mint, k.sun, k.coral, k.sun, k.sky, k.sun, k.sun, k.mint];

  return {
    cute: {
    
    },
    simple: {
      'playing-cards': [1.6, { ace: '0|12 x-14 y4 r-20 ~i|34 x5 y-3 r8 ~o|46 x-1 r-2|56|100', two: '0|40 y0|52 x-8 y3 r-14 ~i|68 x3 y-1 r4|78|100', deck: '0|12 y2 h.97|24|52 y1.500|62|100', gl: '0 s.2|36 s.2 ~s|37 s.6 o1 ~o|50 s1.1 o1|62 s.2|100' }, [
        A('two', 46, 60, T('rotate(16 46 40)', R(31, 17, 29, 41, 5.500, '#C3CFF0'), R(32.500, 18.500, 26, 38, 4.500, '#F4F7FF'), T('translate(54 50.500) scale(-.7)', P(suits.heart, k.coral)))), A('ace', 40, 34, R(24, 5, 31, 44, 6, '#C3CFF0'), R(25.500, 6.500, 28, 41, 5, '#F4F7FF'), T('translate(39.500 27) scale(1.300)', P(suits.spade, night)), glyph('A', 31, 13.500, 0.6, night, 2.600)), A('deck', 16, 60, R(3, 27, 27, 34, 5, '#1F3FA6'), R(3, 24, 27, 34, 5, '#F4F7FF'), R(3, 21, 27, 34, 5, '#234BBE'), R(3, 18, 27, 34, 5, k.blue), P(poly('16.500,24,2 23,35,2 16.500,46,2 10,35,2', 2), '#A9C4FF')), H('gl', 58, 8, spark(59, 8, 0.8))]],
      'puzzle-cube': [1.7, { top: '0|12 y1 ~i|28 y-9 ~o|40 y-8 ~i|52 y1|60|100', cube: '0|50 y1.500 h.97|60 y-2|70|100', sa: grow(48, 58, 86, 93), sb: grow(54, 64, 87, 94), sc: grow(60, 70, 88, 95) }, [
        A('cube', 32, 60, P(poly('32,3,5 58,16.500,5 58,46,5 32,61,5 6,46,5 6,16.500,5', 5), night), sticker('left', LEFT, 1), sticker('right', RIGHT, 1), A('top', 32, 20, P(poly('32,3,5 58,16.500,5 58,26,2 32,40.500,1 6,26,2 6,16.500,5', 5), night), sticker('up', UP, 0), sticker('left', LEFT, 0, 1), sticker('right', RIGHT, 0, 1)), H('sa', 32, 17, sticker('up', Array(9).fill(k.sun), 0)), H('sb', 19, 40, sticker('left', Array(9).fill(k.coral), 0)), H('sc', 45, 40, sticker('right', Array(9).fill(k.sky), 0)))]],
    },
  };
};
