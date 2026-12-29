export default ({ A, C, H, L, P, R, clip, flat, k, leaf, own, puff, round, star }) => {
  const pale = '#EEF2FC';
  const hues = [k.coral, k.orange, k.sun, k.mint, k.blue, k.grape];
  const slice = (cx, cy, r, a, b, f) => {
    const p = (d) => `${(cx + r * Math.cos((d * Math.PI) / 180)).toFixed(2)} ${(cy + r * Math.sin((d * Math.PI) / 180)).toFixed(2)}`;
    return P(`M${cx} ${cy}L${p(a)}A${r} ${r} 0 0 1 ${p(b)}Z`, f, `stroke="${pale}" stroke-width="1.6" stroke-linejoin="round"`);
  };

  return {
    cute: {
    
    },
    simple: {
      skincare: [1.8, { pump: '0|8 y-1 ~i|20 y5 ~o|32 y0|42 y5 ~o|54 y0|100', a: '0 s.3 y-3|16 s.3 y-3|24 s1 y0 o1 ~i|36 y17 o1|40 y20 s1.2|100 y20', b: '0 s.3 y-3|38 s.3 y-3|46 s1 y0 o1 ~i|58 y17 o1|62 y20 s1.2|100 y20', pool: '0 w.2 h.2|36 w.2 h.2|44 w.7 h.7 o1|58 w.7 h.7 o1|68 w1.100 h1.100 o1|76 w1 h1 o1|92 o1|100 w.6 h.4', leaf: '0|56 r0|66 r-12|76 r8|86|100', gel: '0|20 h.97|54 h.92|90 h.92|100' }, [
        H('pool', 12, 61, P('M2 61Q2 55 8 55 9 50 13 50 16 50 17 54 23 54 23 61Z', '#FFF3E2', 'stroke="#FFD9AE" stroke-width="1.800" stroke-linejoin="round"')), H('a', 12, 22, P('M12 17c2 2.700 3 3.800 3 5.200a3 3 0 0 1-6 0c0-1.400 1-2.500 3-5.200z', '#FFD9AE')), H('b', 12, 22, P('M12 17c2 2.700 3 3.800 3 5.200a3 3 0 0 1-6 0c0-1.400 1-2.500 3-5.200z', '#FFD9AE')), A('pump', 41, 20, flat(38.500, 9, 5, 14, 1, k.greyD), P('M12 15V11Q12 5 19 5H45Q48 5 48 8V12H20Q17 12 17 15Z', k.mintD, 'stroke="#1FA37C" stroke-width="1.500" stroke-linejoin="round"')), R(33, 18, 16, 8, 2.500, k.mintD), R(25, 24, 33, 37, 8, '#BFF0DD'), clip(R(25, 24, 33, 37, 8, '#fff'), A('gel', 41, 61, flat(25, 31, 33, 32, 0, k.mint))), R(30, 36, 23, 17, 4, pale), A('leaf', 41, 50, P('M41 50C34 48 34 41 41 38 48 41 48 48 41 50Z', k.leaf), L('M41 49V44', k.leafD, 1.800))]],
      'theme-switch': [1.8, { knob: '0|8 x-2 ~i|26 x30 ~b|32 x28|60 x28 ~i|78 x-2 ~b|84 x0|100', night: '0 s.02|10 s.02 o1|30 s1 o1|62 s1 o1|82 s.02 o1|83 s.02|100 s.02', sa: '0 s.2|30 s.2|40 s1.350 o1|48 s1 o1|60 o1|66 s.2|100 s.2', cl: '0|10 x0|24 x-24 o0|74 x-24 o0|90 x0 o1|100', pop: '0|84|90 s1.080|96|100' }, [
        A('pop', 32, 32, R(2, 14, 60, 36, 18, k.sky), clip(R(2, 14, 60, 36, 18, '#fff'), H('night', 46, 32, C(46, 32, 48, '#2B2F6B')), A('cl', 46, 36, puff(47, 37, 0.62, pale)), H('sa', 14, 26, P(star(15, 25, 3.600, 1.800, 5, -90, 0.6), k.sun)), H('sa@.06', 23, 38, C(23, 39, 1.700, pale)), H('sa@.1', 28, 23, C(28, 22, 1.400, pale))), A('knob', 18, 32, C(18, 32, 13, k.sun), clip(C(18, 32, 13, '#fff'), H('night', 18, 32, C(18, 32, 14, '#F4F1FF')), H('night', 18, 32, C(13, 28, 2.600, '#CFC8F2'), C(22, 37, 3.300, '#CFC8F2'), C(21, 26, 1.700, '#CFC8F2')))))]],
      'color-wheel': [1.8, { spin: '0|8 r-10 ~i|50 r372 ~o|58 r360|100 r360', picker: '0|50 x0|58 x-9 y0 ~i|66 x-8|80 x0 ~o|100', hub: '0 s.3|58 s.3|68 s1.180 o1|76 s1 o1|91 o1|100 s.4', arc: '0|66|74 s1.050|84|100' }, [
        A('arc', 28, 34, C(28, 34, 26, pale), C(28, 34, 26, '#D3DDF7'), A('spin', 28, 34, hues.map((f, i) => slice(28, 34, 24, i * 60 - 30, i * 60 + 30, f)).join('')), C(28, 34, 9, pale), H('hub', 28, 34, C(28, 34, 7, own(k.coral)))), A('picker', 53, 34, P('M47 34L56 28.500V39.500Z', '#6F7FB5', 'stroke="#6F7FB5" stroke-width="2.500" stroke-linejoin="round"'), C(58, 34, 4.500, '#6F7FB5'))]],
    },
  };
};
