export default ({ A, DL, H, L, R, flat, k }) => {
  const crate = (x, y, w, h, f = k.brown) => R(x, y, w, h, 3, f) + flat(x + w / 2 - 2.4, y, 4.8, h * 0.4, 1, k.cream);
  const pale = '#EEF2FC';
  const mark = (x, y, s = 1, f = pale, w = 2.8) => L(`M${x - 3 * s} ${y}l${2.3 * s} ${2.3 * s} ${4.2 * s}-${4.8 * s}`, f, w);

  return {
    cute: {
    
    },
    simple: {
      pallet: [1.7, { a: '0|8 y1 ~i|20 y-18 o0 ~s|21 y-18 o0|32 y-13 o1 ~i|46 y1.500|54|100', b: '0|44|50 h.92 w1.03|58|100', c: '0|44|50 h.92 w1.03|58|100', strap: '0 d100|56 d100 ~s|57 o1 d100|74 d0 o1|91 o1|100 d-100', base: '0|45|50 y1.500|58|100', tag: '0 s.3|70 s.3|80 s1.300 o1|87 s1 o1|92 o1|100 s.4' }, [
        A('base', 32, 61, R(3, 47, 58, 5, 2, k.sun), R(3, 57, 58, 4.500, 2, k.sun), R(5, 50, 8, 9, 1.500, k.sunD), R(28, 50, 8, 9, 1.500, k.sunD), R(51, 50, 8, 9, 1.500, k.sunD)), A('b', 19, 47, crate(7, 25, 24, 22)), A('c', 45, 47, crate(33, 25, 24, 22, '#C98E57')), A('a', 32, 24, crate(20, 4, 24, 21, '#D9A066')), H('strap', 32, 30, DL('M7 36H57', k.blue, 3.200)), H('tag', 32, 36, R(26, 30.500, 12, 11, 3, k.mint), mark(32, 36, 1, pale, 2.400))]],
    },
  };
};
