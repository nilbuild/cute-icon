export default ({ A, C, L, P, flat, k }) => {
  const line = (x, y, w, f, h = 5) => flat(x, y, w, h, h / 2, f);
  const pale = '#EEF2FC';

  return {
    cute: {
    
    },
    simple: {
      cut: [1.700, { sc: '0|8 x-22|16 x-22 ~l|52 x14 ~o|66 x-1|78|100', ba: '0|8 r16|18 r-10|26 r14|34 r-10|42 r14|52 r-10|64 r0|100', bb: '0|8 r-16|18 r10|26 r-14|34 r10|42 r-14|52 r10|64 r0|100', up: '0|46|60 y-4 r-3 ~o|78 y-4 r-3|92|100', dn: '0|46|60 y4 r3 ~o|78 y4 r3|92|100' }, [
        A('up', 4, 26, P('M8 5H46Q50 5 50 9V29H4V9Q4 5 8 5Z', '#FFB9D2'), line(11, 13, 24, k.pinkD), line(11, 21, 15, '#F58CB6')), A('dn', 4, 38, P('M4 35H50V55Q50 59 46 59H8Q4 59 4 55Z', '#FFB9D2'), line(11, 42, 30, '#F58CB6'), line(11, 50, 19, k.pinkD)), L('M6 32H20', k.berryD, 2.600, 'stroke-dasharray="3 5"'), A('sc', 44, 32, A('ba', 40, 32, L('M40 32L22 25', '#8391B3', 5.500), L('M40 32L49 38', k.blueD, 5), C(54, 42, 6, 'none', `stroke="${k.blueD}" stroke-width="4.500"`)), A('bb', 40, 32, L('M40 32L22 39', '#A9B5D0', 5.500), L('M40 32L49 26', k.blue, 5), C(54, 22, 6, 'none', `stroke="${k.blue}" stroke-width="4.500"`)), C(40, 32, 2.200, pale))]],
    },
  };
};
