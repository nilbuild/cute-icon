export default ({ A, C, DL, H, L, P, k, poly }) => {
  const steel = '#6C7AA8';

  return {
    cute: {
    
    },
    simple: {
      pinata: [1.800, { hang: '0|14 r6|24 r-16 ~o|38 r12|52 r-10|66 r7|80 r-3|100', low: '0|22|30 y5 r8|40 y3 r5|66 y5 r7 ~o|82|100', hit: '0 s.4|20 s.4|24 o1 s1 ~o|34 s1.200 o1|42 s1.300|100 s1.300' }, [
        A('hang', 32, -4, L('M32-4V12', steel, 3), P('M32 8L40.500 22L56 18L51 33.500L62 44L46.500 46.500L43 61L32 51L21 61L17.500 46.500L2 44L13 33.500L8 18L23.500 22Z', k.sun, 'stroke="#FFC933" stroke-width="3" stroke-linejoin="round"'), C(32, 36, 15.500, k.berry), C(32, 36, 10, k.sky), C(32, 36, 4.800, k.sun), A('low', 45, 60, P(poly('51,33.500 62,44 46.500,46.500 43,61 32,51 38,42', 2), k.orange))), H('hit', 56, 30, L('M61 22L66 18M63 30H69', k.coral, 3.800))]],
      bunting: [1.700, { line: '0|8 ~s|9 o0 d100 ~s|12 d100 ~o|36|100', flag: '0+.75: 0|10 s0 ~s|34 s0 ~o|62 s1.150 r10|80 r-8|100', hot: '0+1.100: 0 s.05|58 s.05 ~s|59 s.05 o1 ~o|74 o1|86 o1 ~i|97 s.05|100 s.05' }, [
        A('line', 32, 16, DL('M2 11Q32 30 62 11', steel, 3.800)), [[4, 16.500, 16, 21, 8, 36, k.coral, k.sun], [18, 21.500, 30.500, 23.500, 23, 41, k.sun, k.sky]].map(([x1, y1, x2, y2, x3, y3, f, g], i) => [0, 1].map((m) => { const q = m ? 3 - i : i; const X = (v) => (m ? 64 - v : v); const at = X((x1 + x2) / 2); const pts = poly(`${X(x1)},${y1 - 4.500} ${X(x2)},${y2 - 1} ${X(x3)},${y3 + 5}`, 2.400); return A(`flag@${(q * 0.110).toFixed(2)}`, at, (y1 + y2) / 2 - 3, P(pts, m ? [k.grape, k.mint][i] : f), H(`hot@${(q * 0.110).toFixed(2)}`, at, (y1 + y2) / 2 + 4, P(pts, m ? [k.orange, k.berry][i] : g))); }).join('')).join('')]],
    },
  };
};
