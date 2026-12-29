export default ({ A, C, DL, P, clip, face, k, pinks }) => {
  const egg = 'M32 4.500C44 4.500 54.500 21.500 54.500 37C54.500 51 45.500 60 32 60S9.500 51 9.500 37C9.500 21.500 20 4.500 32 4.500Z';
  const zig = 'M5 52L11 47L17 52L23 47L29 52L35 47L41 52L47 47L53 52L59 47';
  const pale = '#EEF2FC';

  return {
    cute: {
      'easter-egg': [2.1, { roll: '0|10 r-9|24 r9|38 r-8|52 r7|64 r-4|74 h.94 w1.03|84 h1.03|94|100', one: '0|8 y3 o0 ~s|12 o1 x-58 ~o|30|100', two: '0|8 ~s|9 o0 d100 ~s|28 d100 ~o|48|100', dot: '0+.95: 0|8 s0|55 s0 ~o|85 s1.5|100', blink: `0|12 x-1.500|26 x1.500|40 x-1.500 y2|54 x1.500 y2|70 h.1|78 h.5|92 h.5|98|100` }, [
        A('roll', 32, 60, P(egg, k.sky), clip(P(egg, '#fff'), A('one', 32, 24, P('M4 18Q32 27 60 18V26Q32 35 4 26Z', k.pink)), A('two', 32, 50, DL(zig, k.sun, 5))), [[23, 14], [32, 12], [41, 14]].map(([x, y], i) => A(`dot@${(0.1 + i * 0.12).toFixed(2)}`, x, y, C(x, y, 2.7, pale))).join(''), face(32, 38, { gap: 8, ...pinks }))]],
    },
    simple: {
    
    },
  };
};
