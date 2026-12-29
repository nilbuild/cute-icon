export default ({ A, C, H, L, P, R, T, face, hrt, k, ring }) => {
  const lamp = (from, till = 76, len = 14) => `0 s.1|${from} s.1 ~s|${from + 1} s.2 o1 ~o|${from + 9} o1 s1.12|${from + 16} o1|${till} o1 ~i|${till + len} s.1 o1 ~s|${till + len + 1} s.1|100`;
  const panes = (list, w, h, base, lit, name = 'lit', gap = 0.06) => list.map(([x, y], i) => R(x - w / 2, y - h / 2, w, h, 2.6, base) + H(`${name}@${(i * gap).toFixed(2)}`, x, y, R(x - w / 2, y - h / 2, w, h, 2.6, lit))).join('');

  return {
    cute: {
      hospital: [2, { cross: '0|10 s.8|20 s1.25|30 s.95|42 s1.28|56 s.97|70|100', hart: '0 y6 s.3|20 y6 s.3|28 y0 s1 o1|52 x-5 y-14 r-12 s1.1 o1 ~o|64 x-7 y-19|100', hart2: '0 y6 s.3|42 y6 s.3|50 y0 s1 o1|74 x5 y-14 r12 s1.1 o1 ~o|86 x7 y-19|100', lit: lamp(24, 78), wing: '0|14 h.95|28 h1.04|44 h.98|58|100', blink: '0|18 h1.15|40 h1.15|52 h.5|84 h.5|94|100' }, [
        H('hart', 13, 30, hrt(11, 30, 1, k.pink)), H('hart2', 51, 30, hrt(53, 30, 1, k.coral)), A('wing', 32, 60, P('M3 43Q3 38 8 38H56Q61 38 61 43V55Q61 60 56 60H8Q3 60 3 55Z', '#A9C1FF'), panes([[8, 49], [56, 49]], 5.6, 8, '#E7F1FF', '#FFE27A')), P('M13 13Q13 4 22 4H42Q51 4 51 13V60H13Z', '#E3EAF9'), A('cross', 32, 15, L('M32 9.500V20.500M26.500 15H37.500', k.coral, 6)), face(32, 32, { gap: 9, s: 1.15, bx: 5 }), P('M25 60V52Q25 48 29 48H35Q39 48 39 52V60Z', k.sky), L('M32 49V60', '#D3EEFF', 2)]],
      windmill: [2, { sails: '0|9 r-14 ~i|70 r380|84 r352|93 r362|99 r360 ~s|100', gust: '0 x-14 w.4|10 x-14 w.4|18 x-6 o1|40 x8 o1|52 x16 w.6|100', gust2: '0 x-14 w.4|34 x-14 w.4|42 x-6 o1|64 x8 o1|76 x16 w.6|100', cap: '0|14 x-1|40 x1.200|66 x-.6|84|100', bloom: '0 s.1|44 s.1|58 s1.2 o1 ~o|68 s1 o1|86 o1|96 s.6|100', blink: '0|10 x-1.500|28 h.5|40 h.5|48 h1.15 x1.5|62 x1.500|72 h.5|90 h.5|97|100' }, [
        H('gust', 14, 14, L('M1 10H15M5 17H12', k.sky, 3.4)), H('gust2', 50, 38, L('M48 36H60M52 43H58', k.sky, 3.4)), H('bloom', 57, 60, L('M57 60V54', k.leafD, 3), ring(5, 57, 51, 3.6, (x, y) => C(x, y, 2.6, k.pink)), C(57, 51, 2.4, k.sun)),
        P('M22 27H42L49.700 54.500Q51 60 45 60H19Q13 60 14.300 54.500Z', '#FFDDB0'), A('cap', 32, 28, P('M19 28C19 17 24 10.500 32 10.500S45 17 45 28Q45 30 43 30H21Q19 30 19 28Z', k.coral)), face(32, 45, { gap: 8.6, s: 1.12, bx: 4.8 }), A('sails', 32, 18.5, [45, 135, 225, 315].map((r) => T(`rotate(${r} 32 18.5)`, R(32.5, 1, 7, 13.5, 2.6, k.sky), L('M32 18.500V1.500', k.brown, 3.6))), C(32, 18.5, 4, k.brownD))]],
    },
    simple: {
    
    },
  };
};
