export default ({ A, C, H, L, R, T, k, own }) => {
  const pale = '#F3F6FF';
  const steel = '#7C89B5';
  const navy = '#3A4270';
  const padlock = (x, y, s, f, bar = 'bar') => T(`translate(${x} ${y}) scale(${s})`, (bar === 'pin' ? L : (d, f, w) => A(bar, 0, 0, L(d, f, w)))('M-5.500 1V-5A5.500 5.500 0 0 1 5.500 -5V1', steel, 4), R(-10, -1, 20, 16, 5, f), C(0, 6, 2.200, navy), L('M0 6.500V9.500', navy, 2.600));

  return {
    cute: {
    
    },
    simple: {
      vpn: [1.7, { ball: '0 x-20|10 x-20 s.6|18 x-16 o1|40 x0 o1|62 x16 o1|68 x20 s.6|100', a: '0|8|14 s1.150 ~o|26|100', b: '0|60|68 s1.200 ~o|82|100', lb: '0 s.15|60 s.15|61 s.15 o1|68 o1 ~o|84 o1|96 s.15 o1|97 s.15|100 s.15', bar: '0|10 y-5|30 y-5 ~i|38 y1|46|100', lock: '0|34|42 s1.180 ~o|56|100', tube: '0 s.15|16 s.15|17 s.15 o1|30 o1 ~o|58 o1|70 s.15 o1|71 s.15|100 s.15' }, [
        L('M13 41H51', '#AFC0F3', 16), H('tube', 32, 41, L('M13 41H51', '#9DE8CC', 16)), L('M16 41H48', pale, 6, 'stroke-dasharray=".1 10.600"'), H('ball', 32, 41, C(32, 41, 4, own(k.pinkD))), A('a', 9, 41, C(9.500, 41, 8.500, k.blue)), A('b', 55, 41, C(54.500, 41, 8.500, k.blue), H('lb', 55, 41, C(54.500, 41, 8.500, k.mint))), A('lock', 32, 20, padlock(32, 17, 1.250, k.sun))]],
    },
  };
};
