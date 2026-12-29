export default ({ A, C, H, P, R, clip, face, k, n, note, ring }) => {
  const float = (a, x) => `0 y6 s.4|${a} y6 s.4|${a + 8} o1 y0 s1|${a + 24} o1 x${x} y-6|${a + 36} x${x * 1.6} y-11|100 y6 s.4`;
  const awn = (x, w, y, h, a, b, n = 5) => Array.from({ length: n }, (_, i) => P(`M${x + (i * w) / n} ${y}H${x + ((i + 1) * w) / n}V${y + h}a${w / n / 2} ${w / n / 2.2} 0 0 1 ${-w / n} 0Z`, i % 2 ? b : a)).join('');
  const pale = '#EEF2FC';
  const tyre = '#5A4F92';
  const wheel = (name, x, y, r = 6.600) => A(name, x, y, C(x, y, r, tyre), ring(3, x, y, r * 0.45, (a, b) => C(a, b, r * 0.2, '#DCE2F4')));

  return {
    cute: {
      'ice-cream-truck': [2, { van: '0|14 h.96|28 y-1.500 h1.020|42 r-1.500|54 r1.500|66|100', roll: '0|40 r0|54 r40|66 r-20|78|100', cone: '0|14 r-12|28 r14|42 r-12|56 r10|70 r-4|82|100', na: float(18, -4), nb: float(36, 4), awn: '0|20 h.6|34 h1.200 ~o|48|100', treat: '0 y9|44 y9|56 o1 y-1 ~o|64 o1 y0|80 o1|90 y9|100 y9', blink: '0|14 h.5|28 y-1 h1.150|52 x-1.500|62 h.5|88 h.5|97|100' }, [
        H('na', 8, 12, note(8, 14, 0.800, k.berry)), H('nb', 48, 8, note(50, 12, 0.800, k.grape)), A('van', 32, 58, A('cone', 26, 21, P('M20 13H32L27 23Q26 24.500 25 23Z', '#E3A56C'), P('M18 13.500C16 9 20 7 21 7C20 1 32 1 31 7C32 7 36 9 34 13.500Q30 16 26 14.500T18 13.500Z', k.pink), C(26, 1.500, 2.200, k.berry)), P('M4 26Q4 20 10 20H42Q46 20 48.500 23L56 33Q61 34 61 39V50Q61 54 57 54H8Q4 54 4 50Z', '#FFE3EE'), P('M4 43H61V50Q61 54 57 54H8Q4 54 4 50Z', k.pink), P('M44 24H45.500Q47 24 48 25.500L53 33H44Z', '#8FD8FF'), clip(R(9, 25, 24, 15, 2.500, '#fff'), R(9, 25, 24, 15, 2.500, '#7FC6F5'), H('treat', 21, 40, P('M17 33H25L21 40Z', '#E3A56C'), C(21, 31.500, 4.400, k.mint))), A('awn', 21, 24, [0, 1, 2, 3, 4].map((i) => P(`M${8 + i * 5.200} 23H${13.200 + i * 5.200}V28a2.600 2.400 0 0 1-5.200 0Z`, i % 2 ? pale : k.berry)).join('')), face(44, 42.500, { gap: 6.500, s: 1, bx: 3 }), C(58.500, 43, 2, k.sun)), wheel('roll', 17, 55, 6.200), wheel('roll', 47, 55, 6.200)]],
    },
    simple: {
    
    },
  };
};
