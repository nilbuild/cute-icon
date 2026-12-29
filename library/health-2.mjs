export default ({ A, B, C, H, L, P, R, T, face, flat, k, n, poly }) => {
  const text = (p) => p.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');
  const hull = (p) => {
    const q = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list) => list.reduce((o, c) => {
      while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (c[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (c[0] - o.at(-2)[0]) <= 0) {
        o.pop();
      }
      return [...o, c];
    }, []);
    return [...half(q).slice(0, -1), ...half(q.reverse()).slice(0, -1)];
  };
  const hex = (x, y, r) => [0, 60, 120, 180, 240, 300].map((a) => [x + r * Math.cos((a * Math.PI) / 180), y + r * Math.sin((a * Math.PI) / 180)]);
  const head = (x, y, r, dx, dy, front, side, q) => P(poly(text(hull([...hex(x, y, r), ...hex(x + dx, y + dy, r)])), q), side) + P(poly(text(hex(x, y, r)), q), front);
  const block = (x, turn = 1) => {
    const at = (v) => n(x + v * turn);
    const shape = P(poly(`${at(-9)},20 ${at(-5)},13 ${at(5)},13 ${at(9)},17 ${at(9)},47 ${at(5)},51 ${at(-5)},51 ${at(-9)},44`, 2.600), k.orange);
    return B(shape, flat(x - 12, 40.500, 24, 15, 0, k.orangeD), flat(x - 12, 7, 24, 16.500, 0, '#FFC07A'));
  };

  return {
    cute: {
      dumbbell: [2, { lift: '0|10 y1.500 h.95|16 x-1 y1 r-1.500|21 x1 y.5 r1|26 x-1 y0 r-1.500|30 y1 h.95 ~i|44 y-13 h1.03 r-5 ~o|52 y-12 r-2|60 y-12.500 r-4 ~i|72 y2 h.9 w1.05|80 y-3 r1.500|87 y.5 h.98|93|100', sweat: '0 y-2 s.3|14 y-2 s.3|20 o1 y0 s1 ~i|40 o1 y8 x3|46 y12 x4|100 y-2 s.3', shade: '0|30 ~i|44 s.72 ~o|60 s.72 ~i|72 s1.06|80 s.92|90|100', thud: '0 s.7|71 s.7|75 s1 o1|85 s1.12 o1|92 s1.18|100 s.7', blink: '0|10 h.25|29 h.25|40 h1.2|52 h1.1|66 h1.2|73 h.12|80 h.5|93 h.5|98|100' }, [
        A('shade', 34, 59, flat(8, 57, 50, 5, 2.500, k.fog)), H('thud', 34, 58, L('M3 54L-2 51M62 56L67 53M5 61H-1M63 62H69', k.sunD, 3.600)), A('lift', 34, 58, head(15.500, 20.500, 13.500, -5.500, -3.500, '#5A6CD6', '#33408F', 3.400), L('M15.500 20.500L38 37.500', '#7F8DB3', 10.500), L('M16.500 18.500L36 33', '#DCE4F6', 3.600), L('M21.500 21L18.500 25.500M26 24.300L23 28.800', '#5F6C96', 2.200), head(42.500, 41, 18.500, -6.500, -4.500, '#6E86F7', '#3E4FB3', 4.600), L('M37 30H45', '#B9C7FF', 3), face(42.500, 40.500, { cheek: '#FFC2D6', glow: 0.7, gap: 7, s: 1.1, bx: 3 })), H('sweat', 60, 18, P('M59 13Q62.500 17.500 62.500 20A3.500 3.500 0 0 1 55.500 20Q55.500 17.500 59 13Z', '#5CC4FF'))]],
    },
    simple: {
      dumbbell: [1.6, { bar: '0|10 y1 h.96|22 r-13 y-3 ~o|32 r9 y-6|44 y-13 r-2 ~o|58 y-12 r1 ~i|70 y1.500 h.92|78 y-3 r-2|86 y.5|93|100', floor: '0|10 h1.2|44 w.8|58 w.8|70 y1.500 w1.06|80 w.97|90|100', dust: '0 s.6|69 s.6|73 s1 o1|84 s1.150 y-2 o1|93 s1.25|100 s.6', knurl: '0|22 x2|32 x-2|44 x1|60|100' }, [
        A('floor', 32, 61, flat(5, 58.500, 54, 4, 2, k.fogD)), H('dust', 32, 58, C(-1, 55, 2.800, k.fogD), C(4, 50, 1.900, k.fogD), C(65, 55, 2.800, k.fogD), C(60, 50, 1.900, k.fogD)), A('bar', 32, 56, T('translate(0 6)', B(flat(12, 26.500, 40, 11, 3, '#B4C0DA'), flat(12, 33.500, 40, 6, 0, '#8391B3'), flat(12, 28, 40, 2.600, 0, '#F0F4FD'), A('knurl', 32, 32, L('M28 26L25.500 39M33.300 26L30.800 39M38.500 26L36 39', '#6A779E', 2))), R(20.500, 23.500, 4.500, 17, 2.200, '#6A779E'), R(39, 23.500, 4.500, 17, 2.400, '#6A779E'), block(12, -1), block(52), L('M9 27V36M50 27V36', '#FFD9AE', 3)))]],
    },
  };
};
