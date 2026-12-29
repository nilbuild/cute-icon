export default ({ A, C, E, H, L, P, T, clip, face, flat, k, mints, shine, spark }) => {
  const SCOOP = 'M13 31C13 19 21 11.500 32 11.500S51 19 51 31C55 31.500 56 37.500 51.800 39.300C49.700 40.100 47.700 39.300 46.500 37.500C45 41.500 40.500 41.500 39 38.300C37 42.500 31.500 42.500 29.500 38.300C27.500 41.500 23 41.500 21 37.500C19.500 40.300 15.500 40.500 13 39C8.500 37 9 31.500 13 31Z';
  const SPRINKLES = [[20, 21, 40, k.sky], [27, 15.500, -20, k.sun], [38, 15, 30, k.grape], [45, 21.500, 70, k.sun], [48, 29, -30, k.sky], [16, 29.500, -50, k.grape]];

  const cone = (top, wide) => {
    const [a, b] = [32 - wide, 32 + wide];
    const shape = `M${a} ${top}H${b}L35.500 59.500Q32 63.500 28.500 59.500Z`;
    return P(shape, '#F4A95B') + clip(P(shape, '#FFFFFF'), L('M14 34L46 66M24 32L52 60M50 34L18 66M40 32L12 60', '#D97F35', 2.4));
  };
  const scoop = (part, y, s, colour, o) => A(part, 32, y + 13 * s, T(`translate(32 ${y}) scale(${s}) translate(-32 -26)`,
    P(SCOOP, colour),
    shine('M19.500 25Q21.500 18.500 27.500 16', 3, 0.65),
    o.sprinkles ? SPRINKLES.map(([x, at, turn, f]) => flat(x - 2.6, at - 1.2, 5.2, 2.4, 1.2, f, turn)).join('') : '',
    face(32, 28, { gap: 8.5, s: 1.2, bx: 4.5, mouth: o.melting ? 'sad' : 'smile', ...(colour === k.mint ? mints : { cheek: '#FF5C93', glow: 0.5 }) })));

  const iceCream = (o = {}) => {
    const { two = false, second = '#FFE3B0', melting = false, sprinkles = false } = o;
    const top = two ? 6 : 8.5;
    const joy = {
      cherry: `0|12 y1.500 ~o|32 y-${two ? 11 : 14} r-24 ~i|46 y1.500|54 y-2.500 ~i|62|100`,
      upper: '0|12 h.95 w1.03|26 h1.04 w.98|45|51 h.88 w1.07 ~o|64 h1.05 w.97|76|100',
      blink: '0|24 h1.2 y-2|44 h1.2 y-2|51 h.5|88 h.5|96|100',
      pop: '0 s.4|46 s.4|52 o1 s.8 ~o|74 o1 s1.15|86 s1.2|100 s.4',
      body: '0|47|52 y1|60|100',
    };
    const woe = {
      cherry: '0|20 y1 r8|50 y3.500 r20|80 y3 r18|100',
      upper: '0|24 h.95 w1.03|54 h.9 w1.06|82 h.92 w1.05|100',
      blink: '0|20 h1.15 y1|50 h1.15 y1.500|58 h.1|66 h1.1 y1|100',
      drop: '0.1+0.9*2: 0 s.4 o0|14 s1 o1 ~i|70 y20 o1|78 y21 s.5 o0|100 o0',
      puddle: '0|40 w1.15|70 w1.25|100',
    };
    const lower = melting ? '0|30 h.96 w1.03|60 h.92 w1.05|84 h.94 w1.04|100' : '0|46|55 h.92 w1.05 ~o|68 h1.03 w.98|80|100';
    return [melting ? 2.2 : 2, { ...(melting ? woe : joy), ...(two ? { lower } : {}) }, [
      melting ? A('puddle', 32, 62, E(32, 61.5, 13, 2.6, second)) :
      cone(two ? 44 : 38, two ? 12.5 : 15),
      melting ? [L('M26 46V51', second, 4.6), L('M38.500 46V48.500', second, 4.2), H('drop', 21, 42, P('M21 37C23 40 24 41.500 24 43A3 3 0 0 1 18 43C18 41.500 19 40 21 37Z', second))] : '',
      two ? scoop('lower', 37, 0.8, second, { melting, sprinkles }) : '',
      scoop('upper', two ? 19.5 : 26.5, two ? 0.72 : 1, k.pink, { melting, sprinkles }),
      A('cherry', 32, top + 3, L(`M32 ${top}Q32.500 ${top - 5} 37 ${top - 7}`, k.leafD, 2.4), P(`M32 ${top - 1.5}A4.800 4.800 0 0 1 32 ${top + 8.1}A4.800 4.800 0 0 1 32 ${top - 1.5}Z`, k.berry), C(30.3, top + 1.6, 1.2, k.white, 'opacity=".8"')),
      melting ? '' : H('pop', 32, 16, spark(12, 13, 0.6, k.sun), spark(52, 11, 0.7, k.sun), spark(56, 24, 0.45, k.sky), spark(8, 25, 0.45, k.sky)),
    ]];
  };

  return {
    cute: {
      'ice-cream': iceCream(),
      'ice-cream-two': iceCream({ two: true }),
      'ice-cream-mint': iceCream({ two: true, second: k.mint }),
      'ice-cream-melting': iceCream({ two: true, second: k.mint, melting: true }),
      'ice-cream-sprinkles': iceCream({ two: true, second: k.mint, sprinkles: true }),
    },
    simple: {},
  };
};
