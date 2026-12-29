export default ({ A, C, E, H, L, P, T, box, face, k, note, ring, round, spark }) => {
  const petals = (colour) => ring(5, 32, 19, 9.8, (x, y) => C(x, y, 7.4, colour), -90);
  const bee = T('translate(56 10)', A('wing', 0, -3, E(-1.5, -5.5, 2.8, 4.2, '#BFE0FF', -18), E(3, -5, 2.6, 3.8, '#D9EDFF', 24)), P(round(0, 0, 6.6, 5), k.sun), L('M1.500-4V4M4.600-2.800V2.800', k.ink, 2.1), C(-3.2, -0.6, 1, k.ink));
  const shades = [L('M20.500 20.500H43.500', k.ink, 2.4), P('M21.500 20H30.500Q31 26.500 26 26.500Q21 26.500 21.500 20ZM33.500 20H42.500Q43 26.500 38 26.500Q33 26.500 33.500 20Z', k.ink, `stroke="${k.ink}" stroke-width="1.400" stroke-linejoin="round"`), L('M23.800 24L25.800 21.800M35.800 24L37.800 21.800', k.white, 1.4, 'opacity=".75"')];

  const flower = (o = {}) => {
    const { colour = k.pink, buzz = false, cool = false, dance = false } = o;
    const grow = {
      plant: '0|12 h.92 w1.05|24 s.1 y7 ~i|34 s.1 y7 ~o|52 h1.1 w.95|64 h.96 w1.03|76 h1.02|100',
      pot: '0|24|29 h.88 w1.08|36 h1.05 w.97|46|100',
      bloom: '0|24 r-60 s.6|42 r-60 s.6 ~b|66 r0 s1|100',
      la: '0|24 r40|46 r40 ~o|60 r-10|74 r4|100',
      lb: '0|24 r-40|50 r-40 ~o|64 r10|78 r-4|100',
      blink: '0|12 h.5|62 h.5|72 h1.15 y-1|86|100',
      pop: '0 s.4|54 s.4|62 o1 s.9 ~o|78 o1 s1.15|88 s1.2|100 s.4',
    };
    const groove = {
      plant: '0|10 r-13 h.95|20 r0 h1.05|30 r13 h.95|40 r0 h1.05|50 r-13 h.95|60 r0 h1.05|70 r13 h.95|82 r-3 h1.03|100',
      pot: '0|10 r4 x-1|20 y-4 ~i|30 r-4 x1|40 y-4 ~i|50 r4 x-1|60 y-4 ~i|70 r-4 x1|82|100',
      bloom: '0|10 r8|30 r-8|50 r8|70 r-8|86|100',
      la: '0|10 r22|20 r-10|30 r22|40 r-10|50 r22|60 r-10|70 r22|86|100',
      lb: '0|10 r-22|20 r10|30 r-22|40 r10|50 r-22|60 r10|70 r-22|86|100',
      pop: '0 y6 s.5|10 y6 s.5|24 o1 y0 s1|50 o1 y-5 r12|66 y-10|100 y6 s.5',
      pip: '0 y6 s.5|34 y6 s.5|48 o1 y0 s1|72 o1 y-5 r-12|88 y-10|100 y6 s.5',
    };
    const visit = dance ? '0|12 x-4 y-6|26 x3 y1|40 x-4 y-6|54 x3 y1|68 x-4 y-5|84 x1|100' : '0|20 x10 y-8 r-10|34 x4 y22 r8|48 x-52 y26 r-6|62 x-58 y-4 r10|80 x-22 y-14 r8|92 x-3 y-3|100';
    const drop = dance ? '' : '0|62|70 y3.500 r7|80 y3.500 r7 ~o|87 y-1|100';
    const acts = { ...(dance ? groove : grow), ...(buzz ? { bee: visit, wing: '0+.12*18: 0|50 h.4 r12|100' } : {}), ...(cool && drop ? { shades: drop } : {}) };
    return [dance ? 2.6 : 2.1, acts, [
      A('plant', 32, 50,
        L('M32 53V30', '#4FAE46', 4),
        A('la', 32, 47, P('M32 48C24 48.500 18.500 45 17 38.500C25 37.500 31 41 32 48Z', k.leaf)),
        A('lb', 32, 47, P('M32 48C40 48.500 45.500 45 47 38.500C39 37.500 33 41 32 48Z', k.leaf)),
        A('bloom', 32, 19, petals(colour)),
        C(32, 19, 9, k.sun),
        face(32, 18, { gap: 4.3, s: 0.82, bx: 1.6, my: cool ? 6.2 : 4.6, cheek: '#FF7A6B', glow: 0.55 }),
        cool ? T('translate(32 18) scale(.8) translate(-32 -23)', drop ? A('shades', 32, 22, ...shades) : shades.join('')) : ''),
      A('pot', 32, 61, P('M20 53H44L41.500 59Q40.500 61.500 37.500 61.500H26.500Q23.500 61.500 22.500 59Z', k.orangeD), P(box(17, 49.5, 30, 6.4, 3), k.orange)),
      buzz ? A('bee', 56, 10, bee) : '',
      dance ? H('pop', 8, 14, note(7, 15, 0.95, k.grape)) + H('pip', 58, 34, note(59, 32, 0.85, k.berry)) : H('pop', 32, 20, spark(7, 10, 0.6, k.sun), spark(5, 32, 0.45, k.sky), spark(59, 33, 0.55, k.sun)),
    ]];
  };

  const blue = { colour: k.sky };
  return {
    cute: {
      flower: flower(),
      'flower-blue': flower(blue),
      'flower-bee': flower({ ...blue, buzz: true }),
      'flower-cool': flower({ ...blue, buzz: true, cool: true }),
      'flower-dance': flower({ ...blue, buzz: true, cool: true, dance: true }),
    },
    simple: {},
  };
};
