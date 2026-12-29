export default ({ A, C, DL, H, P, R, T, clip, flat, k }) => {
  

  return {
    cute: {
    
    },
    simple: {
      sword: [1.600, { swing: '0|12 r-22 ~o|22 r-26 ~i|36 r34 ~o|46 r24|58 r-6|72|100', arc: '0 d100|24 d100 ~s|25 o1 d100 ~o|40 o1 d0|52 o1 d-100|53|100 d-100', gleam: '0 y30|54 y30 ~s|55 y26 o1 ~l|74 y-34 o1|75 y-36|100 y-36' }, [
        H('arc', 32, 32, DL('M14 10Q42 0 55 30', k.sky, 4.600)), A('swing', 14, 50, T('rotate(45 32 32)', R(28.500, 45, 7, 14, 3, k.blueD), C(32, 60, 4, k.sun), P('M32-6Q34 -6 37.500 1V42H26.500V1Q30-6 32-6Z', '#BFD0FF'), clip(P('M32-6Q34 -6 37.500 1V42H26.500V1Q30-6 32-6Z', '#fff'), flat(32, -8, 10, 52, 0, '#93ACF5'), H('gleam', 32, 20, P('M22 22L42 14V22L22 30Z', '#FFFFFF'))), R(18, 39, 28, 7.500, 3.700, k.blue)))]],
    },
  };
};
