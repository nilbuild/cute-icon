export default ({ A, C, DL, H, L, P, R, clip, flat, k, puff, ring, star }) => {
  const inset = (f) => R(7.500, 23, 49, 33.500, 7, f);
  const sheet = '#E9EEFB';
  const paper = R(3, 7, 58, 54, 12, k.blue) + inset(sheet);
  const head = '';
  const loops = L('M14 4.500V14.500M26 4.500V14.500M38 4.500V14.500M50 4.500V14.500', '#33295A', 3.600);
  const dot = (x, y, f = '#B4C6F5', r = 3.5) => R(x - r, y - r, r * 2, r * 2, r * 0.6, f);
  const four = [14, 26, 38, 50];
  const marks = (cx, cy, r, f, w = 3, m = 4) => ring(m, cx, cy, r, (x, y) => L(`M${x} ${y}h.1`, f, w));
  const tool = (cx, cy, r, f, arms) => C(cx, cy, r, f) + C(cx, cy, r * 0.73, sheet) + marks(cx, cy, r * 0.56, '#AEBBE6', 2.6) + arms + C(cx, cy, 2.8, k.ink);
  const pale = '#EEF2FC';

  return {
    cute: {
    
    },
    simple: {
      'calendar-week': [1.7, { bar: '0|7 x1 ~i|18 x-46 ~o|24 x-46 ~i|64 x0|100', d: '0|24 s1|34 s1.900|46 s1|100', done: '0 s.2|68 s.2|78 s1.250 o1|86 s1 o1|93 o1|100 s.3', card: '0|64|70 h.96 w1.02|78|100' }, [
        A('card', 32, 60, paper, head, loops, ...[14, 23, 32, 41, 50].map((x, i) => A(`d@${i * 0.12}`, x, 32.500, dot(x, 32.500, '#B4C6F5', 2.400))), clip(R(10, 37, 44, 10.500, 5, '#fff'), A('bar', 10, 42, flat(8, 36, 47, 13, 5, k.coral))), H('done', 32, 42, L('M15 42.200h.1M23.500 42.200h.1M32 42.200h.1M40.500 42.200h.1M49 42.200h.1', '#FFE3DF', 4)), L('M14 51.500H32', '#B4C6F5', 3.200))]],
      'calendar-month': [1.6, { a: '0|6|16 s1.500|28 s1|100', hot: '0|40 s.3|52 s1.500|62 s.9|72 s1|100', join: '0 d100|60 d100 ~s|61 o1 d100|78 d0 o1|90 o1|100 d0', loop: '0|14 y-2|28 y1|40|100' }, [
        paper, head, A('loop', 32, 8, loops), H('join', 32, 42, DL('M26 30.500L14 39.800L38 49L50 39.800', '#FFB3A8', 3)), ...[30.500, 39.800, 49].flatMap((y, r) => four.map((x, c) => { const on = ['0-1', '1-0', '1-3', '2-2'].includes(`${r}-${c}`); return A(on ? 'hot' + (r + c > 1 ? `@${(r + c) * 0.05}` : '') : `a@${(r + c) * 0.07}`, x, y, dot(x, y, on ? k.coral : '#B4C6F5', on ? 3.900 : 3.100)); }))]],
      'time-morning': [1.7, { ray: '0|10 s.7|26 s.6|50 s1.250|60 s1|72 s1.120|84 s1|100', rise: '0|10 y2 ~i|24 y12 ~o|50 y-2|60|100', mins: '0|10 r-14 ~i|58 r730 ~o|66 r720|100 r720', hrs: '0|10|58 r62 ~o|66 r60|82 r60|100 r0', drift: '0|30 x-3|66 x4|100' }, [
        A('ray', 32, 34, L('M32 5V2M13.500 12L11.500 9.500M50.500 12L52.500 9.500', k.sunD, 5)), clip(flat(-10, -20, 84, 78, 0, '#fff'), A('rise', 32, 58, tool(32, 34, 24.500, k.sun, A('hrs', 32, 34, L('M32 34L25 30', k.ink, 4.600)) + A('mins', 32, 34, L('M32 34V22.500', k.ink, 4))))), A('drift', 32, 56, puff(14, 55, 0.86, '#DCE6FB'), puff(49, 56, 0.95, '#DCE6FB'))]],
      sunset: [1.8, { sun: '0 y0|8 y-2 ~i|36 y26|70 y26 ~o|90 y-1|100 y0', wa: '0+.6*3: 0 x0|50 x-6|100', wb: '0+.6*3: 0 x0|50 x6|100', boat: '0 x-14 r0|20 x-7 r-5|40 x0 r4|60 x6 r-4|80 x-8 r3|100 x-14', star: '0 s.2|36 s.2|46 s1.4 o1|54 s.9 o1|62 s1.200 o1|74 s.2|100 s.2' }, [
        H('star', 14, 12, P(star(13, 14, 5, 2.200, 4, -90, 0.8), k.sun)), H('star@.08', 48, 8, P(star(49, 10, 6, 2.600, 4, -90, 0.8), k.sun)), H('star@.15', 32, 20, P(star(31, 21, 4, 1.900, 4, -90, 0.8), k.sun)), clip(flat(-10, -20, 84, 66, 0, '#fff'), A('sun', 32, 44, C(32, 27, 19, k.orange), clip(C(32, 27, 19, '#fff'), flat(10, 27, 44, 4, 0, '#FFB36B'), flat(10, 35, 44, 5, 0, '#FFB36B')))), A('boat', 46, 44, P('M46 30V42H38Z', pale, 'stroke="#EEF2FC" stroke-width="1.500" stroke-linejoin="round"'), P('M49 33V42H55Z', k.coral, 'stroke="#FF6F61" stroke-width="1.500" stroke-linejoin="round"'), P('M36.500 44H57L53 49H41Z', k.brownD, 'stroke="#925B37" stroke-width="2" stroke-linejoin="round"')), clip(R(2, 36, 60, 26, 8, '#fff'), A('wa', 32, 50, P('M-12 48q5.500-4.500 11 0t11 0 11 0 11 0 11 0 11 0 11 0 11 0V66H-12Z', k.grape)), A('wb', 32, 56, P('M-12 55q5.500-4 11 0t11 0 11 0 11 0 11 0 11 0 11 0 11 0V68H-12Z', k.grapeD)))]],
    },
  };
};
