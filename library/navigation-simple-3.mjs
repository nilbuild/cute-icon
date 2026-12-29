export default ({ A, C, DL, H, L, P, R, k, n, poly, spark }) => {
  const spin = '0|8 x3 ~i|62 x-66 ~o|78 x-64|100 x-64';
  const four = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const swell = (a, b, c, d, w = 's') => {
    const e = Math.min(d, 98);
    return `0 ${w}.1|${a} ${w}.1 ~s|${n(a + 1)} ${w}.1 o1 ~o|${b} o1|${c} o1 ~i|${e} ${w}.1 o1|${e + 1} ${w}.1|100 ${w}.1`;
  };
  const angle = (cx, cy, sx, sy, reach, bend, f, w = 7.5) => L(`M${cx} ${cy + sy * reach}V${cy + sy * bend}Q${cx} ${cy} ${cx + sx * bend} ${cy}H${cx + sx * reach}`, f, w);

  return {
    cute: {
    
    },
    simple: {
      swap: [1.5, { over: '0|14 x-6 ~i|34 x14 o1|42 x24 o0 ~s|44 x-24 o0 ~o|66 x4|82 x-1|100', under: '0|18 x6 ~i|38 x-14 o1|46 x-24 o0 ~s|48 x24 o0 ~o|70 x-4|86 x1|100', spin: '0 s.3|34 s.3|46 s1.2 o1|58 s1 o1|72 s.3|100 s.3' }, [
        H('spin', 32, 32, C(20, 32, 3.8, k.sun), C(32, 32, 3.8, k.berry), C(44, 32, 3.8, k.mint)), A('over', 32, 19, L('M7 19H57M45 7L57 19L45 31', k.blue, 8)), A('under', 32, 45, L('M57 45H7M19 33L7 45L19 57', k.sky, 8))]],
      sitemap: [1.6, { root: '0|12 y-1|28 s1.14 ~o|38 h.86 w1.08|56 h1.05|74|100', wires: '0|12 ~i|28 d100 ~s|29 d100 o0 ~s|36 d100 ~o|58|100', kid: '0+1.4: 0|14 s.25|15 s.25 o0|50 s.25 o0 ~s|51 s.25 ~o|66 s1.2|80 s.96|100', lit: '0+1.4: 0|50|58 o1|74 o1|90|100' }, [
        A('wires', 32, 32, ...['M32 20V48', 'M32 20V34H19Q12 34 12 40V48', 'M32 20V34H45Q52 34 52 40V48'].map((d) => DL(d, k.fogD, 5))), ...[12, 32, 52].map((x, i) => A(`kid@${i * 0.09}`, x, 52, R(x - 8, 43.5, 16, 16, 5, k.sky), H(`lit@${i * 0.09}`, x, 52, R(x - 8, 43.5, 16, 16, 5, [k.mint, k.sun, k.berry][i])))),
        A('root', 32, 24, R(20, 4, 24, 21, 7, k.blue))]],
      maximize: [1.4, { ...Object.fromEntries(four.map(([sx, sy], i) => [`c${'abcd'[i]}`, `0|18 x${sx * 9} y${sy * 9} ~i|38 x${-sx * 4} y${-sy * 4} ~o|58 x${sx * 1.2} y${sy * 1.2}|76|100`])), play: swell(42, 56, 70, 86), pane: '0 s.3|12 s.45 o1|20 s.45 o1 ~i|38 s1.12 o1 ~o|56 s1 o.8|74 s1|100 s1' }, [
        H('pane', 32, 32, R(17, 17, 30, 30, 7, '#FFDD7A')), H('play', 32, 32, P(poly('27,23.500 41,32 27,40.500', 2.5), k.orangeD)), ...four.map(([sx, sy], i) => A(`c${'abcd'[i]}`, 32, 32, angle(32 - sx * 23, 32 - sy * 23, sx, sy, 15, 8, k.blue, 8)))]],
      minimize: [1.4, { ...Object.fromEntries(four.map(([sx, sy], i) => [`c${'abcd'[i]}`, `0|18 x${-sx * 5} y${-sy * 5} ~i|38 x${sx * 4.5} y${sy * 4.5} ~o|58 x${-sx * 1.5} y${-sy * 1.5}|76|100`])), pane: '0 s.6|6 s.6|18 s1.04 o1 ~i|38 s.16 o1|39 s.16|100 s.16', core: '0 s.3|36 s.3 ~s|37 s.8 o1 ~o|52 s1.5 o1|66 s1.2 o1 ~i|82 s.2 o1|83 s.2|100 s.2' }, [
        H('pane', 32, 32, R(6, 6, 52, 52, 12, '#FFDD7A')), H('core', 32, 32, C(32, 32, 4.4, k.sun)), ...four.map(([sx, sy], i) => A(`c${'abcd'[i]}`, 32, 32, angle(32 - sx * 9, 32 - sy * 9, -sx, -sy, 16, 7, k.blue, 8)))]],
      unlink: [1.5, { near: '0|18 x9 y-9|26 x7.500 y-7.500|32 x9.500 y-9.500 ~i|46 x-3 y3 ~o|64 x1 y-1|82|100', far: '0|18 x-9 y9|26 x-7.500 y7.500|32 x-9.500 y9.500 ~i|46 x3 y-3 ~o|64 x-1 y1|82|100', snapa: '0|20 s.3 o0|38 s.3 o0 ~o|54 s1.25|74 s.97|100', snapb: '0|24 s.3 o0|42 s.3 o0 ~o|58 s1.25|78 s.97|100', flash: '0 s.3|38 s.3|46 s1.3 o1|62 s.3|100 s.3' }, [
        H('flash', 32, 32, spark(32, 32, 1.5, k.sun)), A('near', 18, 46, L('M20.500 31.500L10.800 41.200A8.500 8.500 0 0 0 22.800 53.200L32.500 43.500', k.blueD, 8)), A('far', 46, 18, L('M43.500 32.500L53.200 22.800A8.500 8.500 0 0 0 41.200 10.800L31.500 20.500', k.sky, 8)),
        A('snapa', 21, 21, L('M17.500 17.500L11 11M23.500 14L21.500 6.500M14 23.500L6.500 21.500', k.coral, 4.5)), A('snapb', 43, 43, L('M46.500 46.500L53 53M40.500 50L42.500 57.500M50 40.500L57.500 42.500', k.coral, 4.5))]],
    },
  };
};
