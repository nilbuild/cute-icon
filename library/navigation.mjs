export default ({ A, C, L, k, own }) => {
  const dot = (x, y) => C(x, y, 7, own(k.blue));
  const arm = (r) => `<g transform="rotate(${r} 32 32)">${L('M32 19.500V8M23.500 14.500L32 6l8.500 8.500', k.berry, 7)}</g>`;

  return {
    cute: {
    
    },
    simple: {
      more: [1.3, { hop: '0|14 h.82 w1.12 ~o|40 x21 y-19 h1.08 ~i|66 x42 h.8 w1.14|80 x42 h1.06|100 x42', slide: '0|26|62 x-23|78 x-21|100 x-21' }, A('hop', 11, 39, dot(11, 32)) + A('slide', 32, 39, dot(32, 32)) + A('slide@.06', 53, 39, dot(53, 32))],
      move: [1.5, { up: '0|10 y3|24 y-5 ~o|40|100', right: '0|22|32 x-3|46 x5 ~o|62|100', down: '0|44|54 y-3|68 y5 ~o|84|100', left: '0|62|72 x3|86 x-5 ~o|100', hub: '0|10 s.8|24 s1.15|44 s.9|68 s1.15|86 s1.08|100' }, A('up', 32, 32, arm(0)) + A('right', 32, 32, arm(90)) + A('down', 32, 32, arm(180)) + A('left', 32, 32, arm(270)) + A('hub', 32, 32, C(32, 32, 5, k.berryD))],
    },
  };
};
