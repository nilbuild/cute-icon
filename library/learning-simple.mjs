export default ({ A, C, H, L, P, k, spark }) => {
  const fling = (t, x, y, up = 10, len = 50) => `0 ~s|${t} o1 ~o|${Math.round(t + len * 0.36)} o1 x${x * 0.5} y${-up} r60 ~i|${Math.round(t + len * 0.86)} o1 x${x} y${y} r180|${t + len} x${x} y${y + 3} r190|100`;
  const gem = (x, y, s = 0.7, f = k.sun, wait = 0) => H(wait ? `gem@${wait}` : 'gem', x, y, spark(x, y, s, f));
  const flash = (t, len = 34) => `0 s.2|${t} s.2|${Math.round(t + len * 0.35)} o1 s1.2 r12|${Math.round(t + len * 0.65)} o1 s.95 r20|${t + len} s.2 r40|100 s.2`;
  const crumb = (name, x, y, f, r = 2.4) => H(name, x, y, C(x, y, r, f));
  const capTop = P('M29.500 6.500Q32 5.500 34.500 6.500L60 17.500Q64 19.500 60 21.500L34.500 32.500Q32 33.500 29.500 32.500L4 21.500Q0 19.500 4 17.500Z', k.blue);

  return {
    cute: {
    
    },
    simple: {
      'graduation-cap': [1.7, { cap: '0|12 y4 h.93|32 y-15 r-12 ~o|44 y-15 r10|60 y2 h.93 w1.02 ~i|72 y-2|84|100', tassel: '0|14 r8|32 r-32|46 r34|60 r-24|72 r14|86 r-5|100', a: fling(56, -18, -8, 14, 36), b: fling(58, 19, -8, 14, 36), c: fling(54, 8, -16, 18, 36), gem: flash(62, 30) }, [
        crumb('a', 16, 22, k.pink, 2.800), crumb('b', 48, 22, k.sky, 2.800), crumb('c', 32, 12, k.mint, 2.600), gem(9, 46, 0.65), gem(55, 54, 0.55, k.pink, 0.05), A('cap', 32, 56, P('M13 24V43C13 51 22 54.500 32 54.500S51 51 51 43V24Z', k.blueD), capTop, C(32, 19.500, 2.600, k.sun), A('tassel', 55, 21, L('M33 19.500L55 22V38', k.sun, 3), P('M55 36C57.500 36 58.500 38 58.500 40L59 48Q55 50 51 48L51.500 40C51.500 38 52.500 36 55 36Z', k.sunD)))]],
    },
  };
};
