export default ({ A, C, DL, H, L, R, k, own }) => {
  const redraw = (a, b, back = 99) => `0|${a} ~s|${a + 1} d100 ~o|${b}|${back}|100`;
  const tint = (t, hold = 10) => `0 s.05|${t} s.05 ~s|${t + 1} s.05 o1 ~o|${t + 8} o1|${t + 8 + hold} o1 ~i|${t + 14 + hold} s.05 o1 ~s|${t + 15 + hold} s.05|100 s.05`;
  const pale = '#EEF2FC';
  const wipe = (a, b, c) => `0 d100|${a} d100 ~s|${a + 1} d100 o1 ~o|${b} d0 o1|${c} d0 o1|${c + 6} d0|100 d100`;
  const ringOf = (x, y, r, f, w) => C(x, y, r, 'none', `stroke="${f}" stroke-width="${w}"`);

  return {
    cute: {
    
    },
    simple: {
      timeline: [1.7, { spine: redraw(6, 56), a: '0|6 s.6|10 s.6 ~o|22 s1.250|32|100', b: '0|6 s.6|24 s.6 ~o|36 s1.250|46|100', c: '0|6 s.6|38 s.6 ~o|50 s1.250|60|100', ta: '0|8 w.5|14 w.5 ~o|28 w1.060|38|100', tb: '0|8 w.5|28 w.5 ~o|42 w1.060|52|100', tc: '0|8 w.5|42 w.5 ~o|56 w1.060|66|100', hue: tint(56, 18) }, [
        L('M16 9V55', '#CFF3E6', 5), A('spine', 16, 32, DL('M16 9V55', '#8CE3C8', 5)), [[11, 'a', k.mintD, 29], [32, 'b', k.mint, 22], [53, 'c', k.mintD, 26]].map(([y, m, f, w]) => A(m, 16, y, C(16, y, 8, own(f)), C(16, y, 3, pale)) + A(`t${m}`, 30, y, R(30, y - 7.500, w, 15, 5, own(m === 'b' ? '#8CE3C8' : k.mint)))), A('c', 16, 53, H('hue', 16, 53, C(16, 53, 8, k.sun)))]],
      'progress-ring': [1.6, { arc: '0|6 ~s|7 d100|12 d100 ~i|36 d45 ~o|44 d42 ~i|64 d0 ~o|100', pc: '0|10 s.8|64 s1.150 ~o|76|100', hue: wipe(58, 76, 86) }, [
        ringOf(32, 32, 24.500, '#FFDDB5', 10), A('arc', 32, 32, DL('M32 7.500A24.500 24.500 0 1 1 8.700 24.430', k.orange, 10)), H('hue', 32, 32, DL('M32 7.500A24.500 24.500 0 1 1 8.700 24.430', k.berry, 10)), A('pc', 32, 32, C(25.800, 27, 3, 'none', `stroke="${k.orangeD}" stroke-width="3"`), C(38.200, 37, 3, 'none', `stroke="${k.orangeD}" stroke-width="3"`), L('M38 24.500L26 39.500', k.orangeD, 3.600))]],
    },
  };
};
