export default ({ A, C, H, L, P, T, k, own }) => {
  const paddle = (red, dark, turn) => T(`translate(32 48) rotate(${turn})`,
    L('M0-10V11', dark, 6.200), P('M-13-26C-13-35-7.500-40 0-40S13-35 13-26C13-18 8-13 3.500-9H-3.500C-8-13-13-18-13-26Z', '#F0BE86'), P('M-13-26C-13-35-7.500-40 0-40S13-35 13-26C13-22.500 12-20 10.500-17.500Q0-21-10.500-17.500C-12-20-13-22.500-13-26Z', red));

  return {
    cute: {
    
    },
    simple: {
      'ping-pong': [1.6, { left: '0|14 r-7|28 r6 ~i|40 r-1|62 r-3|74 r5 ~i|86 r-1|100', right: '0|14 r7|28 r-6 ~i|40 r1|62 r3|74 r-5 ~i|86 r1|100', ball: '0|14 y-3|28 y8 h.85 ~i|50 y-7 ~o|74 y8 h.85 ~i|88 y-3 ~o|100', pop: '0 s.5|28 s.5|32 o1|48 s1.2|100 s1.2' }, [
        H('pop', 32, 20, L('M25 24L21 20M39 24L43 20', k.sunD, 3.2)), A('left', 32, 47, paddle(k.blue, k.brownD, -35)), A('right', 32, 47, paddle(k.coral, k.brown, 35)), A('ball', 32, 16, C(32, 11, 5.4, own(k.sun)))]],
    },
  };
};
