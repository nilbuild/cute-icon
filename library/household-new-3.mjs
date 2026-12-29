export default ({ A, C, DL, H, L, P, R, T, flat, k }) => {
  const pale = '#EEF2FC';

  return {
    cute: {
    
    },
    simple: {
      'moving-box': [2, { pic: '0|7 y-2 ~i|18 y7 h.12 ~s|19 y7 h.12 o0|87 y7 h.12 o0|88 y7 h.12 o1 ~o|96 h1.080|100', lampy: '0|13 y-2 ~i|25 y7 h.12 ~s|26 y7 h.12 o0|85 y7 h.12 o0|86 y7 h.12 o1 ~o|95 h1.080|100', cact: '0|19 y-2 ~i|32 y6 h.12 ~s|33 y6 h.12 o0|87 y6 h.12 o0|88 y6 h.12 o1 ~o|97 h1.080|100', wing: '0|30 ~i|39 s.3 o0|84 s.3 o0|93 s1.05 o1|100', back: '0|30 ~i|39 h.1 o0|84 h.1 o0|93 h1.05 o1|100', la: '0 s.2|34 s.2|44 s1 o1|80 s1 o1|87 s.3|100 s.2', lb: '0 s.2|38 s.2|48 s1 o1|80 s1 o1|87 s.3|100 s.2', tape: '0 d100|48 d100 ~s|49 o1 d100|62 d0 o1|78 o1|82 d0|100 d100', boxy: '0|44|49 h.95|56|62 h.94 w1.02|69 y-3 h1.02|75 h.98|81|100', home: '0 s.3 r-20|62 s.3 r-20|71 s1.250 r5 o1|77 s1 r0 o1|83 o1|90 s.5|100 s.5' }, [
        A('boxy', 32, 62, A('back', 32, 28, P('M6 30L32 20 28 11 2 21Z', '#C98E57', 'stroke="#C98E57" stroke-width="2" stroke-linejoin="round"'), P('M58 30L32 20 36 11 62 21Z', '#B97D49', 'stroke="#B97D49" stroke-width="2" stroke-linejoin="round"')), P('M6 30L32 20 58 30 32 40Z', '#5E3522'),
          A('pic', 17, 32, T('rotate(-9 17 32)', R(8, 12, 18, 21, 3, k.sun), flat(11, 15, 12, 14, 1, '#BFE8FF'), P('M11 29V25L15 20.500 18 24 20 22 23 25.500V29Z', k.mint))), A('lampy', 34, 34, L('M34 35V14', k.slate, 3), P('M29.500 3H38.500L43 15H25Z', k.coral, 'stroke="#FF6F61" stroke-width="2" stroke-linejoin="round"')), A('cact', 48, 32, P('M44.500 32V20Q44.500 15.500 48.200 15.500T52 20V32Z', k.leaf), L('M52 27H54.500Q56 27 56 25.500V22M44.500 25H43', k.leaf, 3.200), C(48.200, 14.500, 2.300, k.berry)),
          P('M6 30L32 40V62L8 52.500Q6 51.700 6 49.500Z', '#D9A066', 'stroke="#D9A066" stroke-width="1.500" stroke-linejoin="round"'), P('M58 30L32 40V62L56 52.500Q58 51.700 58 49.500Z', '#B97D49', 'stroke="#B97D49" stroke-width="1.500" stroke-linejoin="round"'),
          A('wing', 19, 35, P('M6 30L32 40 27.500 46.500 1.500 36.500Z', '#EDBB84', 'stroke="#EDBB84" stroke-width="2" stroke-linejoin="round"')), A('wing', 45, 35, P('M58 30L32 40 36.500 46.500 62.500 36.500Z', '#CF9660', 'stroke="#CF9660" stroke-width="2" stroke-linejoin="round"')),
          H('la', 19, 25, P('M6 30L19 35 45 25 32 20Z', '#EDBB84', 'stroke="#EDBB84" stroke-width="1.500" stroke-linejoin="round"')), H('lb', 45, 35, P('M19 35L32 40 58 30 45 25Z', '#E3AC72', 'stroke="#E3AC72" stroke-width="1.500" stroke-linejoin="round"')), H('tape', 32, 30, DL('M45 25L19 35V43', k.coral, 4)), H('home', 45, 46, P('M38.500 47.500L45 38.500 51.500 42.500V51L38.500 56Z', pale, 'stroke="#EEF2FC" stroke-width="2" stroke-linejoin="round"'), P('M43.200 54.200V49.500L47 48V52.700Z', k.coral)))]],
    },
  };
};
