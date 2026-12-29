export default ({ A, B, C, H, L, R, T, k }) => {
  const lensOf = (sign) => [L('M43 43L55 55', k.blueD, 10), C(27, 27, 22, k.blue), B(C(27, 27, 15.5, '#E3EBFF'), sign)];
  const pale = '#EEF2FC';

  return {
    cute: {
    
    },
    simple: {
      'zoom-out': [1.5, { at: '58 58', body: '0|12 s1.06|38 s.78 ~o|54 s.8|74 s1.03|88|100', sign: '0|12 w1.2|38 w.4 ~o|54 w.45|74 w1.2|88|100', wave: '0 s1.1|12 s1.1|18 s1 o1|42 s.25 o1 ~i|52 s.1|100' }, [T('matrix(-1 0 0 1 64 0)', ...lensOf(H('wave', 27, 27, C(27, 27, 14, '#FFB9D3')) + A('sign', 27, 27, L('M19.500 27H34.500', k.blueD, 5.5))))]],
      fullscreen: [1.6, { at: '32 32', screen: '0|14 s.82 ~i|36 s1.06|52 s.98|68|100', up: '0|14 x-5 y5 s.8 ~i|36 x3 y-3 s1.12|54 x-.5 y.5|100', down: '0|14 x5 y-5 s.8 ~i|36 x-3 y3 s1.12|54 x.5 y-.5|100', lit: '0 s.1|30 s.1 ~s|31 s.15 o1 ~o|46 o1|60 o1 ~i|84 s.1 o1 ~s|85 s.1|100', edge: '0 s.82|32 s.82|36 s.94 o1|58 s1.07 o1 ~o|74 s1.1|100' }, [
        H('edge', 32, 32, [0, 180].map((r) => T(`rotate(${r} 32 32)`, L('M2 14Q2 7 9 7M55 7Q62 7 62 14', k.sun, 4)))), A('screen', 32, 32, R(5, 9, 54, 46, 11, k.blue), H('lit', 32, 32, R(5, 9, 54, 46, 11, k.grape))),
        A('up', 42, 24, L('M35 29L45.500 20M36.500 19H46.500V28.500', pale, 5.5)), A('down', 22, 40, L('M29 35L18.500 44M27.500 45H17.500V35.500', pale, 5.5))]],
    },
  };
};
