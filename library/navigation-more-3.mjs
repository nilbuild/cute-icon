export default ({ A, C, L, T, k }) => {
  const quarter = (fn) => [0, 90, 180, 270].map((t, i) => T(`rotate(${t} 32 32)`, fn(i))).join('');

  return {
    cute: {
    
    },
    simple: {
      crosshair: [1.5, { aim: '0|14 x-7 y4|28 x6 y5|42 x4 y-6 ~i|54 ~o|100', tight: '0|42 x-2|56 x5 ~o|72 x3|88|100', dot: '0|44 s.7|58 s1.700 ~o|74 s.95|100', turn: '0|42|58 r90 ~o|99 r90 ~s|100' }, [
        A('aim', 32, 32, A('turn', 32, 32, C(32, 32, 20, 'none', `stroke="${k.coral}" stroke-width="6"`), quarter(() => A('tight', 8, 32, L('M4.500 32H20', k.berryD, 6)))), A('dot', 32, 32, C(32, 32, 3.800, k.berryD)))]],
    },
  };
};
