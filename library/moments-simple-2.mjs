export default ({ A, C, H, L, P, k, n }) => {
  const spot = (s, t) => {
    if (s.length === 4) {
      return [s[0] + (s[2] - s[0]) * t, s[1] + (s[3] - s[1]) * t];
    }
    const u = 1 - t;
    return [0, 1].map((i) => u * u * u * s[i] + 3 * u * u * t * s[2 + i] + 3 * u * t * t * s[4 + i] + t * t * t * s[6 + i]);
  };
  const ride = (segs, ax, ay, t0, t1, on = 'o1') => {
    const points = [];
    segs.forEach((s, i) => {
      const steps = s.length === 4 ? 4 : 10;
      for (let q = i ? 1 : 0; q <= steps; q += 1) {
        points.push(spot(s, q / steps));
      }
    });
    const run = [0];
    points.slice(1).forEach(([x, y], i) => run.push(run[i] + Math.hypot(x - points[i][0], y - points[i][1])));
    const total = run.at(-1);
    const out = [];
    points.forEach(([x, y], i) => {
      const at = Math.round(t0 + ((t1 - t0) * run[i]) / total);
      if (out.length && at <= out.at(-1)[0]) {
        return;
      }
      out.push([at, `${at} x${n(x - ax)} y${n(y - ay)} ${on} ~l`]);
    });
    return out.map((o) => o[1]).join('|');
  };
  const steel = '#6C7AA8';
  const pale = '#EEF2FC';

  return {
    cute: {
    
    },
    simple: {
      milestone: [1.900, { dot: `0|6 o1|${ride([[8, 56, 26, 28], [26, 28, 31, 36], [31, 36, 40, 20]], 40, 20, 8, 44)}|46 s1|47|100`, flag: '0|10 w.9|18 y12 w0 ~s|44 y12 w0 ~o|60 w1.150|72 w.92|84 w1.060|94|100', pole: '0|10|20 h0 ~s|40 h0 ~o|54 h1.120|66|100', big: '0|44|50 h.96 w1.010|62|100', small: '0|46|54 h.93|66|100' }, [
        A('pole', 40, 24, L('M40 24V5', steel, 4)), A('flag', 40, 11, P('M40 3.500C46 1.500 50 6 57 4.500Q59 4.200 58 6L55.500 10L58 14Q59 16 57 16C50 17 46 12.500 40 14.500Z', k.coral)), A('small', 20, 60, P('M20.500 27.500Q23 23 25.500 27.500L43 56Q45 60 40 60H6Q1.500 60 4 56Z', k.grapeD)), A('big', 40, 60, P('M37 21Q40 16 43 21L61 54.500Q63.500 60 58 60H21Q15.500 60 18.500 54.500Z', k.grape), P('M37 21Q40 16 43 21L49.500 33Q46 37 43.500 33.500Q40 37.500 36.500 33.500Q34 37 30.500 33Z', pale)), H('dot', 40, 20, C(40, 20, 4, k.sun))]],
    },
  };
};
