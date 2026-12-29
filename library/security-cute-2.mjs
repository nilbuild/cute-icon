export default ({ A, C, H, L, T, face, k, own, ring }) => {
  const spikes = (count, r, w, tip, f, turn = -90) => ring(count, 32, 32, r, (x, y, a) => T(`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a})`, L('M-7 0H0', f, w), C(1, 0, tip, f)), turn);
  const soft = { cheek: '#FF9DB5', glow: 0.8 };

  return {
    cute: {
      virus: [2, { spin: '0|14 r-14|50 r50 ~o|66 r40|100 r45', baby: '0 x-14 y8 s.2|36 x-14 y8 s.2|56 x2 y-2 s1.1 o1 ~o|78 x0 y0 s1 r20 o1|92 s.3 o1|100 s.2', bud: '0 x14 y-10 s.2|46 x14 y-10 s.2|64 x-2 y2 s1.1 o1 ~o|82 s1 r-20 o1|94 s.3 o1|100 s.2', core: '0|14 s.94|36 s1.1 w1.12|46 s.95|58 s1.04|72|100', blink: '0|14 h.5|32 h1.2|44 x1.500 y-1|56 x-1.500 y1|68 h.5|90 h.5|97|100' }, [
        H('baby', 56, 10, ring(6, 56, 9, 7.500, (x, y) => C(x, y, 1.800, own(k.pinkD))), C(56, 9, 5.500, own(k.pink))), H('bud', 8, 55, ring(6, 8, 55, 7.500, (x, y) => C(x, y, 1.800, own(k.sunD))), C(8, 55, 5.500, own(k.sun))), A('spin', 32, 32, spikes(8, 26, 5.500, 4, k.leafD)), A('core', 32, 32, C(32, 32, 20, k.leaf), C(20.500, 21, 2.600, '#8FE07F'), C(43, 44.500, 3, '#8FE07F'), face(32, 31, { gap: 7.200, ...soft }))]],
    },
    simple: {
    
    },
  };
};
