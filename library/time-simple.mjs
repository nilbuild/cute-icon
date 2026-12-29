export default ({ A, C, H, L, R, T, clip, k }) => {
  const inset = (f) => R(7.500, 23, 49, 33.500, 7, f);
  const sheet = '#E9EEFB';
  const paper = R(3, 7, 58, 54, 12, k.blue) + inset(sheet);
  const head = '';
  const loops = L('M14 4.500V14.500M26 4.500V14.500M38 4.500V14.500M50 4.500V14.500', '#33295A', 3.600);

  return {
    cute: {
    
    },
    simple: {
      'calendar-day': [1.6, { roll: '0 y0|8 y2 ~i|24 y-34 ~o|30 y-32|46 y-66 ~o|52 y-64|70 y-98 ~o|78 y-96 ~s|79 y0|100', halo: '0 s.3|68 s.3|80 s1.050 o1|88 s1 o1|100 s1.3', card: '0|68|76 s1.04|84|100', loop: '0+.42*3: 0|30 y-2|60 y1|100' }, [
        A('card', 32, 60, paper, clip(inset('#fff'), H('halo', 32, 42, C(32, 42.500, 15, '#FFD3CC')), A('roll', 32, 42, L('M27.500 36.500L33.500 32.500V52', k.coral, 6), T('translate(0 32)', L('M26 37a6 6 0 1 1 11 3.500L26 52.500H38', k.sunD, 5.600)), T('translate(0 64)', L('M26.500 34.500Q31 31 35 33.500T32 42Q38 42 37.500 47.500T26 50.500', k.mint, 5.600)), T('translate(0 96)', L('M27.500 36.500L33.500 32.500V52', k.coral, 6)))), head, A('loop', 32, 8, loops))]],
    },
  };
};
