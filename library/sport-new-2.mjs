export default ({ A, C, DL, H, L, P, R, T, clip, k }) => {
  const spray = (x, y, f) => C(x, y, 2.8, f) + C(x + 5, y - 5, 2, f) + C(x - 5, y - 3, 1.8, f);
  const plank = (f, dark) => R(20, 2, 24, 60, 12, f) + clip(R(20, 2, 24, 60, 12, '#fff'), P('M18 0H46V11Q32 17 18 11ZM18 64H46V53Q32 47 18 53Z', dark));
  const grow = (a, b, z, y) => `0 s.1|${a} s.1 ~s|${a + 1} s.2 o1 ~o|${b} s1.1 o1|${b + 8} o1|${z} o1 ~i|${y} s.1 o1 ~s|${y + 1} s.1|100`;
  const pale = '#EEF2FC';

  return {
    cute: {
    
    },
    simple: {
      snowboard: [1.6, { board: '0|12 r-14 y2 ~i|32 y-6 r120 s.94 ~o|52 y-7 r300 s.94 ~i|66 y3 r370 h.96|78 y-1 r357|88 r360|99 r360 ~s|100', snow: '0 s.5|62 s.5|67 s1 o1|82 s1.25 y-4 o1 ~i|92 y3|100', arc: '0 d100|22 d100 ~s|23 o1 d100|52 o1 ~o|64|100', mound: '0 h.1|46 h.1 ~s|47 h.2 o1 ~o|62 h1.06 o1|86 o1 ~i|96 h.1 o1 ~s|97|100' }, [
        H('mound', 32, 63, P('M0 63Q10 53 32 54T64 63Z', '#D3E2FF')), H('arc', 32, 32, DL('M5 38A27 27 0 0 1 30 5', '#BFE3FF', 4), DL('M59 26A27 27 0 0 1 34 59', '#BFE3FF', 4)), H('snow', 32, 56, spray(10, 53, '#A9C9FF'), spray(54, 53, '#A9C9FF')), A('board', 32, 32, T('rotate(40 32 32)', plank(k.sky, k.blue), [22, 42].map((y) => T(`rotate(-14 32 ${y})`, R(18, y - 4.5, 28, 9, 4, '#4B4370'), L(`M27 ${y}H37`, k.sun, 3.4))).join('')))]],
      'roller-skate': [1.7, { skate: '0|12 x5 r5 ~i|34 x-6 r-5 ~o|50 x-6 r-9 y-3|64 x-1 r2 y1|78|100', roll: '0|10 r40 ~i|66 r-560|80 r-540|99 r-540 ~s|100', gust: '0 x-8 w.3|16 x-8 w.3|24 x0 o1|42 x5 w1.2 o1|56 x10 w.5|100', buckle: '0|60|68 s1.1|80|100', lit: grow(62, 72, 84, 95) }, [
        H('gust', 60, 30, L('M58 24H66M60 33H68', k.fogD, 4)), A('skate', 32, 58, P('M27 5H48Q52 5 52 9C51 18 53 26 55 34V41Q55 45 51 45H9Q5 45 5 41C5 33 12 31 19 28C25 25 27 21 26 14L24 8Q24 5 27 5Z', k.grape), P('M5 41C5 35 9 32.500 14 30.500C19 34 21 40 20 45H9Q5 45 5 41Z', '#DCD2FF'), A('buckle', 38, 17, L('M27 17H51', '#5E43C9', 5.6), C(34, 17, 3, pale), H('lit', 34, 17, C(34, 17, 3, k.sun))), L('M24 28L47 30', '#5E43C9', 5), P('M8 45H53L50 53H11Z', '#5E43C9'), [11, 24, 37, 50].map((x) => A('roll', x, 55, C(x, 55, 5.800, k.coral), C(x, 55, 2.400, pale), C(x, 51.500, 0.9, pale))))]],
    },
  };
};
